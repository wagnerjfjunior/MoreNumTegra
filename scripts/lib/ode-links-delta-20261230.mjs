// Dois links para o ODE Perdizes em artigos do blog (plano aprovado pelo Wagner, 30/12/2026).
// Substituições exatas: qualquer outro byte continua governado por consent-v3-migration.mjs.
import assert from "node:assert/strict";
const deltas=new Map(Object.entries({
 "src-greenn/blog/mercado/usar-fgts-comprar-apartamento/index.html": [
  "<small>Compare as tipologias residenciais em Perdizes</small></a>",
  "<small>Compare as tipologias residenciais em Perdizes</small></a><a href=\"/empreendimentos/ode-perdizes/?origem=fgts\">ODE Perdizes <span aria-hidden=\"true\">↗</span><br><small>Última unidade de 156 m², com 4 dormitórios</small></a>"
 ],
 "src-greenn/blog/mercado/alto-padrao-criterios-valor-compra/index.html": [
  "custos e adequação ao uso antes de decidir.</p>",
  "custos e adequação ao uso antes de decidir. Quem prefere um imóvel pronto para morar também pode comparar o <a href=\"/empreendimentos/ode-perdizes/\">ODE Perdizes, com 156 m² e 4 dormitórios</a>.</p>"
 ]
}));
export function applyOdeLinksDelta(html,path){
 const delta=deltas.get(path);
 if(!delta)return html;
 assert.equal(html.split(delta[0]).length,2,path+": exactly one approved baseline for the ODE link");
 return html.replace(delta[0],()=>delta[1]);
}
export function hasOdeLinksDelta(path){return deltas.has(path);}
