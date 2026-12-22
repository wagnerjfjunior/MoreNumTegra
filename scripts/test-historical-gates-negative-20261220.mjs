#!/usr/bin/env node
// SFJM 2026-12-20 — testes NEGATIVOS dos tres validadores historicos reconciliados (Mercado, RIIO, Orbita).
// Cada mutacao e aplicada SOMENTE em uma copia descartavel (git worktree em diretorio temporario, com os scripts/docs do working tree
// sobrepostos); o repositorio real, os runtimes e as paginas comerciais nunca sao tocados. Controle positivo: sem mutacao, cada validador passa.
import assert from 'node:assert/strict';
import {execFileSync,spawnSync} from 'node:child_process';
import {mkdtempSync,readFileSync,writeFileSync,cpSync,rmSync,existsSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
const repo=process.cwd();
const tmp=mkdtempSync(join(tmpdir(),'mnt-neg-'));
const wt=join(tmp,'tree');
const ORB='src-greenn/empreendimentos/universo-tatuape-orbita/index.html';
const RIIO='src-greenn/empreendimentos/riio-by-piero-lissoni/index.html';
const V={mercado:'scripts/validate-mercado-editorial-20261028.mjs',riio:'scripts/validate-riio-editorial-review-20261028.mjs',orbita:'scripts/validate-orbita-commercial-schema-parity.mjs'};
let ran=0;
function fresh(){
 rmSync(wt,{recursive:true,force:true});
 execFileSync('git',['worktree','prune'],{cwd:repo});
 execFileSync('git',['worktree','add','--detach','-f',wt,'HEAD'],{cwd:repo,stdio:'pipe'});
 for(const d of ['scripts','docs/editorial'])cpSync(join(repo,d),join(wt,d),{recursive:true}); // sobrepoe o estado local (scripts/docs); paginas vem do HEAD
}
const file=p=>join(wt,p);
const edit=(p,fn)=>{const before=readFileSync(file(p),'utf8');const after=fn(before);assert.notEqual(after,before,'Vacuous mutation on '+p);writeFileSync(file(p),after);};
const run=(script)=>{const r=spawnSync('node',[script],{cwd:wt,encoding:'utf8'});return {status:r.status,out:(r.stdout||'')+(r.stderr||'')};};
const pass=(name,script)=>{fresh();const r=run(script);ran++;assert.equal(r.status,0,'POSITIVE CONTROL failed: '+name+'\n'+r.out.slice(0,600));console.log('ok  + '+name);};
const fail=(name,script,pattern,mutate)=>{fresh();mutate();const r=run(script);ran++;assert.notEqual(r.status,0,'NEGATIVE TEST did not fail: '+name);assert.match(r.out,pattern,'Wrong failure for '+name+'\n'+r.out.slice(0,600));console.log('ok  - '+name);};
try{
 // ---------- controles positivos ----------
 for(const [k,s] of Object.entries(V))pass('control '+k+' passes unmutated',s);
 // ---------- TASK 01: Mercado — um byte em cada script compartilhado ----------
 for(const f of ['runtime.js','measurement-core.js','measurement-form.js'])
  fail('mercado: 1 byte in '+f,V.mercado,/Shared script drifted from approved snapshot/,()=>edit('src-greenn/preview/'+f,s=>s+' '));
 fail('mercado: snapshot pinned to a short/moving ref',V.mercado,/full immutable commit SHA/,()=>edit(V.mercado,s=>s.replace(/('runtime\.js':')([0-9a-f]{8})[0-9a-f]{32}'/,(_,prefix,short)=>prefix+short+"'")));
 fail('mercado: RIIO page drift',V.mercado,/differs from exact approved G01|actual HTML differs/,()=>edit(RIIO,s=>s.replace('</body>','<!-- drift --></body>')));
 // ---------- TASK 02: RIIO ----------
 const hasDelta=existsSync(file('scripts/lib/form-privacy-notice-delta-20261220.mjs'))||existsSync(join(repo,'scripts/lib/form-privacy-notice-delta-20261220.mjs'));
 fail('riio: Form47 id switched to 46',V.riio,/RIIO Form47 must equal/,()=>edit(RIIO,s=>s.replace(/(<form id="moretegra-lead-form"[\s\S]*?name="form_id" value=")47/,'$146')));
 fail('riio: Form data-form-id switched to 46',V.riio,/RIIO Form47 must equal/,()=>edit(RIIO,s=>s.replace('data-form-id="47"','data-form-id="46"')));
 fail('riio: byte drift inside the form',V.riio,/RIIO Form47 must equal/,()=>edit(RIIO,s=>s.replace(/<\/form>/,'<!-- drift --></form>')));
 fail('riio: field removed from the form',V.riio,/RIIO Form47 must equal/,()=>edit(RIIO,s=>s.replace(/<input id="mt-company-website"[^>]*>/,'')));
 fail('riio: wrong notice state for this tree ('+(hasDelta?'notice re-inserted':'notice removed')+')',V.riio,/RIIO Form47 must equal/,()=>edit(RIIO,s=>hasDelta
  ?s.replace(/<\/form>/,'<p class="privacy">Ao enviar, você autoriza contato sobre o RIIO by Piero Lissoni. Nome, e-mail e telefone são destinados ao atendimento comercial pela Green Sales e não são enviados ao Analytics.</p></form>')
  :s.replace(/<p class="privacy">[^<]*<\/p>/,'')));
 fail('riio: footer phone changed',V.riio,/footer/i,()=>edit(RIIO,s=>s.replace('(11) 95166-7227','(11) 90000-0000')));
 fail('riio: footer link style dropped',V.riio,/footer/i,()=>edit(RIIO,s=>s.replace(' style="text-decoration:underline;text-underline-offset:3px"','')));
 fail('riio: SP/Sabrina contact leaks into the RJ footer',V.riio,/footer|Sabrina|CRECI/i,()=>edit(RIIO,s=>s.replace(/<p>Central de atendimento RJ[\s\S]*?<\/p>/,'<p><strong>Sabrina da Tegra · Corretora Tegra Vendas · CRECI-SP 209.905-F.</strong><br><a href="tel:+5511960779328">(11) 96077-9328</a></p>')));
 fail('riio: approval JSON form hash tampered',V.riio,/Approved form46 hash in JSON/,()=>edit('docs/editorial/mercado-2026-10-28/riio-componentes-aprovados.json',s=>s.replace(/("form46": ")[0-9a-f]{64}/,'$1'+'0'.repeat(64))));
 fail('riio: hero drift',V.riio,/Approved hero changed/,()=>edit(RIIO,s=>s.replace('<section class="riio-hero">','<section class="riio-hero"> ')));
 // ---------- TASK 03: Orbita (camada G01 isolada para provar cada guarda especifica) ----------
 const noG01=s=>s.replace('assertG01ApprovedSnapshot(path,source);','');
 const orbitaCase=(name,pattern,mutate)=>{
  fail('orbita: '+name+' (full validator)',V.orbita,/./,()=>edit(ORB,mutate));
  fail('orbita: '+name+' (guard isolated from G01 layer)',V.orbita,pattern,()=>{edit(ORB,mutate);edit(V.orbita,noG01);});
 };
 const ld=fn=>s=>s.replace(/(<script\b[^>]*type="application\/ld\+json"[^>]*>)([\s\S]*?)(<\/script>)/i,(m,a,b,c)=>{const j=JSON.parse(b);fn(j);return a+JSON.stringify(j)+c;});
 orbitaCase('Product restored in JSON-LD',/Unauthorized price\/offer schema must not return: Product/,ld(j=>j['@graph'].push({'@type':'Product','@id':'https://www.moretegra.com.br/empreendimentos/universo-tatuape-orbita/#product','name':'Unidade 1814'})));
 orbitaCase('Offer with historical price restored',/Unauthorized price\/offer schema must not return: Offer/,ld(j=>j['@graph'].push({'@type':'Offer','@id':'https://www.moretegra.com.br/empreendimentos/universo-tatuape-orbita/#offer','priceCurrency':'BRL','price':'343900.00'})));
 orbitaCase('price/availability property on an allowed node',/Unauthorized price\/offer\/availability property must not return: availability/,ld(j=>{j['@graph'].find(n=>n['@type']==='Service').availability='InStock';}));
 orbitaCase('numeric priceRange',/priceRange cannot carry a number/,ld(j=>{j['@graph'].find(n=>n.priceRange).priceRange='R$ 343.900';}));
 orbitaCase('historical unit selector 1814 restored',/Retired historical price\/unit selector must not return: data-orbita-unit/,s=>s.replace('</body>','<button data-orbita-unit="1814">Unidade</button></body>'));
 orbitaCase('historical price R$ 343.900 in visible HTML',/Retired historical price\/unit selector must not return: R\$ 343\.900/,s=>s.replace('</body>','<p>R$ 343.900</p></body>'));
 orbitaCase('legacy ?unidade= mapper carrying an availability claim',/Legacy mapper may only map unit ids to typology/,s=>s.replace('"1814":"1 dormitório"','"1814":"1 dormitório disponível"'));
 orbitaCase('Form 46 id changed',/Form 46 contract preserved/,s=>s.replace('data-form-id="46"','data-form-id="47"'));
 orbitaCase('visible FAQ drifts from JSON-LD',/Visible FAQ and JSON-LD parity/,s=>s.replace(/(<section class="section residences" id="faq">[\s\S]*?<details><summary>[\s\S]*?<\/summary><p>)/,'$1DRIFT '));
 orbitaCase('retired neighborhood gallery restored',/Retired three-photo neighborhood gallery must not return/,s=>s.replace('</body>','<div class="neighborhood-gallery"></div></body>'));
 orbitaCase('AP0609 FloorPlan restored',/Expected values to be strictly equal|AP0609|deepEqual/,ld(j=>j['@graph'].push({'@type':'FloorPlan','@id':'https://www.moretegra.com.br/empreendimentos/universo-tatuape-orbita/#floorplan-ap0609','name':'AP0609','floorSize':{'@type':'QuantitativeValue','value':69,'unitCode':'MTK'}})));
 orbitaCase('WhatsApp/telephone identity changed',/telephone|Expected values/,s=>s.split('+5511960779328').join('+5511900000000'));
 orbitaCase('approved ImageObject id changed',/Canonical entity ID changed|Expected values|ImageObject/,s=>s.replace('#primary-image','#primary-image-x'));
 console.log('\nPASS: '+ran+' positive/negative cases (all mutations confined to a disposable copy).');
}finally{
 try{execFileSync('git',['worktree','remove','--force',wt],{cwd:repo,stdio:'pipe'});}catch{}
 try{execFileSync('git',['worktree','prune'],{cwd:repo,stdio:'pipe'});}catch{}
 rmSync(tmp,{recursive:true,force:true});
}
