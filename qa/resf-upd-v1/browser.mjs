// Candidate browser QA; real host routed to local tree; all external network intercepted.
import {launch,scenario,FAKE} from '../cro/fasttrack/lib.mjs';
import {createHash} from 'node:crypto';
const browser=await launch();
let passed=0,failed=0;
const ok=(name,value)=>{console.log((value?'PASS ':'FAIL ')+name);value?passed++:failed++;};
const sha=s=>createHash('sha256').update(s).digest('hex');
const submit='[data-moretegra-form-submit]', box='#mnt-upd-consent';
async function run(name,opts,fn){
 const s=await scenario(browser,opts);
 try{await fn(s);}catch(_){ok(name+' scenario completion',false);}
 finally{ok(name+' network hermetic',s.ledger.leaks.length===0);ok(name+' no page errors',s.errors.length===0);await s.close();}
}
async function lead(s,route,opt,mode){
 await s.open(route);await s.page.locator(box).waitFor({state:'attached'});
 const b=s.page.locator(box);
 ok(mode+' default unchecked',!(await b.isChecked()));
 ok(mode+' permission gate',(await b.isEnabled())===(mode==='full'||mode==='no-opt'||mode==='storage'||mode==='hash'));
 if(opt)await b.check();
 if(mode==='storage')await s.page.evaluate(()=>{const original=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(k==='mnt.upd.pending.v1')throw Error('blocked');return original.call(this,k,v);};});
 if(mode==='hash')await s.page.evaluate(()=>{Object.defineProperty(crypto.subtle,'digest',{value:()=>new Promise(()=>{}),configurable:true});});
 await s.fillForm();await s.page.click(submit);
 await s.page.waitForURL('**/obrigado/',{timeout:10000});await s.page.waitForLoadState('load');
 const events=(await s.events()).filter(e=>e.event==='mnt_lead_success');
 const data=await s.page.evaluate(id=>window.MNTUPD.read('mnt_lead_success',id)||null,events[0]?.mnt_event_id||'');
 const exp=mode==='full'?{sha256_email_address:sha(FAKE.email),sha256_phone_number:sha('+55'+FAKE.phoneDigits)}:null;
 ok(mode+' one commercial POST',s.ledger.green.length===1);
 ok(mode+' normal conversion count',events.length===(mode==='deny'?0:1));
 ok(mode+' UPD only when authorized',JSON.stringify(data)===JSON.stringify(exp));
 ok(mode+' no pending envelope',await s.page.evaluate(()=>sessionStorage.getItem('mnt.upd.pending.v1')===null));
 const log=JSON.stringify(await s.log()).toLowerCase();
 ok(mode+' no identifier in ordinary events',!log.includes(FAKE.email.toLowerCase())&&!log.includes(FAKE.phoneDigits)&&!log.includes(FAKE.name.toLowerCase())&&!log.includes('sha256_')&&!log.includes(sha(FAKE.email)));
 await s.page.reload();await s.page.waitForLoadState('load');
 ok(mode+' reload no repeat',(await s.events()).filter(e=>e.event==='mnt_lead_success').length===events.length);
}
try{
 for(const [route,fid] of [['/',46],['/rio-de-janeiro/',47]]){
  for(const [mode,consent,opt] of [['full',[true,true],true],['no-opt',[true,true],false],['analytics',[true,false],false],['deny',[false,false],false],['storage',[true,true],true],['hash',[true,true],true]]){
   await run('F'+fid+' '+mode,{consent},s=>lead(s,route,opt,mode));
  }
  for(const width of [360,390,414]){
   await run('F'+fid+' '+width,{consent:[true,false],viewport:{width,height:844}},async s=>{
    await s.open(route);const b=s.page.locator(box);await b.waitFor({state:'attached'});
    ok('mobile disabled and explanation',await b.isDisabled()&&await s.page.locator('#mnt-upd-unavailable').isVisible());
    const measure=await s.page.evaluate(()=>{const w=document.querySelector('#mnt-upd-consent').parentElement.parentElement,cta=document.querySelector('[data-moretegra-form-submit]');const before=cta.getBoundingClientRect().top,h=w.getBoundingClientRect().height;w.style.display='none';const after=cta.getBoundingClientRect().top;w.style.removeProperty('display');return {height:Math.round(h),ctaDelta:Math.round(before-after),fits:w.scrollWidth<=w.clientWidth+1};});
    console.log('MOBILE_LAYOUT form='+fid+' width='+width+' '+JSON.stringify(measure));ok('mobile wrap fits',measure.fits&&measure.height>0);
    await s.page.locator('#mnt-upd-consent').locator('../..').locator('button').click();
    ok('preferences opens',await s.page.locator('[data-mnt-v3]').isVisible());
    await s.page.click('[data-mnt-v3-accept]');await b.waitFor({state:'visible'});
    ok('grant enabled and unchecked',await b.isEnabled()&&!(await b.isChecked()));
    await b.check();await s.page.evaluate(()=>window.MNTConsent.save(true,false));await s.page.waitForFunction(()=>document.querySelector('#mnt-upd-consent')?.disabled===true);
    ok('revoke disabled and unchecked',!(await b.isChecked()));
    ok('no POST from preference controls',s.ledger.green.length===0);
   });
  }
 }
}finally{await browser.close();}
console.log('UPD_BROWSER '+passed+' PASS / '+failed+' FAIL');if(failed)process.exitCode=1;
