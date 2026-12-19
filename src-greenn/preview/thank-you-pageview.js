// MNT: measure the confirmation document separately from the validated lead.
// A page view never proves form delivery and never reads the lead marker.
(() => {
  "use strict";
  if (window.location.protocol !== "https:" ||
      window.location.hostname !== "www.moretegra.com.br" ||
      !/^\/obrigado\/?$/.test(window.location.pathname)) return;

  const BOUND = Symbol.for("mnt.thank-you.pageview.bound.v1");
  // Shared with measurement-core.js: at most one page view per document.
  const VIEWED = Symbol.for("mnt.lp.pv.v1");
  if (window[BOUND]) return;
  window[BOUND] = true;

  function emitPageView() {
    if (window[VIEWED] || !window.MNTConsent?.allowed("analytics")) return;
    const id = window.crypto?.randomUUID?.() ||
      `mnt-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,12)}`;
    window[VIEWED] = true;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "mnt_page_view",
      mnt_event_id: id,
      mnt_event_version: 1,
      page_identity: "moretegra_thank_you",
      product_identity: "moretegra_portfolio",
      route: "/obrigado",
      // Keep the existing generic page-view contract, not a lead assertion.
      funnel_stage: "discovery",
      placement: "document"
    });
  }

  document.addEventListener("mnt:consent-changed", emitPageView);
  emitPageView();
})();
