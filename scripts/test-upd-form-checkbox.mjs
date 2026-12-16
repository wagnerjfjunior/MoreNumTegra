// Checkbox de aceite especifico (e-mail/telefone em hash -> Google e Meta) no formulario. Sem rede, sem navegador.
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const code = fs.readFileSync(new URL("../src-greenn/preview/consent-v3.js", import.meta.url), "utf8");
const KEY = "mnt.consent.v3", TTL = 365 * 86400000;
let total = 0;
const check = (name, fn) => { fn(); total++; };

function el(tag) {
  const o = {
    tagName: tag, children: [], style: { cssText: "" }, attrs: {}, listeners: {}, hidden: false, disabled: false, checked: false, textContent: "",
    setAttribute(k, v) { this.attrs[k] = v; }, appendChild(c) { this.children.push(c); return c; },
    addEventListener(n, cb) { (this.listeners[n] = this.listeners[n] || []).push(cb); },
    fire(n) { (this.listeners[n] || []).forEach((cb) => cb({ type: n })); },
    dispatchEvent(e) { this.fire(e.type); return true; },
    insertBefore(n, ref) { const i = this.children.indexOf(ref); this.children.splice(i < 0 ? this.children.length : i, 0, n); return n; }
  };
  return o;
}

function env(record = null) {
  const store = new Map();
  if (record) store.set(KEY, JSON.stringify(record));
  const docL = {}, winL = {};
  const parent = el("div"), button = el("button"); parent.children.push(button); button.parentNode = parent;
  parent.insertBefore = function (n, ref) { n.parentNode = parent; const i = this.children.indexOf(ref); this.children.splice(i < 0 ? this.children.length : i, 0, n); return n; };
  const doc = {
    readyState: "loading", cookieWrites: [], set cookie(v) { this.cookieWrites.push(String(v)); }, get cookie() { return "_ga=1; _fbp=fb.1.1.1"; }, head: { appendChild() {} },
    createElement: (t) => { const e = el(t); e.async = false; e.src = ""; return e; },
    createTextNode: (t) => ({ text: t }),
    querySelectorAll: () => [], querySelector: () => null,
    addEventListener: (n, cb) => { (docL[n] = docL[n] || []).push(cb); },
    dispatchEvent: (e) => { (docL[e.type] || []).forEach((cb) => cb(e)); return true; }
  };
  const win = {
    dataLayer: [], crypto: globalThis.crypto, TextEncoder, URL, reloads: 0, location: { hostname: "www.moretegra.com.br", protocol: "https:", pathname: "/", reload() { win.reloads++; } },
    localStorage: { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, v), removeItem: (k) => store.delete(k) },
    sessionStorage: { getItem: () => null, setItem() {}, removeItem() {} },
    addEventListener: (n, cb) => { winL[n] = cb; }, setTimeout, clearTimeout
  };
  Object.assign(win, { document: doc, Event: class { constructor(t) { this.type = t; } }, Date, console, Uint8Array, Promise, Object, JSON, Math, Number, String, Array, Error });
  win.window = win; // o nucleo UPD se publica em globalThis: o objeto de teste precisa ser o proprio global
  vm.createContext(win);
  vm.runInContext(code, win);
  return { win, doc, store, parent, button, form: el("form"), winL };
}
const rec = (extra = {}) => { const t = Date.now() - 1000; return { version: 3, analytics: true, marketing: true, upd: false, updNotice: 2, savedAt: t, expiresAt: t + TTL, ...extra }; };
const collect = (n) => (n && n.text ? n.text : "") + (n && n.textContent ? n.textContent : "") + ((n && n.children) || []).map(collect).join(" ");
const attach = (e) => e.win.MNTUPD.attach(e.form, e.button);
const stored = (e) => JSON.parse(e.store.get(KEY));

check("o modulo UPD carrega no ambiente de teste", () => { const e = env(rec()); assert.equal(typeof e.win.MNTUPD.attach, "function"); });

check("checkbox nasce desmarcado, com id e rotulo que citam e-mail, telefone, Google e Meta (sem nome)", () => {
  const e = env(rec()); const box = attach(e);
  assert.equal(box.type, "checkbox"); assert.equal(box.id, "mnt-upd-consent"); assert.equal(box.checked, false); assert.equal(box.disabled, false);
  const text = collect(e.parent);
  assert.match(text, /e-mail e telefone, protegidos \(hash\), com o Google e a Meta/);
  assert.doesNotMatch(text, /nome/i);
  assert.match(text, /Recusar não impede o atendimento/);
});

