// Testes do cliente do gateway (src-greenn/preview/gateway-meta.js). Sem rede, sem navegador: ambiente simulado.
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import crypto from "node:crypto";

const code = fs.readFileSync(new URL("../src-greenn/preview/gateway-meta.js", import.meta.url), "utf8");
const HOST = "www.moretegra.com.br";
const sha = (s) => crypto.createHash("sha256").update(s).digest("hex");
let total = 0;
async function check(name, fn) { await fn(); total++; }

// Relogio e agendador falsos: o cliente espera o _fbp com setTimeout; aqui o tempo avanca sob controle.
function clock() {
  let now = Date.now(), seq = 0;
  const q = [];
  return {
    now: () => now,
    setTimeout(fn, ms) { const id = ++seq; q.push({ id, at: now + ms, fn }); return id; },
    clearTimeout(id) { const i = q.findIndex((t) => t.id === id); if (i >= 0) q.splice(i, 1); },
    advance(ms) {
      const end = now + ms;
      for (;;) {
        q.sort((a, b) => a.at - b.at || a.id - b.id);
        if (!q.length || q[0].at > end) break;
        const t = q.shift(); now = t.at; t.fn();
      }
      now = end;
    },
    pending: () => q.length
  };
}

function env({ host = HOST, protocol = "https:", path = "/", search = "", consent = { analytics: true, marketing: true, upd: true }, dataset = {}, cookie = "", preDataLayer = [] } = {}) {
  const fetches = [], store = new Map(), listeners = {}, winListeners = {}, clk = clock();
  class FakeDate extends Date {
    constructor(...a) { if (a.length) super(...a); else super(clk.now()); }
    static now() { return clk.now(); }
  }
  const state = consent && { ...consent, savedAt: 1765890000000 };
  const sb = {
    console, Date: FakeDate, Promise, Uint8Array, TextEncoder, URLSearchParams, JSON, Number, Object, Array, String, Math,
    decodeURIComponent, setTimeout: clk.setTimeout, clearTimeout: clk.clearTimeout, crypto: globalThis.crypto,
    dataLayer: [...preDataLayer],
    location: { hostname: host, protocol, pathname: path, search, origin: protocol + "//" + host },
    sessionStorage: { getItem: (k) => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, String(v)), removeItem: (k) => store.delete(k) },
    fetch: (url, init) => { fetches.push({ url, init, body: JSON.parse(init.body) }); return Promise.resolve({ ok: true }); },
    addEventListener(type, fn) { (winListeners[type] = winListeners[type] || []).push(fn); },
    document: {
      readyState: "complete", visibilityState: "visible", cookie, documentElement: { dataset },
      addEventListener(type, fn) { (listeners[type] = listeners[type] || []).push(fn); }
    },
    MNTConsent: {
      allowed: (k) => !!(state && state[k] === true),
      get: () => (state ? { ...state } : null),
      signals: () => ({ ad_user_data: state && state.marketing ? "granted" : "denied" })
    }
  };
  sb.window = sb;
  vm.createContext(sb);
  vm.runInContext(code, sb);
  const fire = (type) => (listeners[type] || []).forEach((fn) => fn({}));
  const fireWin = (type) => (winListeners[type] || []).forEach((fn) => fn({}));
  return { sb, fetches, store, state, listeners, clk, fire, fireWin, settle: () => clk.advance(2000), events: () => fetches.map((f) => f.body.event_name) };
}
const tick = () => new Promise((r) => setTimeout(r, 30));
const UUID = "3f1c2b7a-9d44-4e0a-8f6b-1a2b3c4d5e6f";

await check("sem consentimento de marketing nada e enviado nem publicado", async () => {
  for (const consent of [null, { analytics: true, marketing: false }, { analytics: false, marketing: false }]) {
    const e = env({ consent });
    e.sb.dataLayer.push({ event: "mnt_intent", contact_channel: "whatsapp", mnt_event_id: UUID });
    assert.equal(e.fetches.length, 0);
    assert.equal(e.sb.dataLayer.filter((x) => x.event === "mnt_gw_pageview").length, 0);
  }
});

