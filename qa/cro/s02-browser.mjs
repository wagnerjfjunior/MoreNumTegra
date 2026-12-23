import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {chromium} from 'playwright';
const root=process.cwd(), host='www.moretegra.com.br', origin='https://'+host;
const core='src-greenn/preview/measurement-core.js';
const overlay=process.env.S01_CORE;
assert(overlay && fs.existsSync(overlay),'exact S01 candidate required');
const routes=new Map(JSON.parse(fs.readFileSync('vercel.json','utf8')).rewrites.map(r=>[r.source,r.destination]));
const types={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json'};
const fgts='/blog/mercado/usar-fgts-comprar-apartamento/',blog='/blog/',complex='/complexo-lapa-pirituba/',rj='/blog/mercado/orla-barra-tijuca-localizacao-conservacao/';
const browser=await chromium.launch({headless:true});
let passed=0;
function pass(label){passed++;console.log('PASS '+label)}
async function scenario(choice,fn){
 const ctx=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});
 try{
  await ctx.route('**/*',async r=>{
   const u=new URL(r.request().url());
   if(u.hostname!==host||u.protocol!=='https:'||r.request().method()!=='GET')return r.abort();
   const f=path.resolve(root,'.'+(routes.get(u.pathname)||u.pathname));
   if(!f.startsWith(root+path.sep)||!fs.existsSync(f)||!fs.statSync(f).isFile())return r.fulfill({status:404,body:''});
   const type=types[path.extname(f)];if(!type)return r.fulfill({status:204,body:''});
   return r.fulfill({contentType:type,body:fs.readFileSync(f===path.resolve(root,core)?overlay:f)});
  });
  await ctx.addInitScript(({choice})=>{
   if(!localStorage.getItem('mnt.consent.v3')){const now=Date.now();localStorage.setItem('mnt.consent.v3',JSON.stringify({version:3,analytics:choice[0],marketing:choice[1],originNotice:1,savedAt:now,expiresAt:now+365*86400000}));}
   window.addEventListener('pagehide',()=>sessionStorage.setItem('s02.previous',JSON.stringify((window.dataLayer||[]).filter(e=>/^mnt_/.test(e?.event||'')))));
  },{choice});
  await fn(await ctx.newPage());
 }finally{await ctx.close()}
}
const events=(p,n)=>p.evaluate(n=>(window.dataLayer||[]).filter(e=>e?.event===n),n);
async function open(p,route,allowed=true){
 await p.goto(origin+route,{waitUntil:'domcontentloaded'});
 await p.waitForFunction(()=>window.MNTConsent?.version===3);
 await p.waitForFunction(()=>document.readyState==='complete');
 if(allowed)await p.waitForFunction(()=>window.dataLayer?.some(e=>e.event==='mnt_page_view'));
 assert.equal((await events(p,'mnt_page_view')).length,allowed?1:0,route+' page view count');
 pass(route+' page view '+allowed);
}
async function click(p,selector,name,expected){
 const l=p.locator(selector).first();await l.waitFor({state:'visible'});
 // Real DOM click, but prevent leaving the fixture or opening contact channels.
 await l.evaluate(el=>el.addEventListener('click',e=>e.preventDefault(),{once:true}));
 const before=(await events(p,name)).length;
 await l.click();await p.waitForTimeout(150);
 const after=await events(p,name);
 assert.equal(after.length,before+(expected===null?0:1),selector+' '+name+' count');
 if(expected)for(const [k,v] of Object.entries(expected))assert.equal(after.at(-1)[k],v,selector+' '+k);
 assert.equal((await events(p,'mnt_lead_success')).length,0,'no false lead');
 pass(selector+' '+name);
}
const nav=t=>({section_target:t,funnel_stage:'consideration',project_name:'not_applicable',offer_name:'not_applicable'});
const intent=(t,c)=>({intent_type:t,contact_channel:c,funnel_stage:'intent'});
try{
 await scenario([true,false],async p=>{
  await open(p,blog);
  await click(p,'a.pathway-card[href="/blog/mercado/"]','mnt_section_click',nav('blog'));
  await click(p,'a[href="/regioes/#formulario"]','mnt_intent',intent('request_conditions','form'));
  await open(p,fgts);
  await click(p,'a.btn.primary[href*="#formulario"]','mnt_intent',intent('request_conditions','form'));
  await click(p,'a.btn.light[href^="https://wa.me/"]','mnt_intent',{...intent('whatsapp_contact','whatsapp'),placement:'content'});
  const link=p.locator('a[href^="/empreendimentos/caminhos-da-lapa-elo-duo/"]').first();
  await link.click();await p.waitForURL(u=>u.pathname==='/empreendimentos/caminhos-da-lapa-elo-duo/');
  await p.waitForFunction(()=>window.dataLayer?.some(e=>e.event==='mnt_page_view'));
  const prev=await p.evaluate(()=>JSON.parse(sessionStorage.getItem('s02.previous')||'[]'));
  assert.equal(prev.filter(e=>e.event==='mnt_section_click'&&e.section_target==='project').length,1);
  assert.equal((await events(p,'mnt_page_view')).length,1);pass('FGTS to project arrival');
  await open(p,complex);
  await click(p,'a.tegra-campaign-cta[href^="https://wa.me/"]:visible','mnt_intent',intent('whatsapp_contact','whatsapp'));
  await open(p,rj);
  await click(p,'a.mnt-rj-cta[href^="https://wa.me/"]','mnt_intent',intent('whatsapp_contact','whatsapp'));
  await click(p,'a[href^="tel:"]:visible','mnt_intent',intent('phone_contact','phone'));
 });
 await scenario([false,false],async p=>{
  await open(p,fgts,false);
  await click(p,'a.btn.primary[href*="#formulario"]','mnt_intent',null);
  await p.evaluate(()=>window.MNTConsent.save(true,false));
  await p.waitForFunction(()=>window.dataLayer?.some(e=>e.event==='mnt_page_view'));
  assert.equal((await events(p,'mnt_page_view')).length,1);pass('grant without backfill');
  await click(p,'a.btn.primary[href*="#formulario"]','mnt_intent',intent('request_conditions','form'));
  await Promise.all([p.waitForNavigation({waitUntil:'domcontentloaded'}),p.evaluate(()=>window.MNTConsent.save(false,false))]);
  await p.waitForFunction(()=>window.MNTConsent?.version===3&&document.readyState==='complete');
  assert.equal((await events(p,'mnt_page_view')).length,0);
  await click(p,'a.btn.primary[href*="#formulario"]','mnt_intent',null);pass('revoked consent after reload');
 });
 await scenario([true,true],async p=>{await open(p,blog);await click(p,'a.pathway-card[href="/blog/mercado/"]','mnt_section_click',nav('blog'))});
}finally{await browser.close()}
console.log('PASS '+passed+' integrated checks; local intercepted HTML and exact S01 overlay; no live GA4/CRM proof.');
