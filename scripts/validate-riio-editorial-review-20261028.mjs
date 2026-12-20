import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {G01_RELEASE} from './lib/resf-g01-approved-snapshot.mjs';
const root='docs/editorial/mercado-2026-10-28',path='src-greenn/empreendimentos/riio-by-piero-lissoni/';
const read=p=>readFileSync(p,'utf8'),html=read(path+'index.html');
const ficha=JSON.parse(read(root+'/riio-ficha-tecnica.json')),plans=JSON.parse(read(root+'/riio-plantas.json')),media=JSON.parse(read(root+'/midia.json')),approved=JSON.parse(read(root+'/riio-componentes-aprovados.json'));
for(const [key,pattern] of [['hero',/<section class="riio-hero">[\s\S]*?<\/section>/],['facts',/<section class="facts"[\s\S]*?<\/section>/]])assert.equal(createHash('sha256').update(html.match(pattern)[0]).digest('hex'),approved.sha256[key],'Approved '+key+' changed');

// MNT 2026-12-20 (SFJM, reconciliacao de gates historicos): o hash antigo do Form (#561, 12/11) ficou defasado pelo release G01
// aprovado pelo proprietario (#659-#661, `da69974e`). A referencia passa a ser o blob IMUTAVEL desse release (nunca HEAD/main movel),
// com igualdade byte a byte. Unica transformacao permitida: a remocao EXATA do aviso legado do formulario autorizada em 20/12/2026
// (modulo `form-privacy-notice-delta-20261220.mjs`, #725). O modulo e detectado por existencia: sem ele (main atual) o form deve ser
// identico ao G01; com ele (combinacao com #725) o form deve ser identico ao G01 MENOS esse unico aviso. Nunca os dois estados.
const FORM=/<form id="moretegra-lead-form"[\s\S]*?<\/form>/;
const sha256=value=>createHash('sha256').update(value).digest('hex');
const approvedForm=execFileSync('git',['show',G01_RELEASE+':'+path+'index.html'],{encoding:'utf8'}).match(FORM)[0];
assert.equal(approved.sha256.form46,sha256(approvedForm),'Approved form46 hash in JSON must equal the immutable G01 release form');
let expectedForm=approvedForm;
const deltaUrl=new URL('./lib/form-privacy-notice-delta-20261220.mjs',import.meta.url);
if(existsSync(deltaUrl)){
 const delta=await import(deltaUrl.href);
 assert.ok(delta.hasFormPrivacyNoticeDelta(path+'index.html'),'Delta module present but RIIO is not mapped');
 expectedForm=delta.applyFormPrivacyNoticeDelta(approvedForm,path+'index.html');
 assert.notEqual(expectedForm,approvedForm,'Delta must remove exactly the legacy notice');
}
const actualForm=html.match(FORM)[0];
assert.equal(actualForm,expectedForm,'RIIO Form47 must equal the immutable approved G01 form (plus only the exact authorized notice removal when #725 is present)');
// RJ Form47 contract, explicit (redundant with the equality above on purpose): canal RJ, ids/names/campos preservados.
assert.ok(/data-form-id="47"/.test(actualForm)&&/name="form_id" value="47"/.test(actualForm)&&/data-resf-region="RJ"/.test(actualForm)&&!/data-form-id="46"|name="form_id" value="46"/.test(actualForm),'RIIO must use Form47 (RJ), never Form46');
const fieldsOf=f=>[...f.matchAll(/<(?:input|select|textarea)\b[^>]*>/g)].map(x=>[(x[0].match(/\bid="([^"]*)"/)||[])[1],(x[0].match(/\bname="([^"]*)"/)||[])[1]]);
assert.deepEqual(fieldsOf(actualForm),fieldsOf(approvedForm),'Form field ids/names must be preserved');
assert.equal(ficha.buildings.length,9);assert.equal(ficha.terrain_m2,30003.73);
assert.equal(ficha.buildings.reduce((n,b)=>n+b.rows.reduce((total,row)=>total+row.quantity,0),0),132);
// Wagner 2026-11-10: the per-building technical tables (#tipologias) and the Sabrina section were removed from the sales page.
// The ficha data stays governed in docs (riio-ficha-tecnica.json); the page sells through the 11 plan plates, gallery and Form46.
assert(!html.includes('id="tipologias"')&&!html.includes('href="#tipologias"'),'Per-building technical tables must stay off the RIIO sales page');
assert(!html.includes('id="sabrina"')&&!html.includes('sabrina-section'),'Sabrina section must stay off the RIIO sales page');
assert(!/ficha técnica/i.test(html.replace(/<section class="facts"[\s\S]*?<\/section>/,'')),'No technical-sheet justification copy outside the locked facts band');
assert(html.includes('Avenida Lúcio Costa, 4900 e Avenida Peregrino Junior, 133'));
const galleries=[...html.matchAll(/<div class="riio-viewer[^>]+data-riio-gallery="([^\"]+)"[\s\S]*?<script type="application\/json" data-gallery-data>([\s\S]*?)<\/script>/g)];
assert.deepEqual(galleries.map(x=>x[1]),['ambientes','plantas']);
const photos=JSON.parse(galleries[0][2]),plateItems=JSON.parse(galleries[1][2]);
assert.equal(photos.length,10);assert.equal(plateItems.length,11);assert.equal(new Set(plateItems.map(x=>x.src)).size,11);
for(const gallery of galleries){assert(gallery[0].includes('data-prev'));assert(gallery[0].includes('data-next'));assert(gallery[0].includes('data-open-image'));}
for(const item of [...photos,...plateItems]){
 assert(existsSync(item.src.slice(1))&&existsSync(item.thumb.slice(1)),'Gallery media must be local and present');
 assert(item.width>0&&item.height>0&&item.thumbWidth>0&&item.thumbHeight>0);
}
const graph=JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
const fp=graph.filter(n=>n['@type']==='FloorPlan');
assert.equal(fp.length,plans.reduce((n,p)=>n+p.area.split(' / ').length,0));
for(const p of plans){
 const nodes=fp.filter(n=>n.image==='https://www.moretegra.com.br'+media[p.media].src);
 assert.deepEqual(nodes.map(n=>n.floorSize.value),p.area.split(' / ').map(x=>Number(x.replaceAll('.','').replace(',','.'))),'Exact areas must match each drawing');
}
const neighborhood=html.match(/<section[^>]+id="localizacao"[\s\S]*?<\/section>/)[0];
assert.equal((neighborhood.match(/<figure>/g)||[]).length,3);
assert.equal((neighborhood.match(/<article>/g)||[]).length,4);
assert(neighborhood.includes('pointer-events')||read(path+'riio-galleries.css').includes('pointer-events:none'));
assert(neighborhood.includes('riio-map-visual')&&neighborhood.includes('https://wa.me/5511951667227'));
assert(!neighborhood.includes('google.com/maps/search'),'Use contextual map with WhatsApp route request');
assert(html.includes('id="riio-image-dialog"')&&html.includes('data-zoom-in')&&html.includes('data-close-dialog'));
assert.equal((html.match(/riio-gallery\.js"/g)||[]).length,1);
assert(html.includes('name="robots" content="index,follow,max-image-preview:large"'));
const ids=[...html.matchAll(/\bid="([^\"]+)"/g)].map(x=>x[1]);assert.equal(ids.length,new Set(ids).size,'Unique HTML IDs');
// Only the governed address/anchor differs from the approved exact-project footer.
const footer=html.match(/<footer\b[\s\S]*?<\/footer>/)[0];
const referenceFooter=read('src-greenn/empreendimentos/tiel-vila-nova-conceicao/index.html').match(/<footer\b[\s\S]*?<\/footer>/)[0];
const normalizeFooter=s=>s.replace(/<span data-mnt-footer-address[^>]*>[\s\S]*?<\/span>/,'<span data-mnt-footer-address>PROJECT_ADDRESS</span>');
// Wagner 2026-11-10: Rio pages carry no Sabrina reference (CRECI issue in RJ). The reference footer is São Paulo (Tiel),
// so only the contact paragraph is swapped to the Rio contact before comparing; everything else must stay identical.
const SP_CONTACT='<p><strong>Sabrina da Tegra · Corretora Tegra Vendas · CRECI-SP 209.905-F.</strong><br><a href="tel:+5511960779328">(11) 96077-9328</a> · <a href="https://corretor.tegravendas.com.br/sabrina/sp" target="_blank" rel="noopener noreferrer">perfil oficial Tegra Vendas</a></p>';
// Wagner 2026-11-10: RJ service-center contact (R1/R7), approved copy.
// MNT 2026-12-20 (SFJM): o G01 (7755f574, release da69974e/#661) acrescentou ao link do telefone apenas o estilo inline
// `text-decoration:underline;text-underline-offset:3px` (mesmo numero, mesmo texto, mesmo canal). Contrato anterior (#561) sem estilo foi superado.
const RIO_CONTACT='<p>Central de atendimento RJ · <a href="tel:+5511951667227" style="text-decoration:underline;text-underline-offset:3px">(11) 95166-7227</a> · Encaminhamento ao corretor local autorizado.</p>';
const approvedFooter=execFileSync('git',['show',G01_RELEASE+':'+path+'index.html'],{encoding:'utf8'}).match(/<footer\b[\s\S]*?<\/footer>/)[0];
assert.equal(footer,approvedFooter,'RIIO footer must equal the immutable approved G01 footer');
assert.equal(footer.split(RIO_CONTACT).length,2,'RIIO footer must carry the direct Tegra contact once');
assert.equal(referenceFooter.split(SP_CONTACT).length,2,'Reference footer contact changed; review this comparison');
assert(!/sabrina|CRECI/i.test(html),'RIIO page must carry no Sabrina/CRECI reference');
const SP_DISCLAIMER='devem ser confirmadas diretamente com a equipe Tegra Vendas.', RIO_DISCLAIMER='devem ser confirmadas com a central de atendimento RJ.';
assert.equal(normalizeFooter(footer),normalizeFooter(referenceFooter.replace(SP_CONTACT,RIO_CONTACT).replace(SP_DISCLAIMER,RIO_DISCLAIMER)),'RIIO must follow the approved RESF footer without extra navigation');
console.log('PASS: approved hero/facts/Form46 unchanged; ficha kept in docs (9 buildings, 132 residences), tables and Sabrina section off the page, 10 gallery scenes, 11 plan plates with precise linked areas, 3 neighborhood photos and WhatsApp context map. Static evidence only.');
