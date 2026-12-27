import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {chromium} from 'playwright';

const HOST='www.moretegra.com.br',origin='https://'+HOST;
const root=process.cwd(),v=JSON.parse(fs.readFileSync('vercel.json','utf8'));
const registry=JSON.parse(fs.readFileSync('docs/measurement/MNT_SECTION_CLICK_REGISTRY_V1.json','utf8'));
const core=fs.readFileSync('src-greenn/preview/measurement-core.js','utf8');
const match=core.match(/const sectionEnums=Object\.freeze\((\{[^\n]+\})\);/);
assert(match,'runtime enum registry exists');
const actualEnums=JSON.parse(match[1]);
for(const key of ['section_target','placement','faq_item','component_type']){
  assert.deepEqual(actualEnums[key],registry[key],'registry parity '+key);
  assert.equal(new Set(registry[key]).size,registry[key].length,'no duplicate '+key);
  assert(!registry[key].includes('__unknown_cro_value__'),'unknown value not allowed');
}
assert.equal(registry.conversion,false);
console.log('PASS S01 registry parity and negative vocabulary');

const routes=new Map(v.rewrites.map(r=>[r.source,r.destination]));
const types={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json'};
const project='/empreendimentos/nova-vivere/',hub='/regioes/lapa/';
const browser=await chromium.launch({headless:true});
let passed=0;
async function scenario(choice,fn){
  const ctx=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});
  try{
    await ctx.route('**/*',async route=>{
      const u=new URL(route.request().url());
      if(u.hostname!==HOST||route.request().method()!=='GET'){
        if(u.hostname==='www.googletagmanager.com'&&u.pathname==='/gtm.js')return route.fulfill({contentType:'application/javascript',body:''});
        if(u.hostname==='www.clarity.ms')return route.fulfill({contentType:'application/javascript',body:''});
        return route.abort();
      }
      const file=path.resolve(root,'.'+(routes.get(u.pathname)||u.pathname));
      if(!file.startsWith(root+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile())return route.fulfill({status:404,body:''});
      const ext=path.extname(file);
      if(!types[ext])return route.fulfill({status:204,body:''});
      return route.fulfill({contentType:types[ext],body:fs.readFileSync(file)});
    });
    await ctx.addInitScript(({choice})=>{
      if(choice){const now=Date.now();localStorage.setItem('mnt.consent.v3',JSON.stringify({version:3,analytics:choice[0],marketing:choice[1],savedAt:now,expiresAt:now+365*86400000}));}
      // Persist only test evidence across local documents, without transmitting it.
      window.addEventListener('pagehide',()=>{try{sessionStorage.setItem('s01.previous',JSON.stringify((window.dataLayer||[]).filter(x=>x?.event==='mnt_section_click')))}catch{}});
    },{choice});
    const page=await ctx.newPage();
    await fn(page);
  }finally{await ctx.close()}
}
async function open(page,route,allowed=true){
  await page.goto(origin+route,{waitUntil:'domcontentloaded'});
  await page.waitForFunction(()=>window.MNTConsent?.version===3);
  if(allowed)await page.waitForFunction(()=>window.dataLayer?.some(e=>e.event==='mnt_page_view'));
  else await page.waitForFunction(()=>document.readyState==='complete');
}
async function events(page,name='mnt_section_click'){
  return page.evaluate(n=>(window.dataLayer||[]).filter(x=>x?.event===n),name);
}
async function action(page,id,selector,expect,options={}){
  const name=options.name||'mnt_section_click';
  const before=(await events(page,name)).length;
  const loc=page.locator(selector).first();
  await loc.waitFor({state:'attached'});
  if(options.preventNav){
    await loc.evaluate(el=>el.addEventListener('click',e=>e.preventDefault(),{once:true}));
  }
  await loc.click();
  if(expect!==null)await page.waitForFunction(({name,before})=>(window.dataLayer||[]).filter(x=>x?.event===name).length>before,{name,before});
  await page.waitForTimeout(150);
  const after=await events(page,name);
  assert.equal(after.length,before+(expect===null?0:1),id+' event count');
  if(expect!==null)for(const [key,value] of Object.entries(expect))assert.equal(after.at(-1)[key],value,id+' '+key);
  if(name==='mnt_section_click'&&expect!==null){
    const e=after.at(-1);
    assert.equal(e.funnel_stage,registry.funnel_stage,id+' consideration not conversion');
    for(const key of ['section_target','placement','faq_item','component_type'])assert(registry[key].includes(e[key]),id+' governed '+key);
  }
  passed++;console.log('PASS '+id);
}
try{
  await scenario([true,false],async page=>{
    await open(page,project+'?unidade=701');
    assert.equal((await events(page)).length,0,'no section events on initialization');
    await action(page,'S01-01 logo','header a[href="/"]:has(img.logo)',{section_target:'portfolio',component_type:'logo',placement:'header_nav'},{preventNav:true});
    await action(page,'S01-03 commercial 2803','#valores button[data-mnt-unit="2803"][data-mnt-condition="tabela"]',{section_target:'commercial',component_type:'area_selector',selected_unit:'2803',selected_area_m2:105});
    await action(page,'S01-04 repeat commercial 2803','#valores button[data-mnt-unit="2803"][data-mnt-condition="tabela"]',null);
    await action(page,'S01-04b commercial 2803 cash','#valores button[data-mnt-unit="2803"][data-mnt-condition="avista"]',{section_target:'commercial',component_type:'area_selector',selected_unit:'2803',selected_area_m2:105});
    await action(page,'S01-05 commercial 701','#valores button[data-mnt-unit="701"][data-mnt-condition="tabela"]',{selected_unit:'701',selected_area_m2:72.82});
    await action(page,'S01-06 gallery','#galeria [data-scene-nav] button[aria-selected="false"]',{section_target:'gallery',component_type:'gallery',selected_unit:'not_applicable',selected_area_m2:null});
    await action(page,'S01-06b repeat gallery','#galeria [data-scene-nav] button[aria-selected="true"]',null);
    await action(page,'S01-07 plant 105','#residencias button[data-plant-select="105"]',{section_target:'floorplans',component_type:'floorplan',selected_area_m2:105,selected_unit:'not_applicable'});
    await action(page,'S01-08 siteplan','#residencias button[data-plant-select="implantacao"]',{section_target:'floorplans',component_type:'siteplan',selected_area_m2:null,selected_unit:'not_applicable'});
    await action(page,'S01-09 FAQ price','#faq summary',{section_target:'faq',component_type:'faq',faq_item:'price',project_name:'Nova Vivere'});
    await action(page,'S01-10 FAQ close','#faq summary',null);
    await action(page,'S01-11 map WhatsApp','a.mnt-map-hit',{intent_type:'whatsapp_contact',placement:'map'},{name:'mnt_intent',preventNav:true});
    await action(page,'S01-12 floating WhatsApp','a[data-floating-whatsapp]',{intent_type:'whatsapp_contact',placement:'floating'},{name:'mnt_intent',preventNav:true});
    assert.equal((await events(page,'mnt_lead_success')).length,0,'no lead from navigation or exploration');
    passed++;console.log('PASS S01-15a no false lead');
    await open(page,hub);
    const link=page.locator('a[href="'+project+'"]').first();
    await link.click();
    await page.waitForURL(origin+project);
    await page.waitForFunction(()=>window.dataLayer?.some(e=>e.event==='mnt_page_view'));
    const prev=await page.evaluate(()=>JSON.parse(sessionStorage.getItem('s01.previous')||'[]'));
    assert.equal(prev.filter(e=>e.section_target==='project'&&e.component_type==='navigation').length,1,'hub navigation attempt');
    assert.equal((await events(page,'mnt_page_view')).length,1,'destination view');
    passed++;console.log('PASS S01-02 hub arrival');
  });
  await scenario([false,false],async page=>{
    await open(page,project+'?unidade=701',false);
    await action(page,'S01-13 denied selection','#valores button[data-mnt-unit="2803"][data-mnt-condition="tabela"]',null);
    assert.equal((await events(page,'mnt_page_view')).length,0);
    assert.equal((await events(page,'mnt_intent')).length,0);
  });
  await scenario([true,true],async page=>{
    await open(page,project+'?unidade=701');
    await action(page,'S01-14 full consent selection','#valores button[data-mnt-unit="2803"][data-mnt-condition="tabela"]',{selected_unit:'2803',selected_area_m2:105});
  });
}finally{await browser.close()}
console.log('PASS '+passed+' CRO-S01 checks; real repository HTML in Chromium, external transports blocked/stubbed. No live analytics or CRM submission. Existing Form46/47 CI remains separate.');
