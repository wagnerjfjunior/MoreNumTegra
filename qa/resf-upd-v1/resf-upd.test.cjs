const {test}=require('node:test');
const assert=require('node:assert/strict');
const {webcrypto,createHash}=require('node:crypto');
const create=require('./resf-upd.js');
const hash=s=>createHash('sha256').update(s).digest('hex');
const key='mnt.upd.pending.v1', binding='marker-12345678', id='event-12345678';
function fixture(project='mnt'){
 let time=100000, consent=true; const m=new Map();
 const w={location:{protocol:'https:',hostname:project==='mnt'?'www.moretegra.com.br':'www.morejardimdasperdizes.com.br',pathname:'/produto/'},crypto:webcrypto,setTimeout:(f,t)=>{let v=setTimeout(f,t);v.unref();return v},clearTimeout,sessionStorage:{getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)}};
 const make=()=>create({window:w,project,hasConsent:()=>consent,now:()=>time});
 return {w,m,make,u:make(),deny:()=>consent=false,advance:n=>time+=n,thanks:()=>w.location.pathname='/obrigado/'};
}
const data={ack:true,binding,email:' A.B@gmail.com ',phone:'+5511999999999',consentAtSubmit:true};
test('hash normalization and no raw PII in storage; both fields',async()=>{const f=fixture();assert.equal(await f.u.stage(data),true);const o=JSON.parse(f.m.get(key));assert.deepEqual(o.p,{sha256_email_address:hash('ab@gmail.com'),sha256_phone_number:hash(data.phone)});assert.ok(!f.m.get(key).includes('@'));assert.ok(!f.m.get(key).includes(data.phone));});
test('ACK invalid',async()=>{const f=fixture();assert.equal(await f.u.stage({...data,ack:false}),false);assert.equal(f.m.size,0);});
test('no explicit consent at submission',async()=>{const f=fixture();assert.equal(await f.u.stage({...data,consentAtSubmit:false}),false);});
test('current consent denied',async()=>{const f=fixture();f.deny();assert.equal(await f.u.stage(data),false);});
test('cross-page consumption and event-scoped repeated read',async()=>{const f=fixture();await f.u.stage(data);f.thanks();const u=f.make();assert.equal(u.consume(binding,id),true);assert.equal(f.m.size,0);assert.equal(u.read('mnt_lead_success',id).sha256_email_address,hash('ab@gmail.com'));assert.ok(u.read('mnt_lead_success',id));assert.equal(u.read('mnt_page_view',id),undefined);assert.equal(u.read('mnt_lead_success','other-event'),undefined);u.clear();});
test('wrong marker',async()=>{const f=fixture();await f.u.stage(data);f.thanks();assert.equal(f.make().consume('wrong-marker',id),false);assert.equal(f.m.size,0);});
test('expired marker',async()=>{const f=fixture();await f.u.stage(data);f.advance(60000);f.thanks();assert.equal(f.make().consume(binding,id),false);assert.equal(f.m.size,0);});
test('replay after consumption',async()=>{const f=fixture();await f.u.stage(data);f.thanks();const u=f.make();assert.equal(u.consume(binding,id),true);assert.equal(u.consume(binding,id),false);assert.equal(u.read('mnt_lead_success',id),undefined);});
test('revocation on destination',async()=>{const f=fixture();await f.u.stage(data);f.thanks();f.deny();assert.equal(f.make().consume(binding,id),false);assert.equal(f.m.size,0);});
test('revocation after consume',async()=>{const f=fixture();await f.u.stage(data);f.thanks();const u=f.make();u.consume(binding,id);f.deny();assert.equal(u.read('mnt_lead_success',id),undefined);});
test('wrong domain',async()=>{const f=fixture();f.w.location.hostname='preview.vercel.app';assert.equal(await f.u.stage(data),false);});
test('HTTP rejected',async()=>{const f=fixture();f.w.location.protocol='http:';assert.equal(await f.u.stage(data),false);});
test('malformed envelope cleared',()=>{const f=fixture();f.m.set(key,'not-json');f.thanks();assert.equal(f.u.consume(binding,id),false);assert.equal(f.m.size,0);});
test('direct thank-you visit purges orphan',async()=>{const f=fixture();await f.u.stage(data);f.thanks();assert.equal(f.make().consume(null,id),false);assert.equal(f.m.size,0);});
test('storage unavailable fails closed',async()=>{const f=fixture();f.w.sessionStorage.setItem=()=>{throw Error('blocked')};assert.equal(await f.u.stage(data),false);});
test('hash unavailable fails closed',async()=>{const f=fixture();f.w.crypto={};assert.equal(await f.u.stage(data),false);assert.equal(f.m.size,0);});
test('JDP namespace isolated',async()=>{const f=fixture('jdp');await f.u.stage(data);assert.ok(f.m.has('jdp.upd.pending.v1'));assert.ok(!f.m.has(key));f.thanks();const u=f.make();assert.equal(u.consume(binding,id),true);assert.ok(u.read('jdp_lead_success',id));assert.equal(u.read('mnt_lead_success',id),undefined);u.clear();});
test('no valid identifiers',async()=>{const f=fixture();assert.equal(await f.u.stage({...data,email:'bad',phone:'123'}),false);});
test('email only',async()=>{const f=fixture();assert.equal(await f.u.stage({...data,phone:'bad'}),true);assert.deepEqual(Object.keys(JSON.parse(f.m.get(key)).p),['sha256_email_address']);});
test('purge stale envelope on next boot',async()=>{const f=fixture();await f.u.stage(data);f.advance(60000);f.make().purgeExpired();assert.equal(f.m.size,0);});
test('consent revoked during hash',async()=>{const f=fixture();const p=f.u.stage(data);f.deny();f.u.clear();assert.equal(await p,false);assert.equal(f.m.size,0);});
test('cannot remove storage means no enrichment',async()=>{const f=fixture();await f.u.stage(data);f.thanks();f.w.sessionStorage.removeItem=()=>{throw Error('blocked')};const u=f.make();assert.equal(u.consume(binding,id),false);assert.equal(u.read('mnt_lead_success',id),undefined);});
test('hash timeout is bounded and no late write',async()=>{const f=fixture();f.w.setTimeout=setTimeout;f.w.crypto={subtle:{digest:()=>new Promise(r=>setTimeout(()=>r(new Uint8Array(32)),500))}};assert.equal(await f.u.stage(data),false);await new Promise(r=>setTimeout(r,180));assert.equal(f.m.size,0);});
test('new stage supersedes earlier pending work',async()=>{const f=fixture();const first=f.u.stage(data);const second=f.u.stage({...data,binding:'marker-87654321',email:'new@example.test'});assert.equal(await first,false);assert.equal(await second,true);assert.equal(JSON.parse(f.m.get(key)).binding,'marker-87654321');});
test('invalid event id cannot expose UPD',async()=>{const f=fixture();await f.u.stage(data);f.thanks();assert.equal(f.make().consume(binding,123456789),false);});

