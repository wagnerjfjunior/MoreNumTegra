/* MoreNumTegra Consent V3: single, consent-first, vanilla manager. */
(function(w,d){
"use strict";
if(w.MNTConsent)return;
var KEY="mnt.consent.v3",HOST="www.moretegra.com.br",DAYS=365,TTL=DAYS*86400000;
var GTM="GTM-PGCR4R47",CLARITY="yyop6wf72m",GA="G-57M2XR0CY2",live=w.location.hostname===HOST;
var REV_KEY=KEY+".revoked";
var state=null,gwStarted=false,gtmStarted=false,clarityStarted=false,ui=null,manage=null,opened=false;
var zero={analytics_storage:"denied",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"};
w.dataLayer=w.dataLayer||[];
function gtag(){w.dataLayer.push(arguments);}
function flags(p){return{analytics_storage:p&&p.analytics?"granted":"denied",ad_storage:p&&p.marketing?"granted":"denied",ad_user_data:p&&p.marketing?"granted":"denied",ad_personalization:p&&p.marketing?"granted":"denied"};}
// Suppress GA4 before consent default and before any revocation cleanup. Vendor transport still requires real QA.
function gate(p){w["ga-disable-"+GA]=!(live&&p&&p.analytics===true);}
gate(null);
gtag("consent","default",zero);
w.dataLayer.push({event:"default_consent",analytics_storage:"denied",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
function parse(raw){
 try{var p=JSON.parse(raw);if(!p||p.version!==3||typeof p.analytics!=="boolean"||typeof p.marketing!=="boolean"||!Number.isSafeInteger(p.savedAt)||!Number.isSafeInteger(p.expiresAt))return null;
 if(p.savedAt>Date.now()||p.expiresAt!==p.savedAt+TTL||p.expiresAt<=Date.now())return null;
 return{version:3,analytics:p.analytics,marketing:p.marketing,upd:p.updNotice===2&&p.upd===true&&p.analytics&&p.marketing,updNotice:p.updNotice===2?2:0,savedAt:p.savedAt,expiresAt:p.expiresAt};
 }catch(e){return null;}
}
function peek(){try{return{rec:parse(w.localStorage.getItem(KEY))};}catch(e){return null;}}
function tomb(){try{var t=JSON.parse(w.sessionStorage.getItem(REV_KEY));return t&&Number.isSafeInteger(t.at)&&typeof t.analytics==="boolean"&&typeof t.marketing==="boolean"?t:null;}catch(e){return null;}}
function grants(r,p){return !!r&&((r.analytics&&!p.analytics)||(r.marketing&&!p.marketing)||(r.upd&&!p.upd));}
function read(){var v=peek(),r=v&&v.rec,t=r&&tomb();if(t&&r.savedAt<=t.at)r={version:3,analytics:r.analytics&&t.analytics,marketing:r.marketing&&t.marketing,upd:!!(r.upd&&t.upd===true&&t.analytics&&t.marketing),updNotice:r.updNotice,savedAt:r.savedAt,expiresAt:r.expiresAt};return r||null;}
function restrictReload(p,now){
 var v=peek();if(v&&!grants(v.rec,p))return true;
 try{w.sessionStorage.setItem(REV_KEY,JSON.stringify({at:now,analytics:p.analytics,marketing:p.marketing,upd:p.upd===true}));}catch(e){}
 var t=tomb();return !!t&&t.at===now&&t.analytics===p.analytics&&t.marketing===p.marketing&&!!t.upd===!!p.upd;
}
function allowed(kind){return !!(live&&state&&state[kind]===true);}
function cleanupCookies(){
 try{
 var names=d.cookie.split(";").map(function(x){return x.split("=")[0].trim();}).filter(function(k){return /^(?:_ga(?:_|$)|_gid$|_gat(?:_|$)|_gcl_|_clck$|_clsk$|_fbp$|_fbc$)/.test(k);});
 // This manager is restricted to the known canonical host; never target the public suffix .com.br.
 var domains=["",HOST,"."+HOST,".moretegra.com.br"];
 names.forEach(function(name){domains.forEach(function(domain){
 var suf=domain?"; domain="+domain:"";
 d.cookie=name+"=; Max-Age=0; path=/; SameSite=Lax"+suf;
 });});
 }catch(e){}
 // Each getter and enumeration is isolated. Never remove lead markers or consent state.
 ["localStorage","sessionStorage"].forEach(function(name){
  try{var storage=w[name],drop=[];for(var i=0;i<storage.length;i++){var k=storage.key(i);if(k&&/^(?:_ga|_gcl|_clck|_clsk|clarity)/i.test(k))drop.push(k);}drop.forEach(function(k){storage.removeItem(k);});}catch(e){}
 });
}
function clarityConsent(p){
 if(typeof w.clarity!=="function")return;
 var s=flags(p);
 try{w.clarity("consentv2",{ad_Storage:s.ad_storage,analytics_Storage:s.analytics_storage});}catch(e){}
 if(!p||!p.analytics){try{w.clarity("consent",false);}catch(e){}}
}
function maskForms(){
 // Same contract as the GTM Clarity tag: every form is masked before recording.
 try{var f=d.querySelectorAll("form");for(var n=0;n<f.length;n++)f[n].setAttribute("data-clarity-mask","true");}catch(e){}
}
function loadClarityPartial(){
 if(!live||clarityStarted||!state||!state.analytics||state.marketing)return;
 clarityStarted=true;
 // Never start a second Clarity: if GTM (which already masks) or an earlier loader got there first, stop.
 try{if(w.__mntClarityLoaded||d.querySelector("script[src*='clarity.ms/tag/']"))return;}catch(e){}
 w.__mntClarityLoaded=true;
 // This script runs in <head>: a returning visitor reaches here before <form> is parsed,
 // so mask now and again once the DOM is ready.
 maskForms();
 if(d.readyState==="loading"&&d.addEventListener)d.addEventListener("DOMContentLoaded",maskForms);
 // The historic GTM export only starts Clarity on full acceptance. For analytics-only
 // load the same project directly once, with advertising storage explicitly denied.
 if(typeof w.clarity!=="function"){
  w.clarity=function(){(w.clarity.q=w.clarity.q||[]).push(arguments);};
 }
 clarityConsent(state);
 var j=d.createElement("script");j.async=true;j.src="https://www.clarity.ms/tag/"+CLARITY;
 j.setAttribute("data-mnt-clarity-partial","");d.head.appendChild(j);
}
function loadGTM(){
 if(!live||gtmStarted)return;
 gtmStarted=true;
 w.dataLayer.push({"gtm.start":Date.now(),event:"gtm.js"});
 var j=d.createElement("script");j.async=true;j.src="https://www.googletagmanager.com/gtm.js?id="+GTM;
 j.setAttribute("data-mnt-gtm-v3","");
 j.onload=function(){gate(state);if(state)gtag("consent","update",flags(state));clarityConsent(state);};
 d.head.appendChild(j);
}
function loadGW(){
 if(!live||gwStarted)return;
 gwStarted=true;
 var j=d.createElement("script");j.async=true;j.src="/src-greenn/preview/gateway-meta.js?v=20261216-1";
 j.setAttribute("data-mnt-gw-v1","");
 d.head.appendChild(j);
}
function same(a,b){return !!a===!!b&&(!a||a.analytics===b.analytics&&a.marketing===b.marketing&&!!a.upd===!!b.upd);}
function announce(p){
 // Legacy custom GTM triggers receive full accept only; granular preferences never
 // fire the old grant-all event, preventing privilege escalation.
 if(!p)return;
 var f=flags(p),event=p.analytics&&p.marketing?"mnt_consent_accept":!p.analytics&&!p.marketing?"mnt_consent_reject":"mnt_consent_preferences";
 w.dataLayer.push({event:event,mnt_consent_version:3,mnt_consent_analytics:p.analytics,mnt_consent_marketing:p.marketing,analytics_storage:f.analytics_storage,ad_storage:f.ad_storage,ad_user_data:f.ad_user_data,ad_personalization:f.ad_personalization});
}
function apply(p,notify){
 var previous=state;
 state=p;
 gate(p);
 if(!live)return;
 gtag("consent","update",flags(p));
 if(p&&(p.analytics||p.marketing))loadGTM();
 if(p&&p.marketing)loadGW();
 if(p&&p.analytics&&!p.marketing)loadClarityPartial();
 clarityConsent(p);
 if(notify||(p&&!previous&&gtmStarted))announce(p);
 if(notify&&!same(previous,p))d.dispatchEvent(new Event("mnt:consent-changed"));
}
function refreshUI(){
 if(!ui)return;
 ui.hidden=!!state&&!opened;
 if(manage)manage.hidden=!ui.hidden;
 var a=ui.querySelector("[data-mnt-analytics]"),m=ui.querySelector("[data-mnt-marketing]");
 if(a)a.checked=!!(state&&state.analytics);
 if(m)m.checked=!!(state&&state.marketing);
 var u=ui.querySelector("[data-mnt-upd]");if(u)u.checked=!!(state&&state.upd);
}
function reopen(){
 if(!ui)return;
 opened=true;refreshUI();ui.hidden=false;
 var options=ui.querySelector("[data-mnt-options]");if(options)options.hidden=true;
 ui.querySelector("[data-mnt-v3-custom]").setAttribute("aria-expanded","false");
 ui.querySelector("[data-mnt-v3-reject]").focus({preventScroll:true});
}
function save(analytics,marketing,upd){
 if(!live)return false;
 var prior=state,now=Date.now(),p={version:3,analytics:analytics===true,marketing:marketing===true,upd:upd===true&&analytics===true&&marketing===true,updNotice:2,savedAt:now,expiresAt:now+TTL};
 // Revogar so o UPD (e-mail/telefone em hash) nao descarrega tag nem apaga cookie: sem reload, o formulario preenchido nao se perde.
 var revoked=!!prior&&((prior.analytics&&!p.analytics)||(prior.marketing&&!p.marketing));
 // Disable before persistence or cleanup; a loaded vendor script cannot be unloaded.
 gate(p);
 var persisted=false,safeReload=true;
 try{w.localStorage.setItem(KEY,JSON.stringify(p));persisted=true;}catch(e){}
 if(persisted){try{w.sessionStorage.removeItem(REV_KEY);}catch(e){}}
 else if(revoked){
  try{w.localStorage.removeItem(KEY);}catch(e){}
  safeReload=restrictReload(p,now);
 }
 // Revoke in memory and send the denied update before touching cookies/storage.
 apply(p,!same(prior,p));
 if(revoked)cleanupCookies();
 opened=false;refreshUI();
 if(manage&&!manage.hidden)manage.focus({preventScroll:true});
 if(!persisted&&ui){
  var note=ui.querySelector("[data-mnt-storage-warning]");
  if(note){note.hidden=false;ui.hidden=false;opened=true;if(manage)manage.hidden=true;}
 }
 if(revoked&&safeReload)w.location.reload();
 return true;
}
function mount(){
 if(!live||ui||!d.body)return;
 var old=d.querySelector("[data-mnt-consent]");
 if(old)old.remove();
 var style=d.createElement("style");style.id="mnt-v3-style";
 style.textContent=".mnt-v3{box-sizing:border-box;position:fixed;z-index:2147480000;left:12px;right:12px;bottom:12px;max-height:min(88vh,700px);overflow:auto;margin:0 auto;padding:18px;max-width:620px;background:#1b1c18;color:#fff;border:1px solid #57574f;border-radius:16px;box-shadow:0 12px 45px #0008;font:400 14px/1.5 system-ui,-apple-system,sans-serif;text-align:left}.mnt-v3[hidden],.mnt-v3 [hidden]{display:none!important}.mnt-v3 strong{color:#fff;font-size:17px}.mnt-v3 p{margin:6px 0 14px;color:#e7e6e1}.mnt-v3-buttons{display:flex;gap:9px;flex-wrap:wrap}.mnt-v3 button{border:1px solid #c7c4b9;border-radius:9px;min-height:44px;padding:9px 13px;background:#2c2e2a;color:#fff;font:600 13px/1.3 system-ui;cursor:pointer}.mnt-v3 button.mnt-primary{background:#EBB92E;border-color:#EBB92E;color:#181913}.mnt-v3 button:focus-visible,.mnt-v3-manage:focus-visible{outline:3px solid #EBB92E;outline-offset:3px}.mnt-v3-options{margin-top:15px;border-top:1px solid #666;padding-top:12px}.mnt-v3-options label{display:flex;gap:10px;align-items:flex-start;margin:9px 0;color:#fff}.mnt-v3-options input{width:19px;height:19px;flex:none;accent-color:#EBB92E}.mnt-v3-note{font-size:12px!important}.mnt-v3-manage{display:inline-block;margin:12px 0;padding:9px 12px;min-height:44px;border-radius:8px;border:1px solid currentColor;background:transparent;color:inherit;font:600 13px system-ui;cursor:pointer}html:has(.mnt-v3:not([hidden])) :is(#mt-floating-dock,.mnt-floating-actions,.mnt-whatsapp-float,.mnt-contact-float){display:none!important}.mnt-v3{z-index:2147483647!important;bottom:max(12px,env(safe-area-inset-bottom));max-height:calc(100vh - 24px);max-height:calc(100dvh - 24px - env(safe-area-inset-bottom));width:auto;min-width:0;max-width:480px;padding:14px}.mnt-v3-buttons{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px}.mnt-v3-buttons button{white-space:normal;min-width:0;width:100%;box-sizing:border-box}.mnt-v3-buttons [data-mnt-v3-custom]{grid-column:1/-1}.mnt-v3-buttons [data-mnt-v3-accept],.mnt-v3-buttons [data-mnt-v3-reject]{background:#EBB92E;border-color:#EBB92E;color:#181913}.mnt-v3 p{margin:6px 0 12px}.mnt-v3-manage[hidden]{display:none!important}@media(min-width:700px){.mnt-v3{left:auto;right:20px;margin:0;width:min(480px,calc(100vw - 40px));max-width:480px}}@media(max-width:699px){.mnt-v3{font-size:13px;left:max(10px,env(safe-area-inset-left));right:max(10px,env(safe-area-inset-right));padding:12px;border-radius:12px}.mnt-v3 strong{font-size:16px}}";
 d.head.appendChild(style);
 ui=d.createElement("aside");ui.className="mnt-v3";ui.setAttribute("data-mnt-v3","");ui.setAttribute("role","region");ui.setAttribute("aria-label","Privacidade e cookies");
 ui.innerHTML='<strong>Privacidade e cookies</strong><p>Usamos cookies para melhorar sua experiência e medir nossos anúncios. Se você quiser, pode autorizar também, no formulário ou em Personalizar preferências, o compartilhamento do seu e-mail e telefone de forma protegida (hash) com o Google e a Meta para medir resultados. Você pode recusar ou personalizar sem afetar o atendimento. <a href="/politicadeprivacidade/">Política de Privacidade</a>.</p><div class="mnt-v3-buttons"><button type="button" class="mnt-primary" data-mnt-v3-accept>Aceitar todos</button><button type="button" data-mnt-v3-reject>Recusar todos</button><button type="button" data-mnt-v3-custom aria-expanded="false">Personalizar preferências</button></div><div class="mnt-v3-options" data-mnt-options hidden><label><input type="checkbox" id="mnt-v3-essential" name="mnt-v3-essential" checked disabled aria-label="Cookies essenciais sempre ativos"> Cookies essenciais: necessários ao funcionamento do site.</label><label><input type="checkbox" id="mnt-v3-analytics" name="mnt-v3-analytics" data-mnt-analytics> Análise e desempenho: Google Analytics 4 e Microsoft Clarity.</label><label><input type="checkbox" id="mnt-v3-marketing" name="mnt-v3-marketing" data-mnt-marketing> Publicidade e marketing: atribuição, medição publicitária, remarketing e personalização.</label><label><input type="checkbox" name="mnt-v3-upd" data-mnt-upd> Medição de anúncios com meu e-mail e telefone, protegidos (hash) e compartilhados com o Google e a Meta (requer análise e publicidade).</label><button type="button" class="mnt-primary" data-mnt-v3-save>Salvar preferências</button><p class="mnt-v3-note">Suas preferências serão conservadas neste navegador por até 365 dias, salvo revogação ou exclusão dos dados.</p><button type="button" data-mnt-info aria-expanded="false">Como usamos cookies</button><p data-mnt-info-text hidden>Cookies essenciais mantêm as funções do site. Cookies de análise medem a navegação; cookies publicitários medem e personalizam campanhas. O formulário comercial funciona mesmo sem cookies não essenciais. Para medir conversões, somente com sua autorização específica, o e-mail e o telefone são normalizados e convertidos em hash SHA-256 antes de serem enviados ao Google e à Meta. Os dados do cadastro são usados para atender à sua solicitação; você pode revogar a autorização de publicidade aqui.</p></div><p data-mnt-storage-warning hidden role="status">O navegador bloqueou o armazenamento. Esta preferência vale apenas até sair desta página.</p>';
 d.body.appendChild(ui);
 manage=d.createElement("button");manage.type="button";manage.className="mnt-v3-manage";manage.textContent="Gerenciar cookies";manage.setAttribute("data-mnt-v3-manage","");
 (d.querySelector("footer:last-of-type")||d.querySelector("footer")||d.body).appendChild(manage);
 ui.querySelector("[data-mnt-v3-accept]").addEventListener("click",function(){save(true,true,false);});
 ui.querySelector("[data-mnt-v3-reject]").addEventListener("click",function(){save(false,false);});
 ui.querySelector("[data-mnt-v3-custom]").addEventListener("click",function(){
  var o=ui.querySelector("[data-mnt-options]");o.hidden=!o.hidden;this.setAttribute("aria-expanded",String(!o.hidden));
 });
 ui.querySelector("[data-mnt-v3-save]").addEventListener("click",function(){
  save(ui.querySelector("[data-mnt-analytics]").checked,ui.querySelector("[data-mnt-marketing]").checked,ui.querySelector("[data-mnt-upd]").checked);
 });
 ui.querySelector("[data-mnt-info]").addEventListener("click",function(){
  var o=ui.querySelector("[data-mnt-info-text]");o.hidden=!o.hidden;this.setAttribute("aria-expanded",String(!o.hidden));
 });
 manage.addEventListener("click",reopen);
 refreshUI();
}
w.MNTConsent=Object.freeze({get:function(){return state?Object.assign({},state):null;},allowed:allowed,save:save,signals:function(){return flags(state);},open:reopen,version:3});
if(live)apply(read(),false);
if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",mount,{once:true});else mount();
w.addEventListener("storage",function(e){
 if(!live||(e.key!==null&&e.key!==KEY))return;
 // Storage clear also revokes. Read errors are not proof that an old grant is gone.
 var v=peek(),p=v?read():null,previous=state;
 if(same(previous,p))return;
 var revoked=!!previous&&((previous.analytics&&!(p&&p.analytics))||(previous.marketing&&!(p&&p.marketing)));
 gate(p);
 var safeReload=!revoked||restrictReload(p||{analytics:false,marketing:false},Date.now());
 apply(p,true);
 if(revoked)cleanupCookies();
 opened=false;refreshUI();
 if(revoked&&safeReload)w.location.reload();
});
})(window,document);

/* RESF-UPD-V1 CORE START — identical to qa/resf-upd-v1/resf-upd.js */
/* RESF-UPD V1 — candidate only. No transport, no CRM changes, no GTM injection. */
(function (root, factory) {
  'use strict';
  if (typeof module === 'object' && module.exports) module.exports = factory;
  else root.RESFCreateUPD = factory;
})(typeof globalThis === 'object' ? globalThis : this, function createUPD(options) {
  'use strict';
  const w = options.window;
  const project = options.project;
  const hosts = {mnt: 'www.moretegra.com.br', jdp: 'www.morejardimdasperdizes.com.br'};
  const host = hosts[project];
  if (!host || typeof options.hasConsent !== 'function') throw new Error('Invalid UPD configuration');
  const key = project + '.upd.pending.v1';
  const TTL = 60_000, HASH_BUDGET = 350, ID = /^[A-Za-z0-9_-]{8,80}$/, HASH = /^[a-f0-9]{64}$/;
  let active = null, revision = 0, timer, pendingTimer;
  const now = options.now || Date.now;
  function eligible() { return w.location.protocol === 'https:' && w.location.hostname === host; }
  function thanks() { return /^\/obrigado\/?$/.test(w.location.pathname); }
  function allowed() { try { return eligible() && options.hasConsent() === true; } catch (_) { return false; } }
  function erase() {
    try { w.sessionStorage.removeItem(key); return w.sessionStorage.getItem(key) === null; } catch (_) { return false; }
  }
  function clearMemory() { active = null; if (timer !== undefined) w.clearTimeout(timer); timer = undefined; }
  function clear() { revision++; clearMemory(); if (pendingTimer !== undefined) w.clearTimeout(pendingTimer); pendingTimer = undefined; erase(); }
  function emailValue(value) {
    const e = typeof value === 'string' ? value.trim().toLowerCase() : '';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) || e.length > 254) return '';
    const [local, domain] = e.split('@');
    const normalized = domain === 'gmail.com' || domain === 'googlemail.com' ? local.replace(/\./g, '') : local;
    return normalized ? normalized + '@' + domain : '';
  }
  function phoneValue(value) { return typeof value === 'string' && /^\+[1-9]\d{9,14}$/.test(value) ? value : ''; }
  async function hash(s) {
    if (!s) return undefined;
    const buf = await w.crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
    return Array.from(new Uint8Array(buf), b => b.toString(16).padStart(2,'0')).join('');
  }
  function validPayload(p) {
    return p && typeof p === 'object' && !Array.isArray(p) && typeof p.sha256_email_address === 'string' &&
      Object.entries(p).every(([k,v]) => (k === 'sha256_email_address' || k === 'sha256_phone_number') && typeof v === 'string' && HASH.test(v));
  }
  function validId(v) { return typeof v === 'string' && ID.test(v); }
  function validEnvelope(o, binding) {
    return o && Object.keys(o).sort().join(',') === 'binding,exp,iat,p,v' && o.v === 1 && validId(o.binding) && o.binding === binding &&
      Number.isSafeInteger(o.iat) && Number.isSafeInteger(o.exp) && o.exp - o.iat === TTL && o.iat <= now() && now() < o.exp && validPayload(o.p);
  }
  // Call only after validated commercial ACK; binding must belong to the existing marker.
  // consentAtSubmit is the explicit consent snapshot; hasConsent also rechecks current permission.
  async function stage({ack, binding, email, phone, consentAtSubmit} = {}) {
    clear(); const run = revision;
    if (ack !== true || consentAtSubmit !== true || !allowed() || thanks() || !validId(binding) || !erase()) return false;
    const e = emailValue(email), p = phoneValue(phone);
    // GA4 web UPD requires email or complete address; this integration has no address.
    if (!e) return false;
    let deadline;
    try {
      const values = await Promise.race([
        Promise.all([hash(e), hash(p)]),
        new Promise(resolve => { deadline = w.setTimeout(() => resolve(null), HASH_BUDGET); })
      ]);
      if (!values || run !== revision || !allowed()) return false;
      const payload = {};
      if (values[0]) payload.sha256_email_address = values[0];
      if (values[1]) payload.sha256_phone_number = values[1];
      if (!validPayload(payload)) return false;
      const iat = now();
      const encoded = JSON.stringify({v:1,binding,iat,exp:iat+TTL,p:payload});
      w.sessionStorage.setItem(key, encoded);
      pendingTimer = w.setTimeout(() => {
        try { if (w.sessionStorage.getItem(key) === encoded) erase(); } catch (_) {}
      }, TTL);
      return true;
    } catch (_) { if (run === revision) clear(); return false; }
    finally { if (deadline !== undefined) w.clearTimeout(deadline); }
  }
  // Call only after the existing marker was successfully consumed/validated, before its lead event.
  // A null binding also clears abandoned state on a direct visit or rejected marker.
  function consume(binding, eventId) {
    revision++; clearMemory();
    if (pendingTimer !== undefined) w.clearTimeout(pendingTimer); pendingTimer = undefined;
    let raw;
    try { raw = w.sessionStorage.getItem(key); } catch (_) { return false; }
    if (!erase() || !allowed() || !thanks() || !validId(binding) || !validId(eventId)) return false;
    try {
      const o = JSON.parse(raw);
      if (!validEnvelope(o,binding)) return false;
      active = {eventId, exp:o.exp, p:Object.freeze({...o.p})};
      timer = w.setTimeout(clearMemory, Math.max(0,o.exp-now()));
      return true;
    } catch (_) { return false; }
  }
  // GTM custom JavaScript calls this only on the matching *_lead_success event.
  // Multiple evaluations of the same GTM event are permitted; other event IDs are rejected.
  function read(eventName,eventId) {
    if (!allowed() || !thanks()) { clear(); return undefined; }
    if (!active || active.exp <= now()) { clearMemory(); return undefined; }
    if (eventName !== project+'_lead_success' || eventId !== active.eventId) return undefined;
    return {...active.p};
  }
  function purgeExpired() {
    if (!allowed()) { clear(); return; }
    try { const raw=w.sessionStorage.getItem(key); if (raw === null) return; const o=JSON.parse(raw); if (!validEnvelope(o,o.binding)) erase(); } catch (_) { erase(); }
  }
  return Object.freeze({stage,consume,read,clear,purgeExpired});
});

/* RESF-UPD-V1 CORE END */
/* Explicit banner authorization. No new network requests. */
(function(w,d){
  'use strict';
  if (typeof w.RESFCreateUPD !== 'function' || w.location.hostname !== 'www.moretegra.com.br' || w.location.protocol !== 'https:') return;
  function allowed(){try{return !!(w.MNTConsent && w.MNTConsent.allowed('analytics') && w.MNTConsent.allowed('marketing') && w.MNTConsent.allowed('upd') && w.MNTConsent.signals().ad_user_data === 'granted');}catch(_){return false;}}
  var u=w.RESFCreateUPD({window:w,project:'mnt',hasConsent:allowed});
  u.purgeExpired();
  d.addEventListener('mnt:consent-changed',function(){if(!allowed())u.clear();});
  w.addEventListener('pageshow',function(e){if(e.persisted)u.clear();});
  function attach(form,button){
    var notice=d.createElement('p');notice.className='resf-privacy-notice';
    notice.style.cssText='font-size:.85rem;line-height:1.35;margin:4px 0';
    notice.textContent='Ao enviar, você solicita nosso atendimento. Suas escolhas de privacidade não interferem no cadastro.';
    // Aceite especifico no formulario (desmarcado por padrao). Grava no mesmo registro do banner (upd), sem estado paralelo.
    var box=d.createElement('input'),label=d.createElement('label'),wrap=d.createElement('div'),reason=d.createElement('p'),prefs=d.createElement('button');
    box.type='checkbox';box.id='mnt-upd-consent';box.autocomplete='off';box.checked=false;
    box.style.cssText='width:18px;height:18px;min-height:0;padding:0;margin:2px 0 0;flex:none';
    wrap.style.cssText='display:grid;gap:4px;min-width:0;max-width:100%';
    label.style.cssText='display:flex;align-items:flex-start;gap:8px;font-size:.85rem;line-height:1.35;margin:0';
    reason.id='mnt-upd-unavailable';box.setAttribute('aria-describedby',reason.id);
    label.htmlFor=box.id;label.className='resf-upd-consent';
    label.appendChild(box);
    label.appendChild(d.createTextNode(' Autorizo, opcionalmente, o compartilhamento do meu e-mail e telefone, protegidos (hash), com o Google e a Meta para medir anúncios. Recusar não impede o atendimento. Posso revogar nas preferências de privacidade e cookies.'));
    reason.textContent='Ative análise e publicidade para habilitar esta opção.';
    reason.style.cssText='font-size:.85rem;line-height:1.35;margin:0';reason.setAttribute('aria-live','polite');
    prefs.type='button';prefs.textContent='Preferências de privacidade e cookies';
    prefs.style.cssText='min-height:44px;width:auto;max-width:100%;white-space:normal;margin:0;padding:4px 0;border:0;background:transparent;color:inherit;text-align:left;text-decoration:underline;font:inherit;font-size:.85rem;line-height:1.25;justify-self:start;cursor:pointer';
    prefs.addEventListener('click',function(){try{w.MNTConsent.open();}catch(_){}});
    function base(){try{return !!(w.MNTConsent&&w.MNTConsent.allowed('analytics')&&w.MNTConsent.allowed('marketing')&&w.MNTConsent.signals().ad_user_data==='granted');}catch(_){return false;}}
    function stored(){try{return !!(w.MNTConsent&&w.MNTConsent.allowed('upd'));}catch(_){return false;}}
    function sync(){var ok=base();box.disabled=!ok;reason.hidden=ok;box.checked=ok&&stored();}
    box.addEventListener('change',function(){
      var want=box.checked===true,a=false,m=false;
      try{a=w.MNTConsent.allowed('analytics');m=w.MNTConsent.allowed('marketing');}catch(_){}
      if(!base()){sync();return;}
      var saved=false;try{saved=w.MNTConsent.save(a,m,want)!==false;}catch(_){}
      if(!saved)sync();
    });
    var pol=d.createElement('a');pol.href='/politicadeprivacidade/';pol.target='_blank';pol.rel='noopener';pol.textContent='Política de Privacidade';pol.style.cssText='font-size:.85rem;line-height:1.25;color:inherit;text-decoration:underline;justify-self:start';
    wrap.appendChild(label);wrap.appendChild(reason);wrap.appendChild(prefs);wrap.appendChild(pol);
    button.parentNode.insertBefore(notice,button);
    button.parentNode.insertBefore(wrap,button);
    sync();
    d.addEventListener('mnt:consent-changed',sync);
    w.addEventListener('pageshow',function(e){if(e.persisted)sync();});
    return box;
  }
  w.MNTUPD=Object.freeze({allowed:allowed,attach:attach,stage:u.stage,consume:u.consume,read:u.read,clear:u.clear});
})(window,document);
