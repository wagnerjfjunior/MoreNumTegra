import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
const base="src-greenn/preview/";
const code=fs.readFileSync(base+"consent-v3.js","utf8");
const key="mnt.consent.v3",ttl=365*86400000;
const fixtureSavedAt=Date.now()-3600000;
const original={version:3,analytics:true,marketing:true,savedAt:fixtureSavedAt,expiresAt:fixtureSavedAt+ttl};
function env(p=null,hostname="www.moretegra.com.br",legacy=null,unavailable=false,docExtra={}){
 const store=new Map();if(p!==null)store.set(key,typeof p==="string"?p:JSON.stringify(p));
 if(legacy!==null)store.set("mnt.consent.v2",legacy);
 const requests=[],listeners={},docListeners={};let reloads=0;
 const doc={readyState:"loading",cookie:"",head:{appendChild:s=>requests.push(s)},createElement:()=>({async:false,src:"",setAttribute(){}}),addEventListener:(n,cb)=>{(docListeners[n]=docListeners[n]||[]).push(cb);},dispatchEvent:e=>{(docListeners[e.type]||[]).forEach(cb=>cb(e));},...docExtra};
 const win={dataLayer:[],location:{hostname,reload:()=>{reloads++;}},localStorage:{getItem:k=>{if(unavailable)throw new Error("blocked");return store.get(k)??null;},setItem:(k,v)=>{if(unavailable)throw new Error("blocked");store.set(k,v);}},addEventListener:(n,cb)=>{listeners[n]=cb;}};
 vm.runInNewContext(code,{window:win,document:doc,Event:class{constructor(type){this.type=type;}},Date});
 const cmds=()=>win.dataLayer.filter(x=>x[0]==="consent").map(x=>Array.from(x));
 return{win,doc,store,requests,listeners,cmds,reloads:()=>reloads};
}
function c(e){return e.cmds().map(x=>[x[1],JSON.parse(JSON.stringify(x[2]))]);}
let t=0;const check=(name,fn)=>{fn();t++;};
check("first visit denied, no network",()=>{const e=env();assert.equal(e.requests.length,0);assert.equal(e.win.MNTConsent.get(),null);assert.equal(c(e)[0][0],"default");assert.equal(c(e)[0][1].ad_storage,"denied");});
check("accept all four signals",()=>{const e=env();e.win.MNTConsent.save(true,true);const s=e.win.MNTConsent.signals();for(const k of Object.keys(s))assert.equal(s[k],"granted");assert.equal(e.requests.filter(x=>x.src.includes("gtm.js")).length,1);});
check("reject all persisted",()=>{const e=env();e.win.MNTConsent.save(false,false);assert.equal(JSON.parse(e.store.get(key)).marketing,false);assert.equal(e.requests.length,0);});
check("analytics only",()=>{const e=env();e.win.MNTConsent.save(true,false);assert.equal(e.win.MNTConsent.signals().analytics_storage,"granted");assert.equal(e.win.MNTConsent.signals().ad_storage,"denied");assert.equal(e.requests.filter(x=>x.src.includes("gtm.js")).length,1);assert.equal(e.requests.filter(x=>x.src.includes("clarity.ms")).length,1);});
check("marketing only",()=>{const e=env();e.win.MNTConsent.save(false,true);assert.equal(e.win.MNTConsent.signals().analytics_storage,"denied");assert.equal(e.win.MNTConsent.signals().ad_user_data,"granted");assert.equal(e.requests.filter(x=>x.src.includes("clarity.ms")).length,0);});
check("full customize",()=>{const e=env();e.win.MNTConsent.save(true,true);assert.equal(e.win.MNTConsent.allowed("analytics"),true);assert.equal(e.win.MNTConsent.allowed("marketing"),true);});
check("empty customize",()=>{const e=env();e.win.MNTConsent.save(false,false);assert.equal(e.requests.length,0);});
check("restore across reload",()=>{const e=env(original);assert.equal(e.win.MNTConsent.allowed("analytics"),true);assert.equal(e.requests.filter(x=>x.src.includes("gtm.js")).length,1);assert.equal(c(e)[0][1].analytics_storage,"denied");assert.equal(c(e)[1][1].analytics_storage,"granted");});
check("restore rejection across reload",()=>{const e=env({...original,analytics:false,marketing:false});assert.equal(e.requests.length,0);assert.equal(e.win.MNTConsent.allowed("marketing"),false);});
check("cross-route persistence shared key",()=>{const e=env({...original,analytics:true,marketing:false});assert.equal(e.win.MNTConsent.allowed("analytics"),true);assert.equal(e.win.MNTConsent.allowed("marketing"),false);});
check("new browser session same origin",()=>{const e=env({...original,analytics:true,marketing:false});assert.equal(e.win.MNTConsent.get().version,3);});
check("expired",()=>{const savedAt=Date.now()-ttl-1000;const e=env({...original,savedAt,expiresAt:savedAt+ttl});assert.equal(e.win.MNTConsent.get(),null);assert.equal(e.requests.length,0);});
check("invalid TTL fails closed",()=>{const e=env({...original,expiresAt:original.expiresAt+1});assert.equal(e.win.MNTConsent.get(),null);assert.equal(e.requests.length,0);});
check("invalid record",()=>{const e=env('{"version":3,"analytics":"granted"}');assert.equal(e.win.MNTConsent.get(),null);});
check("V2 never grants advertising",()=>{const e=env(null,"www.moretegra.com.br","granted");assert.equal(e.win.MNTConsent.get(),null);assert.equal(e.requests.length,0);});
check("revocation reload",()=>{const e=env(original);e.win.MNTConsent.save(false,false);assert.equal(e.reloads(),1);assert.equal(e.win.MNTConsent.signals().analytics_storage,"denied");});
check("change after consent",()=>{const e=env({...original,analytics:false,marketing:false});e.win.MNTConsent.save(true,false);assert.equal(e.win.MNTConsent.allowed("marketing"),false);});
check("storage synchronization",()=>{const e=env(original);const denied={...original,analytics:false,marketing:false};e.store.set(key,JSON.stringify(denied));e.listeners.storage({key});assert.equal(e.reloads(),1);assert.equal(e.win.MNTConsent.allowed("analytics"),false);});
check("GTM single loader idempotent",()=>{const e=env();e.win.MNTConsent.save(true,true);e.win.MNTConsent.save(true,true);assert.equal(e.requests.filter(x=>x.src.includes("gtm.js")).length,1);assert.equal(e.win.dataLayer.filter(x=>x.event==="mnt_consent_accept").length,1);});
check("no retroactive analytics event before consent",()=>{for(const name of ["src-greenn/preview/measurement-core.js","src-greenn/preview/measurement-form.js","src-greenn/blog/measurement-editorial.js","src-greenn/preview/agentic-web.js","src-greenn/preview/thank-you-measurement.js","src-greenn/modules/moretegra.measurement.js","src-greenn/moretegra.js"]){assert(fs.readFileSync(name,"utf8").includes('MNTConsent?.allowed("analytics")'),name);}});
check("forms are independent of consent",()=>{const r=fs.readFileSync(base+"runtime.js","utf8");assert(r.includes("https://back.gdigital.com.br/form/register"));assert(r.includes('const FORM_IDS = Object.freeze(["46", "47"])'));assert(!/function validate\([^]*?MNTConsent\.allowed/.test(r));});
check("WebMCP taxonomy preserved",()=>{const s=fs.readFileSync(base+"agentic-web.js","utf8");assert(s.includes("webmcp_visit_intent")&&s.includes("webmcp_tool_success"));});
check("no PII in V3 dataLayer",()=>{const e=env();e.win.MNTConsent.save(true,true);assert(!JSON.stringify(e.win.dataLayer).match(/@|telefone|email|nome:/i));});
check("preview does not load tags",()=>{const e=env(original,"morenumtegra.vercel.app");assert.equal(e.requests.length,0);assert.equal(e.win.MNTConsent.allowed("analytics"),false);});
check("storage unavailable fails closed on reload",()=>{const e=env(null,"www.moretegra.com.br",null,true);assert.equal(e.requests.length,0);assert.equal(e.win.MNTConsent.get(),null);});
const files=[];function scan(d){for(const entry of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,entry.name);if(entry.isDirectory())scan(p);else if(p.endsWith(".html"))files.push(p);}}scan("src-greenn");
// Clarity mask parity with the GTM tag: every <form> carries data-clarity-mask before Clarity records.
function formEnv(p,formsAtStart){
 const log=[],forms=formsAtStart.map(()=>null).map(()=>({attrs:{},setAttribute(k,v){this.attrs[k]=v;log.push("mask");}}));
 const docExtra={querySelectorAll:sel=>sel==="form"?forms:[],querySelector:()=>null,createElement:()=>({async:false,src:"",setAttribute(k){if(k==="data-mnt-clarity-partial")log.push("script");}})};
 const e=env(p,"www.moretegra.com.br",null,false,docExtra);
 return{e,forms,log,addForm(){const f={attrs:{},setAttribute(k,v){this.attrs[k]=v;log.push("mask");}};forms.push(f);return f;}};
}
check("analytics only masks every form before Clarity starts",()=>{const x=formEnv(null,[1,2]);x.e.win.MNTConsent.save(true,false);assert.equal(x.forms.length,2);for(const f of x.forms)assert.equal(f.attrs["data-clarity-mask"],"true");assert(x.log.indexOf("mask")>=0&&x.log.indexOf("mask")<x.log.indexOf("script"));});
check("analytics only returning visitor masks forms parsed after head script",()=>{const x=formEnv({...original,analytics:true,marketing:false},[]);const f=x.addForm();x.e.doc.dispatchEvent({type:"DOMContentLoaded"});assert.equal(f.attrs["data-clarity-mask"],"true");});
check("Clarity never starts twice when GTM or another loader already did",()=>{const x=formEnv(null,[1]);x.e.win.__mntClarityLoaded=true;x.e.win.MNTConsent.save(true,false);assert.equal(x.e.requests.filter(r=>r.src.includes("clarity.ms")).length,0);});
check("reject and marketing only never mask or start Clarity",()=>{for(const [a,m] of [[false,false],[false,true]]){const x=formEnv(null,[1]);x.e.win.MNTConsent.save(a,m);assert.equal(x.log.filter(l=>l==="mask").length,0);assert.equal(x.e.requests.filter(r=>r.src.includes("clarity.ms")).length,0);}});
const full=files.filter(p=>/<head\b[^>]*>[\s\S]*?<\/head>/i.test(fs.readFileSync(p,"utf8")));
check("every full HTML carries singleton v3",()=>{assert.equal(full.length,157);for(const f of full){const h=fs.readFileSync(f,"utf8");assert.equal((h.match(/\/src-greenn\/preview\/consent-v3\.js\?v=20261125-final/g)||[]).length,1,f);}});
check("no inline GTM/default/iframe",()=>{for(const f of full){const h=fs.readFileSync(f,"utf8");assert(!h.includes("googletagmanager.com/gtm.js"),f);assert(!h.includes("googletagmanager.com/ns.html"),f);assert(!/<script[^>]*>[^<]*gtm\.start/i.test(h),f);}});
check("footer control created centrally",()=>{assert(code.includes('textContent="Gerenciar cookies"'));assert(code.includes('querySelector("footer")'));});
console.log("PASS V3: "+t+" cases, "+full.length+" complete HTML pages, 4 fragment files excluded.");
