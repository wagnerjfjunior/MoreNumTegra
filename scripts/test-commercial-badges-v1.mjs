// Validador permanente dos badges comerciais flutuantes V1 (WhatsApp e formulário): identidade visual, acessibilidade,
// placement, consentimento e interação real em celular. Usa o HTML do repositório; rede externa é bloqueada, exceto
// a imagem real do WhatsApp (bytes de scripts/fixtures, conferidos contra o arquivo vivo quando houver rede).
// Uso: node scripts/test-commercial-badges-v1.mjs   (PLAYWRIGHT_MODULE=/caminho/playwright e CHROME_PATH são opcionais;
//      REQUIRE_LIVE_ASSET=1 exige que o arquivo vivo no S3 tenha o mesmo SHA-256 da fixture)
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {hasWaBadgeDelta} from './lib/wa-badge-delta-20261206.mjs';

const HOST='www.moretegra.com.br',ORIGIN='https://'+HOST;
const IMG_URL='https://s3-gdigital.s3.amazonaws.com/gdigital/313/whatsapp-removebg.webp';
const fixture=fs.readFileSync('scripts/fixtures/whatsapp-removebg.webp');
const fixtureSha=crypto.createHash('sha256').update(fixture).digest('hex');
const failures=[];const warnings=[];
// Defeitos conhecidos, anteriores a esta entrega e fora do escopo dela (ver docs/sfjm/BACKLOG_COMPONENTES_COMERCIAIS.md).
const KNOWN_NO_ACCESSIBLE_NAME=new Set(['src-greenn/empreendimentos/chateau-jardin/index.html']);
const STRICT=process.env.STRICT_KNOWN==='1';
const known=(msg)=>STRICT?failures.push(msg):warnings.push(msg);
const check=(cond,msg)=>{if(!cond)failures.push(msg)};
const eq=(a,b,msg)=>{if(a!==b)failures.push(msg+' (obtido '+JSON.stringify(a)+', esperado '+JSON.stringify(b)+')')};

