// Delta autorizado de 2026-12-06: badge flutuante de WhatsApp com o ícone padrão da home.
// Aplicado ao snapshot aprovado antes da comparação byte a byte. Só altera as rotas listadas,
// exige exatamente uma ocorrência de cada trecho e falha se o snapshot não tiver o padrão antigo.
// Qualquer outra diferença continua reprovando a rota.
import assert from 'node:assert/strict';
const IMG='<img src="https://s3-gdigital.s3.amazonaws.com/gdigital/313/whatsapp-removebg.webp" alt="" width="32" height="32">';
const PREFIX='src-greenn/empreendimentos/';
const ARIA_FALLBACK=new Map([
 ['ayla-moema-studio-office','Falar no WhatsApp sobre Ayla Moema'],
 ['bem-moema','Falar no WhatsApp sobre Bem Moema'],
 ['bem-moema-studios-offices',null],
 ['chez-vous-moema','Falar no WhatsApp sobre Chez Vous Moema'],
 ['key-moema','Falar no WhatsApp sobre Key Moema'],
 ['studios-berrini',null],
 ['teg-sacoma','Falar no WhatsApp sobre TEG Sacomã'],
 ['tiel-vila-nova-conceicao',null],
 ['viso-moema','Falar no WhatsApp sobre Viso Moema']
]);
const CSS_NEW='.quick a.quick-wa{flex:0 0 54px;width:54px;height:54px;min-height:54px;padding:0;background:#25d366;color:#071b0e}.quick .quick-wa img{display:block;width:32px;height:32px;object-fit:contain}.quick a:focus-visible{outline:3px solid #fff;outline-offset:2px}';
const OLD_CSS=['.quick .quick-wa{background:#fff;color:#111}','.quick .quick-wa{background:#25d366;color:#0c3420;border:1px solid #178744}'];
const REGION_CSS_OLD='.actions a:last-child{background:#fff;color:var(--ink);border:1px solid #999}';
const REGION_CSS_ADD='.actions a.actions-wa{flex:0 0 54px;width:54px;height:54px;min-height:54px;padding:0;background:#25d366;border:0;color:#071b0e}.actions a.actions-wa img{display:block;width:32px;height:32px;object-fit:contain}';
const REGION_PATHS=new Set([
 "src-greenn/regioes/alto-do-ipiranga/index.html",
 "src-greenn/regioes/brooklin/index.html",
 "src-greenn/regioes/chacara-klabin/index.html",
 "src-greenn/regioes/cidade-jardim/index.html",
 "src-greenn/regioes/higienopolis/index.html",
 "src-greenn/regioes/itaim-bibi/index.html",
 "src-greenn/regioes/jardins/index.html",
 "src-greenn/regioes/lapa/index.html",
 "src-greenn/regioes/moema/index.html",
 "src-greenn/regioes/perdizes/index.html",
 "src-greenn/regioes/sacoma/index.html",
 "src-greenn/regioes/tatuape/index.html",
 "src-greenn/regioes/vila-nova-conceicao/index.html"
]);
const REGION_ARIA='Conversar com um especialista do Time Tegra Vendas pelo WhatsApp';
const once=(s,needle,path,what)=>assert.equal(s.split(needle).length,2,path+': WA badge delta expects exactly one '+what);
export function hasWaBadgeDelta(path){
 if(path.startsWith(PREFIX)&&path.endsWith('/index.html'))return ARIA_FALLBACK.has(path.slice(PREFIX.length,-'/index.html'.length));
 return REGION_PATHS.has(path);
}
export function applyWaBadgeDelta(html,path){
 if(!hasWaBadgeDelta(path))return html;
 if(path.startsWith(PREFIX)){
  const slug=path.slice(PREFIX.length,-'/index.html'.length);
  const m=[...html.matchAll(/<a class="quick-wa"([^>]*)>WhatsApp<\/a>/g)];
  assert.equal(m.length,1,path+': WA badge delta expects exactly one text-only quick-wa');
  const attrs=m[0][1];
  const href=attrs.match(/href="([^"]+)"/)[1];
  const own=attrs.match(/aria-label="([^"]+)"/);
  const aria=own?own[1]:ARIA_FALLBACK.get(slug);
  assert.ok(aria,path+': WA badge delta needs an aria-label');
  html=html.replace(m[0][0],'<a class="quick-wa" data-floating-whatsapp aria-label="'+aria+'" href="'+href+'" target="_blank" rel="noopener noreferrer">'+IMG+'</a>');
  const present=OLD_CSS.filter(o=>html.includes(o));
  assert.ok(present.length>=1,path+': WA badge delta expects the old quick-wa CSS');
  for(const o of present)once(html,o,path,'old CSS rule');
  html=html.replace(present[0],CSS_NEW);
  for(const o of present.slice(1))html=html.replace(o,'');
  return html;
 }
 const m=[...html.matchAll(/<a class="btn" href="(https:\/\/wa\.me\/[^"]+)"([^>]*)>WhatsApp<\/a>/g)];
 assert.equal(m.length,1,path+': WA badge delta expects exactly one text-only region WhatsApp button');
 html=html.replace(m[0][0],'<a class="btn actions-wa" data-floating-whatsapp aria-label="'+REGION_ARIA+'" href="'+m[0][1]+'" target="_blank" rel="noopener noreferrer">'+IMG+'</a>');
 once(html,REGION_CSS_OLD,path,'region CSS anchor');
 return html.replace(REGION_CSS_OLD,REGION_CSS_OLD+REGION_CSS_ADD);
}
