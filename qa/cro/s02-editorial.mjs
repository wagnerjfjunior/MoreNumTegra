import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const source=fs.readFileSync('src-greenn/blog/measurement-editorial.js','utf8');
let n=0;
function fixture({url='https://www.moretegra.com.br/blog/mercado/usar-fgts-comprar-apartamento/',consent=true}={}){
  const listeners=new Map(),location=new URL(url),window={dataLayer:[],MNTConsent:{allowed:k=>k==='analytics'&&consent}};
  class Element{
    constructor(href,flags={}){this.href=new URL(href,location).href;this.flags=flags}
    closest(s){if(s==='a[href]')return this;if(s.includes('consent-'))return null;if(s.includes('floating'))return this.flags.floating?this:null;if(s.includes('map-card'))return this.flags.map?this:null;if(s.includes('header'))return this.flags.header?this:null;return null}
    hasAttribute(s){return s==='download'&&!!this.flags.download}
    querySelector(){return this.flags.logo?this:null}
  }
  const ctx=vm.createContext({window,location,Element,URL,crypto:{randomUUID:()=>String(++n)},document:{addEventListener:(k,f)=>{const a=listeners.get(k)||[];a.push(f);listeners.set(k,a)}},setTimeout:f=>f()});
  const boot=()=>vm.runInContext(source,ctx);
  const fire=(k,e)=>{for(const f of listeners.get(k)||[])f(e)};
  boot();
  return {events:window.dataLayer,boot,click:(href,flags)=>fire('click',{target:new Element(href,flags)}),consent:v=>{consent=v;fire('mnt:consent-changed',{})},silentConsent:v=>{consent=v},clear:()=>window.dataLayer.splice(0)};
}
let passed=0;
function test(name,fn){fn();passed++;console.log('PASS '+name)}
function event(f,href,event,expected,flags){const before=f.events.length;f.click(href,flags);assert.equal(f.events.length,before+1);const e=f.events.at(-1);assert.equal(e.event,event);for(const [k,v] of Object.entries(expected))assert.equal(e[k],v);assert(!JSON.stringify(e).includes('secret_marker'));return e}
test('page view once and singleton',()=>{const f=fixture();assert.equal(f.events.length,1);assert.equal(f.events[0].event,'mnt_page_view');f.boot();f.consent(true);assert.equal(f.events.length,1)});
test('default deny and no backfill',()=>{const f=fixture({consent:false});f.click('/');assert.equal(f.events.length,0);f.consent(true);assert.equal(f.events.length,1);assert.equal(f.events[0].event,'mnt_page_view')});
test('immediate consent guard without sync event',()=>{const f=fixture();f.silentConsent(false);f.click('/');assert.equal(f.events.length,1)});
test('revocation and regrant no duplicate page view',()=>{const f=fixture();f.consent(false);f.click('/');f.consent(true);assert.equal(f.events.length,1)});
test('noncanonical host',()=>{const f=fixture({url:'https://moretegra.com.br/blog/'});f.click('/');assert.equal(f.events.length,0)});
const cases=[['/?origem=secret_marker#oportunidades','portfolio'],['/empreendimentos/nova-vivere/?origem=secret_marker','project'],['/regioes/lapa/','region'],['/rio-de-janeiro/','region'],['/rio-de-janeiro/regioes/barra-da-tijuca/','region'],['/blog/','blog'],['/investimentos/calculadora-rentabilidade-imovel/','calculator'],['/investimentos/studios-e-salas-comerciais/','investment_catalog']];
for(const [href,target] of cases)test('bounded '+href,()=>{const f=fixture();event(f,href,'mnt_section_click',{section_target:target,funnel_stage:'consideration',component_type:'navigation',faq_item:'not_applicable',selected_area_m2:null,selected_unit:'not_applicable',project_name:'not_applicable',offer_name:'not_applicable'})});
test('header logo',()=>event(fixture(),'/','mnt_section_click',{placement:'header_nav',component_type:'logo'},{header:true,logo:true}));
for(const href of ['#conteudo','?origem=secret_marker','/blog/mercado/usar-fgts-comprar-apartamento','/obrigado/?l_=secret_marker','https://example.com/','/empreendimentos/nova-vivere/unknown/','/investimentos/unknown/'])test('exclude '+href,()=>{const f=fixture();f.click(href);assert.equal(f.events.length,1)});
test('exclude download',()=>{const f=fixture();f.click('/blog/',{download:true});assert.equal(f.events.length,1)});
test('form handoff remains commercial intent',()=>event(fixture(),'/?interesse=secret_marker#formulario','mnt_intent',{intent_type:'request_conditions',contact_channel:'form',funnel_stage:'intent',project_name:'not_applicable',offer_name:'not_applicable'}));
test('WA map and floating remain distinct',()=>{const f=fixture();event(f,'https://wa.me/550000000?text=secret_marker','mnt_intent',{intent_type:'whatsapp_contact',contact_channel:'whatsapp',placement:'map'},{map:true});event(f,'https://wa.me/550000000','mnt_intent',{placement:'floating'},{floating:true});assert(!f.events.some(e=>e.event==='mnt_lead_success'))});
test('phone intent preserved',()=>event(fixture(),'tel:+550000000','mnt_intent',{intent_type:'phone_contact',contact_channel:'phone'}));
console.log('PASS '+passed+' S02 isolated semantic checks; VM DOM fixture, no live transport');
