import fs from "node:fs";

function read(path){return fs.readFileSync(path,"utf8")}
function assert(condition,message){if(!condition){console.error("FAIL:",message);process.exitCode=1}else console.log("PASS:",message)}
function count(text,needle){return text.split(needle).length-1}

const runtime=read("src-greenn/preview/runtime.js");
const home=read("src-greenn/preview/index.html");
const homeJs=read("src-greenn/moretegra.js");
const elo=read("src-greenn/empreendimentos/caminhos-da-lapa-elo-duo/index.html");
const aria=read("src-greenn/empreendimentos/aria-higienopolis/index.html");
const ledge=read("src-greenn/empreendimentos/ledge-brooklin/index.html");
const soma=read("src-greenn/empreendimentos/soma-perdizes/index.html");
const zahle=read("src-greenn/empreendimentos/zahle-jardins/index.html");
const ypy=read("src-greenn/empreendimentos/ypy-alto-do-ipiranga/index.html");
const bem=read("src-greenn/empreendimentos/bem-moema/index.html");
const mozae=read("src-greenn/empreendimentos/mozae-higienopolis/index.html");
const bueno=read("src-greenn/empreendimentos/bueno-brandao-257/index.html");
const chateau=read("src-greenn/empreendimentos/chateau-jardin/index.html");
const reserva=read("src-greenn/empreendimentos/reserva-caminhos-da-lapa/index.html");
const nova=read("src-greenn/empreendimentos/nova-vivere/index.html");
const garden=read("src-greenn/empreendimentos/garden-design/index.html");
const cap=read("src-greenn/empreendimentos/capiitolo-piero-lissoni/index.html");
const capSource=read("experiments/capiitolo-editorial-v3/index.html");

for(const [key,value] of Object.entries({
  conditions:"Condições e disponibilidade",
  schedule_visit:"Agendar visita",
  payment_simulation:"Simular forma de pagamento",
  specialist:"Falar com especialista",
  negotiate_scenario:"Negociar meu cenário"
})){
  assert(runtime.includes(`${key}: "${value}"`),`runtime allowlists ${key}`);
}
assert(runtime.includes('const formIntentTarget = element.closest("[data-form-intent]");'),"runtime observes only explicit data-form-intent controls");
assert(runtime.includes('if (formIntentTarget) applyFormIntent(formIntentTarget.dataset.formIntent);'),"runtime applies controlled intent key");
assert(runtime.includes('if (!value || !(intent instanceof HTMLSelectElement)) return false;'),"runtime fails closed for invalid mapping/select");
assert(runtime.includes('if (![...intent.options].some((option) => option.value === value)) return false;'),"runtime refuses unmapped form values");

for(const [name,text] of [["Home",home],["Elo Duo",elo],["Ária",aria],["Ledge",ledge],["Soma",soma],["Zahle",zahle],["YPY",ypy],["Bem Moema",bem],["Mozae",mozae],["Bueno",bueno],["Château",chateau],["Reserva",reserva],["Nova Vivere",nova],["Garden Design",garden],["CAPIITOLO source",capSource]]){
  assert(text.includes('value="Negociar meu cenário"'),`${name} exposes controlled Negociar meu cenário option`);
}

assert(home.includes('href="#formulario" data-form-intent="negotiate_scenario">Quero negociar meu cenário</a>'),"Home negotiation CTA preserves its intent");
assert(home.includes('href="#formulario" data-form-intent="conditions">Receber condições</a>'),"Home conditions CTA preserves conditions intent");
assert(homeJs.includes('data-interest="${escapeHtml(interestValue)}" data-form-intent="${escapeHtml(project.formIntent || "conditions")}"'),"Home project cards preserve controlled per-project intent");
assert((home.match(/data-form-anchor/g)||[]).length===1,"Home exposes exactly one post-interest context mount");
assert(!home.includes('id="formulario" class="mt-form-anchor"'),"Home interest mount does not duplicate #formulario");
assert(homeJs.includes('function ensureInterestContext(root)')&&homeJs.includes('data-interest-gallery'),"Home preserves post-interest gallery journey");
assert(homeJs.includes('function projectSearchLead(project)')&&homeJs.includes('mt-project-search-lead'),"Home renders semantic project-card copy");
assert(homeJs.includes('"Preço a partir de"'),"Home regular price labels expose natural price intent");
assert(homeJs.includes('data-form-intent="conditions"\n         aria-label="Receber condições"'),"Home floating CTA preserves conditions intent");

