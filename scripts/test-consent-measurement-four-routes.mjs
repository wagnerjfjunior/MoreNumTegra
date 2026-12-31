import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {chromium} from 'playwright';
const HOST='www.moretegra.com.br',origin='https://'+HOST;
const slugs=['aria-higienopolis','caminhos-da-lapa-elo-duo','dsg-itaim','capiitolo-piero-lissoni'];
const types={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json'};
// Rede morta: o que escapar da interceptação falha aqui e nunca vira visita ou lead (keepalive ignora page.route).
const browser=await chromium.launch({proxy:{server:"http://127.0.0.1:9",bypass:"<-loopback>,127.0.0.1,localhost,*.blob.core.windows.net,*.amazonaws.com"},headless:true});
const scenarios=[['unselected',null],['accept',[true,true]],['analytics',[true,false]],['marketing',[false,true]],['reject',[false,false]]];
let total=0;
try{
 for(const [name,choice] of scenarios){
  const context=await browser.newContext({viewport:{width:390,height:844}});
  const requests=[];
  await context.route('**/*',async route=>{
   const url=new URL(route.request().url());
   if(url.hostname!==HOST){
    if(url.hostname==='www.googletagmanager.com'&&url.pathname==='/gtm.js'){requests.push('gtm');return route.fulfill({contentType:'application/javascript',body:'window.__qaGtmLoaded=true;'})}
    if(url.hostname==='www.clarity.ms'&&url.pathname.startsWith('/tag/')){requests.push('clarity');return route.fulfill({contentType:'application/javascript',body:''})}
    return route.abort();
   }
   let file=url.pathname;
   if(/^\/empreendimentos\/[^/]+\/$/.test(file))file='/src-greenn'+file+'index.html';
   if(file==='/')file='/src-greenn/preview/index.html';
   const local=path.resolve('.'+file);
   if(!local.startsWith(process.cwd()+path.sep)||!fs.existsSync(local)||!fs.statSync(local).isFile())return route.fulfill({status:404,body:''});
   const ext=path.extname(local);if(!types[ext])return route.fulfill({status:204,body:''});
   return route.fulfill({contentType:types[ext],body:fs.readFileSync(local)});
  });
  await context.addInitScript(({choice})=>{
   if(choice&&!localStorage.getItem('mnt.consent.v3')){const now=Date.now();localStorage.setItem('mnt.consent.v3',JSON.stringify({version:3,analytics:choice[0],marketing:choice[1],originNotice:1,savedAt:now,expiresAt:now+365*86400000}))}
   document.addEventListener('mnt:qa-probe',()=>{window.__qaDocumentListener=true;});
  },{choice});
  const page=await context.newPage();
  for(const slug of slugs){
   requests.length=0;
   const route='/empreendimentos/'+slug+'/';
   await page.goto(origin+route,{waitUntil:'domcontentloaded'});
   await page.waitForFunction(()=>window.MNTConsent?.version===3&&document.querySelector('[data-mnt-v3]')&&document.querySelector('[data-moretegra-lead-form]'));
   await page.waitForFunction(()=>document.querySelector('script[src*="measurement-form.js"]'));
   if(choice?.[0]||choice?.[1])await page.waitForFunction(()=>window.__qaGtmLoaded===true);
   if(choice?.[0])await page.waitForFunction(()=>window.dataLayer?.some(x=>x.event==='mnt_page_view'));
   await page.waitForTimeout(350);
   let result=await page.evaluate(()=>{
    document.dispatchEvent(new Event('mnt:qa-probe'));
    return {listener:window.__qaDocumentListener===true,choice:MNTConsent.get(),signals:MNTConsent.signals(),views:dataLayer.filter(x=>x.event==='mnt_page_view'),analyticsEvents:dataLayer.filter(x=>/^mnt_(?:page_view|intent|form_start|form_submit_attempt)$/.test(x.event)),banner:!document.querySelector('[data-mnt-v3]').hidden,manager:document.querySelectorAll('script[src*="consent-v3.js"]').length,manage:document.querySelectorAll('[data-mnt-v3-manage]').length,route:document.documentElement.dataset.mntRoute};
   });
   const tag=name+'/'+slug;
   assert.equal(result.listener,true,tag+' document listeners preserved');
   assert.equal(result.route,route,tag+' route metadata');
   assert.equal(result.manager,1,tag+' single manager');
   assert.equal(result.manage,1,tag+' single manage control');
   assert.equal(result.banner,!choice,tag+' banner persistence');
   assert.equal(result.views.length,choice?.[0]?1:0,tag+' pageview count');
   if(!choice?.[0])assert.equal(result.analyticsEvents.length,0,tag+' no queued analytics');
   if(choice?.[0])assert.equal(result.views[0].route,route,tag+' view attribution');
   assert.equal(requests.filter(x=>x==='gtm').length,choice&&(choice[0]||choice[1])?1:0,tag+' GTM request count');
   assert.equal(result.signals.analytics_storage,choice?.[0]?'granted':'denied',tag);
   for(const k of ['ad_storage','ad_user_data','ad_personalization'])assert.equal(result.signals[k],choice?.[1]?'granted':'denied',tag);
   if(name==='unselected'){
    await page.locator('[data-mnt-v3-accept]').click();
    await page.waitForFunction(()=>window.__qaGtmLoaded&&window.dataLayer.filter(x=>x.event==='mnt_page_view').length===1);
    await page.waitForTimeout(150);
    assert.equal(await page.evaluate(()=>dataLayer.filter(x=>x.event==='mnt_page_view').length),1,tag+' accept view once');
    await page.evaluate(()=>localStorage.removeItem('mnt.consent.v3'));
   }
   total++;console.log('PASS',tag);
  }
  await context.close();
 }
}finally{await browser.close()}
console.log('PASS '+total+' browser route/scenario combinations (GTM/Clarity transport stubbed; not live GTM validation)');