// ───────────── 1. Contrato estático (sem navegador) ─────────────
const routeOf=p=>p.replace(/^src-greenn/,'').replace(/index\.html$/,'');
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):e.name==='index.html'?[path.join(d,e.name)]:[]);
const pages=walk('src-greenn').map(p=>p.split(path.sep).join('/'));
const WA_BADGE_PATHS=pages.filter(hasWaBadgeDelta).sort();
assert.equal(WA_BADGE_PATHS.length,22,'allowlist explícita de 22 rotas (9 empreendimentos + 13 regiões)');
assert.equal(WA_BADGE_PATHS.filter(p=>p.startsWith('src-greenn/regioes/')).length,13);
assert.equal(hasWaBadgeDelta('src-greenn/regioes/index.html'),false,'sem curinga: índice de regiões fora da allowlist');
assert.equal(hasWaBadgeDelta('src-greenn/regioes/rio/index.html'),false);
const BADGE_ANCHOR=/<a\b[^>]*\bclass="[^"]*\b(?:quick-wa|actions-wa|mt-quick-whatsapp|mt-floating-whatsapp|mnt-whatsapp-float)\b[^"]*"[^>]*>[\s\S]*?<\/a>/g;
for(const p of pages){
 const html=fs.readFileSync(p,'utf8');
 for(const m of html.matchAll(BADGE_ANCHOR)){
  const a=m[0];
  const textOnly=!/<img\b|<svg\b/.test(a);
  const name=(a.match(/aria-label="([^"]+)"/)||[])[1]||a.replace(/<[^>]+>/g,'').trim();
  if(!name.length){if(KNOWN_NO_ACCESSIBLE_NAME.has(p))known('[CONHECIDO] '+p+': badge de WhatsApp sem nome acessível');else failures.push(p+': badge de WhatsApp sem nome acessível')}
  if(WA_BADGE_PATHS.includes(p)){
   check(!textOnly&&a.includes('whatsapp-removebg.webp'),p+': badge deve usar a imagem padrão do WhatsApp');
   check(/aria-label="[^"]{8,}"/.test(a),p+': badge só com ícone precisa de aria-label');
   check(/data-floating-whatsapp/.test(a),p+': badge sem data-floating-whatsapp');
   check(/target="_blank"[^>]*rel="noopener noreferrer"|rel="noopener noreferrer"[^>]*target="_blank"/.test(a),p+': badge sem target/rel seguros');
  }
 }
}
for(const p of WA_BADGE_PATHS){
 const html=fs.readFileSync(p,'utf8');
 check(!/<a class="quick-wa"[^>]*>WhatsApp<\/a>/.test(html),p+': badge de texto antigo ainda presente');
 check(!/<a class="btn" href="https:\/\/wa\.me\/[^"]+"[^>]*>WhatsApp<\/a>/.test(html),p+': botão de texto antigo ainda presente');
}
// Teste negativo do próprio contrato: um badge só de texto precisa ser detectado.
assert.ok(/<a class="quick-wa"[^>]*>WhatsApp<\/a>/.test('<a class="quick-wa" href="x">WhatsApp</a>'));

// ───────────── 2. Navegador ─────────────
const pwModule=process.env.PLAYWRIGHT_MODULE||'playwright';
const {chromium}=await import(pwModule);
const rewrites=new Map(((JSON.parse(fs.readFileSync('vercel.json','utf8')).rewrites)||[]).map(r=>[r.source,r.destination]));
const types={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.jpg':'image/jpeg','.webmanifest':'application/manifest+json'};
const resolveLocal=pathname=>{
 let f=rewrites.get(pathname)||(pathname==='/'?'/src-greenn/preview/index.html':pathname);
 if(f.endsWith('/'))f='/src-greenn'+f+'index.html';
 let local=path.resolve('.'+f);
 if(!fs.existsSync(local)&&f.startsWith('/src-greenn')===false)local=path.resolve('./src-greenn'+f);
 return local;
};
const REFERENCE=['/','/empreendimentos/ampere-brooklin/','/empreendimentos/aria-higienopolis/','/empreendimentos/claris-casa-e-clube/','/empreendimentos/jerivas-caminhos-da-lapa/','/rio-de-janeiro/','/blog/mercado/','/blog/mercado/como-calcular-roi-yield-imobiliario/','/empreendimentos/capiitolo-piero-lissoni/'];
const ROUTES=[...WA_BADGE_PATHS.map(routeOf),...REFERENCE];
const VIEWPORTS=[360,390,430];
const BADGE='nav.quick a[href^="https://wa.me/"],nav.actions a[href^="https://wa.me/"],nav.floating a[href^="https://wa.me/"],nav.rio-dock a[href^="https://wa.me/"],.mt-quick-actions a[href^="https://wa.me/"],#mt-floating-dock a[href^="https://wa.me/"],.mnt-floating-actions a[href^="https://wa.me/"],a.mnt-whatsapp-float';
const FORMBTN='nav.quick a[href="#formulario"],.mt-quick-actions a[href="#formulario"],#mt-floating-dock a[href="#formulario"],.mnt-floating-actions a[href="#formulario"],a.mnt-contact-float,nav.rio-dock a[href="#contato"],nav.actions a[href="#formulario"]';
const SCEN={accept:[true,true],analytics:[true,false],marketing:[false,true],reject:[false,false],unselected:null};
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME_PATH||undefined,args:['--no-sandbox']});
let imageRendered=0,interactions=0;
async function open(vw,scen,route,touch){
 const ctx=await browser.newContext({viewport:{width:vw,height:780},hasTouch:touch,isMobile:touch,deviceScaleFactor:2});
 const waRequests=[];
 await ctx.route('**/*',async r=>{
  const u=new URL(r.request().url());
  if(u.href===IMG_URL)return r.fulfill({contentType:'image/webp',body:fixture});
  if(u.hostname==='wa.me'){waRequests.push(u.href);return r.fulfill({status:200,contentType:'text/html',body:'<html></html>'})}
  if(u.hostname==='www.googletagmanager.com')return r.fulfill({contentType:'application/javascript',body:'window.__qaGtm=true;'});
  if(u.hostname!==HOST)return r.abort();
  const local=resolveLocal(u.pathname);
  if(!local.startsWith(process.cwd()+path.sep)||!fs.existsSync(local)||!fs.statSync(local).isFile())return r.fulfill({status:404,body:''});
  const t=types[path.extname(local)];if(!t)return r.fulfill({status:204,body:''});
  return r.fulfill({contentType:t,body:fs.readFileSync(local)});
 });
 const choice=SCEN[scen];
 await ctx.addInitScript(({choice})=>{
  if(choice){const n=Date.now();localStorage.setItem('mnt.consent.v3',JSON.stringify({version:3,analytics:choice[0],marketing:choice[1],savedAt:n,expiresAt:n+365*864e5}))}
 },{choice});
 const page=await ctx.newPage();
 await page.goto(ORIGIN+route,{waitUntil:'domcontentloaded'});
 await page.waitForFunction(()=>window.MNTConsent?.version===3,null,{timeout:15000});
 await page.waitForFunction(()=>document.readyState!=='loading');
 await page.waitForTimeout(450);
 return {ctx,page,waRequests};
}
const intents=page=>page.evaluate(()=>(window.dataLayer||[]).filter(x=>x&&x.event==='mnt_intent').map(x=>({t:x.intent_type,c:x.contact_channel,p:x.placement})));
const analyticsEvents=page=>page.evaluate(()=>(window.dataLayer||[]).filter(x=>x&&/^mnt_(?:page_view|intent|form_|lead)/.test(x.event||'')).length);
const visibleBadge=async page=>{
 const loc=page.locator(BADGE);const n=await loc.count();
 for(let i=0;i<n;i++){if(await loc.nth(i).isVisible())return loc.nth(i)}
 return null;
};

