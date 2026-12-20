// Consentimento UPD centralizado no banner; formulário independente. Sem rede.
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
    fire(n) { (this.listeners[n] || []).forEach((cb) => cb.call(this, { type: n })); },
    focus() {},
    dispatchEvent(e) { this.fire(e.type); return true; },
    insertBefore(n, ref) { const i = this.children.indexOf(ref); this.children.splice(i < 0 ? this.children.length : i, 0, n); return n; }
  };
  return o;
}

function env(record = null, session = new Map()) {
  const store = new Map();
  if (record) store.set(KEY, JSON.stringify(record));
  const docL = {}, winL = {}, nodes = {};
  const parent = el("div"), button = el("button"); parent.children.push(button); button.parentNode = parent;
  parent.insertBefore = function (n, ref) { n.parentNode = parent; const i = this.children.indexOf(ref); this.children.splice(i < 0 ? this.children.length : i, 0, n); return n; };
  const doc = {
    readyState: "loading", body: el("body"), cookieWrites: [], set cookie(v) { this.cookieWrites.push(String(v)); }, get cookie() { return "_ga=1; _fbp=fb.1.1.1"; }, head: { appendChild() {} },
    createElement: (t) => {
      const e = el(t); e.async = false; e.src = "";
      if (t === "aside") {
        e.querySelector = selector => nodes[selector] ?? (nodes[selector] = el("input"));
      }
      return e;
    },
    createTextNode: (t) => ({ text: t }),
    querySelectorAll: () => [], querySelector: () => null,
    addEventListener: (n, cb) => { (docL[n] = docL[n] || []).push(cb); },
    dispatchEvent: (e) => { (docL[e.type] || []).forEach((cb) => cb(e)); return true; }
  };
  const win = {
    dataLayer: [], crypto: globalThis.crypto, TextEncoder, URL, reloads: 0, location: { hostname: "www.moretegra.com.br", protocol: "https:", pathname: "/", reload() { win.reloads++; } },
    localStorage: { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, v), removeItem: (k) => store.delete(k) },
    sessionStorage: { getItem: (k) => session.get(k) ?? null, setItem: (k,v) => session.set(k,v), removeItem: (k) => session.delete(k) },
    addEventListener: (n, cb) => { winL[n] = cb; }, setTimeout, clearTimeout
  };
  Object.assign(win, { document: doc, Event: class { constructor(t) { this.type = t; } }, Date, console, Uint8Array, Promise, Object, JSON, Math, Number, String, Array, Error });
  win.window = win; // o nucleo UPD se publica em globalThis: o objeto de teste precisa ser o proprio global
  vm.createContext(win);
  vm.runInContext(code, win);
  doc.dispatchEvent({ type: "DOMContentLoaded" });
  return { win, doc, store, parent, button, form: el("form"), winL, nodes };
}
const rec = (extra = {}) => { const t = Date.now() - 1000; return { version: 3, analytics: true, marketing: true, upd: false, updNotice: 2, savedAt: t, expiresAt: t + TTL, ...extra }; };
const collect = (n) => (n && n.text ? n.text : "") + (n && n.textContent ? n.textContent : "") + ((n && n.children) || []).map(collect).join(" ");
const attach = (e) => e.win.MNTUPD.attach(e.form, e.button);
const stored = (e) => JSON.parse(e.store.get(KEY));

