/* MNT WhatsApp gate V1 — modal obrigatório antes de qualquer saída para o WhatsApp.
 *
 * Papel: interface e fluxo. A camada de segurança (neutralização dos links, escudo de clique) vive no bloco
 * MNT_WA_GATE_LOADER dos runtimes (runtime.js e runtime-resf-phone-v1.js), que carrega este arquivo.
 * O cadastro reutiliza o pipeline do runtime via window.MNTLeadForm.bind: validação, telefone, consentimento,
 * atribuição, Forms 46/47, ACK estrito da Green, UPD/Gateway e marcador mnt.lead.pending.v2.
 * Regras: um POST por tentativa; sem reenvio automático; sem WhatsApp antes do ACK válido; sem PII em
 * analytics, logs ou URLs internas; o único dado pessoal no texto do WhatsApp é o nome.
 * O número RJ nunca é escrito aqui: o destino é o do próprio link da página (contrato scripts/lib/commercial-channels.mjs).
 */
(() => {
  "use strict";
  const w = window, d = document;
  if (w.MNTWAGate) return;
  const L = w.__mntWaGateLoader || {queue: [], failed: false};
  const SP_NUMBER = "5511960779328";
  const THANK_YOU = "/obrigado/";
  const NO_PROJECT = "Página principal | Nenhum empreendimento selecionado";
  const WHATSAPP_ICON = "https://s3-gdigital.s3.amazonaws.com/gdigital/313/whatsapp-removebg.webp";
  const REASONS = Object.freeze([
    {key: "valores", label: "Consultar valores e condições", crm: "Valores e condições", phrase: "consultar valores e condições"},
    {key: "plantas", label: "Receber plantas", crm: "Plantas", phrase: "receber as plantas"},
    {key: "disponibilidade", label: "Verificar disponibilidade", crm: "Disponibilidade", phrase: "verificar a disponibilidade"},
    {key: "visita", label: "Agendar visita", crm: "Agendar visita", phrase: "agendar uma visita"},
    {key: "localizacao", label: "Saber a localização", crm: "Localização", phrase: "saber a localização do empreendimento", phraseGeneric: "saber a localização dos empreendimentos"},
    {key: "duvida", label: "Tirar outra dúvida", crm: "Outra dúvida", phrase: "tirar uma dúvida"}
  ]);
  const MAP_SEL = ".map-card,.mnt-map-card,.mt-map-card";
  const FLOAT_SEL = "#mt-floating-dock,.mt-quick-actions,nav.quick,nav.actions,nav.floating,nav.rio-dock,.mnt-whatsapp-float,.mnt-contact-float,[data-floating-whatsapp]";
  const CARD_SEL = "article.mt-project-card,[data-project-card]";
  const FOOTER_SEL = "footer,[data-mnt-commercial-footer]";

  const clean = (v) => String(v == null ? "" : v).replace(/\s+/g, " ").trim();
  const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]));
  const engine = () => w.MNTLeadForm || null;

  // ---- contexto do gatilho: empreendimento, região/canal e origem ---------------------------------------
  function projectName(raw) {
    return clean(String(raw || "").split("|")[0]);
  }
  function resolveProject(trigger) {
    const explicit = projectName(trigger.dataset.mntWaProject);
    if (explicit) return explicit;
    const card = trigger.closest(CARD_SEL);
    if (card) {
      const named = projectName(card.querySelector("[data-interest]")?.dataset.interest) || projectName(card.querySelector("h3")?.textContent);
      if (named) return named;
    }
    const holder = trigger.closest("[data-project-name]");
    if (holder && !holder.matches("form")) { const n = projectName(holder.dataset.projectName); if (n) return n; }
    const interest = projectName(d.documentElement.dataset.moretegraInterest);
    if (interest) return interest;
    if (/^\/empreendimentos\//.test(w.location.pathname)) {
      const f = d.querySelector("[data-moretegra-lead-form]");
      const n = projectName(f?.dataset.selectedProject || f?.dataset.projectName);
      if (n) return n;
    }
    return "";
  }
  function regionContext() {
    const f = d.querySelector("[data-moretegra-lead-form]");
    const declared = clean(f?.dataset.regionContext);
    if (declared) return declared;
    if (/^\/blog\//.test(w.location.pathname)) return "Blog MoreTegra";
    return "";
  }
  function classifyOrigin(trigger) {
    if (trigger.hasAttribute("data-mnt-wa-origin")) return clean(trigger.getAttribute("data-mnt-wa-origin"));
    if (trigger.closest("[data-moretegra-thank-you]")) return "WhatsApp na página de obrigado";
    if (trigger.matches('[class*="map-hit"],[class*="map-whatsapp"]') || trigger.closest(MAP_SEL)) return "WhatsApp pelo mapa";
    if (trigger.closest(FLOAT_SEL)) return "WhatsApp flutuante";
    if (trigger.closest(CARD_SEL)) return "WhatsApp pelo card";
    if (trigger.closest(FOOTER_SEL)) return "WhatsApp pelo rodapé";
    if (/^\/blog\//.test(w.location.pathname)) return "WhatsApp no editorial";
    if (w.location.pathname === "/") return "WhatsApp pela home";
    return "WhatsApp pela página";
  }
  function resolve(trigger) {
    const original = trigger.getAttribute("data-mnt-wa-href") || "";
    const number = (/(?:wa\.me\/|phone=)(\d{10,15})/.exec(original) || [])[1] || "";
    const formIdOnPage = d.querySelector("[data-moretegra-lead-form]")?.dataset.formId;
    const formId = number ? (number === SP_NUMBER ? "46" : "47") : (formIdOnPage === "47" ? "47" : "46");
    return {
      trigger,
      project: resolveProject(trigger),
      region: regionContext(),
      origin: classifyOrigin(trigger),
      formId,
      number: number || (formId === "46" ? SP_NUMBER : ""),
      isMap: classifyOrigin(trigger) === "WhatsApp pelo mapa"
    };
  }
  function composeMessage(nome, ctx, reason) {
    const target = ctx.project ? `a página ${ctx.project}` : "o site More em um Tegra";
    const phrase = !ctx.project && reason.phraseGeneric ? reason.phraseGeneric : reason.phrase;
    let text = `Olá, sou ${nome}. Acessei ${target} e gostaria de ${phrase}.`;
    if (ctx.isMap && reason.key !== "localizacao") text += " Também gostaria de receber a localização do empreendimento.";
    return text;
  }

  // ---- interface -----------------------------------------------------------------------------------------
  const CSS = `
html.mnt-wag-open #mt-floating-dock,html.mnt-wag-open .mt-quick-lead,html.mnt-wag-open .mt-quick-actions,html.mnt-wag-open .mt-floating{visibility:hidden!important;pointer-events:none!important}
.mnt-wag{position:fixed;inset:0;z-index:2147483500;display:flex;align-items:flex-end;justify-content:center;font-family:system-ui,-apple-system,"Segoe UI",sans-serif}
.mnt-wag[hidden]{display:none!important}
.mnt-wag__backdrop{position:absolute;inset:0;background:rgba(10,10,9,.62)}
.mnt-wag__dialog{position:relative;box-sizing:border-box;width:100%;max-height:92vh;max-height:92dvh;overflow:auto;overscroll-behavior:contain;background:#171813;color:#fff;border-radius:22px 22px 0 0;padding:22px 18px calc(22px + env(safe-area-inset-bottom));box-shadow:0 -16px 50px rgba(0,0,0,.4);outline:0}
.mnt-wag__x{position:absolute;top:10px;right:10px;width:48px;height:48px;border:0;border-radius:50%;background:transparent;color:#fff;font:400 28px/1 system-ui,sans-serif;cursor:pointer}
.mnt-wag__icon{width:44px;height:44px;border-radius:50%;background:#25d366;display:flex;align-items:center;justify-content:center;margin:0 0 12px}
.mnt-wag__icon img{width:26px;height:26px;object-fit:contain}
.mnt-wag h2{margin:0 52px 6px 0;font:400 clamp(1.25rem,5vw,1.6rem)/1.2 Georgia,serif;letter-spacing:-.01em;color:#fff}
.mnt-wag__lead{margin:0 0 16px;color:#ccc8bd;font-size:.95rem;line-height:1.45}
.mnt-wag fieldset{border:0;margin:0 0 14px;padding:0;min-width:0}
.mnt-wag legend{padding:0;margin:0 0 8px;font-size:.78rem;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#EBB92E}
.mnt-wag__chips{display:flex;flex-wrap:wrap;gap:8px}
.mnt-wag__chip{position:relative}
.mnt-wag__chip input{position:absolute;opacity:0;inset:0;width:100%;height:100%;margin:0;cursor:pointer}
.mnt-wag__chip span{display:flex;align-items:center;min-height:48px;padding:0 14px;border:1px solid #777267;border-radius:999px;font-size:.9rem;font-weight:700;color:#fff}
.mnt-wag__chip input:checked+span{background:#EBB92E;border-color:#EBB92E;color:#171813}
.mnt-wag__chip input:focus-visible+span{outline:3px solid #EBB92E;outline-offset:3px}
.mnt-wag__field{display:block;margin:0 0 12px}
.mnt-wag__field>span{display:block;margin:0 0 5px;font-size:.82rem;font-weight:700;color:#ccc8bd}
.mnt-wag__field input,.mnt-wag__field select{box-sizing:border-box;width:100%;min-height:48px;padding:0 12px;border:1px solid #777267;border-radius:12px;background:#22231d;color:#fff;font:inherit;font-size:16px}
.mnt-wag__field input[aria-invalid="true"],.mnt-wag__field select[aria-invalid="true"]{border-color:#ff8a7a}
.mnt-wag__field input:focus-visible,.mnt-wag__field select:focus-visible{outline:3px solid #EBB92E;outline-offset:2px}
.mnt-wag__row{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.3fr);gap:10px}
.mnt-wag__hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}
.mnt-wag__msg{margin:0 0 12px;font-size:.9rem;line-height:1.4}
.mnt-wag__msg[hidden]{display:none!important}
.mnt-wag__msg.is-error{color:#ffb4a8}
.mnt-wag .resf-privacy-notice{color:#bdb8af}
.mnt-wag__btn{display:flex;align-items:center;justify-content:center;width:100%;min-height:52px;border:0;border-radius:999px;background:#25d366;color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.35);font:800 1rem/1 system-ui,sans-serif;cursor:pointer;padding:0 18px}
.mnt-wag__btn:disabled{opacity:.6;cursor:not-allowed}
.mnt-wag__btn:focus-visible,.mnt-wag__x:focus-visible{outline:3px solid #fff;outline-offset:3px}
.mnt-wag__btn--ghost{background:transparent;color:#fff;text-shadow:none;border:1px solid #777267;margin-top:10px}
.mnt-wag [data-wag-pane][hidden]{display:none!important}
@media(min-width:640px){.mnt-wag{align-items:center}.mnt-wag__dialog{width:min(480px,calc(100vw - 32px));border-radius:22px;padding:28px 26px}}
@media(max-width:639px){
.mnt-wag__dialog{max-height:96vh;max-height:96dvh;padding:14px 14px calc(12px + env(safe-area-inset-bottom));border-radius:18px 18px 0 0}
.mnt-wag__x{top:4px;right:4px;width:44px;height:44px;font-size:26px}
.mnt-wag__icon{display:none}
.mnt-wag h2{margin:0 44px 4px 0;font-size:1.08rem;line-height:1.22}
.mnt-wag__lead{margin:0 0 8px;font-size:.8rem;line-height:1.35}
.mnt-wag fieldset{margin:0 0 8px}
.mnt-wag legend{margin:0 0 5px;font-size:.68rem}
.mnt-wag__chips{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.mnt-wag__chip span{min-height:40px;padding:0 10px;border-radius:12px;font-size:.78rem;line-height:1.15;justify-content:center;text-align:center}
.mnt-wag__field{margin:0 0 8px}
.mnt-wag__field>span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.mnt-wag__field input,.mnt-wag__field select{min-height:44px;border-radius:10px}
.mnt-wag__row{grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:8px}
.mnt-wag__field select{padding:0 4px 0 8px;font-size:15px}
.mnt-wag__field input[data-wag="phone"]{padding:0 10px}
.mnt-wag__row .mnt-wag__field{margin:0 0 8px}
.mnt-wag .resf-privacy-notice{margin:0 0 8px;font-size:.7rem;line-height:1.3}
.mnt-wag__msg{margin:0 0 8px;font-size:.82rem}
.mnt-wag__btn{min-height:48px}
}
@media(prefers-reduced-motion:no-preference){.mnt-wag__dialog{animation:mnt-wag-in .18s ease-out}@keyframes mnt-wag-in{from{transform:translateY(16px);opacity:0}to{transform:none;opacity:1}}}
`;

  const FALLBACK_COUNTRIES = {
    iso: [["BR", "🇧🇷 Brasil (+55)"], ["OTHER", "🌐 Número internacional"], ["US", "🇺🇸 Estados Unidos (+1)"], ["PT", "🇵🇹 Portugal (+351)"]],
    dial: [["+55", "Brasil (+55)"], ["+1", "EUA/Canadá (+1)"], ["+351", "Portugal (+351)"]]
  };
  function countryOptions() {
    const page = d.querySelector('[data-moretegra-lead-form] #mt-phone-country');
    if (page && page.options.length) return [...page.options].map((o) => [o.value, clean(o.textContent), o.defaultSelected]);
    const kind = engine()?.kind === "iso" ? "iso" : "dial";
    return FALLBACK_COUNTRIES[kind].map((o, i) => [o[0], o[1], i === 0]);
  }

  const ui = {root: null, form: null, dialog: null, bound: false};
  const state = {sending: false, confirmed: null, ctx: null, opener: null, inertSaved: [], keyHandler: null};

  function build() {
    if (ui.root) return;
    const style = d.createElement("style");
    style.id = "mnt-wag-style";
    style.textContent = CSS;
    d.head.append(style);
    const root = d.createElement("div");
    root.className = "mnt-wag";
    root.hidden = true;
    root.setAttribute("data-mnt-wa-modal", "");
    const chips = REASONS.map((r) => `<label class="mnt-wag__chip"><input type="radio" name="motivo" value="${r.key}" data-wag="reason"><span>${esc(r.label)}</span></label>`).join("");
    const countries = countryOptions().map(([v, t, sel]) => `<option value="${esc(v)}"${sel ? " selected" : ""}>${esc(t)}</option>`).join("");
    root.innerHTML = `
<div class="mnt-wag__backdrop" data-wag-close></div>
<div class="mnt-wag__dialog" role="dialog" aria-modal="true" aria-labelledby="mnt-wag-title" aria-describedby="mnt-wag-desc" tabindex="-1">
  <button type="button" class="mnt-wag__x" data-wag-close aria-label="Fechar">×</button>
  <div class="mnt-wag__icon" aria-hidden="true"><img src="${WHATSAPP_ICON}" alt="" width="26" height="26"></div>
  <h2 id="mnt-wag-title"></h2>
  <p class="mnt-wag__lead" id="mnt-wag-desc">Deixe seu contato para abrir o WhatsApp com a mensagem pronta.</p>
  <div data-wag-pane="form">
    <form novalidate data-wag-form autocomplete="on">
      <input type="hidden" name="tenant_id" value="313"><input type="hidden" name="form_id" value="46">
      <input type="hidden" name="texto-livre" value="">
      <fieldset><legend>O que você quer? *</legend><div class="mnt-wag__chips" role="radiogroup" aria-label="Motivo do contato">${chips}</div></fieldset>
      <label class="mnt-wag__field"><span>Nome *</span><input name="nome" type="text" autocomplete="name" maxlength="120" placeholder="Seu nome" required></label>
      <label class="mnt-wag__field"><span>E-mail *</span><input name="email" type="email" autocomplete="email" inputmode="email" maxlength="160" placeholder="seu@email.com" required></label>
      <div class="mnt-wag__row">
        <label class="mnt-wag__field"><span>País *</span><select name="pais" data-wag="country" autocomplete="country">${countries}</select></label>
        <label class="mnt-wag__field"><span>Telefone / WhatsApp *</span><input name="telefone_display" data-wag="phone" type="tel" inputmode="tel" autocomplete="tel-national" placeholder="(11) 99999-9999" required></label>
      </div>
      <div class="mnt-wag__hp" aria-hidden="true"><label>Website <input name="company_website" data-wag="honeypot" type="text" tabindex="-1" autocomplete="off"></label></div>
      <p class="mnt-wag__msg is-error" data-wag="error" role="alert" aria-live="assertive" hidden></p>
      <p class="mnt-wag__msg" data-wag="status" role="status" aria-live="polite" hidden></p>
      <button type="submit" class="mnt-wag__btn" data-wag="submit"><span data-submit-label>Continuar no WhatsApp</span></button>
    </form>
  </div>
  <div data-wag-pane="locked" hidden>
    <p class="mnt-wag__msg is-error" role="alert">Não conseguimos confirmar o recebimento dos seus dados. Para não duplicar seu cadastro, não vamos reenviar sozinhos. Por isso o WhatsApp não é aberto agora.</p>
    <button type="button" class="mnt-wag__btn mnt-wag__btn--ghost" data-wag-close>Fechar</button>
  </div>
  <div data-wag-pane="unavailable" hidden>
    <p class="mnt-wag__msg is-error" role="alert">Atendimento por WhatsApp indisponível nesta página no momento. Use o formulário da página para receber retorno.</p>
    <button type="button" class="mnt-wag__btn mnt-wag__btn--ghost" data-wag-close>Fechar</button>
  </div>
  <div data-wag-pane="done" hidden>
    <p class="mnt-wag__msg" data-wag="done-text" role="status">Cadastro confirmado. Toque para abrir o WhatsApp com a mensagem pronta.</p>
    <p class="mnt-wag__msg is-error" data-wag="done-error" role="alert" hidden></p>
    <button type="button" class="mnt-wag__btn" data-wag="reopen">Abrir WhatsApp</button>
  </div>
</div>`;
    d.body.append(root);
    ui.root = root;
    ui.dialog = root.querySelector(".mnt-wag__dialog");
    ui.form = root.querySelector("[data-wag-form]");
    ui.form.setAttribute("data-clarity-mask", "true");
    root.addEventListener("click", (e) => {
      if (e.target instanceof Element && e.target.closest("[data-wag-close]")) close();
    });
    root.querySelector('[data-wag="reopen"]').addEventListener("click", () => openWhatsapp(true));
    ui.form.addEventListener("change", (e) => {
      if (e.target instanceof Element && e.target.matches('[data-wag="reason"]')) syncReason();
    });
  }

  function pane(name) {
    ui.root.querySelectorAll("[data-wag-pane]").forEach((p) => { p.hidden = p.dataset.wagPane !== name; });
    ui.root.querySelector("#mnt-wag-desc").hidden = name !== "form";
  }
  function selectedReason() {
    const v = ui.form.querySelector('[data-wag="reason"]:checked')?.value;
    return REASONS.find((r) => r.key === v) || null;
  }
  // O campo "texto-livre" do pipeline recebe "motivo | origem"; composeLeadContext antepõe o empreendimento.
  function syncReason() {
    const r = selectedReason();
    ui.form.elements["texto-livre"].value = r && state.ctx ? `${r.crm} | ${state.ctx.origin}` : "";
  }
  function applyContext(ctx) {
    const f = ui.form;
    f.dataset.formId = ctx.formId;
    f.dataset.resfRegion = ctx.formId === "47" ? "RJ" : "SP";
    f.elements.form_id.value = ctx.formId;
    if (ctx.project) { f.dataset.selectedProject = ctx.project; delete f.dataset.regionContext; }
    else { delete f.dataset.selectedProject; if (ctx.region) f.dataset.regionContext = ctx.region; else delete f.dataset.regionContext; }
    const rj = ctx.formId === "47";
    const base = rj ? "Fale com a central de atendimento RJ" : "Fale com um especialista da Tegra Vendas";
    ui.root.querySelector("#mnt-wag-title").textContent = ctx.project ? `${base} sobre ${ctx.project} direto no WhatsApp` : `${base} direto no WhatsApp`;
    syncReason();
  }
  function setMsg(name, text) {
    const n = ui.form.querySelector(`[data-wag="${name}"]`);
    if (n) { n.textContent = text || ""; n.hidden = !text; }
  }

  function bindOnce() {
    if (ui.bound) return true;
    const e = engine();
    if (!e || typeof e.bind !== "function") return false;
    e.bind(ui.form, {
      isModal: true,
      onInvalid() {
        const bad = ui.form.querySelector('[data-wag="reason"]:checked') ? ui.form.querySelector('[aria-invalid="true"]') : ui.form.querySelector('[data-wag="reason"]');
        bad?.focus();
      },
      onBusy(busy) { state.sending = !!busy; ui.dialog.setAttribute("aria-busy", String(!!busy)); },
      afterConfirmed(sent) { onConfirmed(sent); }
    });
    ui.bound = true;
    return true;
  }

  // ---- abertura e fechamento ------------------------------------------------------------------------------
  function trapKeys(e) {
    if (e.key === "Escape") { e.preventDefault(); close(); return; }
    if (e.key !== "Tab") return;
    const items = [...ui.dialog.querySelectorAll('button,input:not([type="hidden"]):not([tabindex="-1"]),select,a[href]')].filter((n) => !n.disabled && n.getClientRects().length > 0);
    if (!items.length) { e.preventDefault(); ui.dialog.focus(); return; }
    const first = items[0], last = items[items.length - 1];
    if (e.shiftKey && (d.activeElement === first || d.activeElement === ui.dialog)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && d.activeElement === last) { e.preventDefault(); first.focus(); }
  }
  function lockBackground() {
    state.inertSaved = [];
    [...d.body.children].forEach((n) => {
      if (n === ui.root) return;
      state.inertSaved.push([n, n.inert]);
      n.inert = true;
    });
    d.documentElement.style.overflow = "hidden";
    d.documentElement.classList.add("mnt-wag-open");
  }
  function unlockBackground() {
    state.inertSaved.forEach(([n, was]) => { n.inert = was; });
    state.inertSaved = [];
    d.documentElement.style.overflow = "";
    d.documentElement.classList.remove("mnt-wag-open");
  }

  function open(trigger) {
    if (!(trigger instanceof Element)) return;
    build();
    if (!ui.root.hidden) return;
    const ctx = resolve(trigger);
    state.ctx = ctx;
    state.opener = trigger;
    const ready = bindOnce();
    applyContext(ctx);
    let first;
    if (state.confirmed) { pane("done"); first = ui.root.querySelector('[data-wag="reopen"]'); }
    else if (!ready || !ctx.number) { pane("unavailable"); first = ui.root.querySelector('[data-wag-pane="unavailable"] button'); }
    else if (engine().locked()) { pane("locked"); first = ui.root.querySelector('[data-wag-pane="locked"] button'); }
    else {
      pane("form");
      setMsg("error", ""); setMsg("status", "");
      first = ui.form.querySelector('[data-wag="reason"]:checked') || ui.form.querySelector('[data-wag="reason"]');
    }
    ui.root.hidden = false;
    lockBackground();
    state.keyHandler = trapKeys;
    d.addEventListener("keydown", state.keyHandler, true);
    (first || ui.dialog).focus();
  }

  function close() {
    if (!ui.root || ui.root.hidden || state.sending) return;
    if (state.confirmed) { finish(); return; }
    ui.root.hidden = true;
    d.removeEventListener("keydown", state.keyHandler, true);
    unlockBackground();
    const o = state.opener;
    state.opener = null;
    if (o && o.isConnected && typeof o.focus === "function") o.focus({preventScroll: true});
  }

  // ---- após o ACK válido: navegação real para /obrigado/ e abertura do WhatsApp lá -------------------------
  // Contexto temporário mínimo, separado do marcador de mensuração (mnt.lead.pending.v2): só destino + texto final.
  // Fica em sessionStorage (nunca em dataLayer, URL, localStorage ou parâmetros internos), expira em 10 min e é descartado.
  const HANDOFF_KEY = "mnt.wa.handoff.v1";
  const HANDOFF_TTL = 10 * 60 * 1000;
  const THANK_DEADLINE_MS = 2000;
  function readHandoff() {
    try {
      const h = JSON.parse(w.sessionStorage.getItem(HANDOFF_KEY) || "null");
      if (!h || h.v !== 1 || !/^https:\/\/wa\.me\/\d{10,15}\?text=/.test(h.url || "") || Date.now() - Number(h.at) > HANDOFF_TTL || Date.now() < Number(h.at) - 1000) { dropHandoff(); return null; }
      return h;
    } catch (_) { return null; }
  }
  function dropHandoff() { try { w.sessionStorage.removeItem(HANDOFF_KEY); } catch (_) {} }
  function writeHandoff(url) {
    // "m" liga o contexto ao marcador deste mesmo cadastro (só um número, sem PII): outro lead não herda o WhatsApp.
    try {
      const mk = JSON.parse(w.sessionStorage.getItem("mnt.lead.pending.v2") || "null");
      w.sessionStorage.setItem(HANDOFF_KEY, JSON.stringify({v: 1, at: Date.now(), m: Number(mk && mk.submitted_at) || 0, url, tried: false}));
      return !!readHandoff();
    }
    catch (_) { return false; }
  }
  function onConfirmed(sent) {
    const reason = selectedReason() || REASONS[0];
    const text = composeMessage(clean(sent && sent.nome), state.ctx, reason);
    const url = `https://wa.me/${state.ctx.number}?text=${encodeURIComponent(text)}`;
    state.confirmed = {url};
    if (writeHandoff(url)) { w.location.assign(THANK_YOU); return; }
    // Armazenamento indisponível após o ACK: recuperação sem novo cadastro (nenhum POST adicional).
    pane("done");
    const err = ui.root.querySelector('[data-wag="done-error"]');
    err.textContent = "Cadastro confirmado. Toque em Abrir WhatsApp para continuar.";
    err.hidden = false;
    ui.root.querySelector('[data-wag="reopen"]').focus();
  }
  function finish() { w.location.assign(THANK_YOU); }
  function openWhatsapp(fromGesture) {
    if (!state.confirmed) return;
    // Gesto do usuário: abre o WhatsApp e segue para /obrigado/ (o contexto, se existir, já foi tentado ali).
    let win = null;
    try { win = w.open(state.confirmed.url, "_blank"); } catch (_) {}
    if (win) { try { win.opener = null; } catch (_) {} }
    dropHandoff();
    finish();
  }

  // ---- /obrigado/: abre o WhatsApp uma única vez, sem bloquear a mensuração -----------------------------------
  function thankYouFlow() {
    if (w.location.pathname.replace(/\/+$/, "") !== "/obrigado") return;
    const L2 = w.__mntWaGateLoader || {};
    const h0 = readHandoff();
    if (!h0) return;
    const started = Date.now();
    const alreadyTried = !!h0.tried;
    // Marca a tentativa ANTES de qualquer abertura: recarregar/voltar nunca repete a autoabertura.
    try { w.sessionStorage.setItem(HANDOFF_KEY, JSON.stringify({...h0, tried: true})); } catch (_) {}
    const autoOk = !alreadyTried && L2.fresh === true && h0.m > 0 && h0.m === L2.markerAt;
    const host = () => d.querySelector("[data-moretegra-thank-you]") || d.body;
    const box = d.createElement("div");
    box.setAttribute("data-mnt-wa-handoff", "");
    box.setAttribute("role", "status");
    box.style.cssText = "margin:16px auto;max-width:520px;padding:14px 16px;border-radius:14px;background:#171813;color:#fff;font:600 1rem/1.4 system-ui,sans-serif;text-align:center";
    const msg = d.createElement("p");
    msg.style.margin = "0 0 10px";
    const btn = d.createElement("button");
    btn.type = "button";
    btn.textContent = "Abrir WhatsApp";
    btn.style.cssText = "min-height:48px;padding:0 22px;border:0;border-radius:999px;background:#EBB92E;color:#171813;font:800 1rem system-ui,sans-serif;cursor:pointer";
    btn.hidden = true;
    box.append(msg, btn);
    const mount = () => { const h = host(); h.insertBefore(box, h.firstChild); };
    mount();
    // O botão não faz POST, não dispara conversão e não conta como mensagem enviada.
    btn.addEventListener("click", () => {
      const h = readHandoff();
      if (!h) { msg.textContent = "O link expirou. Use o formulário da página para falar com um especialista."; btn.hidden = true; return; }
      let win = null;
      try { win = w.open(h.url, "_blank"); } catch (_) {}
      if (win) { try { win.opener = null; } catch (_) {} dropHandoff(); btn.hidden = true; msg.textContent = "Abrimos o WhatsApp em outra aba."; return; }
      // Nem com o toque o navegador deixou abrir outra aba: segue na mesma aba (navegação não é bloqueada).
      btn.hidden = true; msg.textContent = "Abrindo o WhatsApp."; w.location.assign(h.url);
    });
    const showButton = (text) => { msg.textContent = text; btn.hidden = false; };
    // Voltou do WhatsApp pelo histórico e a página veio do cache (bfcache): o fluxo não roda de novo; só devolve o botão.
    w.addEventListener("pageshow", (e) => {
      if (e.persisted && readHandoff()) showButton("Solicitação recebida. Toque para abrir o WhatsApp.");
    });
    if (!autoOk) { showButton("Solicitação recebida. Toque para abrir o WhatsApp."); return; }
    msg.textContent = "Solicitação recebida. Estamos abrindo o WhatsApp.";
    let done = false;
    // Sair da página só depois que a mensuração rodou: o marcador mnt.lead.pending.v2 é consumido pelo
    // thank-you-measurement quando o fragmento da página chega; depois disso as tags precisam esvaziar a fila.
    // Tetos: 4 s esperando o marcador e 1,5 s esperando as tags, para nunca prender o visitante.
    const MEASURE_CAP_MS = 4000;
    const leave = (url, drained) => {
      let gone = false;
      const go = () => { if (gone) return; gone = true; w.location.assign(url); };
      const settle = () => {
        const dl = w.dataLayer;
        if (drained || !Array.isArray(dl)) { go(); return; }
        w.setTimeout(go, 1500);
        try { dl.push({event: "mnt_wa_gate_flush", eventCallback: go, eventTimeout: 1500}); } catch (_) { go(); }
      };
      const t0 = Date.now();
      const iv = w.setInterval(() => {
        let pending = false;
        try { pending = w.sessionStorage.getItem("mnt.lead.pending.v2") !== null; } catch (_) {}
        if (!pending || Date.now() - t0 >= MEASURE_CAP_MS) { w.clearInterval(iv); settle(); }
      }, 100);
    };
    const attempt = (drained) => {
      if (done) return; done = true;
      const h = readHandoff();
      if (!h) return;
      let win = null;
      try { win = w.open(h.url, "_blank"); } catch (_) {}
      if (win) { try { win.opener = null; } catch (_) {} dropHandoff(); msg.textContent = "Solicitação recebida. Abrimos o WhatsApp em outra aba."; return; }
      // Esta página acabou de carregar e não recebeu toque do visitante: Chrome e Safari bloqueiam window.open aqui.
      // A mesma aba segue para o WhatsApp (navegação não é bloqueada), mas só depois da mensuração (leave).
      // A tentativa já está marcada em "tried": voltar para /obrigado/ não repete a abertura e mostra o botão
      // (o contexto segue valendo até expirar, em 10 min).
      msg.textContent = "Solicitação recebida. Abrindo o WhatsApp.";
      leave(h.url, drained === true);
    };
    // Sinal de conclusão das tags, quando disponível: um evento interno sem dados é empurrado depois do mnt_lead_success;
    // o GTM chama eventCallback quando termina de processar a fila. Sem GTM/consentimento/falha: vale o teto de 2 s.
    const budget = () => Math.max(0, THANK_DEADLINE_MS - (Date.now() - started));
    w.setTimeout(() => attempt(false), budget());
    let ticks = 0;
    const poll = w.setInterval(() => {
      ticks += 1;
      const dl = w.dataLayer;
      const pushed = Array.isArray(dl) && dl.some((e) => e && e.event === "mnt_lead_success");
      if (pushed) {
        w.clearInterval(poll);
        try { dl.push({event: "mnt_wa_gate_flush", eventCallback: () => attempt(true), eventTimeout: Math.max(1, budget())}); } catch (_) { attempt(false); }
      } else if (ticks >= 8) {
        // Sem mnt_lead_success (consentimento recusado, sem GTM, sem marcador): não há o que esperar.
        w.clearInterval(poll);
        attempt(false);
      }
    }, 100);
  }

  w.MNTWAGate = Object.freeze({version: 1, open, ready: true});
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", thankYouFlow, {once: true}); else thankYouFlow();
  const now = Date.now();
  const pending = (L.queue || []).filter((q) => now - q.t < 3000).pop();
  L.queue = [];
  if (pending) open(pending.a);
})();