try{
 // 2a. Interações reais com consentimento total: clique no ícone interno, toque, teclado.
 for(const route of ROUTES){
  for(const vw of VIEWPORTS){
   for(const mode of ['click','tap','keyboard']){
    const tag=`${route} @${vw} ${mode}`;
    const {ctx,page,waRequests}=await open(vw,'accept',route,mode==='tap');
    try{
     const badge=await visibleBadge(page);
     if(!badge){failures.push(tag+': nenhum badge de WhatsApp visível');continue}
     const href=await badge.getAttribute('href');
     const box=await badge.boundingBox();
     check(box&&box.x>=0&&box.y>=0&&box.x+box.width<=vw+0.5,tag+': badge fora da viewport');
     check(box&&box.width>=44&&box.height>=44,tag+': alvo de toque menor que 44px');
     const before=(await intents(page)).length;
     const inner=badge.locator('img');
     const hasImg=await inner.count();
     if(WA_BADGE_PATHS.map(routeOf).includes(route)){
      check(hasImg===1,tag+': badge sem imagem');
      const cs=await badge.evaluate(el=>{const s=getComputedStyle(el),r=el.getBoundingClientRect();return {bg:s.backgroundColor,w:Math.round(r.width),h:Math.round(r.height)}});
      eq(cs.bg,'rgb(37, 211, 102)',tag+': cor do badge');eq(cs.w,54,tag+': largura');eq(cs.h,54,tag+': altura');
      const img=await inner.evaluate(i=>({ok:i.complete&&i.naturalWidth>1,w:i.naturalWidth,h:i.naturalHeight,rw:Math.round(i.getBoundingClientRect().width)}));
      check(img.ok&&img.w===225&&img.h===225,tag+': imagem real não carregou (natural '+img.w+'x'+img.h+')');
      eq(img.rw,32,tag+': imagem renderizada em 32px');
      if(img.ok&&img.w===225)imageRendered++;
     }
     if(mode==='click'){await (hasImg?inner:badge).click({timeout:5000})}
     else if(mode==='tap'){await page.touchscreen.tap(box.x+box.width/2,box.y+box.height/2)}
     else{await badge.focus();eq(await page.evaluate(()=>document.activeElement?.getAttribute('href')?.startsWith('https://wa.me/')),true,tag+': foco não chegou ao badge');await page.keyboard.press('Enter')}
     await page.waitForTimeout(350);
     const after=await intents(page);
     const novos=after.slice(before);
     const wa=novos.filter(x=>x.c==='whatsapp');
     eq(wa.length,1,tag+': eventos mnt_intent de WhatsApp');
     if(wa[0]){eq(wa[0].p,'floating',tag+': placement');eq(wa[0].t,'whatsapp_contact',tag+': intent_type')}
     eq(novos.length,1,tag+': total de eventos mnt_intent no clique (sem duplicidade)');
     eq(waRequests.filter(u=>u.startsWith(href.split('?')[0])).length>=1,true,tag+': navegação para wa.me não ocorreu');
     interactions++;
    }catch(e){failures.push(tag+': '+String(e.message).split('\n')[0])}
    finally{await ctx.close()}
   }
  }
 }
 // 2b. Botão flutuante de formulário (quando existe): floating, sem navegação externa.
 for(const route of ROUTES){
  const {ctx,page}=await open(390,'accept',route,false);
  try{
   const loc=page.locator(FORMBTN);let btn=null;
   for(let i=0;i<await loc.count();i++)if(await loc.nth(i).isVisible()){btn=loc.nth(i);break}
   if(!btn)continue;
   await page.evaluate(()=>window.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('a'))e.preventDefault()},false));
   const before=(await intents(page)).length;
   await btn.click({timeout:5000});await page.waitForTimeout(300);
   const novos=(await intents(page)).slice(before).filter(x=>x.c==='form');
   eq(novos.length,1,route+': botão flutuante de formulário — eventos');
   if(novos[0])eq(novos[0].p,'floating',route+': botão flutuante de formulário — placement');
  }catch(e){failures.push(route+' formulário: '+String(e.message).split('\n')[0])}
  finally{await ctx.close()}
 }
 // 2c. Consentimento: sem Analytics nenhum evento analítico; faixa de consentimento não cobre o badge.
 for(const scen of ['unselected','reject','marketing','analytics']){
  for(const route of ['/empreendimentos/bem-moema/','/regioes/moema/','/empreendimentos/ampere-brooklin/','/']){
   for(const vw of VIEWPORTS){
    const tag=`consent=${scen} ${route} @${vw}`;
    const {ctx,page}=await open(vw,scen,route,false);
    try{
     const badge=await visibleBadge(page);
     if(!badge){if(route!=='/')failures.push(tag+': badge ausente');continue}
     const before=await analyticsEvents(page);
     const rects=await badge.evaluate(el=>{const b=document.querySelector('.mnt-v3');const r=el.getBoundingClientRect();return {banner:b&&getComputedStyle(b).display!=='none'&&!b.hidden?b.getBoundingClientRect().toJSON():null,badge:r.toJSON()}});
     const overlap=rects.banner&&!(rects.badge.bottom<=rects.banner.top+1||rects.badge.top>=rects.banner.bottom-1||rects.badge.right<=rects.banner.left+1||rects.badge.left>=rects.banner.right-1);
     if(overlap){known('[CONHECIDO] '+tag+': faixa de consentimento cobre o badge até a escolha (--mt-consent-offset não é definido com o Consent V3)');await badge.dispatchEvent('click')}
     else await badge.click({timeout:5000});
     await page.waitForTimeout(300);
     const delta=(await analyticsEvents(page))-before;
     const analyticsAllowed=SCEN[scen]?.[0]===true;
     eq(delta,analyticsAllowed?1:0,tag+': eventos analíticos emitidos pelo clique');
     if(scen!=='unselected')check(!overlap,tag+': badge sobreposto à faixa depois da escolha de consentimento');
    }catch(e){failures.push(tag+': '+String(e.message).split('\n')[0])}
    finally{await ctx.close()}
   }
  }
 }
}finally{await browser.close()}

