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

function env({ host = HOST, protocol = "https:", path = "/", search = "", consent = { analytics: true, marketing: true, upd: true }, dataset = {}, cookie = "", preDataLayer = [] } = {}) {
  const fetches = [], store = new Map(), listeners = {};
  const state = consent && { ...consent, savedAt: 1765890000000 };
  const sb = {
    console, Date, Promise, Uint8Array, TextEncoder, URLSearchParams, JSON, Number, Object, Array, String, Math,
    decodeURIComponent, setTimeout, clearTimeout, crypto: globalThis.crypto,
    dataLayer: [...preDataLayer],
    location: { hostname: host, protocol, pathname: path, search, origin: protocol + "//" + host },
    sessionStorage: { getItem: (k) => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, String(v)), removeItem: (k) => store.delete(k) },
    fetch: (url, init) => { fetches.push({ url, init, body: JSON.parse(init.body) }); return Promise.resolve({ ok: true }); },
    addEventListener() {},
    document: {
      readyState: "complete", cookie, documentElement: { dataset },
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
  return { sb, fetches, store, state, listeners, events: () => fetches.map((f) => f.body.event_name) };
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
  assert.equal(bad.fetches[0].body.fbp, undefined); assert.equal(bad.fetches[0].body.fbc, undefined);
});

await check("ViewContent so em pagina de empreendimento", async () => {
  assert.deepEqual(env().events(), ["PageView"]);
  assert.deepEqual(env({ dataset: { mntProductIdentity: "moretegra_portfolio" } }).events(), ["PageView"]);
  const e = env({ dataset: { mntPageIdentity: "aria_higienopolis_project", mntProductIdentity: "aria_higienopolis" } });
  assert.deepEqual(e.events(), ["PageView", "ViewContent"]);
  assert.equal(e.fetches[1].body.properties.development, "aria_higienopolis");
  assert.equal(e.fetches[1].body.properties.page_identity, "aria_higienopolis_project");
  assert.equal(e.sb.dataLayer.filter((x) => x.event === "mnt_gw_viewcontent").length, 1);
});

await check("rotulos fora do padrao nao viram propriedade", async () => {
  const e = env({ dataset: { mntPageIdentity: "<img onerror=x>", mntProductIdentity: "a@b.com" } });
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

console.log("PASS gateway-meta: " + total + " cases.");
process.exit(0);
