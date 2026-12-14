const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const {webcrypto,createHash}=require('node:crypto');
const create=require('./resf-upd.js');
const source=fs.readFileSync('src-greenn/preview/thank-you-measurement.js','utf8');
const consentSource=fs.readFileSync('src-greenn/preview/consent-v3.js','utf8');
test('embedded core byte-for-byte identical',()=>{assert.ok(consentSource.includes('\n'+fs.readFileSync('qa/resf-upd-v1/resf-upd.js','utf8')+'\n/* RESF-UPD-V1 CORE END */'))});
for(const form of ['46','47'])for(const mode of ['full','analytics','none','direct','expired']){
test('Form'+form+' '+mode+' ACK marker /obrigado',async()=>{
 const m=new Map(),events=[],binding='binding-123456789';
 const w={location:{protocol:'https:',hostname:'www.moretegra.com.br',pathname:'/produto/'},crypto:webcrypto,setTimeout:(f,t)=>{const v=setTimeout(f,t);v.unref();return v},clearTimeout,sessionStorage:{getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)},dataLayer:events};
 const allowed=()=>mode==='full'||mode==='direct'||mode==='expired'; const analytics=mode!=='none';
 const u=create({window:w,project:'mnt',hasConsent:allowed});
 if(allowed()) await u.stage({ack:true,binding,email:'qa@example.test',phone:'+5511987654321',consentAtSubmit:true});
 if(mode!=='direct')m.set('mnt.lead.pending.v2',JSON.stringify({version:2,submitted_at:Date.now(),form_id:form,upd_nonce:binding}));
 if(mode==='expired'){const o=JSON.parse(m.get('mnt.upd.pending.v1'));o.iat-=61000;o.exp-=61000;m.set('mnt.upd.pending.v1',JSON.stringify(o))}
 w.location.pathname='/obrigado/';w.MNTUPD=create({window:w,project:'mnt',hasConsent:allowed});w.MNTConsent={allowed:()=>analytics};
 const root={dataset:{},querySelector:()=>null};
 vm.runInNewContext(source,{window:w,document:{readyState:'complete',querySelector:()=>root},Symbol,Date,Math,Uint8Array});
 const ls=events.filter(x=>x.event==='mnt_lead_success');
 assert.equal(ls.length,mode==='none'||mode==='direct'?0:1);
 if(ls.length){assert.equal(ls[0].form_id,Number(form));const v=w.MNTUPD.read('mnt_lead_success',ls[0].mnt_event_id);if(mode==='full')assert.equal(v.sha256_email_address,createHash('sha256').update('qa@example.test').digest('hex'));else assert.equal(v,undefined);}
 assert.equal(m.has('mnt.upd.pending.v1'),false);
 assert.ok(!/qa@example|sha256_|98765/.test(JSON.stringify(events)));
 w.MNTUPD.clear();u.clear();
});
}
