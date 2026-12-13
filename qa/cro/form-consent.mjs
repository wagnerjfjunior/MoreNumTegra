import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const src = readFileSync(new URL('../../src-greenn/preview/measurement-form.js', import.meta.url),'utf8');
for (const id of [46,47]) {
  let granted = false;
  const listeners = {};
  const form = {dataset:{formId:String(id)}};
  class Element {
    matches(selector) { return selector.startsWith('input'); }
    closest(selector) { return selector.includes('data-moretegra-lead-form') ? form : null; }
    get value() { throw Error('No field content may be accessed'); }
  }
  const document = {
    documentElement:{dataset:{}},
    addEventListener:(event,fn)=>{listeners[event]=fn;}
  };
  const window = {dataLayer:[], MNTConsent:{allowed:key=>key==='analytics' && granted}};
  const location = new URL('https://www.moretegra.com.br/');
  vm.runInNewContext(src,{window,document,Element,location,crypto:{randomUUID:()=> 'test'}});
  const field = new Element();
  const fire = type => listeners[type]?.({type,target:field});
  fire('focusin');
  fire('input');
  granted = true;
  assert.equal(window.dataLayer.length,0,'no replay on consent');
  fire('input');
  fire('focusin');
  fire('input');
  granted = false;
  fire('input');
  assert.deepEqual(window.dataLayer.map(e=>[e.event,e.form_id,e.placement,e.contact_channel]),
    [['mnt_form_start',id,'form_'+id,'form']]);
  console.log('PASS Form'+id+' consent, no replay, single start');
}
