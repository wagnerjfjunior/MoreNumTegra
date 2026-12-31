import {applyPageIdentityDelta} from "./page-identity.mjs";
import {applyDecemberValuesDelta,hasDecemberValuesDelta} from "./december-values-delta-20261227.mjs";
import {applyGardenGalleryDelta,hasGardenGalleryDelta} from "./garden-gallery-delta-20261229.mjs";
import {applyHelborMediaDelta,hasHelborMediaDelta} from "./helbor-media-delta-20261229.mjs";
import {applyVilaAnastacioDelta,hasVilaAnastacioDelta} from "./vila-anastacio-delta-20261230.mjs";
import {applyApprovedTextDeltas,hasApprovedTextDeltas} from "./approved-text-deltas-20261230.mjs";
import {applyOdeLinksDelta,hasOdeLinksDelta} from "./ode-links-delta-20261230.mjs";
import {applyCalculatorRemovalDelta,hasCalculatorRemovalDelta} from "./calculator-removal-delta-20261230.mjs";
import {applyFormPrivacyNoticeDelta,hasFormPrivacyNoticeDelta} from './form-privacy-notice-delta-20261220.mjs';
import {applyWaGateDelta} from "./wa-gate-delta-20261220.mjs";
import {isStaticPagePath,assertStaticPageSnapshot} from "./static-pages-snapshot-20261230.mjs";
import {isG01ApprovedPath,assertG01ApprovedSnapshot} from "./resf-g01-approved-snapshot.mjs";
import assert from "node:assert/strict";
import {repairConsentMeasurementHtml} from "./consent-measurement-repair.mjs";
import {readFileSync} from "node:fs";
import {execFileSync} from "node:child_process";
import {applyWaBadgeDelta} from "./wa-badge-delta-20261206.mjs";
const BASE="3dca8bcad72a0b7f259cfae4088a73b2e70d7f04";
const MANAGER='/src-greenn/preview/consent-v3.js?v=20261125-final';
const dynamic=new Set(["src-greenn/empreendimentos/capiitolo-piero-lissoni/index.html","src-greenn/empreendimentos/dsg-itaim/index.html"]);
export function applyV3(s,path){
 if(dynamic.has(path)){
  const i=s.toLowerCase().indexOf("</head>");assert(i>0,path+" missing head");
  let n=0;
  const head=s.slice(0,i).replace(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi,(m,a,b)=>{
   if((b.includes("default_consent")||b.includes("gtm.start"))&&!a.includes("ld+json")){n++;return "";}
   return m;
  });
  assert.equal(n,2,path+" original bootstrap count");
  s=head+s.slice(i);
  const lines=s.split("\n");
  assert.equal(lines.filter(x=>x.trimStart().startsWith('const gtm=doc.createElement("script")')).length,1);
  assert.equal(lines.filter(x=>x.trimStart().startsWith('const ns=doc.createElement("noscript")')).length,1);
  s=lines.filter(x=>!x.trimStart().startsWith('const gtm=doc.createElement("script")')&&!x.trimStart().startsWith('const ns=doc.createElement("noscript")')).join("\n");
  const find='      const doc=new DOMParser().parseFromString(html,"text/html");';
  const insert=find+'\n      // The effective commercial document is written by this adapter: initialize V3 there.\n      const consentScript=doc.createElement("script");\n      consentScript.src="'+MANAGER+'";\n      doc.head.insertBefore(consentScript,doc.head.firstChild);\n      doc.querySelectorAll(\'script[src^="/src-greenn/preview/"]\').forEach(node=>{node.src=node.getAttribute("src").split("?")[0]+"?v=20261125-v3";});';
  assert.equal(s.split(find).length,2);
  return s.replace(find,insert);
 }
 let z=s.replace(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi,(m,a,b)=>{
  if(/\bsrc\s*=/i.test(a))return m;
  if(b.includes("default_consent"))return "";
  if((b.includes("gtm.start")||b.includes("googletagmanager.com/gtm.js")||a.includes("mnt-gtm-pilot"))&&(b.includes("GTM-PGCR4R47")||a.includes("mnt-gtm-pilot")))return "";
  return m;
 });
 z=z.replace(/<noscript\b[^>]*>[\s\S]*?<\/noscript\s*>/gi,m=>m.includes("googletagmanager.com/ns.html")?"":m);
 z=z.replace(/<script\s+src="\/src-greenn\/preview\/consent-v3\.js[^"]*"\s*><\/script>\s*/gi,"");
 z=z.replace(/<head\b[^>]*>/i,m=>m+'\n<script src="'+MANAGER+'"></script>\n');
 for(const f of ["runtime.js","measurement-core.js","measurement-form.js","thank-you-measurement.js","agentic-web.js"]){
  z=z.replace(new RegExp("(/src-greenn/preview/"+f.replace(".","\\.")+")(?:\\?[^\\\"]*)?(?=\\\")","g"),"$1?v=20261125-v3");
 }
 z=z.replace(/(\/src-greenn\/blog\/measurement-editorial\.js)(?:\?[^"]*)?(?=")/g,"$1?v=20261125-v3");
 return z;
}
export function verifiedPreV3(path){
 const before=execFileSync("git",["show",BASE+":"+path],{encoding:"utf8"});
 const current=readFileSync(path,"utf8");
 // Later approved G01 release: exact immutable equality, not a consent bypass.
 if(isStaticPagePath(path)){assertStaticPageSnapshot(path,current);return before;}
 if(isG01ApprovedPath(path)){assertG01ApprovedSnapshot(path,current);return before;}
 // G03 form-only candidate: immutable exact snapshot, with explicit negative regression tests.
 if(new Set(["src-greenn/empreendimentos/soma-perdizes/index.html","src-greenn/empreendimentos/bueno-brandao-257/index.html","src-greenn/empreendimentos/jerivas-caminhos-da-lapa/index.html","src-greenn/empreendimentos/ledge-brooklin/index.html","src-greenn/empreendimentos/studios-berrini/index.html","src-greenn/empreendimentos/zahle-jardins/index.html","src-greenn/empreendimentos/chateau-jardin/index.html","src-greenn/empreendimentos/chez-vous-moema/index.html","src-greenn/empreendimentos/key-moema/index.html","src-greenn/empreendimentos/ayla-moema-studio-office/index.html"]).has(path)){
  const approved=applyWaBadgeDelta(execFileSync("git",["show","274d78ac664608d3c2b7684934fdd87c261a5d76:"+path],{encoding:"utf8"}),path);
  const beforeHelborMedia=applyWaGateDelta(applyFormPrivacyNoticeDelta(approved,path),path);
  const beforeApprovedText=applyHelborMediaDelta(beforeHelborMedia,path);
  const expected=applyApprovedTextDeltas(beforeApprovedText,path);
  const check=value=>assert.equal(value,expected,path+": differs from exact G03 form candidate");
  if(hasApprovedTextDeltas(path))assert.throws(()=>check(beforeApprovedText),/differs from exact G03/);
  if(hasHelborMediaDelta(path))assert.throws(()=>check(beforeHelborMedia),/differs from exact G03/);
  if(hasFormPrivacyNoticeDelta(path))assert.throws(()=>check(approved),/differs from exact G03/);
  check(current);
  assert.equal(current.split(MANAGER).length,2,path+": V3 singleton");
  const runtime="/src-greenn/preview/runtime-resf-phone-v1.js?v=20261126-g01";
  assert.equal(current.split(runtime).length,2,path+": RESF runtime singleton");
  assert.ok(current.indexOf(MANAGER)<current.indexOf(runtime),path+": consent ordering");
  assert.throws(()=>check(current.replace(MANAGER,"")),/differs from exact G03/);
  assert.throws(()=>check(current.replace(runtime,"")),/differs from exact G03/);
  assert.throws(()=>check(current+"<!-- unauthorized drift -->"),/differs from exact G03/);
  return before;
 }
 // Exact G02 scoped candidate: preserve full byte equality and original consent ordering.
 if(new Set(["src-greenn/empreendimentos/nova-vivere/index.html","src-greenn/empreendimentos/garden-design/index.html","src-greenn/empreendimentos/reserva-caminhos-da-lapa/index.html","src-greenn/empreendimentos/ypy-alto-do-ipiranga/index.html","src-greenn/empreendimentos/bem-moema-studios-offices/index.html","src-greenn/empreendimentos/teg-sacoma/index.html","src-greenn/empreendimentos/viso-moema/index.html","src-greenn/empreendimentos/capiitolo-piero-lissoni/index.html","src-greenn/empreendimentos/dsg-itaim/index.html"]).has(path)){
  const schemaG02 = new Set(["src-greenn/empreendimentos/garden-design/index.html","src-greenn/empreendimentos/reserva-caminhos-da-lapa/index.html","src-greenn/empreendimentos/capiitolo-piero-lissoni/index.html","src-greenn/empreendimentos/dsg-itaim/index.html","src-greenn/empreendimentos/ypy-alto-do-ipiranga/index.html","src-greenn/empreendimentos/teg-sacoma/index.html","src-greenn/empreendimentos/viso-moema/index.html"]);
  const commercialG02 = new Set(["src-greenn/empreendimentos/garden-design/index.html","src-greenn/empreendimentos/capiitolo-piero-lissoni/index.html","src-greenn/empreendimentos/teg-sacoma/index.html","src-greenn/empreendimentos/viso-moema/index.html"]);
  const approved=execFileSync("git",["show",(path==="src-greenn/empreendimentos/nova-vivere/index.html"?"12cf6cc0443f0cbd75255ffd27af75c7a63ce108":commercialG02.has(path)?"3a7ff258470b86ea681430801b5fe40f4106e9aa":schemaG02.has(path)?"368c4ce1943ab2b7344604ad254ebbec8395d6ac":"1a7e0d70b4e02f41dc0bb74fd9850f079f9673e3")+":"+path],{encoding:"utf8"});
  const repair=dynamic.has(path);
  const beforePrivacyNote=applyWaBadgeDelta(repair?repairConsentMeasurementHtml(approved,path):approved,path);
  const beforeDecemberValues=applyWaGateDelta(applyFormPrivacyNoticeDelta(beforePrivacyNote,path),path);
  const beforeGardenGallery=applyDecemberValuesDelta(beforeDecemberValues,path);
  const beforeHelborMedia=applyGardenGalleryDelta(beforeGardenGallery,path);
  const beforeVilaAnastacio=applyHelborMediaDelta(beforeHelborMedia,path);
  const beforeApprovedText=applyVilaAnastacioDelta(beforeVilaAnastacio,path);
  const expected=applyApprovedTextDeltas(beforeApprovedText,path);
  const check=value=>assert.equal(value,expected,path+": differs from exact G02 scoped candidate and authorized measurement delta");
  if(hasApprovedTextDeltas(path))assert.throws(()=>check(beforeApprovedText),/differs from exact G02/);
  if(hasVilaAnastacioDelta(path))assert.throws(()=>check(beforeVilaAnastacio),/differs from exact G02/);
  if(hasDecemberValuesDelta(path))assert.throws(()=>check(beforeDecemberValues),/differs from exact G02/);
  if(hasHelborMediaDelta(path))assert.throws(()=>check(beforeHelborMedia),/differs from exact G02/);
  if(hasGardenGalleryDelta(path))assert.throws(()=>check(beforeGardenGallery),/differs from exact G02/);
  if(repair)assert.throws(()=>check(approved),/differs from exact G02/);
  if(hasFormPrivacyNoticeDelta(path))assert.throws(()=>check(beforePrivacyNote),/differs from exact G02/);
  check(current);
  assert.equal(current.split(MANAGER).length,2,path+": V3 singleton");
  assert.throws(()=>check(current.replace(MANAGER,"")),/differs from exact G02/);
  assert.throws(()=>check(current+"<!-- unauthorized drift -->"),/differs from exact G02/);
  return before;
 }
 // G02 Kronos: exact candidate from PR #664, not a blanket exception.
 if(path==="src-greenn/empreendimentos/kronos-by-tegra/index.html"){
  const approved=execFileSync("git",["show","0e258104133aca0778764416d4a5b47435a99f9a:"+path],{encoding:"utf8"});
  const beforeApprovedText=applyWaGateDelta(applyFormPrivacyNoticeDelta(approved,path),path);
  const expected=applyApprovedTextDeltas(beforeApprovedText,path);
  const check=value=>assert.equal(value,expected,path+": differs from exact scoped G02 candidate");
  if(hasApprovedTextDeltas(path))assert.throws(()=>check(beforeApprovedText),/differs from exact scoped G02/);
  if(hasFormPrivacyNoticeDelta(path))assert.throws(()=>check(approved),/differs from exact scoped G02/);
  check(current);
  assert.equal(current.split(MANAGER).length,2,path+": V3 singleton");
  assert.throws(()=>check(current.replace(MANAGER,"")),/differs from exact scoped G02/);
  return before;
 }
 let expected=applyWaBadgeDelta(applyV3(before,path),path);
 // Explicitly authorized post-V3 home edits (#639 and #640); retain exact equality for every other byte.
 if(path==="src-greenn/preview/index.html"){
  const image="https://helbor.com.br/storage/development/gallery/2026/03/13/Vista_aerea_Rua_Jardim_Vivas_a39ff60521.jpg";
  assert.equal(expected.split(image).length,3);
  expected=expected.split(image).join("https://s3-gdigital.s3.amazonaws.com/gdigital/313/Vista_aerea_Rua_Jardim.webp");
  assert.equal(expected.split("O player é carregado apenas quando você iniciar o vídeo.").length,2);
  expected=expected.replace("O player é carregado apenas quando você iniciar o vídeo.","Toque para carregar o vídeo externo do YouTube. A reprodução automática depende das suas preferências de cookies e das condições do dispositivo.");
  assert.equal(expected.split("moretegra.js?v=20261124-fgts-contexto").length,2);
  expected=expected.replace("moretegra.js?v=20261124-fgts-contexto","moretegra.js?v=20261126-poster-stable");
  // Authorized critical-path-only homepage changes: exact substitutions, no relaxed comparisons.
  for(const [oldValue,newValue] of [["<script src=\"/src-greenn/preview/consent-v3.js?v=20261125-final\"></script>\n\n  <meta charset=\"utf-8\">","  <meta charset=\"utf-8\">\n  <link rel=\"preconnect\" href=\"https://s3-gdigital.s3.amazonaws.com\">\n  <link rel=\"preload\" as=\"image\" href=\"https://s3-gdigital.s3.amazonaws.com/gdigital/313/Tegra-Incorporadora-Perspectiva-Ilustrada-Caminhos-da-Lapa-Rua-Fortunato-Ferraz-1200x630.webp\" fetchpriority=\"high\">\n  <link rel=\"preload\" as=\"style\" href=\"/src-greenn/moretegra.css\">\n  <link rel=\"preload\" as=\"style\" href=\"/src-greenn/preview/runtime.css\">\n<script src=\"/src-greenn/preview/consent-v3.js?v=20261125-final\"></script>"],["  <link rel=\"preconnect\" href=\"https://s3-gdigital.s3.amazonaws.com\" crossorigin>\n",""],["<img class=\"mt-footer-logo\" src=\"/assets/brand/tegra-vendas-256.webp\" alt=\"Tegra\"","<img class=\"mt-footer-logo\" src=\"/assets/brand/tegra-vendas-256.webp\" width=\"256\" height=\"256\" alt=\"Tegra\""],["<img loading=\"lazy\" decoding=\"async\" src=\"https://s3-gdigital.s3.amazonaws.com/gdigital/313/Vista_aerea_Rua_Jardim.webp\"","<img loading=\"lazy\" decoding=\"async\" fetchpriority=\"low\" width=\"1668\" height=\"1080\" src=\"https://s3-gdigital.s3.amazonaws.com/gdigital/313/Vista_aerea_Rua_Jardim.webp\""]]){
   assert.equal(expected.split(oldValue).length,2,"critical rendering baseline");
   expected=expected.replace(oldValue,newValue);
  }
  assert.equal(expected.split("<script src=\"/src-greenn/preview/consent-v3.js?v=20261125-final\"></script>").length,2,"V6 manager singleton");
  expected=expected.replace("<script src=\"/src-greenn/preview/consent-v3.js?v=20261125-final\"></script>","<script src=\"/src-greenn/preview/consent-v3.js?v=20261125-final\" defer></script>");
  // V7: exact responsive asset substitutions; all other bytes remain governed.
  for(const [oldValue,newValue] of [["<link rel=\"preload\" as=\"image\" href=\"https://s3-gdigital.s3.amazonaws.com/gdigital/313/Tegra-Incorporadora-Perspectiva-Ilustrada-Caminhos-da-Lapa-Rua-Fortunato-Ferraz-1200x630.webp\" fetchpriority=\"high\">","<link rel=\"preload\" as=\"image\" imagesrcset=\"/assets/home/hero-caminhos-da-lapa-960.webp 960w, https://s3-gdigital.s3.amazonaws.com/gdigital/313/Tegra-Incorporadora-Perspectiva-Ilustrada-Caminhos-da-Lapa-Rua-Fortunato-Ferraz-1200x630.webp 1200w\" imagesizes=\"(min-width: 980px) 42vw, 100vw\" fetchpriority=\"high\">"],["<img src=\"https://s3-gdigital.s3.amazonaws.com/gdigital/313/Tegra-Incorporadora-Perspectiva-Ilustrada-Caminhos-da-Lapa-Rua-Fortunato-Ferraz-1200x630.webp\" width=\"1200\" height=\"630\" alt=\"Perspectiva ilustrada do Caminhos da Lapa, empreendimento Tegra em São Paulo\" fetchpriority=\"high\" decoding=\"async\">","<img src=\"https://s3-gdigital.s3.amazonaws.com/gdigital/313/Tegra-Incorporadora-Perspectiva-Ilustrada-Caminhos-da-Lapa-Rua-Fortunato-Ferraz-1200x630.webp\" srcset=\"/assets/home/hero-caminhos-da-lapa-960.webp 960w, https://s3-gdigital.s3.amazonaws.com/gdigital/313/Tegra-Incorporadora-Perspectiva-Ilustrada-Caminhos-da-Lapa-Rua-Fortunato-Ferraz-1200x630.webp 1200w\" sizes=\"(min-width: 980px) 42vw, 100vw\" width=\"1200\" height=\"630\" alt=\"Perspectiva ilustrada do Caminhos da Lapa, empreendimento Tegra em São Paulo\" fetchpriority=\"high\" decoding=\"async\">"],["<img loading=\"lazy\" decoding=\"async\" fetchpriority=\"low\" width=\"1668\" height=\"1080\" src=\"https://s3-gdigital.s3.amazonaws.com/gdigital/313/Vista_aerea_Rua_Jardim.webp\" alt=\"Vista aérea da Rua Jardim e do entorno residencial na Lapa, Zona Oeste de São Paulo\">","<img loading=\"lazy\" decoding=\"async\" fetchpriority=\"low\" width=\"1920\" height=\"1080\" src=\"https://s3-gdigital.s3.amazonaws.com/gdigital/313/Vista_aerea_Rua_Jardim.webp\" srcset=\"/assets/home/rua-jardim-768.webp 768w, https://s3-gdigital.s3.amazonaws.com/gdigital/313/Vista_aerea_Rua_Jardim.webp 1920w\" sizes=\"90vw\" alt=\"Vista aérea da Rua Jardim e do entorno residencial na Lapa, Zona Oeste de São Paulo\">"],["<img src=\"https://s3-gdigital.s3.amazonaws.com/gdigital/313/Logo_Tegra_Amarelo%20666X375%20SemFundo.webp\" width=\"666\" height=\"375\" alt=\"Tegra\" decoding=\"async\">","<img src=\"/assets/home/logo-tegra-amarelo-288.webp\" width=\"288\" height=\"162\" srcset=\"/assets/home/logo-tegra-amarelo-288.webp 288w, https://s3-gdigital.s3.amazonaws.com/gdigital/313/Logo_Tegra_Amarelo%20666X375%20SemFundo.webp 666w\" sizes=\"(min-width: 760px) 96px, 82px\" alt=\"Tegra\" decoding=\"async\">"]]){
   assert.equal(expected.split(oldValue).length,2,"V7 responsive image baseline");
   expected=expected.replace(oldValue,newValue);
  }
 }
 // 19/12/2026: Wagner authorized exactly one confirmation page-view script
 // before the existing lead adapter. Keep full byte equality and all other routes unchanged.
 if(path==="src-greenn/preview/obrigado.html"){
  const lead='  <script src="/src-greenn/preview/thank-you-measurement.js?v=20261125-v3" defer></script>';
  const view='  <script src="/src-greenn/preview/thank-you-pageview.js" defer></script>';
  assert.equal(expected.split(lead).length,2,path+": existing lead adapter singleton");
  assert.equal(expected.split(view).length,1,path+": baseline must not already include page-view adapter");
  expected=expected.replace(lead,view+"\n"+lead);
  const check=value=>assert.equal(value,expected,path+": differs from exact authorized confirmation measurement delta");
  check(current);
  assert.equal(current.split(MANAGER).length,2,path+": V3 singleton");
  assert.ok(current.indexOf(MANAGER)<current.indexOf(view)&&current.indexOf(view)<current.indexOf(lead),path+": consent / view / lead ordering");
  assert.throws(()=>check(current.replace(MANAGER,"")),/differs from exact authorized confirmation/);
  assert.throws(()=>check(current.replace(view+"\n","")),/differs from exact authorized confirmation/);
  assert.throws(()=>check(current.replace(view,view+"\n"+view)),/differs from exact authorized confirmation/);
  assert.throws(()=>check(current.replace(lead,"")),/differs from exact authorized confirmation/);
  assert.throws(()=>check(current+"<!-- unauthorized drift -->"),/differs from exact authorized confirmation/);
 }
 const beforePrivacyNote=expected;
 expected=applyDecemberValuesDelta(applyWaGateDelta(applyFormPrivacyNoticeDelta(expected,path),path),path);
 if(hasFormPrivacyNoticeDelta(path))assert.notEqual(current,beforePrivacyNote,path+": old form note must remain removed");
 expected=applyPageIdentityDelta(expected,path);
 if(hasHelborMediaDelta(path)){
  assert.notEqual(current,expected,path+": old Helbor media must remain removed");
  expected=applyHelborMediaDelta(expected,path);
 }
 if(hasCalculatorRemovalDelta(path)){
  assert.notEqual(current,expected,path+": removed calculator must stay removed");
  expected=applyCalculatorRemovalDelta(expected,path);
 }
 if(hasOdeLinksDelta(path)){
  assert.notEqual(current,expected,path+": approved ODE link must remain");
  expected=applyOdeLinksDelta(expected,path);
 }
 if(hasApprovedTextDeltas(path)){
  assert.notEqual(current,expected,path+": approved text must remain");
  expected=applyApprovedTextDeltas(expected,path);
 }
 assert.equal(current,expected,path+": actual HTML differs from the only authorized V3 migration; other business/schema/media changes prohibited");
 return before;
}
