// WA-GATE (SFJM, 2026-12-20): delta exato e unico autorizado pelo PR "formulario obrigatorio antes do WhatsApp".
// Nao e bypass: cada caminho aprovado tem a substituicao exata e igualdade byte a byte continua exigida.
//  - 4 paginas de Moema: o mapa deixa de apontar para /regioes/moema/ e passa a ser saida de WhatsApp (abre o modal).
//  - complexo-lapa-pirituba-v2: passa a carregar runtime.js (loader do gate neutraliza os links wa.me).
import assert from "node:assert/strict";

const MAP_PAGES=new Map([
 ["src-greenn/empreendimentos/ayla-moema-studio-office/index.html","Ayla Moema Studio & Office"],
 ["src-greenn/empreendimentos/chez-vous-moema/index.html","Chez Vous Moema"],
 ["src-greenn/empreendimentos/key-moema/index.html","Key Moema"],
 ["src-greenn/empreendimentos/viso-moema/index.html","Viso Moema"],
]);
const LAPA="src-greenn/complexo-lapa-pirituba-v2/index.html";
const RUNTIME_TAG='<script src="/src-greenn/preview/runtime.js?v=20261125-v3" defer></script>';
const HIT_OLD=['<a class="map-hit" href="/regioes/moema/"></a>','<a class="map-hit" href="/regioes/moema/" aria-label="Conheça a região de Moema"></a>'];
const ACT_OLD='<span><strong>Continue sua busca em Moema</strong><small>Veja empreendimentos Tegra atualmente apresentados na região.</small></span><a class="map-whatsapp" href="/regioes/moema/">Ver Moema</a>';

function waUrl(name){return "https://wa.me/5511960779328?text="+encodeURIComponent("Por favor me envie a localização exata do "+name+".");}
function esc(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}

export function hasWaGateDelta(path){return MAP_PAGES.has(path)||path===LAPA;}
export function applyWaGateDelta(html,path){
 if(path===LAPA){
  const tail="</script></body></html>";
  assert.ok(html.endsWith(tail),path+": tail esperado para o delta do WA-GATE");
  assert.equal(html.split(RUNTIME_TAG).length,1,path+": runtime.js ainda nao presente na base");
  return html.slice(0,-"</body></html>".length)+RUNTIME_TAG+"</body></html>";
 }
 const name=MAP_PAGES.get(path);
 if(!name)return html;
 const url=waUrl(name);
 const hit=HIT_OLD.filter(h=>html.includes(h));
 assert.equal(hit.length,1,path+": exatamente um link de mapa para /regioes/moema/");
 assert.equal(html.split(hit[0]).length,2,path+": link de mapa unico");
 assert.equal(html.split(ACT_OLD).length,2,path+": bloco de acao do mapa unico");
 return html
  .replace(hit[0],'<a class="map-hit" href="'+url+'" target="_blank" rel="noopener noreferrer" aria-label="Receber a localização exata pelo WhatsApp"></a>')
  .replace(ACT_OLD,'<span><strong>'+esc(name)+' · Moema</strong><small>Mapa de contexto da região. Toque no mapa ou use o botão para receber a localização exata pelo WhatsApp.</small></span><a class="map-whatsapp" href="'+url+'" target="_blank" rel="noopener noreferrer">Receber localização exata</a>');
}