// ───────────── 3. Arquivo real da imagem ─────────────
let live='skipped';
try{
 const res=await fetch(IMG_URL,{signal:AbortSignal.timeout(15000)});
 const buf=Buffer.from(await res.arrayBuffer());
 eq(res.status,200,'imagem viva: HTTP');check((res.headers.get('content-type')||'').includes('image/webp'),'imagem viva: content-type');
 eq(crypto.createHash('sha256').update(buf).digest('hex'),fixtureSha,'imagem viva: SHA-256 igual ao da fixture');
 live='verified';
}catch(e){
 if(process.env.REQUIRE_LIVE_ASSET==='1')failures.push('imagem viva inacessível: '+e.message);
}
if(warnings.length){const u=[...new Set(warnings.map(w=>w.replace(/ @\d+/,'').replace(/consent=\w+ /,'')))];console.warn('AVISOS CONHECIDOS ('+u.length+' únicos, '+warnings.length+' ocorrências):\n'+u.slice(0,12).join('\n'))}
if(failures.length){console.error('FALHAS ('+failures.length+'):\n'+failures.slice(0,60).join('\n'));process.exit(1)}
console.log(`COMMERCIAL_BADGES_V1_PASS rotas=${ROUTES.length} interacoes=${interactions} imagemReal=${imageRendered} arquivoVivo=${live}`);
