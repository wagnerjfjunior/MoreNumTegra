// Vila Anastácio na resposta "Onde fica" do Garden Design e do Nova Vivere (ordem do Wagner, 30/12/2026).
// Substituições exatas, na pergunta visível e no JSON-LD: qualquer outro byte continua governado por consent-v3-migration.mjs.
import assert from "node:assert/strict";
const deltas=new Map(Object.entries({
 "src-greenn/empreendimentos/garden-design/index.html":["O Garden Design fica no Caminhos da Lapa, Zona Oeste de São Paulo,","O Garden Design fica no Caminhos da Lapa, na Vila Anastácio, região da Lapa, Zona Oeste de São Paulo,"],
 "src-greenn/empreendimentos/nova-vivere/index.html":["O Nova Vivere integra o Caminhos da Lapa, na Zona Oeste de São Paulo,","O Nova Vivere integra o Caminhos da Lapa, na Vila Anastácio, região da Lapa, Zona Oeste de São Paulo,"]
}));
export function applyVilaAnastacioDelta(html,path){
 const delta=deltas.get(path);
 if(!delta)return html;
 assert.equal(html.split(delta[0]).length-1,2,path+": exact approved count for the Vila Anastácio answer");
 return html.split(delta[0]).join(delta[1]);
}
export function hasVilaAnastacioDelta(path){return deltas.has(path);}
export const vilaAnastacioPaths=[...deltas.keys()];
