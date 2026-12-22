// MoreNumTegra Vercel thank-you conversion adapter.
// V1 client-side proof: a fresh marker is written only after a successful Green Form 46 HTTP response.
(() => {
  "use strict";

  const ELIGIBLE_HOST = "www.moretegra.com.br";
  const THANK_YOU_ROUTE = "/obrigado";
  const ROOT_SELECTOR = "[data-moretegra-thank-you]";
  const LEAD_PENDING_KEY = "mnt.lead.pending.v2";
  const LEGACY_LEAD_PENDING_KEY = "mnt.lead.pending.v1";
  // Use the same choice as the page bootstrap and Form46 runtime. Never
  // restore an older V1 grant over a current V2 rejection.
  const CONSENT_KEY = "mnt.consent.v2";
  const LEAD_MAX_AGE_MS = 10 * 60 * 1000;
  const EVENT_VERSION = 1;
  const RUN_MARKER = Symbol.for("morenumtegra.vercel.lead_success.v1");
  // Wagner 2026-11-10: canais separados. Só o valor exato "47" gravado no marcador (depois de envio
  // bem-sucedido) identifica um lead do Rio; qualquer outro valor mantém o form 46 (São Paulo).
  const RJ_WHATSAPP = "https://wa.me/5511951667227?text=Ol%C3%A1%2C%20acabei%20de%20enviar%20meu%20interesse%20em%20um%20empreendimento%20Tegra%20no%20Rio%20de%20Janeiro%20e%20quero%20continuar%20o%20atendimento.";
  let correlationId = null;
  let leadFormId = 46;
  let updBinding = null;

  function normalizedPath() {
    const path = window.location.pathname.replace(/\/+$/, "");
    return path || "/";
  }

  function eventId() {
    if (window.crypto?.randomUUID) return window.crypto.randomUUID();
    if (window.crypto?.getRandomValues) {
      const bytes = new Uint8Array(16);
      window.crypto.getRandomValues(bytes);
      bytes[6] = (bytes[6] & 0x0f) | 0x40;
      bytes[8] = (bytes[8] & 0x3f) | 0x80;
      const hex = [...bytes].map((value) => value.toString(16).padStart(2, "0"));
      return `${hex.slice(0,4).join("")}-${hex.slice(4,6).join("")}-${hex.slice(6,8).join("")}-${hex.slice(8,10).join("")}-${hex.slice(10).join("")}`;
    }
    return `mnt-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,12)}`;
  }

  function controlledBusinessLabel(value) {
    const normalized = String(value || "").trim();
    if (!normalized || normalized.length > 160) return "";
    if (/[<>@\r\n]/.test(normalized)) return "";
    return normalized;
  }

  function freshTimestamp(value) {
    const submittedAt = Number(value);
    if (!Number.isFinite(submittedAt) || submittedAt <= 0) return false;
    const age = Date.now() - submittedAt;
    return age >= 0 && age <= LEAD_MAX_AGE_MS;
  }

  function consumeFreshPendingLead() {
    try {
      const rawV2 = window.sessionStorage.getItem(LEAD_PENDING_KEY);
      const rawV1 = window.sessionStorage.getItem(LEGACY_LEAD_PENDING_KEY);

      if (rawV2 !== null) {
        window.sessionStorage.removeItem(LEAD_PENDING_KEY);
        window.sessionStorage.removeItem(LEGACY_LEAD_PENDING_KEY);

        let marker = null;
        try { marker = JSON.parse(rawV2); } catch { marker = null; }
        if (!marker || marker.version !== 2 || !freshTimestamp(marker.submitted_at)) return null;
        leadFormId = marker.form_id === "47" ? 47 : 46;
        if (typeof marker.upd_nonce === "string") updBinding = marker.upd_nonce;

        if (marker.form_id === "46" && typeof marker.correlation_id === "string" &&
            /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(marker.correlation_id))
          correlationId = marker.correlation_id;
        const projectName = controlledBusinessLabel(marker.project_name);
        const offerName = controlledBusinessLabel(marker.offer_name);
        if (projectName && offerName) return {project_name: projectName, offer_name: offerName};
        return {};
      }

      if (rawV1 !== null) {
        window.sessionStorage.removeItem(LEGACY_LEAD_PENDING_KEY);
        return freshTimestamp(rawV1) ? {} : null;
      }

      return null;
    } catch {
      return null;
    }
  }

  function markAcceptedLeadUi(root) {
    root.dataset.leadState = "accepted";
    const eyebrow = root.querySelector("[data-thanks-eyebrow]");
    const message = root.querySelector("[data-thanks-message]");
    if (eyebrow) eyebrow.textContent = "SOLICITAÇÃO RECEBIDA";
    if (leadFormId === 47) {
      if (message) message.textContent = "Recebemos sua solicitação. A central de atendimento RJ encaminha você ao corretor local autorizado para confirmar disponibilidade e condições atualizadas.";
      const whatsapp = root.querySelector('a[href^="https://wa.me/"]');
      if (whatsapp) whatsapp.href = RJ_WHATSAPP;
      return;
    }
    if (message) message.textContent = "Recebemos sua solicitação. O atendimento seguirá com a Tegra Vendas para confirmar disponibilidade e condições atualizadas.";
  }

  function emit(root) {
    if (window[RUN_MARKER]) return false;
    if (window.location.hostname !== ELIGIBLE_HOST || normalizedPath() !== THANK_YOU_ROUTE) return false;
    const leadContext = consumeFreshPendingLead();
    if (leadContext === null) { window.MNTUPD?.clear(); return false; }

    window[RUN_MARKER] = true;
    markAcceptedLeadUi(root);
    if (!window.MNTConsent?.allowed("analytics")) { window.MNTUPD?.clear(); return true; }
    const id = correlationId || eventId();
    try { window.MNTUPD?.consume(updBinding, id); } catch (_) {}
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "mnt_lead_success",
      mnt_event_id: id,
      mnt_event_version: EVENT_VERSION,
      page_identity: "moretegra_thank_you",
      product_identity: "moretegra_portfolio",
      route: THANK_YOU_ROUTE,
      funnel_stage: "lead",
      form_provider: "green",
      form_id: leadFormId,
      form_name: "MoreEmUmTegra",
      lead_method: `green_form_${leadFormId}`,
      placement: `form_${leadFormId}`,
      // RESF P0: canal explícito (mesmo vocabulário dos mnt_intent "form") e valor controlado
      // quando o marcador não traz projeto/oferta. leadContext, se válido, sobrescreve abaixo.
      contact_channel: "form",
      project_name: "not_applicable",
      offer_name: "not_applicable",
      ...leadContext
    });
    return true;
  }

  function start() {
    const root = document.querySelector(ROOT_SELECTOR);
    if (root) return emit(root);
    const observer = new MutationObserver(() => {
      const next = document.querySelector(ROOT_SELECTOR);
      if (!next) return;
      observer.disconnect();
      emit(next);
    });
    observer.observe(document.documentElement, {childList:true,subtree:true});
    window.setTimeout(() => observer.disconnect(), 10000);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start, {once:true});
  else start();
})();