check("o checkbox e o banner apontam para a politica de privacidade", () => {
  const e = env(rec()); attach(e);
  const hrefs = []; (function w(n) { if (n && n.href) hrefs.push(n.href); ((n && n.children) || []).forEach(w); })(e.parent);
  assert(hrefs.includes("/politicadeprivacidade/"));
  assert.match(code, /<a href="\/politicadeprivacidade\/">Política de Privacidade<\/a>/);
});

check("desmarcar o checkbox nao recarrega a pagina nem apaga cookies; revogar analytics continua recarregando", () => {
  const e = env(rec({ upd: true })); const box = attach(e);
  box.checked = false; box.fire("change");
  assert.equal(e.win.reloads, 0); assert.equal(e.doc.cookieWrites.length, 0);
  assert.equal(stored(e).upd, false);
  const f = env(rec({ upd: true })); f.win.MNTConsent.save(true, false, false);
  assert.equal(f.win.reloads, 1); assert(f.doc.cookieWrites.length > 0);
});

check("sem analytics e publicidade o checkbox fica desabilitado e nao grava nada", () => {
  for (const r of [null, rec({ marketing: false }), rec({ analytics: false })]) {
    const e = env(r); const box = attach(e);
    assert.equal(box.disabled, true); assert.equal(box.checked, false);
    box.checked = true; box.fire("change");
    assert.equal(box.checked, false);
    assert.equal(e.win.MNTConsent.allowed("upd"), false);
  }
});

check("marcar grava o mesmo registro do banner (upd verdadeiro, aviso 2) e libera o UPD", () => {
  const e = env(rec()); const box = attach(e);
  box.checked = true; box.fire("change");
  assert.equal(stored(e).upd, true); assert.equal(stored(e).updNotice, 2);
  assert.equal(e.win.MNTConsent.allowed("upd"), true); assert.equal(e.win.MNTUPD.allowed(), true); assert.equal(box.checked, true);
});

check("desmarcar revoga o aceite sem tocar em analytics e publicidade", () => {
  const e = env(rec({ upd: true })); const box = attach(e);
  assert.equal(box.checked, true);
  box.checked = false; box.fire("change");
  assert.equal(stored(e).upd, false); assert.equal(stored(e).analytics, true); assert.equal(stored(e).marketing, true);
  assert.equal(e.win.MNTUPD.allowed(), false);
});

check("aceite dado sob o aviso antigo (so Google) nao aparece marcado", () => {
  const e = env(rec({ upd: true, updNotice: 1 })); const box = attach(e);
  assert.equal(box.checked, false); assert.equal(e.win.MNTUPD.allowed(), false);
});

check("revogar pelo banner desmarca o checkbox do formulario", () => {
  const e = env(rec({ upd: true })); const box = attach(e);
  e.win.MNTConsent.save(true, true, false);
  assert.equal(box.checked, false);
  e.win.MNTConsent.save(false, false, false);
  assert.equal(box.disabled, true);
});

check("Aceitar todos nao concede o aceite de e-mail e telefone", () => {
  const src = fs.readFileSync(new URL("../src-greenn/preview/consent-v3.js", import.meta.url), "utf8");
  assert.match(src, /data-mnt-v3-accept\]"\)\.addEventListener\("click",function\(\)\{save\(true,true,false\);\}\)/);
  assert.doesNotMatch(src, /save\(true,true,true\)/);
});

check("o formulario das duas versoes de runtime conecta o envio a Meta apos o ACK", () => {
  for (const f of ["runtime.js", "runtime-resf-phone-v1.js"]) {
    const s = fs.readFileSync(new URL("../src-greenn/preview/" + f, import.meta.url), "utf8");
    assert.match(s, /updAccepted && window\.MNTGW\) await window\.MNTGW\.stage\(\{ack:true,email:sentForm\.email,phone:sentForm\.telefone,consentAtSubmit:true\}\)/, f);
    assert(s.indexOf("MNTGW.stage") > s.indexOf("MNTUPD.stage"), f);
  }
});

console.log("PASS upd-form-checkbox: " + total + " cases.");
process.exit(0);
