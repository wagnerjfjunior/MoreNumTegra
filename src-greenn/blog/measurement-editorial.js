(()=>{"use strict";
if(location.hostname!=="www.moretegra.com.br"||window[Symbol.for("mnt.editorial.v1")])return;
window[Symbol.for("mnt.editorial.v1")]=true;
const path=location.pathname,parts=path.split("/").filter(Boolean),article=parts[0]==="blog"&&parts.length===3;
const meta={page_identity:parts.join("_").replace(/-/g,"_")||"moretegra_home",product_identity:"moretegra_portfolio",route:path,content_type:article?"article":parts[0]==="complexo-lapa-pirituba"?"simulator":"hub"};
const N="not_applicable",clean=p=>p.replace(/\/+$/,"")||"/";
let viewed=false;
const allowed=()=>!!window.MNTConsent?.allowed("analytics");
const emit=(event,stage,p={})=>{if(!allowed())return false;window.dataLayer=window.dataLayer||[];window.dataLayer.push({event,mnt_event_id:crypto.randomUUID?.()||"mnt-"+Date.now()+"-"+Math.random().toString(36).slice(2),mnt_event_version:1,...meta,funnel_stage:stage,...p});return true};
const sync=()=>{if(!viewed&&emit("mnt_page_view","discovery",{placement:"document"}))viewed=true};
// S02: reuse bounded S01 navigation vocabulary. Do not transmit destination URLs or queries.
function targetFor(p){
  if(p==="/")return "portfolio";
  if(/^\/empreendimentos\/[a-z0-9-]+$/.test(p))return "project";
  if(p==="/regioes"||p.startsWith("/regioes/")||p==="/rio-de-janeiro"||p.startsWith("/rio-de-janeiro/regioes/"))return "region";
  if(p==="/blog"||p.startsWith("/blog/"))return "blog";
  if(p==="/investimentos/calculadora-rentabilidade-imovel")return "calculator";
  if(p==="/investimentos/studios-e-salas-comerciais")return "investment_catalog";
  return null;
}
document.addEventListener("click",e=>{
  const t=e.target instanceof Element?e.target:e.target?.parentElement;
  if(!t)return;
  if(t.closest("[data-consent-accept],[data-consent-reject]")){if(!window.__mntGtmPilot)setTimeout(sync,0);return}
  if(!allowed())return;
  const a=t.closest("a[href]");if(!a)return;
  let u;try{u=new URL(a.href,location.origin)}catch{return}
  const place=a.closest("#mt-floating-dock,.mnt-floating-actions,.mnt-whatsapp-float,.mnt-contact-float")?"floating":a.closest(".map-card,.mnt-map-card,.mt-map-card")?"map":"content";
  let intent,channel;
  if(u.hostname==="wa.me"&&u.protocol==="https:"){intent="whatsapp_contact";channel="whatsapp"}
  else if(u.protocol==="tel:"){intent="phone_contact";channel="phone"}
  else if(u.origin===location.origin&&u.hash==="#formulario"){intent="request_conditions";channel="form"}
  if(intent){
    // Preserve commercial intent and original placement; editorial does not establish an offer.
    emit("mnt_intent","intent",{intent_type:intent,contact_channel:channel,placement:place,project_name:N,offer_name:N});return;
  }
  if(a.hasAttribute("download")||u.origin!==location.origin||u.protocol!=="https:")return;
  const dest=clean(u.pathname);
  if(dest===clean(path)||dest==="/obrigado")return;
  const target=targetFor(dest);if(!target)return;
  const header=!!a.closest("header,.mt-header"),logo=header&&dest==="/"&&!!a.querySelector("img.logo,.mt-logo");
  emit("mnt_section_click","consideration",{section_target:target,placement:header?"header_nav":place,faq_item:N,component_type:logo?"logo":"navigation",selected_area_m2:null,selected_unit:N,project_name:N,offer_name:N});
},true);
document.addEventListener("mnt:consent-changed",sync);
sync();
})();
