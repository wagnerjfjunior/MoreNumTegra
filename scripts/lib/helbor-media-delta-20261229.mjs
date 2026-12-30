// Fotos da Helbor com endereço antigo (404) em 7 páginas (ordem do Wagner, 29/12/2026).
// Troca só endereço de imagem, com contagem exata; qualquer outro byte continua governado por consent-v3-migration.mjs.
import assert from "node:assert/strict";
const OLD="https://helbor.com.br/storage/development/gallery/2026/03/13/";
const AERIAL_OLD=OLD+"Vista_aerea_Rua_Jardim_Vivas_a39ff60521.jpg";
const AERIAL="https://s3-gdigital.s3.amazonaws.com/gdigital/313/Vista_aerea_Rua_Jardim.webp";
const ELO="https://s3-gdigital.s3.amazonaws.com/gdigital/313/Compac%20-%20Caminhos%20da%20lapa%20-%20Elo%20Duo%20-%201350x1090%20-%20Fachada.webp";
const NOVA="/assets/resf/nova-vivere/tegra-nova-vivere-galeria-";
// [texto antigo, texto novo, quantidade exata], aplicados na ordem.
const deltas=new Map(Object.entries({
 "src-greenn/blog/bairros-sao-paulo/index.html":[[AERIAL_OLD,AERIAL,2]],
 "src-greenn/blog/bairros-sao-paulo/lapa-vila-anastacio-como-escolher/index.html":[[AERIAL_OLD,AERIAL,6]],
 "src-greenn/blog/mercado/valorizacao-imobiliaria-lapa-sao-paulo/index.html":[[AERIAL_OLD,AERIAL,7]],
 "src-greenn/empreendimentos/jerivas-caminhos-da-lapa/index.html":[[AERIAL_OLD,AERIAL,1]],
 "src-greenn/regioes/index.html":[[AERIAL_OLD,AERIAL,2]],
 // O card e o dado estruturado do Elo Duo mostravam a vista aérea; passam à fachada oficial do Elo Duo.
 "src-greenn/regioes/lapa/index.html":[
  ['<img src="'+AERIAL_OLD+'" alt="Fachada do Elo Duo na Lapa"','<img src="'+ELO+'" alt="Fachada do Elo Duo na Lapa"',1],
  ['"description":"Empreendimento entregue na Lapa, com opções de 47, 55 e 67 m², 2 ou 3 dormitórios e até 1 vaga.","image":"'+AERIAL_OLD+'"','"description":"Empreendimento entregue na Lapa, com opções de 47, 55 e 67 m², 2 ou 3 dormitórios e até 1 vaga.","image":"'+ELO+'"',1],
  [AERIAL_OLD,AERIAL,4]
 ],
 "src-greenn/empreendimentos/nova-vivere/index.html":[
  [OLD+"Space_Family_Vivas_682c466f17.jpg",NOVA+"family-space-1400.webp",2],
  [AERIAL_OLD,AERIAL,1],
  [OLD+"Rua_Jardim_Vivas_72992b91fe.jpg",NOVA+"rua-jardim-1400.webp",1],
  [OLD+"Detalhe_da_Fachada_Vivas_ea479413b3.jpg",NOVA+"detalhe-da-fachada-1400.webp",1],
  [OLD+"Piscina_Vivas_b77ce35379.jpg",NOVA+"piscina-1400.webp",1],
  [OLD+"Fitnes_Vivas_0085ec4db7.jpg",NOVA+"fitness-1400.webp",1]
 ]
}));
export function applyHelborMediaDelta(html,path){
 for(const [oldValue,newValue,count] of deltas.get(path)||[]){
  assert.equal(html.split(oldValue).length-1,count,path+": exact approved count for the Helbor media");
  html=html.split(oldValue).join(newValue);
 }
 return html;
}
export function hasHelborMediaDelta(path){return deltas.has(path);}
export const helborMediaPaths=[...deltas.keys()];