const node = (e, name) => e.nodes["[data-mnt-"+name+"]"];
const click = (e, name) => node(e,name).fire("click");
const toggle = (e,name,value) => { const n=node(e,name); n.checked=value; n.fire("change"); };
const assertNoCheckbox = e => {
  attach(e);
  const descendants = n => [n, ...(n.children || []).flatMap(descendants)];
  assert(!descendants(e.parent).some(n => n.type === "checkbox"));
  assert.doesNotMatch(collect(e.parent), /Ao enviar|Autorizo, opcionalmente|Preferências de privacidade e cookies/);
  assert(descendants(e.parent).some(n => n.href === "/politicadeprivacidade/"));
};
check("o formulário funciona sem qualquer aceite de publicidade e sem checkbox comercial", () => {
  for (const r of [null,rec(),rec({upd:true}),rec({marketing:false}),rec({analytics:false,marketing:false})]) {
    const e=env(r); const before=e.store.get(KEY);
    assertNoCheckbox(e); assert.equal(e.store.get(KEY),before);
  }
});
check("primeira visita: nenhum aceite opcional pré-marcado", () => {
  const e=env(); assert.equal(node(e,"analytics").checked,false);
  assert.equal(node(e,"marketing").checked,false);
  assert.equal(node(e,"upd").checked,false); assert.equal(node(e,"upd").disabled,true);
  assert.equal(e.win.MNTUPD.allowed(),false);
});
check("Aceitar todos grava todas as autorizações e reabre com três opções marcadas", () => {
  const e=env(); click(e,"v3-accept");
  assert.equal(stored(e).analytics,true); assert.equal(stored(e).marketing,true);
  assert.equal(stored(e).upd,true); assert.equal(stored(e).updNotice,2);
  assert.equal(e.win.MNTUPD.allowed(),true);
  e.win.MNTConsent.open(); click(e,"v3-custom");
  for (const key of ["analytics","marketing","upd"]) assert.equal(node(e,key).checked,true);
  assert.equal(node(e,"upd").disabled,false);
  const restored=env(stored(e)); assert.equal(node(restored,"upd").checked,true);
});
check("Recusar todos grava a recusa sem bloquear o formulário", () => {
  const e=env(); click(e,"v3-reject");
  const p=stored(e); assert.equal(p.analytics,false); assert.equal(p.marketing,false); assert.equal(p.upd,false);
  assert.equal(e.win.MNTUPD.allowed(),false); assertNoCheckbox(e);
});
check("personalização permite análise e publicidade sem UPD", () => {
  const e=env(); toggle(e,"analytics",true); toggle(e,"marketing",true);
  assert.equal(node(e,"upd").disabled,false); assert.equal(node(e,"upd").checked,false);
  click(e,"v3-save"); assert.equal(stored(e).upd,false); assert.equal(e.win.MNTUPD.allowed(),false);
});
check("personalização exige análise e publicidade para UPD", () => {
  const e=env(); toggle(e,"analytics",true); toggle(e,"marketing",true); toggle(e,"upd",true);
  toggle(e,"marketing",false); assert.equal(node(e,"upd").disabled,true); assert.equal(node(e,"upd").checked,false);
  toggle(e,"marketing",true); assert.equal(node(e,"upd").disabled,false); assert.equal(node(e,"upd").checked,false);
  toggle(e,"upd",true); click(e,"v3-save"); assert.equal(e.win.MNTUPD.allowed(),true);
});
check("revogar apenas UPD preserva análise/publicidade, sem reload ou limpeza de cookies", () => {
  const e=env(rec({upd:true})); e.win.MNTConsent.open(); click(e,"v3-custom");
  toggle(e,"upd",false); click(e,"v3-save");
  assert.equal(stored(e).upd,false); assert.equal(stored(e).analytics,true); assert.equal(stored(e).marketing,true);
  assert.equal(e.win.reloads,0); assert.equal(e.doc.cookieWrites.length,0); assert.equal(e.win.MNTUPD.allowed(),false);
  e.win.MNTConsent.save(true,false,false);
  assert.equal(e.win.reloads,1); assert(e.doc.cookieWrites.length>0);
});
check("revogação UPD com falha de escrita preserva tombstone na sessão e não recarrega", () => {
  const session=new Map(), e=env(rec({upd:true}),session);
  const previous=stored(e);
  e.win.localStorage.setItem=()=>{throw Error("blocked");};
  e.win.localStorage.removeItem=()=>{throw Error("blocked");};
  e.win.MNTConsent.save(true,true,false);
  assert.equal(e.win.MNTUPD.allowed(),false); assert.equal(e.win.reloads,0);
  assert.equal(JSON.parse(session.get(KEY+".revoked")).upd,false);
  const next=env(previous,session);
  assert.equal(next.win.MNTUPD.allowed(),false); assert.equal(next.win.MNTConsent.allowed("analytics"),true);
});
check("consentimento anterior não é ampliado; aceite específico anterior Google+Meta permanece", () => {
  assert.equal(env(rec()).win.MNTUPD.allowed(),false);
  assert.equal(env(rec({upd:true,updNotice:1})).win.MNTUPD.allowed(),false);
  assert.equal(env(rec({upd:true})).win.MNTUPD.allowed(),true);
});
check("texto do banner explicita o aceite com Google e Meta e aponta para a política", () => {
  assert.match(code,/Ao aceitar todos, você também autoriza o compartilhamento do seu e-mail e telefone, quando fornecidos, de forma protegida e segura com o Google e a Meta/);
  assert.match(code, /<a href="\/politicadeprivacidade\/">Política de Privacidade<\/a>/);
  assert.doesNotMatch(code,/no formulário ou em Personalizar preferências/);
});

check("o formulario das duas versoes de runtime conecta o envio a Meta apos o ACK", () => {
  for (const f of ["runtime.js", "runtime-resf-phone-v1.js"]) {
    const s = fs.readFileSync(new URL("../src-greenn/preview/" + f, import.meta.url), "utf8");
    assert.match(s, /updAccepted && window\.MNTGW\) await window\.MNTGW\.stage\(\{ack:true,email:sentForm\.email,phone:sentForm\.telefone,consentAtSubmit:true\}\)/, f);
    assert(s.indexOf("MNTGW.stage") > s.indexOf("MNTUPD.stage"), f);
  }
});

check("todas as páginas comerciais atuais e futuras devem usar consentimento centralizado, sem checkbox UPD próprio", () => {
  const walk = dir => fs.readdirSync(dir,{withFileTypes:true}).flatMap(e => {
    const child = new URL(e.name+(e.isDirectory()?"/":""),dir);
    return e.isDirectory()?walk(child):e.name.endsWith(".html")?[child]:[];
  });
  const pages=walk(new URL("../src-greenn/",import.meta.url));
  let forms=0;
  for (const page of pages) {
    const html=fs.readFileSync(page,"utf8");
    if (!/<form\b[^>]*id=["']moretegra-lead-form["']/i.test(html)) continue;
    forms++;
    for (const match of html.matchAll(/<form\b[^>]*id=["']moretegra-lead-form["'][^>]*>[\s\S]*?<\/form>/gi)) {
      assert.doesNotMatch(match[0], /Nome, e-mail e telefone são (?:enviados|destinados)|não são enviados ao (?:Google )?Analytics|Em localhost, o formulário é apenas validado/i, page.pathname);
    }
    assert.match(html,/\/src-greenn\/preview\/consent-v3\.js/,page.pathname);
    assert.match(html,/\/src-greenn\/preview\/runtime(?:-resf-phone-v1)?\.js/,page.pathname);
    assert.doesNotMatch(html,/mnt-upd-consent|resf-upd-consent|Autorizo, opcionalmente, o compartilhamento/i,page.pathname);
  }
  assert(forms>0,"nenhum formulário encontrado");
  console.log("Cobertura centralizada: "+forms+" documentos HTML comerciais");
});
console.log("PASS upd-banner-centralizado: " + total + " cases.");
process.exit(0);
