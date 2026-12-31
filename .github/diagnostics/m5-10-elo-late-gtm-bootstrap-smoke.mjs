import assert from "node:assert/strict";
import { chromium } from "playwright";

const TARGET="http://www.moretegra.com.br:4173/empreendimentos/caminhos-da-lapa-elo-duo/";
const HERO_TOKEN="Compac%20-%20Caminhos%20da%20lapa%20-%20Elo%20Duo%20-%201350x1090%20-%20Fachada.webp";
const PIXEL=Buffer.from("R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==","base64");

async function runScenario(name, choiceBeforeLoad){
  // Rede morta: o que escapar da interceptação falha aqui e nunca vira visita ou lead (keepalive ignora page.route).
  const browser=await chromium.launch({proxy:{server:"http://127.0.0.1:9",bypass:"<-loopback>,127.0.0.1,localhost,*.blob.core.windows.net,*.amazonaws.com,www.moretegra.com.br"},
    headless:true,
    args:[
      "--no-sandbox",
      "--host-resolver-rules=MAP www.moretegra.com.br 127.0.0.1"
    ]
  });
  const context=await browser.newContext();
  const page=await context.newPage();

  let gtmRequests=0;
  let heroRelease;
  let heroSeenResolve;
  const heroGate=new Promise(resolve=>{heroRelease=resolve;});
  const heroSeen=new Promise(resolve=>{heroSeenResolve=resolve;});

  await page.route("**/*", async route=>{
    const url=route.request().url();

    if(url.startsWith("https://www.googletagmanager.com/gtm.js")){
      gtmRequests++;
      return route.fulfill({
        status:200,
        contentType:"application/javascript",
        body:`window.__mntGtmStub={loaded:true,loadedAt:performance.now(),queueAtLoad:(window.dataLayer||[]).map(x=>x&&x.event||null)};`
      });
    }

    if(url.includes(HERO_TOKEN)){
      heroSeenResolve();
      await heroGate;
      return route.fulfill({status:200,contentType:"image/gif",body:PIXEL});
    }

    if(url.startsWith("https://s3-gdigital.s3.amazonaws.com/")){
      return route.fulfill({status:200,contentType:"image/gif",body:PIXEL});
    }

    if(url.startsWith("https://stracctegra.blob.core.windows.net/")){
      return route.fulfill({status:200,contentType:"image/gif",body:PIXEL});
    }

    if(url.startsWith("https://")){
      return route.abort();
    }

    return route.continue();
  });

  await page.goto(TARGET,{waitUntil:"domcontentloaded",timeout:30000});
  await heroSeen;

  const before=await page.evaluate(()=>({
    readyState:document.readyState,
    events:(window.dataLayer||[]).map(x=>x&&x.event||null),
    stub:window.__mntGtmStub||null
  }));

  assert.notEqual(before.readyState,"complete",name+": hero still blocks window.load");
  assert.equal(gtmRequests,0,name+": no GTM before consent");
  assert.equal(before.stub,null,name+": no GTM stub before consent");
  assert.ok(before.events.includes("default_consent"),name+": default denied queued");
  assert.ok(!before.events.includes("gtm.js")&&!before.events.includes("mnt_page_view"),name+": no pre-consent GTM or page view");
  if(choiceBeforeLoad){
    await page.locator(choiceBeforeLoad==="granted"?"[data-mnt-v3-accept]":"[data-mnt-v3-reject]").click({timeout:10000});
    if(choiceBeforeLoad==="granted"){
      await page.waitForFunction(()=>window.__mntGtmStub?.loaded===true);
      assert.equal(gtmRequests,1,name+": accept loads GTM before held hero");
      assert.notEqual(await page.evaluate(()=>document.readyState),"complete",name+": no dependence on window.load");
    }else{
      assert.equal(gtmRequests,0,name+": rejection must not load GTM");
    }
  }
  heroRelease();
  await page.waitForLoadState("load",{timeout:10000});
  if(!choiceBeforeLoad){
    assert.equal(gtmRequests,0,name+": window.load cannot grant consent");
    await page.locator("[data-mnt-v3-accept]").click({timeout:10000});
    await page.waitForFunction(()=>window.__mntGtmStub?.loaded===true);
  }
  await page.waitForTimeout(150);
  const after=await page.evaluate(()=>({events:dataLayer.map(x=>x&&x.event||null),saved:JSON.parse(localStorage.getItem("mnt.consent.v3")),stub:window.__mntGtmStub||null,signals:MNTConsent.signals()}));
  const granted=choiceBeforeLoad!=="denied";
  assert.equal(gtmRequests,granted?1:0,name+": GTM request count");
  assert.equal(after.events.filter(x=>x==="mnt_page_view").length,granted?1:0,name+": exactly one consented page view");
  assert.equal(after.saved.version,3,name+": V3 storage");
  assert.equal(after.saved.analytics,granted,name+": analytics preference");
  assert.equal(after.saved.marketing,granted,name+": marketing preference");
  for(const signal of Object.values(after.signals))assert.equal(signal,granted?"granted":"denied",name+": consent signal");
  assert.ok(after.events.includes(granted?"mnt_consent_accept":"mnt_consent_reject"),name+": consent event");
  if(granted){assert.ok(after.events.indexOf("default_consent")<after.events.indexOf("gtm.js"),name+": default precedes GTM");}
  console.log("PASS:",name,JSON.stringify({gtmRequests,events:after.events,saved:after.saved}));
  await browser.close();
}

await runScenario("load-trigger + accept-after-load",null);
await runScenario("accept-before-load triggers GTM","granted");
await runScenario("reject-before-load blocks GTM","denied");

console.log("M5-10 Elo late GTM bootstrap browser smoke: PASS");