await check("PageView: um envio, payload minimo, mesmo id no dataLayer, sem query string", async () => {
  const e = env({ path: "/regioes/vila-nova-conceicao/", search: "?fbclid=abc123&utm_source=x" });
  e.settle();
  assert.equal(e.fetches.length, 1);
  const f = e.fetches[0], b = f.body;
  assert.match(f.url, /^https:\/\/t\.moretegra\.com\.br\/v1\/browser-events\?k=pk_mnt_/);
  assert.equal(f.init.credentials, "omit");
  assert.equal(b.event_name, "PageView");
  assert.equal(b.project_key, "mnt");
  assert.equal(b.source_url, "https://www.moretegra.com.br/regioes/vila-nova-conceicao/");
  assert.deepEqual(b.consent, { marketing_granted: true, version: "v3", record_ref: "v3:1765890000000" });
  assert.match(b.fbc, /^fb\.1\.\d{13}\.abc123$/);
  assert.equal(b.em, undefined); assert.equal(b.ph, undefined);
  const dl = e.sb.dataLayer.find((x) => x.event === "mnt_gw_pageview");
  assert.equal(dl.mnt_gw_event_id, b.event_id);
  assert.doesNotMatch(JSON.stringify(b), /utm_source|fbclid|\?/);
});

await check("cookies _fbp e _fbc validos sao usados; invalidos sao ignorados", async () => {
  const ok = env({ cookie: "a=1; _fbp=fb.1.1765890000000.123456789; _fbc=fb.1.1765890000000.AbC_d-9" });
  assert.equal(ok.fetches[0].body.fbp, "fb.1.1765890000000.123456789");
  assert.equal(ok.fetches[0].body.fbc, "fb.1.1765890000000.AbC_d-9");
  const bad = env({ cookie: "_fbp=lixo; _fbc=<script>" });
  bad.settle();
  assert.equal(bad.fetches[0].body.fbp, undefined); assert.equal(bad.fetches[0].body.fbc, undefined);
});

await check("ViewContent so em pagina de empreendimento", async () => {
  const a = env(); a.settle();
  assert.deepEqual(a.events(), ["PageView"]);
  const b = env({ dataset: { mntProductIdentity: "moretegra_portfolio" } }); b.settle();
  assert.deepEqual(b.events(), ["PageView"]);
  const e = env({ dataset: { mntPageIdentity: "aria_higienopolis_project", mntProductIdentity: "aria_higienopolis" } });
  e.settle();
  assert.deepEqual(e.events(), ["PageView", "ViewContent"]);
  assert.equal(e.fetches[1].body.properties.development, "aria_higienopolis");
  assert.equal(e.fetches[1].body.properties.page_identity, "aria_higienopolis_project");
  assert.equal(e.sb.dataLayer.filter((x) => x.event === "mnt_gw_viewcontent").length, 1);
});

await check("rotulos fora do padrao nao viram propriedade", async () => {
  const e = env({ dataset: { mntPageIdentity: "<img onerror=x>", mntProductIdentity: "a@b.com" } });
  e.settle();
  assert.deepEqual(e.fetches[0].body.properties, {});
});

await check("Contact: so WhatsApp, usa o mnt_event_id, nao duplica", async () => {
  const e = env();
  e.sb.dataLayer.push({ event: "mnt_intent", contact_channel: "form", mnt_event_id: UUID });
  assert.equal(e.events().includes("Contact"), false);
  e.sb.dataLayer.push({ event: "mnt_intent", contact_channel: "whatsapp", mnt_event_id: UUID });
  e.sb.dataLayer.push({ event: "mnt_intent", contact_channel: "whatsapp", mnt_event_id: UUID });
  const contacts = e.fetches.filter((f) => f.body.event_name === "Contact");
  assert.equal(contacts.length, 1);
  assert.equal(contacts[0].body.event_id, UUID);
  e.sb.dataLayer.push({ event: "mnt_intent", contact_channel: "whatsapp", mnt_event_id: "curto" });
  assert.equal(e.fetches.filter((f) => f.body.event_name === "Contact").length, 1);
});

await check("normalizacao e hash: e-mail minusculo/trim, telefone so digitos com pais; formato Meta", async () => {
  const e = env();
  const ok = await e.sb.MNTGW.stage({ ack: true, consentAtSubmit: true, email: "  Joao.Silva@Gmail.COM ", phone: "+5511999998888" });
  assert.equal(ok, true);
  const o = JSON.parse(e.store.get("mnt.gw.lead.v1"));
  assert.equal(o.em, sha("joao.silva@gmail.com"));
  assert.equal(o.ph, sha("5511999998888"));
  assert.doesNotMatch(e.store.get("mnt.gw.lead.v1"), /@|5511999998888/);
});

