import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import {randomUUID} from "node:crypto";

const rootPath = "src-greenn/preview/";
const html = fs.readFileSync(rootPath+"obrigado.html","utf8");
const pageview = fs.readFileSync(rootPath+"thank-you-pageview.js","utf8");
const lead = fs.readFileSync(rootPath+"thank-you-measurement.js","utf8");
const markerKey = "mnt.lead.pending.v2";
const now = 2_000_000;
const marker = {version:2,submitted_at:now,form_id:"46",project_name:"Ária Higienópolis",offer_name:"AP2102"};
class Clock extends Date { static now() { return now; } }

function run({consent=true, pending=marker, host="www.moretegra.com.br", path="/obrigado/", protocol="https:", sharedViewed=false}={}) {
  const storage = new Map(pending ? [[markerKey,JSON.stringify(pending)]] : []);
  const events = [];
  const listeners = new Map();
  const root = {dataset:{},querySelector(){return null;}};
  let analytics = consent;
  const w = {
    location:{hostname:host,pathname:path,protocol},
    MNTConsent:{allowed:kind=>kind==="analytics"&&analytics},
    sessionStorage:{getItem:k=>storage.get(k)??null,removeItem:k=>storage.delete(k)},
    crypto:{randomUUID},dataLayer:events
  };
  if (sharedViewed) w[Symbol.for("mnt.lp.pv.v1")] = true;
  const document = {
    readyState:"complete",querySelector:()=>root,
    addEventListener(name,fn){const list=listeners.get(name)||[];list.push(fn);listeners.set(name,list);}
  };
  const ctx=vm.createContext({window:w,document,Date:Clock,Symbol,Uint8Array});
  vm.runInContext(pageview,ctx);
  vm.runInContext(pageview,ctx); // Duplicate script load must not repeat a view.
  vm.runInContext(lead,ctx);
  vm.runInContext(lead,ctx);
  return {events,storage,root,changeConsent(next){analytics=next;for(const fn of listeners.get("mnt:consent-changed")||[])fn();}};
}
const names=r=>r.events.map(e=>e.event);
let passed=0;
function check(name,fn){fn();passed++;console.log("PASS",name);}
check("actual HTML loads one new adapter before the unchanged conversion adapter",()=>{
  const pv=html.match(/<script src="\/src-greenn\/preview\/thank-you-pageview\.js" defer><\/script>/g);
  assert.equal(pv?.length,1);
  assert.ok(html.indexOf("thank-you-pageview.js")<html.indexOf("thank-you-measurement.js"));
  assert.match(html,/noindex,nofollow/);
});
check("one view before one real lead; separate IDs; marker consumed",()=>{
  const r=run();
  assert.deepEqual(names(r),["mnt_page_view","mnt_lead_success"]);
  assert.notEqual(r.events[0].mnt_event_id,r.events[1].mnt_event_id);
  assert.equal(r.events[0].page_identity,"moretegra_thank_you");
  assert.equal(r.events[0].route,"/obrigado");
  assert.equal(r.events[1].form_id,46);
  assert.equal(r.storage.size,0);
  assert.equal(r.root.dataset.leadState,"accepted");
  assert.equal(r.events[0].project_name,undefined);
  assert.equal(r.events[0].offer_name,undefined);
});
check("direct and reload views are not conversions",()=>{
  assert.deepEqual(names(run({pending:null})),["mnt_page_view"]);
  assert.deepEqual(names(run({pending:null})),["mnt_page_view"]);
});
check("stale marker produces only a page view",()=>{
  assert.deepEqual(names(run({pending:{...marker,submitted_at:now-601000}})),["mnt_page_view"]);
});
check("denied analytics preserves commercial UI with no measurement",()=>{
  const r=run({consent:false});
  assert.equal(r.root.dataset.leadState,"accepted");
  assert.equal(r.storage.size,0);
  assert.deepEqual(names(r),[]);
});
check("later consent emits view once and never resurrects consumed conversion",()=>{
  const r=run({consent:false});
  r.changeConsent(true);r.changeConsent(true);r.changeConsent(false);r.changeConsent(true);
  assert.deepEqual(names(r),["mnt_page_view"]);
});
check("preview and other route never produce page view or lead",()=>{
  assert.deepEqual(names(run({host:"localhost"})),[]);
  assert.deepEqual(names(run({path:"/wrong/"})),[]);
});
check("non-HTTPS page never emits new page view",()=>{
  assert.ok(!names(run({protocol:"http:",pending:null})).includes("mnt_page_view"));
});
check("shared document guard prevents duplicate page view",()=>{
  assert.deepEqual(names(run({sharedViewed:true})),["mnt_lead_success"]);
});
check("Form47 still emits exactly one Lead",()=>{
  const r=run({pending:{...marker,form_id:"47"}});
  assert.deepEqual(names(r),["mnt_page_view","mnt_lead_success"]);
  assert.equal(r.events[1].form_id,47);
});
console.log(`${passed}/10 PASS — offline VM and HTML; no GTM/GA4/CRM transport.`);
