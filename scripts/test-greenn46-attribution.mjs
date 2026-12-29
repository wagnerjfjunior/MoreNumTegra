import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read = name => fs.readFileSync("src-greenn/preview/"+name,"utf8");
const uuid = "7ca318fd-1084-4610-a526-441a4309dd2e";
const query = "?utm_source=google&utm_medium=cpc&utm_campaign=teste&utm_term=lapa&utm_content=qa&utm_id=q1&traffic_channel=paid&gclid=test&gbraid=gb&wbraid=wb&fbclid=fb&ttclid=tt&msclkid=ms&li_fat_id=li&email=ignore&event_id=untrusted";
const cookies = "_ga=GA1.1.123.456; _ga_57M2XR0CY2=GS2.1.s123$o4$g1; _fbc=fb.1.1700000000000.fb; _fbp=fb.1.1700000000000.123; _ttp=tt";
const thanks = read("thank-you-measurement.js");
for (const file of ["runtime.js","runtime-resf-phone-v1.js"]) {
  const source = read(file);
  const start = source.indexOf('  let chosenUnit = ""');
  const end = source.indexOf("  // ACK",start);
  assert(start>0 && end>start);
  assert(source.indexOf("appendGreenn46(payload, form, hooks.isModal)") < source.indexOf("await fetch(FORM_ENDPOINT"));
  function test(analytics,marketing,{formId="46",modal=false,search=query,cookie=cookies,savedAt=Date.now()}={}) {
    let reads=0;
    const form={dataset:{formId},querySelector:()=>modal?{value:"visita"}:null,
      elements:{"texto-livre":{value:"not exported"}}};
    const values={}, storage=new Map();
    const window={MNTConsent:{allowed:k=>({analytics,marketing})[k],get:()=>({version:3,analytics:analytics,marketing:marketing,originNotice:1,savedAt,expiresAt:savedAt+86400000})},crypto:{randomUUID:()=>uuid},
      location:{origin:"https://www.moretegra.com.br",pathname:"/empreendimentos/teste/",get search(){reads++;return search;}},
      sessionStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)}};
    let click;
    const document={addEventListener:(name,fn)=>{click=fn;},get cookie(){reads++;return cookie;},referrer:"https://example.org/private?x=ignored"};
    const ctx={window,document,URL,URLSearchParams,formIdOf:f=>f.dataset.formId,
      measurementProjectContext:()=>({project_name:"Projeto",offer_name:"Oferta"}),FORM_INTENT_VALUES:{},
      LEAD_PENDING_KEY:"mnt.lead.pending.v2",LEGACY_LEAD_PENDING_KEY:"mnt.lead.pending.v1"};
    vm.runInNewContext(source.slice(start,end),ctx);
    if (modal) click({isTrusted:true,target:{closest:()=>({dataset:{ariaUnit:"2102"}})}});
    const id=ctx.appendGreenn46({append:(k,v)=>{assert(!(k in values));values[k]=v;}},form,modal);
    ctx.setPendingLead(form,false,id);
    // P0 #733: a origem consentida fica em chave própria da sessão; o marcador de lead continua sem ela.
    const attribution=storage.get("mnt.attribution.session.v1");
    assert.equal(Boolean(attribution),analytics||marketing);
    // A chave de origem tem verificação própria: sem PII, query, caminho externo, dado do formulário ou categoria recusada.
    assert(!/@|\?|ignore|untrusted|email|private|not exported|_ga|_fbp/.test(attribution||""));
    if(!analytics)assert(!/utm_|landing_page|original_referrer|google/.test(attribution||""));
    if(!marketing)assert(!/gclid|gbraid|wbraid|fbclid|ttclid|msclkid|li_fat_id/.test(attribution||""));
    storage.delete("mnt.attribution.session.v1");
    const marker=JSON.stringify([...storage]);
    assert(!/fbclid|utm_|test@|_ga|private|not exported/.test(marker));
    window.location={hostname:"www.moretegra.com.br",pathname:"/obrigado/"};
    window.dataLayer=[];
    document.querySelector=()=>({dataset:{},querySelector:()=>null});
    document.readyState="complete";
    vm.runInNewContext(thanks,{document,window,Symbol,Uint8Array});
    assert.equal(window.dataLayer.length,analytics?1:0);
    assert.equal(storage.size,0);
    return {values,reads,success:window.dataLayer[0]};
  }
  const full=test(true,true,{modal:true});
  assert.equal(Object.keys(full.values).length,31); // title + texto-livre already in the base payload
  assert.equal(full.values["mnt-event-id"],uuid);
  assert.equal(full.values.event_id,full.success.mnt_event_id);
  assert.equal(full.values.unit_id,"2102");
  assert.equal(full.values.intent_type,"visita");
  assert.equal(full.values.form_placement,"whatsapp_modal");
  assert.equal(full.values.original_referrer,"https://example.org");
  assert.equal(full.values.ga_session_number,"4");
  assert.equal(full.values.ga_client_id,"123.456");
  assert.equal(full.values.utm_source,"google");
  assert.equal(full.values.gclid,"test");
  assert.equal(test(false,false).reads,0);
  assert.equal(test(false,false).values.conversion_page,"/empreendimentos/teste/");
  // Rio: mesma origem de São Paulo só para escolhas a partir de 29/12/2026 (política); antes, apenas a página e o contexto.
  assert.deepEqual(Object.keys(test(true,true,{formId:"47",savedAt:Date.parse("2026-12-28T23:59:59-03:00")}).values).sort(),["conversion_page","form_placement","intent_type","project_name"]);
  assert.deepEqual(Object.keys(test(true,true,{formId:"47",savedAt:Date.parse("2026-12-29T00:00:00-03:00")}).values).sort(),Object.keys(test(true,true).values).sort());
  const stats=test(true,false,{cookie:"_ga_57M2XR0CY2=GS1.1.456.3.1"}).values;
  assert.equal(stats.ga_session_id,"456");
  assert(!stats.fbp && !stats.gclid);
  const ads=test(false,true).values;
  assert(ads.fbp && !ads.ga_client_id && !ads.event_id && !ads.utm_source);
  const bad=test(true,true,{search:"?utm_term=a%40b.com&gclid=x&gclid=y&fbclid=bad%0Avalue",cookie:""}).values;
  assert(!bad.utm_term && !bad.gclid && !bad.fbclid);
  console.log("PASS",file,"consent, 33-field fixture, WhatsApp, ID, RJ, unsafe parameters");
}