await check("stage recusa sem ack, sem aceite no envio, sem upd, na pagina de obrigado ou com dados invalidos", async () => {
  const base = { ack: true, consentAtSubmit: true, email: "a@b.co", phone: "+5511999998888" };
  const e = env();
  for (const bad of [{ ack: false }, { consentAtSubmit: false }, { ack: undefined }, { email: "x", phone: "123" }]) {
    assert.equal(await e.sb.MNTGW.stage({ ...base, ...bad }), false); assert.equal(e.store.size, 0);
  }
  const noUpd = env({ consent: { analytics: true, marketing: true, upd: false } });
  assert.equal(await noUpd.sb.MNTGW.stage(base), false); assert.equal(noUpd.store.size, 0);
  const ty = env({ path: "/obrigado/" });
  assert.equal(await ty.sb.MNTGW.stage(base), false); assert.equal(ty.store.size, 0);
});

await check("Lead em /obrigado/: usa mnt_event_id, leva em/ph em hash uma unica vez e nao duplica no refresh", async () => {
  const form = env({ path: "/form/" });
  await form.sb.MNTGW.stage({ ack: true, consentAtSubmit: true, email: "maria@exemplo.com", phone: "+5521988887777" });
  const staged = form.store.get("mnt.gw.lead.v1");
  const e = env({ path: "/obrigado/" });
  e.store.set("mnt.gw.lead.v1", staged);
  e.sb.dataLayer.push({ event: "mnt_lead_success", mnt_event_id: UUID, contact_channel: "form" });
  const lead = e.fetches.find((f) => f.body.event_name === "Lead").body;
  assert.equal(lead.event_id, UUID);
  assert.equal(lead.em, sha("maria@exemplo.com")); assert.equal(lead.ph, sha("5521988887777"));
  assert.doesNotMatch(JSON.stringify(lead), /maria@|exemplo|988887777/);
  assert.equal(e.store.has("mnt.gw.lead.v1"), false);
  e.sb.dataLayer.push({ event: "mnt_lead_success", mnt_event_id: UUID });
  assert.equal(e.fetches.filter((f) => f.body.event_name === "Lead").length, 1);
});

await check("Lead sem aceite de UPD vai sem em/ph e apaga o que estava guardado", async () => {
  const e = env({ path: "/obrigado/", consent: { analytics: true, marketing: true, upd: false } });
  e.store.set("mnt.gw.lead.v1", JSON.stringify({ v: 1, iat: Date.now(), exp: Date.now() + 60000, em: sha("a@b.co") }));
  e.sb.dataLayer.push({ event: "mnt_lead_success", mnt_event_id: UUID });
  const lead = e.fetches.find((f) => f.body.event_name === "Lead").body;
  assert.equal(lead.em, undefined); assert.equal(lead.ph, undefined);
  assert.equal(e.store.has("mnt.gw.lead.v1"), false);
});

await check("dado guardado vencido ou adulterado nao e enviado", async () => {
  for (const raw of [
    JSON.stringify({ v: 1, iat: Date.now() - 120000, exp: Date.now() - 60000, em: sha("a@b.co") }),
    JSON.stringify({ v: 1, iat: Date.now(), exp: Date.now() + 60000, em: "a@b.co" }),
    "{nao-json"
  ]) {
    const e = env({ path: "/obrigado/" });
    e.store.set("mnt.gw.lead.v1", raw);
    e.sb.dataLayer.push({ event: "mnt_lead_success", mnt_event_id: UUID });
    const lead = e.fetches.find((f) => f.body.event_name === "Lead").body;
    assert.equal(lead.em, undefined); assert.equal(lead.ph, undefined);
  }
});

await check("lead empilhado antes do script carregar e tratado; fora de /obrigado/ nao ha Lead", async () => {
  const e = env({ path: "/obrigado/", preDataLayer: [{ event: "mnt_lead_success", mnt_event_id: UUID }] });
  assert.equal(e.fetches.filter((f) => f.body.event_name === "Lead").length, 1);
  const x = env({ path: "/lapa/" });
  x.sb.dataLayer.push({ event: "mnt_lead_success", mnt_event_id: UUID });
  assert.equal(x.fetches.filter((f) => f.body.event_name === "Lead").length, 0);
});

