#!/usr/bin/env node
import {readFileSync} from "node:fs";
import {execFileSync} from "node:child_process";
import assert from "node:assert/strict";
import {mapApprovedText} from "./lib/approved-text-deltas-20261230.mjs";
import {isG01ApprovedPath,assertG01ApprovedSnapshot} from "./lib/resf-g01-approved-snapshot.mjs";
const path="src-greenn/empreendimentos/universo-tatuape-orbita/index.html";
const base="3acd0a9228ebaf4d368fba40052f1ff41c0cbca2";
const source=readFileSync(path,"utf8");
const prior=execFileSync("git",["show",base+":"+path],{encoding:"utf8"});
// MNT 2026-12-20 (SFJM, reconciliacao de gates historicos). Este contrato foi escrito em 15/11 e SUPERADO pela decisao aprovada
// cc78efe0 (23/11/2026, docs/frameworks/resf/v1/RESF_ORBITA_PAGE_MODEL_2026-11-23.md §§3,4,8,12): facts em banda unica, "Consultar Valor",
// sem seletor 1814/1305, sem galeria Wikimedia de 3 fotos, sem Product/Offer e sem FloorPlan AP0609. docs/BLOCKED_ACTIONS.md (24/11/2026)
// PROIBE restaurar Product/Offer/preco historico sem preco vigente confirmado e PR propria. Cada exigencia revogada abaixo foi trocada por
// uma guarda de NAO RESTAURACAO (mais restritiva), e as invariantes ainda aplicaveis permanecem. Prova: o validador anterior passava em
// cc78efe0^ e so deixou de passar em cc78efe0. Complemento: igualdade byte a byte com o snapshot G01 aprovado (#659-#661).
assert.ok(isG01ApprovedPath(path),"Orbita must stay a governed G01 route");
assertG01ApprovedSnapshot(path,source);
const pattern=/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
const get=(s)=>{const all=[...s.matchAll(pattern)];assert.equal(all.length,1);return {raw:all[0][1],json:JSON.parse(all[0][1])}};
const a=get(prior),b=get(source);
const removeLegacyHeroMeta = html => html.replace(/\.hero-meta\{[^}]*\}\.hero-meta strong\{[^}]*\}\.hero-meta span\{[^}]*\}/,"").replace(/<div class="hero-meta">[\s\S]*?<\/div><a class="hero-cta"/,'<a class="hero-cta"');
assert(!source.includes("hero-meta"),"RESF V1 forbids duplicated legacy hero-meta");
assert(source.includes('data-plant-groups'),"Grouped floorplan controls must exist");
assert(source.includes('data-plant-group="Residencial"')&&source.includes('data-plant-group="Comercial"')&&source.includes('data-plant-group="Implantação"'),"All three categories required");
assert(source.includes('class="wrap tour-grid"')&&source.includes('class="tour-image"'),"Editorial 360 tour requires two-column media/text");
// [supera L17/L18: galeria editorial de 3 fotos do bairro] removida em cc78efe0 (modelo §8: tres imagens externas Wikimedia e creditos retirados).
assert.equal((source.match(/neighborhood-gallery/g)||[]).length,0,"Retired three-photo neighborhood gallery must not return");
assert.ok(!/wikimedia|wikipedia|commons\.wikimedia/i.test(source),"No external Wikimedia/Wikipedia media or credits (retired in cc78efe0)");
assert(source.includes('<form id="moretegra-lead-form"')&&source.includes('data-form-id="46"'),"Form 46 contract preserved");
assert(source.includes('https://wa.me/5511960779328'),"WhatsApp contact preserved");
const oldGraph=a.json["@graph"],graph=b.json["@graph"],find=(type)=>graph.find(n=>n["@type"]===type);
const types=["WebSite","WebPage","BreadcrumbList","Brand","ApartmentComplex","FAQPage"];
for(const type of types){
 const before=oldGraph.find(n=>n["@type"]===type),after=find(type);
 assert(before&&after,"missing "+type);
 assert.equal(after["@id"],before["@id"],"Canonical entity ID changed: "+type);
 if(type==="FAQPage"){assert.equal(after.mainEntity.length,11);assert.deepEqual(after.mainEntity.slice(0,6),JSON.parse(mapApprovedText(JSON.stringify(before.mainEntity),path)),"Previous six FAQ questions must be preserved (only approved wording)");}
}
const faqSection=(source.match(/<section class="section residences" id="faq">([\s\S]*?)<\/section>/)||[])[1]||"";
const displayed=[...faqSection.matchAll(/<details><summary>([\s\S]*?)<\/summary><p>([\s\S]*?)<\/p><\/details>/g)].map(x=>[x[1],x[2]]);
assert.equal(displayed.length,11);
// 30/12/2026, ordem do Wagner: campanha Livelo encerrada. Nao volta sem nova vigencia confirmada (orbita-livelo-pausa-delta-20261230.mjs).
assert.ok(!/livelo/i.test(source.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,"")),"Ended Livelo campaign must not return without a confirmed new term");
assert.deepEqual(displayed,find("FAQPage").mainEntity.map(q=>[q.name,q.acceptedAnswer.text]),"Visible FAQ and JSON-LD parity");
// [supera L33/L34: <section class="facts"> sem atributos e rotulo "Vagas por tipologia · confirmar"] cc78efe0 (modelo §3): banda unica de quatro facts, ticker eliminado.
assert.equal((source.match(/<section class="facts"[^>]*>/g)||[]).length,1,"Exactly one facts band");
const factBand=(source.match(/<section class="facts"[^>]*>[\s\S]*?<\/section>/)||[""])[0];
assert.deepEqual([...factBand.matchAll(/<div class="fact"><b>([^<]*)<\/b><span>([^<]*)<\/span><\/div>/g)].map(x=>x[2]),["Apartamentos","Dormitórios","São Paulo · Zona Leste","Pronto para morar"],"Four governed facts, no availability claim");
assert.ok(!/Vagas por tipologia/.test(source),"Retired parking ticker must not return");
assert(source.includes("#moretegra-lead-form.form{background:#f9f7f1"));
const expectedExtra=["Organization","ContactPoint","Person","RealEstateAgent","Service"];
for(const type of expectedExtra)assert.equal(graph.filter(n=>n["@type"]===type).length,1,"Required unique "+type);
// [supera L37: Product e Offer unicos] cc78efe0 (modelo §12) + BLOCKED_ACTIONS 24/11: nao restaurar sem preco vigente confirmado e PR propria.
const walk=(v,f)=>{if(Array.isArray(v))v.forEach(x=>walk(x,f));else if(v&&typeof v==="object"){f(v);Object.values(v).forEach(x=>walk(x,f));}};
const forbiddenTypes=new Set(["Product","Offer","AggregateOffer","OfferCatalog","PriceSpecification","UnitPriceSpecification"]);
const forbiddenKeys=new Set(["offers","price","priceCurrency","lowPrice","highPrice","availability","priceValidUntil","itemOffered"]);
walk(graph,node=>{
 for(const t of [].concat(node["@type"]||[]))assert.ok(!forbiddenTypes.has(t),"Unauthorized price/offer schema must not return: "+t);
 for(const k of Object.keys(node))assert.ok(!forbiddenKeys.has(k),"Unauthorized price/offer/availability property must not return: "+k);
 if("priceRange" in node)assert.ok(!/\d/.test(String(node.priceRange)),"priceRange cannot carry a number");
});
const ids=graph.map(n=>n["@id"]).filter(Boolean);
assert.equal(new Set(ids).size,ids.length,"@id must be unique");
const n=find("ApartmentComplex"),agent=find("RealEstateAgent"),svc=find("Service"),contact=find("ContactPoint");
const hero="https://stracctegra.blob.core.windows.net/assets/EmpreendimentoVitrine/339/ImagemPrincipal/e56e585c-b5a8-44b5-95a6-c6227d8d18ea.jpg";
const img=find("ImageObject"),floorplans=graph.filter(n=>n["@type"]==="FloorPlan");
assert.equal(graph.filter(n=>n["@type"]==="ImageObject").length,2,"Exactly primary and secondary ImageObjects");
assert.equal(img.contentUrl,hero,"Hero URL must equal approved RESF image inventory");
assert.equal(n.image[0]["@id"],img["@id"]);
assert.equal(find("WebPage").primaryImageOfPage["@id"],img["@id"]);
const secondary=graph.find(n=>n["@type"]==="ImageObject"&&n["@id"]==="https://www.moretegra.com.br/empreendimentos/universo-tatuape-orbita/#secondary-image");
assert(secondary,"Secondary ImageObject is required");
const visual=(source.match(/<section class="full"><img\b[^>]*>/)||[])[0]||"";
const actualSrc=(visual.match(/\bsrc="([^"]+)"/)||[])[1];
const actualAlt=(visual.match(/\balt="([^"]+)"/)||[])[1];
assert(actualSrc&&actualAlt&&actualSrc!==hero,"Second page visual must be distinct from hero");
// [supera L53/L54: o secundario era a 1a imagem de <section class="full">] cc78efe0 moveu o secundario para a figura de lazer de #oportunidades
// (modelo §§5,11, docs "SEO two distinct images - 39 URLs"). Invariante mantida: URL e caption do secundario = <img> visivel unico (src e alt exatos).
const secondaryImgs=[...source.matchAll(/<img\b[^>]*>/g)].map(x=>x[0]).filter(t=>(t.match(/\bsrc="([^"]+)"/)||[])[1]===secondary.contentUrl);
assert.equal(secondaryImgs.length,1,"Secondary ImageObject must match exactly one visible content image");
assert.equal((secondaryImgs[0].match(/\balt="([^"]+)"/)||[])[1],secondary.caption,"Secondary caption must match visible alt");
assert.notEqual(secondary.contentUrl,actualSrc,"Secondary image must stay distinct from the full-width visual");
assert.deepEqual(find("WebPage").image,[{"@id":img["@id"]},{"@id":secondary["@id"]}],"WebPage.image must preserve ordered primary and secondary references");
assert.equal(find("WebPage").primaryImageOfPage["@id"],img["@id"],"Primary image owner cannot change");
// [supera L57/L58: 4 FloorPlans] cc78efe0 (modelo §12) removeu o FloorPlan especifico AP0609 (69 m2) e sua referencia interna: restam 3 plantas oficiais (1, 2 e 3 dormitorios).
assert.equal(floorplans.length,3);
assert.deepEqual(floorplans.map(x=>x["@id"].split("#")[1]).sort(),["floorplan-1d","floorplan-2d","floorplan-3d"]);
assert.equal(n.accommodationFloorPlan.length,3);
assert(floorplans.every(x=>n.accommodationFloorPlan.some(y=>y["@id"]===x["@id"])));
const plantsMatch=source.match(/const plants=(\[[\s\S]*?\]);const pTabs=/);
assert(plantsMatch,"Plants data must exist");
const displayedPlants=JSON.parse(plantsMatch[1]);
assert.equal(displayedPlants.length,15,"All fifteen official floorplan/implantation views required");
assert(displayedPlants.every(p=>p.length===4&&p[3].startsWith("https://stracctegra.blob.core.windows.net/assets/EmpreendimentoVitrine/339/Planta/")));
for(const u of floorplans.filter(p=>p.image).map(p=>p.image))assert(displayedPlants.some(p=>p[3]===u),"Original modeled plan must remain visible");
assert(source.includes('https://arquivos.tegraincorporadora.com.br/tour360/orbita/'),"Tour must point to official 360");
// [supera L67-L70: plano AP0609 69 m2 e Product.image] AP0609 retirado em cc78efe0; guarda de nao restauracao e hero preservado no ApartmentComplex/OG.
assert.ok(!floorplans.some(x=>x.floorSize?.value===69||/AP0609/i.test(JSON.stringify(x))),"Retired AP0609 FloorPlan must not return");
assert.ok(!/AP0609/i.test(JSON.stringify(graph)),"No AP0609 reference in structured data");
assert.equal(n.image[0]["@id"],img["@id"]);
assert(source.includes('content="'+hero+'"'),"Approved OG image URL unchanged");

assert.equal(n.address.streetAddress,"Avenida Celso Garcia, 5040");
assert.equal(n.address.postalCode,"03064-000");
// [supera L75-L83: Product/Offer 1814 R$343.900, unidade 1305 R$645.800, selector data-orbita-unit] revogados por cc78efe0 (modelo §§4,12) e por
// BLOCKED_ACTIONS 24/11. Nao ha preco vigente confirmado: a pagina vende por "Consultar Valor". Guardas de nao restauracao:
for(const banned of ['data-orbita-unit','R$ 343.900','R$ 645.800','343.900','645.800','343900','645800','Unidade 1814','Unidade 1305','Unidade 2408'])assert.ok(!source.includes(banned),"Retired historical price/unit selector must not return: "+banned);
assert.equal(source.split('<h2 class="price-amount">Consultar Valor</h2>').length,2,"Value block must stay Consultar Valor");
// Links antigos ?unidade= seguem mapeando so a tipologia (modelo §4), sem preco nem disponibilidade, uma unica vez.
const legacyScripts=source.match(/<script>\(\(\)=>\{"use strict";const legacy=\{[^}]*\};/g)||[];
assert.equal(legacyScripts.length,1,"Single legacy ?unidade= typology mapper");
assert.equal(legacyScripts[0],'<script>(()=>{"use strict";const legacy={"1814":"1 dormitório","2408":"2 dormitórios","1305":"3 dormitórios"};',"Legacy mapper may only map unit ids to typology");
assert.equal(contact.telephone,"+5511960779328");
assert.equal(agent.identifier.value,"209.905-F");
assert.equal(svc.provider["@id"],"https://www.moretegra.com.br/#tegra-vendas");
assert.deepEqual(agent.address,n.address,"On-site RealEstateAgent address must match the exact Orbita project address");
assert.equal(agent.image,"https://s3-gdigital.s3.amazonaws.com/gdigital/313/sNzJJWhmmsjkZjUV7gCKTgrlzRINCD6yDIAvkZOJ.webp","RealEstateAgent photo must match approved Home business profile");
assert.equal(agent.address.streetAddress,"Avenida Celso Garcia, 5040");
// [supera L91: "Unidade 1814 · 1 dormitório" visivel] revogado (ver guardas L75-L83); referencia comercial vigente = "Consultar Valor".
assert(source.includes("CRECI-SP 209.905-F"),"Agent credentials must be visible");
console.log("PASS: Orbita commercial entities, approved primary ImageObject and official FloorPlans grounded; original address/FAQ and HTML frozen");