test('GA4 UPD requires email when no full address exists',async()=>{const f=fixture();assert.equal(await f.u.stage({...data,email:'invalid'}),false);assert.equal(f.m.size,0);});
for(const [input,normalized] of [[' A.B+QA@GMAIL.COM ','ab+qa@gmail.com'],[' A.B@GoogleMail.com ','ab@googlemail.com'],[' A.B+QA@EXAMPLE.TEST ','a.b+qa@example.test']]){
 test('GA4 email normalization vector '+normalized.split('@')[1],async()=>{const f=fixture();assert.equal(await f.u.stage({...data,email:input}),true);assert.equal(JSON.parse(f.m.get(key)).p.sha256_email_address,hash(normalized));f.u.clear();});
}

test('UPD UI denies by default, grant unchecked, revoke immediately, BFCache unchecked',()=>{
 const vm=require('node:vm'),fs=require('node:fs');
 let source=fs.readFileSync('src-greenn/preview/consent-v3.js','utf8');
 source=source.slice(source.indexOf('/* Optional, informed per-form opt-in.'));
 const node=()=>({style:{},children:[],listeners:{},checked:false,disabled:false,hidden:false,
  appendChild(x){this.children.push(x);},setAttribute(){},addEventListener(k,f){(this.listeners[k]??=[]).push(f);},
  dispatchEvent(e){for(const f of this.listeners[e.type]||[])f(e);}});
 for(const lang of ['pt-BR']){
  let allowed=false,clears=0,opens=0;const d=node(),w=node(),parent=node(),submit=node();submit.parentNode=parent;
  parent.insertBefore=function(x){this.children.push(x);};d.documentElement={lang};d.createElement=node;d.createTextNode=x=>x;
  w.location={protocol:'https:',hostname:'www.moretegra.com.br'};
  w.MNTConsent={allowed:()=>allowed,signals:()=>({ad_user_data:allowed?'granted':'denied'}),open:()=>opens++};
  w.RESFCreateUPD=()=>({clear:()=>clears++,purgeExpired(){}});
  vm.runInNewContext(source,{window:w,document:d,Event:class {constructor(type){this.type=type;}}});
  const box=w.MNTUPD.attach(node(),submit),[label,reason,prefs]=parent.children[0].children;
  assert.equal(box.disabled,true);assert.equal(box.checked,false);assert.equal(reason.hidden,false);
  prefs.dispatchEvent({type:'click'});assert.equal(opens,1);assert.equal(prefs.type,'button');
  assert.equal(/[\u4e00-\u9fff]/.test(reason.textContent),lang==='zh-Hans');
  allowed=true;d.dispatchEvent({type:'mnt:consent-changed'});assert.equal(box.disabled,false);assert.equal(box.checked,false);assert.equal(reason.hidden,true);
  box.checked=true;allowed=false;d.dispatchEvent({type:'mnt:consent-changed'});assert.equal(box.disabled,true);assert.equal(box.checked,false);assert.ok(clears>0);
  allowed=true;d.dispatchEvent({type:'mnt:consent-changed'});assert.equal(box.checked,false);
  box.checked=true;w.dispatchEvent({type:'pageshow',persisted:true});assert.equal(box.checked,false);assert.equal(box.disabled,false);
 }
});