await check("revogacao de marketing depois do carregamento interrompe os envios", async () => {
  const e = env();
  e.state.marketing = false;
  e.sb.dataLayer.push({ event: "mnt_intent", contact_channel: "whatsapp", mnt_event_id: UUID });
  assert.equal(e.fetches.filter((f) => f.body.event_name === "Contact").length, 0);
});

await check("so executa em https e no host do site", async () => {
  for (const o of [{ host: "preview.vercel.app" }, { host: "www.morejardimdasperdizes.com.br" }, { protocol: "http:" }]) {
    const e = env(o);
    assert.equal(e.sb.MNTGW, undefined); assert.equal(e.fetches.length, 0);
  }
});

await check("falha de rede nunca quebra a pagina", async () => {
  const e = env();
  e.sb.fetch = () => { throw new Error("offline"); };
  e.sb.dataLayer.push({ event: "mnt_intent", contact_channel: "whatsapp", mnt_event_id: UUID });
  await tick();
});

// ---- MNT-EMQ-01: espera limitada do _fbp (PageView/ViewContent) ----
const FBP = "fb.1.1765890000000.987654321";
const PRODUCT = { mntPageIdentity: "aria_higienopolis_project", mntProductIdentity: "aria_higienopolis" };

await check("EMQ-01 cookies limpos: nada sai antes do Pixel; o push no dataLayer vem primeiro e _fbp criado depois vai no POST", async () => {
  const e = env({ dataset: PRODUCT });
  assert.equal(e.fetches.length, 0);
  assert.equal(e.sb.dataLayer.filter((x) => x.event === "mnt_gw_pageview").length, 1);
  assert.equal(e.sb.dataLayer.filter((x) => x.event === "mnt_gw_viewcontent").length, 1);
  e.clk.advance(300);
  assert.equal(e.fetches.length, 0);
  e.sb.document.cookie = "_fbp=" + FBP;
  e.clk.advance(100);
  assert.deepEqual(e.events(), ["PageView", "ViewContent"]);
  assert.ok(e.fetches.every((f) => f.body.fbp === FBP));
  assert.equal(e.clk.pending(), 0);
});

await check("EMQ-01 mesmo event_id entre dataLayer (Pixel) e POST, e occurred_at e o do momento do evento", async () => {
  const e = env({ dataset: PRODUCT });
  const t0 = new Date(e.clk.now()).toISOString();
  const pv = e.sb.dataLayer.find((x) => x.event === "mnt_gw_pageview").mnt_gw_event_id;
  const vc = e.sb.dataLayer.find((x) => x.event === "mnt_gw_viewcontent").mnt_gw_event_id;
  e.clk.advance(700);
  e.sb.document.cookie = "_fbp=" + FBP;
  e.clk.advance(100);
  const byName = Object.fromEntries(e.fetches.map((f) => [f.body.event_name, f.body]));
  assert.equal(byName.PageView.event_id, pv);
  assert.equal(byName.ViewContent.event_id, vc);
  assert.equal(byName.PageView.occurred_at, t0);
  assert.equal(byName.ViewContent.occurred_at, t0);
  assert.notEqual(byName.PageView.occurred_at, new Date(e.clk.now()).toISOString());
});

await check("EMQ-01 visitante recorrente (_fbp ja existe): envio imediato, sem espera", async () => {
  const e = env({ cookie: "_fbp=" + FBP, dataset: PRODUCT });
  assert.deepEqual(e.events(), ["PageView", "ViewContent"]);
  assert.ok(e.fetches.every((f) => f.body.fbp === FBP));
  assert.equal(e.clk.pending(), 0);
});

await check("EMQ-01 GTM lento / bloqueador: sem _fbp envia depois de 1,5 s sem fbp, uma vez so", async () => {
  const e = env({ dataset: PRODUCT });
  e.clk.advance(1400);
  assert.equal(e.fetches.length, 0);
  e.clk.advance(200);
  assert.deepEqual(e.events(), ["PageView", "ViewContent"]);
  assert.ok(e.fetches.every((f) => f.body.fbp === undefined));
  e.clk.advance(5000);
  assert.equal(e.fetches.length, 2);
  assert.equal(e.clk.pending(), 0);
});

