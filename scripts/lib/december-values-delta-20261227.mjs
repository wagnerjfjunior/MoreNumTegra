// Valores de dezembro/2026 para Nova Vivere e Garden (ordem do Wagner, 27/12/2026; fonte Tegra/Dezembro/Dezembro.md).
// Substituições exatas: qualquer outro byte continua governado por consent-v3-migration.mjs.
import assert from "node:assert/strict";
const deltas=new Map(Object.entries({
 "src-greenn/empreendimentos/nova-vivere/index.html": [
  [
   "\"text\":\"A referência MoreTegra é de R$ 852.586,08 para a unidade 701 de 72,82 m². Também há referência à vista de R$ 1.129.900 para a unidade 708 de 105 m². Confirme disponibilidade e condições vigentes no atendimento.\"",
   "\"text\":\"Em dezembro de 2026, a unidade 701, de 72,82 m², tem valor com desconto de R$ 845.000 ou R$ 780.000 à vista. A unidade 2803, de 105 m², tem valor com desconto de R$ 1.458.000 ou R$ 1.285.000 à vista. Confirme disponibilidade e condições vigentes no atendimento.\""
  ],
  [
   "<p>A referência MoreTegra é de R$ 852.586,08 para a unidade 701 de 72,82 m². Também há referência à vista de R$ 1.129.900 para a unidade 708 de 105 m². Confirme disponibilidade e condições vigentes no atendimento.</p>",
   "<p>Em dezembro de 2026, a unidade 701, de 72,82 m², tem valor com desconto de R$ 845.000 ou R$ 780.000 à vista. A unidade 2803, de 105 m², tem valor com desconto de R$ 1.458.000 ou R$ 1.285.000 à vista. Confirme disponibilidade e condições vigentes no atendimento.</p>"
  ],
  [
   "\"value\":\"Unidade 701 · 72,82 m² · R$ 11.708/m²\"",
   "\"value\":\"Unidade 701 · 72,82 m² · valor com desconto de R$ 845.000 · R$ 11.604/m²\""
  ],
  [
   "\"price\":\"852586.08\",\"description\":\"Unidade 701 · 72,82 m² · referência de R$ 852.586,08.",
   "\"price\":\"845000.00\",\"description\":\"Unidade 701 · 72,82 m² · valor com desconto de R$ 845.000."
  ],
  [
   "<button type=\"button\" data-mnt-unit=\"708\" aria-pressed=\"false\">105 m²</button></div><p class=\"mnt-commercial-label\" id=\"mnt-unit-label\">A partir de</p><h2 id=\"nova-vivere-price-title\" class=\"mnt-commercial-price\">R$ 852.586,08</h2><p class=\"mnt-commercial-note\" id=\"mnt-unit-note\">Unidade 701 · 72,82 m² · R$ 11.708/m². Também há referência à vista para a unidade 708 de 105 m² por R$ 1.129.900. Confirme disponibilidade e condições.</p>",
   "<button type=\"button\" data-mnt-unit=\"2803\" aria-pressed=\"false\">105 m²</button></div><div aria-live=\"polite\"><p class=\"mnt-commercial-label\" id=\"mnt-unit-label\">Valor com desconto</p><p class=\"mnt-commercial-note\" id=\"mnt-unit-table\">Valor normal: <del>R$ 944.000</del></p><h2 id=\"nova-vivere-price-title\" class=\"mnt-commercial-price\">R$ 845.000</h2><p class=\"mnt-commercial-cash\" id=\"mnt-unit-cash\">À vista: <strong>R$ 780.000</strong></p><p class=\"mnt-commercial-note\" id=\"mnt-unit-note\">Unidade 701 · 72,82 m² · valores de dezembro de 2026. Confirme disponibilidade e condições.</p></div>"
  ],
  [
   "const data={\"701\":[\"A partir de\",\"R$ 852.586,08\",\"Unidade 701 · 72,82 m² · R$ 11.708/m² · Valor a partir de R$ 852.586,08. Consulte a Tegra Vendas para confirmar disponibilidade e condições vigentes.\"],\"708\":[\"Condição à vista\",\"R$ 1.129.900,00\",\"*Unidade 708 · 105 m². Valor para pagamento à vista, confirmado em 29/08/2026. Sujeito à disponibilidade e alteração. Consulte condições vigentes.\"]};",
   "const data={\"701\":{table:\"R$ 944.000\",price:\"R$ 845.000\",cash:\"R$ 780.000\",note:\"Unidade 701 · 72,82 m² · valores de dezembro de 2026. Confirme disponibilidade e condições.\"},\"2803\":{table:\"R$ 1.620.000\",price:\"R$ 1.458.000\",cash:\"R$ 1.285.000\",note:\"Unidade 2803 · 105 m² · 3 suítes · 2 vagas · valores de dezembro de 2026. Confirme disponibilidade e condições.\"}},legacy={\"708\":\"2803\"};"
  ],
  [
   "function select(id){if(!Object.hasOwn(data,id))id=\"701\";const d=data[id];",
   "function select(id){if(Object.hasOwn(legacy,id))id=legacy[id];if(!Object.hasOwn(data,id))id=\"701\";const d=data[id];"
  ],
  [
   "document.getElementById(\"mnt-unit-label\").textContent=d[0];document.getElementById(\"nova-vivere-price-title\").textContent=d[1];document.getElementById(\"mnt-unit-note\").textContent=d[2];",
   "document.querySelector(\"#mnt-unit-table del\").textContent=d.table;document.getElementById(\"nova-vivere-price-title\").textContent=d.price;document.querySelector(\"#mnt-unit-cash strong\").textContent=d.cash;document.getElementById(\"mnt-unit-note\").textContent=d.note;"
  ],
  [
   "select(new URLSearchParams(location.search).get(\"unidade\")===\"708\"?\"105\":\"72\")",
   "select([\"708\",\"2803\"].includes(new URLSearchParams(location.search).get(\"unidade\"))?\"105\":\"72\")"
  ],
  [
   ".mnt-commercial-note{max-width:780px;color:#5f5a52;margin:10px 0 0}",
   ".mnt-commercial-note{max-width:780px;color:#5f5a52;margin:10px 0 0}.mnt-commercial-cash{margin:10px 0 0;font-size:1.15rem;color:#171813}#valores .mnt-condition-options{margin-bottom:16px}#valores #mnt-unit-table{margin:0 0 8px}"
  ]
 ],
 "src-greenn/empreendimentos/garden-design/index.html": [
  [
   "\"text\": \"O MoreTegra apresenta referência de R$ 695.600 para a unidade 101, com 61 m². Confirme metragem, disponibilidade e condições atuais no atendimento.\"",
   "\"text\": \"Em dezembro de 2026, a unidade 101, de 62 m², tem valor com desconto de R$ 683.000 ou R$ 630.000 à vista. A unidade 114, de 76 m², tem valor com desconto de R$ 855.000 ou R$ 785.000 à vista. Confirme metragem, disponibilidade e condições atuais no atendimento.\""
  ],
  [
   "<p>O MoreTegra apresenta referência de R$ 695.600 para a unidade 101, com 61 m². Confirme metragem, disponibilidade e condições atuais no atendimento.</p>",
   "<p>Em dezembro de 2026, a unidade 101, de 62 m², tem valor com desconto de R$ 683.000 ou R$ 630.000 à vista. A unidade 114, de 76 m², tem valor com desconto de R$ 855.000 ou R$ 785.000 à vista. Confirme metragem, disponibilidade e condições atuais no atendimento.</p>"
  ],
  [
   "\"name\": \"Garden Design — apartamento unidade 101 de 61 m²\"",
   "\"name\": \"Garden Design — apartamento unidade 101 de 62 m²\""
  ],
  [
   "\"description\": \"Apartamento unidade 101 de 61 m² no",
   "\"description\": \"Apartamento unidade 101 de 62 m² no"
  ],
  [
   "\"value\": \"Unidade 101 · 61 m² · condição promocional · preço promocional de referência R$ 695.600\"",
   "\"value\": \"Unidade 101 · 62 m² · valor com desconto de R$ 683.000\""
  ],
  [
   "\"price\": \"695600.00\"",
   "\"price\": \"683000.00\""
  ],
  [
   "\"description\": \"Unidade 101 · 61 m² · preço promocional de referência R$ 695.600. Preço,",
   "\"description\": \"Unidade 101 · 62 m² · valor com desconto de R$ 683.000. Preço,"
  ],
  [
   "<section class=\"mnt-commercial\" aria-labelledby=\"garden-design-price-title\"><div class=\"wrap mnt-commercial-grid\"><div><p class=\"mnt-commercial-label\">Referência MoreTegra</p><h2 id=\"garden-design-price-title\" class=\"mnt-commercial-price\">R$ 695.600</h2><p class=\"mnt-commercial-note\">Unidade 101 · 61 m² · valor promocional de referência. Confirme metragem, disponibilidade e condições vigentes no atendimento.</p></div>",
   "<section class=\"mnt-commercial\" id=\"valores\" aria-labelledby=\"garden-design-price-title\"><div class=\"wrap mnt-commercial-grid\"><div><div class=\"mnt-condition-options\" role=\"group\" aria-label=\"Metragem\"><button type=\"button\" data-mnt-unit=\"101\" aria-pressed=\"true\">62 m²</button><button type=\"button\" data-mnt-unit=\"114\" aria-pressed=\"false\">76 m²</button></div><div aria-live=\"polite\"><p class=\"mnt-commercial-label\">Valor com desconto</p><h2 id=\"garden-design-price-title\" class=\"mnt-commercial-price\">R$ 683.000</h2><p class=\"mnt-commercial-cash\" id=\"mnt-unit-cash\">À vista: <strong>R$ 630.000</strong></p><p class=\"mnt-commercial-note\" id=\"mnt-unit-note\">Unidade 101 · 62 m² · valores de dezembro de 2026. Confirme metragem, disponibilidade e condições.</p></div></div>"
  ],
  [
   "</script>\n</body></html>",
   "</script>\n<script>(()=>{\"use strict\";const data={\"101\":{price:\"R$ 683.000\",cash:\"R$ 630.000\",note:\"Unidade 101 · 62 m² · valores de dezembro de 2026. Confirme metragem, disponibilidade e condições.\"},\"114\":{price:\"R$ 855.000\",cash:\"R$ 785.000\",note:\"Unidade 114 · 76 m² · valores de dezembro de 2026. Confirme metragem, disponibilidade e condições.\"}};const buttons=document.querySelectorAll(\"[data-mnt-unit]\");function select(id){if(!Object.hasOwn(data,id))id=\"101\";const d=data[id];buttons.forEach(b=>b.setAttribute(\"aria-pressed\",String(b.dataset.mntUnit===id)));document.getElementById(\"garden-design-price-title\").textContent=d.price;document.querySelector(\"#mnt-unit-cash strong\").textContent=d.cash;document.getElementById(\"mnt-unit-note\").textContent=d.note;const option=document.getElementById(\"mt-lead-intent\")?.querySelector('option[value^=\"Condições e disponibilidade\"]');if(option)option.value=\"Condições e disponibilidade — Garden Design, unidade \"+id;}buttons.forEach(b=>b.addEventListener(\"click\",()=>{select(b.dataset.mntUnit);const url=new URL(location.href);url.searchParams.set(\"unidade\",b.dataset.mntUnit);history.replaceState(history.state,\"\",url.pathname+url.search+url.hash)}));select(new URLSearchParams(location.search).get(\"unidade\"));})();</script>\n</body></html>"
  ],
  [
   ".mnt-commercial-note{max-width:780px;color:#5f5a52;margin:10px 0 0}",
   ".mnt-commercial-note{max-width:780px;color:#5f5a52;margin:10px 0 0}.mnt-commercial-cash{margin:10px 0 0;font-size:1.15rem;color:#171813}.mnt-condition-options{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:16px}.mnt-condition-options button{min-height:48px;padding:12px 18px;background:transparent;color:#171813;border:1px solid #595247;border-radius:12px;font:700 .85rem/1.2 Arial,sans-serif;cursor:pointer}.mnt-condition-options button[aria-pressed=\"true\"]{background:#ebb92e;border-color:#ebb92e}.mnt-condition-options button:focus-visible{outline:3px solid #171813;outline-offset:3px}"
  ]
 ],
 "src-greenn/regioes/index.html": [
  [
   "data-name=\"lapa\" data-price-bands=\"700a1200 ate700\"",
   "data-name=\"lapa\" data-price-bands=\"700a1200 ate700 1200a2000\""
  ]
 ]
}));
export function applyDecemberValuesDelta(html,path){
 for(const [oldValue,newValue] of deltas.get(path)||[]){
  assert.equal(html.split(oldValue).length,2,path+': exactly one approved baseline for the December values');
  html=html.replace(oldValue,()=>newValue);
 }
 return html;
}
export function hasDecemberValuesDelta(path){return deltas.has(path);}