assert(elo.includes('data-project-intent="conditions" data-form-intent="conditions"'),"Elo Duo commercial CTA maps to conditions");
assert(elo.includes('data-project-intent="floating-conditions" data-form-intent="conditions"'),"Elo Duo floating CTA maps to conditions");

assert(aria.includes('data-project-intent="schedule-visit" data-form-intent="schedule_visit"'),"Ária visit CTA maps to schedule visit");
assert(aria.includes('data-project-intent="payment-simulation" data-form-intent="payment_simulation"'),"Ária payment CTA maps to payment simulation");
assert(count(aria,'data-form-intent="conditions"')>=3,"Ária conditions CTAs consistently map to conditions");
assert(ledge.includes('data-form-intent="conditions">Receber condições ↓</a>'),"Ledge hero CTA maps to conditions");
assert(ledge.includes('data-form-intent="schedule_visit">Agendar atendimento'),"Ledge visit CTA maps to schedule visit");
assert(soma.includes('data-form-intent="conditions">Receber condições ↓</a>'),"Soma hero CTA maps to conditions");
assert(soma.includes('data-project-intent="floating-conditions" data-form-intent="conditions"'),"Soma floating CTA maps to conditions");
assert(zahle.includes('data-form-intent="conditions">Receber condições ↓</a>'),"Zahle hero CTA maps to conditions");
assert(zahle.includes('data-project-intent="floating-conditions" data-form-intent="conditions"'),"Zahle floating CTA maps to conditions");
assert(ypy.includes('data-form-intent="conditions">Receber condições ↓</a>'),"YPY hero CTA maps to conditions");
assert(ypy.includes('data-project-intent="floating-conditions" data-form-intent="conditions"'),"YPY floating CTA maps to conditions");
assert(/<a\b(?=[^>]*class="btn yellow")(?=[^>]*href="#formulario")(?=[^>]*data-form-intent="conditions")[^>]*>Receber condições →<\/a>/.test(bem),"Bem Moema hero CTA maps to conditions");
assert(/<a\b(?=[^>]*class="quick-lead")(?=[^>]*href="#formulario")(?=[^>]*data-form-intent="conditions")[^>]*>Receber condições<\/a>/.test(bem),"Bem Moema floating CTA maps to conditions");
assert(mozae.includes('data-form-intent="conditions">Receber condições ↓</a>'),"Mozae hero CTA maps to conditions");
assert(mozae.includes('data-project-intent="floating-conditions" data-form-intent="conditions"'),"Mozae floating CTA maps to conditions");
assert(bueno.includes('data-form-intent="conditions">Receber condições ↓</a>'),"Bueno hero CTA maps to conditions");
assert(bueno.includes('data-project-intent="floating-conditions" data-form-intent="conditions"'),"Bueno floating CTA maps to conditions");
assert(chateau.includes('data-form-intent="conditions">Receber condições ↓</a>'),"Château hero CTA maps to conditions");
assert(chateau.includes('data-project-intent="floating-conditions" data-form-intent="conditions"'),"Château floating CTA maps to conditions");
assert(/<a\b(?=[^>]*class="hero-cta")(?=[^>]*href="#formulario")(?=[^>]*data-form-intent="schedule_visit")[^>]*>Agende sua visita e conheça as oportunidades disponíveis ↓<\/a>/.test(reserva),"Reserva hero CTA maps to schedule_visit");
assert(/<a\b(?=[^>]*class="mt-quick-lead")(?=[^>]*data-project-intent="floating-conditions")(?=[^>]*href="https:\/\/wa\.me\/5511960779328\?text=[^"]+")[^>]*>Consulte disponibilidade<\/a>/.test(reserva),"Reserva floating CTA must preserve approved WhatsApp availability consultation");
assert(nova.includes('data-form-intent="conditions">Receber condições ↓</a>'),"Nova Vivere hero CTA maps to conditions");
assert(nova.includes('data-project-intent="floating-conditions" data-form-intent="conditions"'),"Nova Vivere floating CTA maps to conditions");
assert(/<a\b(?=[^>]*class="hero-cta")(?=[^>]*href="#formulario")(?=[^>]*data-form-intent="conditions")[^>]*>Receba condições e agende sua visita ↓<\/a>/.test(garden),"Garden Design hero CTA maps to conditions");
assert(garden.includes('data-project-intent="floating-conditions" data-form-intent="conditions"'),"Garden Design floating CTA maps to conditions");
// M5-06: verify the real regional embed AND the lead-generating click contract.
// No invented exact pin, no static placeholder, and no dependency on one Google Maps hostname.
const mapProjects=[["Ledge",ledge,"Ledge%20Brooklin"],["Soma",soma,"Soma%20Perdizes"],["Zahle",zahle,"Zahle%20Jardins"],["YPY",ypy,"YPY%20Alto%20do%20Ipiranga"],["Bem",bem,"Bem%20Moema"],["Mozae",mozae,"Mozae%20Higien%C3%B3polis"],["Bueno",bueno,"Bueno%20Brand%C3%A3o%20257"],["Château",chateau,"Ch%C3%A2teau%20Jardin"],["Reserva",reserva,"Reserva%20Caminhos%20da%20Lapa"],["Nova Vivere",nova,"Nova%20Vivere"],["Garden Design",garden,"Garden%20Design"]];
// Exceção exata autorizada por Wagner em 05/12/2026 (PR #687): o iframe do Google carregava antes do aceite no banner.
// Só o Bem Moema usa o mapa OpenStreetMap estático (imagem na Green, zero requisição ao Google) e DEVE usá-lo;
// todas as outras páginas continuam exigindo o iframe do Google.
const OSM_MAP_PROJECTS=new Set(["Bem"]);
const OSM_IMG_RE=/<img\b(?=[^>]*class="map-img")[^>]*>/i;
// Devolve [[ok,mensagem],...] sem registrar nada, para o laço real e os testes negativos usarem a mesma regra.
const regionalMapChecks=(name,html)=>{
  if(OSM_MAP_PROJECTS.has(name)){
    const img=html.match(OSM_IMG_RE)?.[0]||"";
    return [
      [!/<iframe\b[^>]*maps\.google\.com/i.test(html),`${name} must not load the Google Maps embed before consent`],
      [/\bsrc="https:\/\/s3-gdigital\.s3\.amazonaws\.com\/gdigital\/313\/mapa-localizacao-[a-z0-9-]+-openstreetmap-1600x900\.webp"/.test(img)&&/\balt="Mapa da região[^"]*"/.test(img),`${name} renders a real regional map`],
      [/\bloading="lazy"/.test(img)&&/\bwidth="1600"/.test(img)&&/\bheight="900"/.test(img),`${name} map is lazy-loaded and non-interactive behind the CTA overlay`]
    ];
  }
  const region=html.match(/<iframe\b[^>]*title="Mapa da região[^"]*"[^>]*>/i)?.[0]||"";
  const url=region.match(/\bsrc="([^"]+)"/)?.[1]||"";
  return [
    [/^https:\/\/(?:maps\.google\.com\/maps|www\.google\.com\/maps\?)/.test(url)&&url.includes("output=embed")&&url.includes("q="),`${name} renders a real regional map`],
    [/\bloading="lazy"/.test(region)&&/\baria-hidden="true"/.test(region),`${name} map is lazy-loaded and non-interactive behind the CTA overlay`]
  ];
};
// Negative tests for the exception: Google embed restored on Bem, tampered image source, and OSM image leaking to another page.
{
  const osmImg=bem.match(OSM_IMG_RE)?.[0]||"";
  const googleFrame='<iframe title="Mapa da região de Moema" loading="lazy" src="https://maps.google.com/maps?hl=pt-BR&output=embed&q=Moema&z=14" aria-hidden="true"></iframe>';
  const rejected=(name,html)=>regionalMapChecks(name,html).some(([ok])=>!ok);
  assert(osmImg.length>0,"Bem OSM map image present");
  assert(rejected("Bem",bem.replace(osmImg,googleFrame)),"Bem with the Google embed restored is rejected");
  assert(rejected("Bem",bem.replace("openstreetmap-1600x900.webp","openstreetmap-1600x900.png")),"Bem with a tampered map image source is rejected");
  assert(rejected("Soma",soma.replace(/<iframe\b[^>]*title="Mapa da região[^"]*"[^>]*><\/iframe>/i,osmImg)),"OSM image on another page is rejected");
}
for(const [name,html,project] of mapProjects){
  for(const [ok,message] of regionalMapChecks(name,html))assert(ok,message);
  const hit=html.match(/<a\b[^>]*class="(?:mnt-)?map-hit"[^>]*><\/a>/)?.[0]||"";
  const destination=hit.match(/\bhref="([^"]+)"/)?.[1]||"";
  assert(destination.startsWith("https://wa.me/5511960779328?text=")&&destination.includes(project)&&hit.includes('target="_blank"')&&hit.includes('rel="noopener noreferrer"'),`${name} map click requests exact location through Sabrina's WhatsApp`);
  assert(/\.map-(?:visual|frame)|\.mnt-map-visual/.test(html)&&/pointer-events:none/.test(html),`${name} embedded map does not intercept touch`);
  assert(!html.includes('class="mnt-map-placeholder"'),`${name} no longer renders a map placeholder`);
  assert(html.includes('.gallery-stage img{width:100%;height:100%;object-fit:contain;'),`${name} preserves gallery framing`);
}
assert(homeJs.includes('"CAPIITOLO by Piero Lissoni": "/empreendimentos/capiitolo-piero-lissoni/"'),"Home canonical route resolver covers CAPIITOLO duplicate cards");
assert(homeJs.includes('"Nova Vivere": "/empreendimentos/nova-vivere/"'),"Home canonical route resolver covers both Nova Vivere cards");
assert(homeJs.includes('"Garden Design": "/empreendimentos/garden-design/"'),"Home canonical route resolver covers Garden Design");
assert(homeJs.includes('const detailUrl = detailUrlFor(project);'),"Home cards resolve canonical detail route before rendering actions");


assert(cap.includes("<title>CAPIITOLO Tegra Chácara Klabin | Piero Lissoni</title>"),"CAPIITOLO official title is preserved");
assert(cap.includes("<h1>CAPIITOLO Tegra<br>Chácara Klabin</h1>"),"CAPIITOLO official fallback H1 is preserved");
assert(cap.includes('rel="canonical" href="https://www.moretegra.com.br/empreendimentos/capiitolo-piero-lissoni/"'),"CAPIITOLO canonical route is unchanged");
assert(cap.includes("<strong>Capitolo Tegra</strong>") && cap.includes("<strong>Capitolo by Piero Lissoni</strong>"),"CAPIITOLO fallback naturally covers Capitolo search variants");
assert(capSource.includes("Capitolo Tegra") && capSource.includes("Capitolo by Piero Lissoni"),"rendered CAPIITOLO content covers Capitolo search variants");
assert(capSource.includes('data-form-intent="conditions">Receber condições ↓</a>'),"CAPIITOLO hero is single-purpose conditions CTA");
assert(!capSource.includes("Receber condições e agendar visita"),"CAPIITOLO mixed-intent hero CTA is removed");
assert(capSource.includes('data-form-intent="schedule_visit">Agendar visita'),"CAPIITOLO retains separate visit CTA");
assert(cap.includes('data-form-intent="conditions">Receber condições <span>↓</span></a>'),"CAPIITOLO inserted commercial CTA maps to conditions");
assert(capSource.includes("function initializeCapiitoloConditions()") && capSource.includes("initializeCapiitoloConditions();"),"CAPIITOLO initializes commercial controller in rendered editorial source");
assert(capSource.includes('conditionOption.value="Condições e disponibilidade — CAPIITOLO, unidade 33, "') && capSource.includes('chooseCondition(Object.hasOwn(conditions,selected)?selected:"promocional");'),"CAPIITOLO initializes whitelisted commercial units for direct links");
assert(capSource.includes('target.closest(\'[data-form-intent="conditions"]\')') && capSource.includes("intent.value=conditionOption.value;"),"CAPIITOLO condition CTA restores specific selection even after manual intent change");
assert(runtime.includes('intent.replace(/^Condições e disponibilidade — CAPIITOLO, unidade 33, (promocional|à vista)$/'),"CRM removes only duplicated CAPIITOLO label, retaining unit/payment");


const sourceFiles=[home,elo,aria,ledge,soma,zahle,ypy,bem,mozae,bueno,chateau,reserva,nova,garden,capSource];
const allowed=new Set(["conditions","schedule_visit","payment_simulation","specialist","negotiate_scenario"]);
for(const [index,text] of sourceFiles.entries()){
  for(const match of text.matchAll(/data-form-intent="([^"]+)"/g)){
    assert(allowed.has(match[1]),`all static CTA intent keys are allowlisted [source ${index}: ${match[1]}]`);
  }
}

if(process.exitCode) process.exit(process.exitCode);
console.log("M5-06 CTA/Form journey static validation: PASS");