await check("EMQ-01 _fbp que chega depois do prazo nao reenvia (sem duplicidade)", async () => {
  const e = env();
  e.settle();
  e.sb.document.cookie = "_fbp=" + FBP;
  e.settle();
  assert.equal(e.fetches.length, 1);
  assert.equal(e.fetches[0].body.fbp, undefined);
});

await check("EMQ-01 consentimento recusado: nada na fila, nada no dataLayer, nenhum timer", async () => {
  const e = env({ consent: { analytics: true, marketing: false }, dataset: PRODUCT });
  e.settle();
  assert.equal(e.fetches.length, 0);
  assert.equal(e.sb.dataLayer.length, 0);
  assert.equal(e.clk.pending(), 0);
});

await check("EMQ-01 revogacao durante a espera (sinal do gerenciador): fila descartada, nada e enviado", async () => {
  const e = env({ dataset: PRODUCT });
  e.clk.advance(300);
  e.state.marketing = false;
  e.fire("mnt:consent-changed");
  assert.equal(e.clk.pending(), 0);
  e.sb.document.cookie = "_fbp=" + FBP;
  e.settle();
  assert.equal(e.fetches.length, 0);
});

await check("EMQ-01 revogacao durante a espera sem evento: revalidada antes do envio, nada e enviado", async () => {
  const e = env({ dataset: PRODUCT });
  e.clk.advance(300);
  e.state.marketing = false;
  e.settle();
  assert.equal(e.fetches.length, 0);
});

await check("EMQ-01 saida da pagina (pagehide / aba oculta) envia na hora com o que houver; com revogacao nao envia", async () => {
  const a = env({ dataset: PRODUCT });
  a.clk.advance(200);
  a.fireWin("pagehide");
  assert.deepEqual(a.events(), ["PageView", "ViewContent"]);
  assert.ok(a.fetches.every((f) => f.init.keepalive === true && f.body.fbp === undefined));
  const b = env();
  b.sb.document.visibilityState = "hidden";
  b.fire("visibilitychange");
  assert.deepEqual(b.events(), ["PageView"]);
  const c = env();
  c.state.marketing = false;
  c.fireWin("pagehide");
  assert.equal(c.fetches.length, 0);
});

await check("EMQ-01 clique Meta legitimo: fbc vem do fbclid (fb.1.<ts>.<fbclid>) e o cookie _fbc, quando existe, prevalece", async () => {
  const a = env({ search: "?fbclid=IwAR_abc-123&utm_source=fb" });
  const t0 = a.clk.now();
  a.clk.advance(900);
  a.sb.document.cookie = "_fbp=" + FBP + "; _fbc=fb.1.1765890000000.PIXELFBC";
  a.clk.advance(100);
  assert.equal(a.fetches[0].body.fbc, "fb.1.1765890000000.PIXELFBC");
  const b = env({ search: "?fbclid=IwAR_abc-123&utm_source=fb" });
  const t1 = b.clk.now();
  b.settle();
  assert.equal(b.fetches[0].body.fbc, "fb.1." + t1 + ".IwAR_abc-123");
  assert.doesNotMatch(JSON.stringify(b.fetches[0].body), /utm_source|\?/);
});

await check("EMQ-01 sem PII nova: corpo de PageView so tem os campos conhecidos, sem em/ph", async () => {
  const e = env({ dataset: PRODUCT });
  e.sb.document.cookie = "_fbp=" + FBP;
  e.settle();
  const allowed = new Set(["schema_version", "project_key", "event_name", "event_id", "occurred_at", "source_url", "consent", "properties", "fbp", "fbc"]);
  for (const f of e.fetches) for (const k of Object.keys(f.body)) assert.ok(allowed.has(k), k);
});

await check("EMQ-01 Contact segue imediato e leva o _fbp ja existente", async () => {
  const e = env();
  e.sb.document.cookie = "_fbp=" + FBP;
  e.sb.dataLayer.push({ event: "mnt_intent", contact_channel: "whatsapp", mnt_event_id: UUID });
  const c = e.fetches.find((f) => f.body.event_name === "Contact");
  assert.equal(c.body.fbp, FBP);
});

console.log("PASS gateway-meta: " + total + " cases.");
process.exit(0);
