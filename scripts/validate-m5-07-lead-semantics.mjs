import fs from "node:fs";

function read(path){return fs.readFileSync(path,"utf8")}
function assert(condition,message){if(!condition){console.error("FAIL:",message);process.exitCode=1}else console.log("PASS:",message)}

const runtime=read("src-greenn/preview/runtime.js");
const thankyou=read("src-greenn/preview/thank-you-measurement.js");
const core=read("src-greenn/preview/measurement-core.js");
const elo=read("src-greenn/empreendimentos/caminhos-da-lapa-elo-duo/index.html");
const aria=read("src-greenn/empreendimentos/aria-higienopolis/index.html");
const m203=read("docs/measurement/MNT_M2_03_CANONICAL_EVENT_TAXONOMY_V1_2026-09-10.md");
const m204=read("docs/measurement/MNT_M2_04_PRIMARY_SECONDARY_CONVERSIONS_V1_2026-09-10.md");
const m209=read("docs/measurement/MNT_M2_09_FORM46_THANK_YOU_LEAD_CONTRACT_2026-09-12.md");

assert(runtime.includes('const LEAD_PENDING_KEY = "mnt.lead.pending.v2";'),"runtime writes versioned v2 lead marker");
assert(runtime.includes('const LEGACY_LEAD_PENDING_KEY = "mnt.lead.pending.v1";'),"runtime.explicitly cleans legacy v1 marker");
assert(runtime.includes("version: 2")&&runtime.includes("submitted_at: Date.now()"),"v2 marker contains version + submit timestamp");
assert(runtime.includes("project_name: PROJECT_NAME_OVERRIDES[offerName] || offerName")&&runtime.includes("offer_name: offerName"),"v2 marker contains only controlled project/offer business context");
for (const [name, source] of [["runtime", runtime], ["runtime-resf-phone-v1", read("src-greenn/preview/runtime-resf-phone-v1.js")]]) {
  const ack = source.indexOf("const ack = await readAck(response, sentForm);");
  const reject = source.indexOf("if (!ack.ok)", ack);
  const binding = source.indexOf("const binding = setPendingLead(form, updAccepted, correlationId);", reject);
  const stage = source.indexOf("window.MNTUPD.stage({ack:true,binding", binding);
  const redirect = source.indexOf('window.location.assign("/obrigado/");', stage);
  assert(ack >= 0 && reject > ack && binding > reject && stage > binding && redirect > stage &&
    /return;\s*\}\s*const updAccepted/.test(source.slice(reject,binding)) &&
    (source.match(/setPendingLead\(/g)||[]).length === 2,
    name + ": marker and UPD only after validated ACK; redirect remains last");
}

assert(thankyou.includes('const LEAD_PENDING_KEY = "mnt.lead.pending.v2";'),"thank-you consumes v2 marker");
assert(thankyou.includes('const LEGACY_LEAD_PENDING_KEY = "mnt.lead.pending.v1";'),"thank-you preserves rollout compatibility with v1");
assert(thankyou.includes("if (leadContext === null) { window.MNTUPD?.clear(); return false; }"),"invalid/missing marker clears UPD and fails closed");
assert(thankyou.includes("...leadContext"),"lead success carries controlled project context");
assert(thankyou.includes("/[<>@\\r\\n]/"),"thank-you rejects obviously unsafe business-label input");

assert(core.includes('key==="payment_simulation"||key==="negotiate_scenario"'),"shared Measurement normalizes payment simulation to existing negotiation semantic");
assert(core.includes('intent("negotiate_scenario","form",place,c)'),"payment/negotiation form intent emits negotiate_scenario");
assert(core.includes('exactProject()?"request_project_conditions":"request_conditions"'),"conditions distinguish exact-project vs portfolio semantics");
assert(core.includes('intent("schedule_visit","form",place,c)'),"form-based visit emits schedule_visit");
assert(core.includes('projectFloating.matches(".mnt-contact-float")'),"CAPIITOLO floating form CTA is measured");
assert(core.includes('intent("whatsapp_contact","whatsapp","floating",c)'),"floating WhatsApp remains secondary intent");

for(const [name,html] of [["Elo Duo",elo],["Ária",aria]]){
  assert((html.match(/measurement-core\.js\?v=20261125-v3/g)||[]).length===1,name+" uses exactly one canonical measurement core");
  assert((html.match(/measurement-form\.js\?v=20261125-v3/g)||[]).length===1,name+" uses exactly one canonical form dispatcher");
  assert(!html.includes('function emit(event,extra={})'),name+" contains no duplicate legacy dispatcher");
  assert(html.includes('data-project-intent="conditions" data-form-intent="conditions"'),name+" conditions intent preserved");
}
assert(core.includes('intent("whatsapp_contact","whatsapp"'),"canonical WhatsApp contact intent");
assert(aria.includes('data-form-intent="payment_simulation"')&&core.includes('intent("negotiate_scenario","form",place,c)'),"Ária payment simulation normalized by shared core");
assert(aria.includes('id="visita"')&&core.includes('t.closest(".mt-negotiation,#visita")')&&core.includes('intent("schedule_visit","whatsapp",pageMeta().page_identity==="aria_higienopolis_project"?"content":"negotiation",selected())'),"Ária visit WhatsApp distinguished by shared core");

assert(m203.includes("Exact-project “Simular forma de pagamento”")&&m203.includes("`negotiate_scenario`"),"M2-03 records approved payment semantic");
assert(m204.includes("Simular forma de pagamento")&&m204.includes("mnt_intent.intent_type = negotiate_scenario"),"M2-04 records approved SECONDARY normalization");
assert(m209.includes("mnt.lead.pending.v2")&&m209.includes("project_name?:")&&m209.includes("offer_name?:"),"M2-09 records privacy-preserving marker v2");

if(process.exitCode) process.exit(process.exitCode);
console.log("M5-07 lead semantics static validation: PASS");
