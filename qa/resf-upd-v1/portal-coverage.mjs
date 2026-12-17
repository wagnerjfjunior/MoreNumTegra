// All published HTML rewrites: consent UI, forms and no commercial POST during navigation.
import fs from 'node:fs';
import {launch,scenario,loadRoutes} from '../cro/fasttrack/lib.mjs';
const routes=[...loadRoutes(process.cwd())].filter(([,dest])=>dest.endsWith('.html'));
const browser=await launch();let failures=0,passes=0,forms=0,nonForms=0;const formIds={};
const group=route=>route.startsWith('/blog')?'blog':route.startsWith('/empreendimentos')?'projects':route.startsWith('/rio-de-janeiro')?'rio':route.startsWith('/regioes')?'regions':route.startsWith('/complexo')?'complexo':route.startsWith('/investimentos')?'investments':'other';
const counts={};
async function audit([route,dest]){
 let s;
 try{
  s=await scenario(browser,{consent:null,viewport:{width:390,height:844}});
  s.page.setDefaultTimeout(12000);s.page.setDefaultNavigationTimeout(18000);
  await s.open(route);
  await s.page.waitForFunction(()=>document.querySelector('[data-mnt-v3]') && window.MNTUPD && (!document.querySelector('[data-moretegra-lead-form]') || document.querySelector('[data-moretegra-lead-form] .resf-privacy-notice')),null,{timeout:10000});
  const before=await s.page.evaluate(()=>({manager:document.querySelectorAll('[data-mnt-v3]').length,manage:document.querySelectorAll('[data-mnt-v3-manage]').length,visible:!document.querySelector('[data-mnt-v3]').hidden,upd:window.MNTUPD.allowed(),pref:document.querySelectorAll('[data-mnt-upd]').length,forms:[...document.querySelectorAll('[data-moretegra-lead-form]')].map(f=>({id:f.getAttribute('data-form-id'),notice:f.querySelectorAll('.resf-privacy-notice').length,old:f.querySelectorAll('#mnt-upd-consent,.resf-upd-consent').length,submit:!!f.querySelector('[data-moretegra-form-submit]')}))}));
  if(before.manager!==1||before.manage!==1||!before.visible||before.upd||before.pref!==1)throw Error('banner or default permission');
  if(before.forms.some(f=>f.notice!==1||f.old!==0||!f.submit||!['46','47'].includes(f.id)))throw Error('commercial form coverage '+JSON.stringify(before.forms));
  if(route.startsWith('/rio-de-janeiro')&&before.forms.some(f=>f.id!=='47'))throw Error('RJ form contract');
  await s.page.locator('[data-mnt-v3-accept]').click({timeout:10000});
  if(!await s.page.evaluate(()=>window.MNTConsent.allowed('upd')&&window.MNTUPD.allowed()))throw Error('accept explicit permission');
  if(s.ledger.green.length||s.ledger.leaks.length)throw Error('unexpected commercial post or external leak');
  const g=group(route);counts[g]=(counts[g]||0)+1;passes++;if(before.forms.length)forms++;else nonForms++;
  for(const f of before.forms)formIds[f.id]=(formIds[f.id]||0)+1;
  console.log('PASS',route,'forms='+before.forms.map(f=>f.id).join(','));
 }catch(e){failures++;console.log('FAIL',route,String(e.message).split('\n')[0].slice(0,250));}
 finally{if(s)await s.close();}
}
try{let next=0;await Promise.all(Array.from({length:5},async()=>{while(next<routes.length){const i=next++;await audit(routes[i]);}}));}
finally{await browser.close();}
console.log('PORTAL_COVERAGE '+JSON.stringify({routes:routes.length,passes,failures,forms,nonForms,formIds,counts}));
if(failures||passes!==routes.length)process.exitCode=1;
