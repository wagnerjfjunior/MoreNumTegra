// Candidate browser QA; real host routed to local tree; all external network intercepted.
import {launch,scenario,FAKE} from '../cro/fasttrack/lib.mjs';
import {createHash} from 'node:crypto';
const browser=await launch();
let passed=0,failed=0;
const ok=(name,value)=>{console.log((value?'PASS ':'FAIL ')+name);value?passed++:failed++;};
const sha=s=>createHash('sha256').update(s).digest('hex');
const submit='[data-moretegra-form-submit]';
async function run(name,opts,fn){
 const s=await scenario(browser,opts);
 try{await fn(s);}catch(_){ok(name+' scenario completion',false);}
 finally{ok(name+' network hermetic',s.ledger.leaks.length===0);ok(name+' no page errors',s.errors.length===0);await s.close();}
}
async function lead(s,route,opt,mode){
 await s.open(route);
 ok(mode+' no advertising checkbox in commercial form',await s.page.locator('#mnt-upd-consent').count()===0);
 ok(mode+' explicit permission',await s.page.evaluate(()=>window.MNTUPD.allowed())===opt);
 if(mode==='no-opt')await s.page.evaluate(()=>{const old=window.MNTUPD;window.MNTUPD={...old,allowed:()=>true,stage:()=>{sessionStorage.setItem('qa_old_bridge_stage','1');return Promise.resolve(false)}};});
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
 if(mode==='no-opt')ok('mixed-cache permissive legacy bridge never stages',await s.page.evaluate(()=>sessionStorage.getItem('qa_old_bridge_stage')===null));
 ok(mode+' no pending envelope',await s.page.evaluate(()=>sessionStorage.getItem('mnt.upd.pending.v1')===null));
 const log=JSON.stringify(await s.log()).toLowerCase();
 ok(mode+' no identifier in ordinary events',!log.includes(FAKE.email.toLowerCase())&&!log.includes(FAKE.phoneDigits)&&!log.includes(FAKE.name.toLowerCase())&&!log.includes('sha256_')&&!log.includes(sha(FAKE.email)));
 await s.page.reload();await s.page.waitForLoadState('load');
 ok(mode+' reload no repeat',(await s.events()).filter(e=>e.event==='mnt_lead_success').length===events.length);
}
try{
 for(const [route,fid] of [['/',46],['/rio-de-janeiro/',47]]){
  for(const [mode,consent,opt] of [['full',[true,true],true],['no-opt',[true,true],false],['analytics',[true,false],false],['deny',[false,false],false],['storage',[true,true],true],['hash',[true,true],true]]){
   await run('F'+fid+' '+mode,{consent:[...consent,opt]},s=>lead(s,route,opt,mode));
  }
  for(const width of [360,390,414]){
   await run('F'+fid+' '+width,{consent:[true,false],viewport:{width,height:844}},async s=>{
    await s.open(route);
    ok('mobile form advertising checkbox absent',await s.page.locator('#mnt-upd-consent').count()===0);
    ok('mobile notice fits',await s.page.locator('.resf-privacy-notice').first().evaluate(el=>el.scrollWidth<=el.clientWidth+1));
    await s.page.evaluate(()=>window.MNTConsent.open());
    ok('preferences opens',await s.page.locator('[data-mnt-v3]').isVisible());
    await s.page.click('[data-mnt-v3-accept]');
    ok('accept all grants UPD',await s.page.evaluate(()=>window.MNTUPD.allowed()===true));
    await s.page.evaluate(()=>window.MNTConsent.open());
    await s.page.click('[data-mnt-v3-custom]');
    ok('all optional preferences checked',await s.page.locator('[data-mnt-analytics]').isChecked()&&await s.page.locator('[data-mnt-marketing]').isChecked()&&await s.page.locator('[data-mnt-upd]').isChecked());
    await s.page.uncheck('[data-mnt-upd]');
    await s.page.click('[data-mnt-v3-save]');
    ok('UPD revoked, analytics and marketing retained',await s.page.evaluate(()=>!window.MNTUPD.allowed()&&window.MNTConsent.allowed('analytics')&&window.MNTConsent.allowed('marketing')));
    await s.page.reload();
    await s.page.waitForFunction(()=>window.MNTUPD&&!window.MNTUPD.allowed());
    ok('UPD revocation persists after reload',await s.page.evaluate(()=>!window.MNTUPD.allowed()&&window.MNTConsent.allowed('analytics')));
    ok('no POST from preference controls',s.ledger.green.length===0);
   });
  }
 }
}finally{await browser.close();}
console.log('UPD_BROWSER '+passed+' PASS / '+failed+' FAIL');if(failed)process.exitCode=1;
