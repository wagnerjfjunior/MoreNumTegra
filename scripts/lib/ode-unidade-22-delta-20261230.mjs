// ODE Perdizes: volta a mostrar a última unidade e o preço, confirmados pelo Wagner em 30/12/2026.
// Unidade 22, 2º andar, 156 m², de R$ 2.200.000 por R$ 2.090.000. Vendeu ou mudou o valor: atualizar a página, aqui, a home e o guia de Perdizes.
// Substituições exatas (texto antigo, texto novo, quantidade); qualquer outro byte continua governado por resf-g01-approved-snapshot.mjs.
import assert from "node:assert/strict";
const PATH="src-greenn/empreendimentos/ode-perdizes/index.html";
const deltas=[
 ["ODE Perdizes Tegra | Pronto para morar em Perdizes", "ODE Perdizes Tegra | Última unidade de 156 m² em Perdizes", 4],
 ["Conheça o ODE Perdizes da Tegra: 156 m², 4 dormitórios, 2 ou 3 suítes, 2 vagas, plantas e detalhes do projeto. Consulte as condições comerciais.", "Última unidade do ODE Perdizes Tegra: 156 m², 4 dormitórios e 2 vagas, pronto para morar. Unidade 22, de R$ 2.200.000 por R$ 2.090.000.", 5],
 ["<p class=\"eyebrow\">Perdizes · Tegra · Pronto para morar</p>", "<p class=\"eyebrow\">Perdizes · Tegra · Pronto para morar · Última unidade</p>", 1],
 ["<p class=\"price-label\">Valor</p><h2 class=\"price-amount\">Consultar Valor</h2></div><div><p class=\"price-note\">Pronto para morar. Conheça as condições comerciais do ODE Perdizes e receba um atendimento personalizado.</p>", "<p class=\"price-label\">Última unidade · de R$ 2.200.000 por</p><h2 class=\"price-amount\">R$ 2.090.000</h2></div><div><p class=\"price-note\">Unidade 22 · 2º andar · 156 m² · 4 dormitórios · 2 vagas · pronto para morar. Referência de dezembro de 2026, sujeita à disponibilidade e à confirmação no atendimento.</p>", 1],
 ["Consultar valor e condições <span>↓</span>", "Receber condições <span>↓</span>", 1],
 ["O ODE Perdizes é um empreendimento entregue e pronto para morar em Perdizes, São Paulo.", "O ODE Perdizes é um empreendimento entregue e pronto para morar em Perdizes, São Paulo. A unidade 22 é a última disponível, sujeita à confirmação.", 2],
 ["Use o formulário ou o WhatsApp para consultar as condições comerciais e verificar a disponibilidade com a equipe Tegra Vendas.", "Use o formulário ou o WhatsApp para confirmar a unidade 22, a disponibilidade e as condições vigentes com a equipe Tegra Vendas.", 2],
 ["<div class=\"faq-list\"><details><summary>Qual é o estágio", "<div class=\"faq-list\"><details><summary>Quanto custa o apartamento no ODE Perdizes?</summary><p>A unidade 22, de 156 m², no 2º andar, está de R$ 2.200.000 por R$ 2.090.000. A referência é de dezembro de 2026, sujeita à disponibilidade e à confirmação no atendimento.</p></details><details><summary>Ainda há apartamento à venda no ODE Perdizes?</summary><p>Sim. Resta uma unidade: a 22, de 156 m², com 4 dormitórios e 2 vagas, pronta para morar. Confirme a disponibilidade antes da visita.</p></details><details><summary>Qual é o estágio", 1],
 ["{\"@type\":\"Question\",\"name\":\"Qual é o estágio do ODE Perdizes?\"", "{\"@type\":\"Question\",\"name\":\"Quanto custa o apartamento no ODE Perdizes?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"A unidade 22, de 156 m², no 2º andar, está de R$ 2.200.000 por R$ 2.090.000. A referência é de dezembro de 2026, sujeita à disponibilidade e à confirmação no atendimento.\"}},{\"@type\":\"Question\",\"name\":\"Ainda há apartamento à venda no ODE Perdizes?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"Sim. Resta uma unidade: a 22, de 156 m², com 4 dormitórios e 2 vagas, pronta para morar. Confirme a disponibilidade antes da visita.\"}},{\"@type\":\"Question\",\"name\":\"Qual é o estágio do ODE Perdizes?\"", 1]
];
export function applyOdeUnidade22(html,path){
 if(path!==PATH)return html;
 for(const [oldValue,newValue,count] of deltas){
  assert.equal(html.split(oldValue).length-1,count,path+": exact approved baseline for unit 22");
  html=html.split(oldValue).join(newValue);
 }
 return html;
}
export function hasOdeUnidade22(path){return path===PATH;}
