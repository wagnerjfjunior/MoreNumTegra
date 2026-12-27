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
   "<div class=\"mnt-condition-options\" role=\"group\" aria-label=\"Metragem\"><button type=\"button\" data-mnt-unit=\"701\" aria-pressed=\"true\">72 m²</button><button type=\"button\" data-mnt-unit=\"708\" aria-pressed=\"false\">105 m²</button></div><p class=\"mnt-commercial-label\" id=\"mnt-unit-label\">A partir de</p><h2 id=\"nova-vivere-price-title\" class=\"mnt-commercial-price\">R$ 852.586,08</h2><p class=\"mnt-commercial-note\" id=\"mnt-unit-note\">Unidade 701 · 72,82 m² · R$ 11.708/m². Também há referência à vista para a unidade 708 de 105 m² por R$ 1.129.900. Confirme disponibilidade e condições.</p>",
   "<div class=\"mnt-condition-options\" role=\"group\" aria-label=\"Metragem e condição\"><button type=\"button\" data-mnt-unit=\"701\" data-mnt-condition=\"tabela\" aria-pressed=\"true\">72 m²</button><button type=\"button\" data-mnt-unit=\"701\" data-mnt-condition=\"avista\" aria-pressed=\"false\">72 m² à vista</button><button type=\"button\" data-mnt-unit=\"2803\" data-mnt-condition=\"tabela\" aria-pressed=\"false\">105 m²</button><button type=\"button\" data-mnt-unit=\"2803\" data-mnt-condition=\"avista\" aria-pressed=\"false\">105 m² à vista</button></div><div aria-live=\"polite\"><p class=\"mnt-commercial-label\" id=\"mnt-unit-label\">Valor com desconto</p><p class=\"mnt-commercial-note\" id=\"mnt-unit-table\">Valor normal: <del>R$ 944.000</del></p><h2 id=\"nova-vivere-price-title\" class=\"mnt-commercial-price\">R$ 845.000</h2><p class=\"mnt-commercial-cash\" id=\"mnt-unit-other\">À vista: <strong>R$ 780.000</strong></p><p class=\"mnt-commercial-note\" id=\"mnt-unit-note\">Unidade 701 · 72,82 m² · 2 suítes · 1 vaga · valores de dezembro de 2026. Confirme disponibilidade e condições.</p></div>"
  ],
  [
   "<p class=\"fine\">As referências comerciais do MoreTegra são vinculadas",
   "<p class=\"mnt-hero-offer\" id=\"mnt-hero-offer\"><span>72 m² · com desconto</span> <strong>R$ 845.000</strong></p><p class=\"fine\">As referências comerciais do MoreTegra são vinculadas"
  ],
  [
   "<script>(()=>{\"use strict\";const data={\"701\":[\"A partir de\",\"R$ 852.586,08\",\"Unidade 701 · 72,82 m² · R$ 11.708/m² · Valor a partir de R$ 852.586,08. Consulte a Tegra Vendas para confirmar disponibilidade e condições vigentes.\"],\"708\":[\"Condição à vista\",\"R$ 1.129.900,00\",\"*Unidade 708 · 105 m². Valor para pagamento à vista, confirmado em 29/08/2026. Sujeito à disponibilidade e alteração. Consulte condições vigentes.\"]};const buttons=document.querySelectorAll(\"[data-mnt-unit]\");function select(id){if(!Object.hasOwn(data,id))id=\"701\";const d=data[id];buttons.forEach(b=>b.setAttribute(\"aria-pressed\",String(b.dataset.mntUnit===id)));document.getElementById(\"mnt-unit-label\").textContent=d[0];document.getElementById(\"nova-vivere-price-title\").textContent=d[1];document.getElementById(\"mnt-unit-note\").textContent=d[2];const intent=document.getElementById(\"mt-lead-intent\");const option=intent?.querySelector('option[value^=\"Condições e disponibilidade\"]');if(option)option.value=\"Condições e disponibilidade — Nova Vivere, unidade \"+id;}buttons.forEach(b=>b.addEventListener(\"click\",()=>{select(b.dataset.mntUnit);const url=new URL(location.href);url.searchParams.set(\"unidade\",b.dataset.mntUnit);history.replaceState(history.state,\"\",url.pathname+url.search+url.hash)}));select(new URLSearchParams(location.search).get(\"unidade\"));})();</script>",
   "<script>(()=>{\"use strict\";const units={\"701\":{area:\"72 m²\",table:\"R$ 944.000\",tabela:\"R$ 845.000\",avista:\"R$ 780.000\",note:\"Unidade 701 · 72,82 m² · 2 suítes · 1 vaga\",lead:\"Apartamento de 72 m² com 2 suítes e 1 vaga. Um projeto Tegra, Helbor e Toledo Ferrari no Caminhos da Lapa.\"},\"2803\":{area:\"105 m²\",table:\"R$ 1.620.000\",tabela:\"R$ 1.458.000\",avista:\"R$ 1.285.000\",note:\"Unidade 2803 · 105 m² · 3 suítes · 2 vagas\",lead:\"Apartamento de 105 m² com 3 suítes e 2 vagas determinadas, sem sorteio. Um projeto Tegra, Helbor e Toledo Ferrari no Caminhos da Lapa.\"}};\nconst root=document.querySelector(\".hero\"),img=root.querySelector(\".hero-poster\"),source=root.querySelector(\"source\"),lead=root.querySelector(\".hero-lead\"),initial={src:img.getAttribute(\"src\"),set:source.getAttribute(\"srcset\"),alt:img.alt};\nconst living=area=>({src:\"/assets/resf/nova-vivere/tegra-nova-vivere-living-terraco-decorado-\"+area+\"m2-1400.webp\",set:\"/assets/resf/nova-vivere/tegra-nova-vivere-living-terraco-decorado-\"+area+\"m2-640x574.webp 640w\",alt:\"Living integrado ao terraço do apartamento decorado de \"+area+\" m² do Nova Vivere\"});\nconst photos={\"701\":{tabela:initial,avista:living(\"72\")},\"2803\":{tabela:living(\"105\"),avista:initial}};\nconst buttons=document.querySelectorAll(\"#valores [data-mnt-unit]\"),byId=id=>document.getElementById(id);\nfunction select(unit,condition,chosen){if(unit===\"708\"){unit=\"2803\";condition=condition||\"avista\"}if(!Object.hasOwn(units,unit))unit=\"701\";if(condition!==\"avista\")condition=\"tabela\";\nconst d=units[unit],cash=condition===\"avista\",photo=photos[unit][condition];\nbuttons.forEach(b=>b.setAttribute(\"aria-pressed\",String(b.dataset.mntUnit===unit&&b.dataset.mntCondition===condition)));\nbyId(\"mnt-unit-label\").textContent=cash?\"Valor à vista\":\"Valor com desconto\";document.querySelector(\"#mnt-unit-table del\").textContent=d.table;byId(\"nova-vivere-price-title\").textContent=d[condition];\nbyId(\"mnt-unit-other\").firstChild.textContent=cash?\"No fluxo normal de tabela: \":\"À vista: \";document.querySelector(\"#mnt-unit-other strong\").textContent=cash?d.tabela:d.avista;byId(\"mnt-unit-note\").textContent=d.note+\" · valores de dezembro de 2026. Confirme disponibilidade e condições.\";\ndocument.querySelector(\"#mnt-hero-offer span\").textContent=d.area+(cash?\" · à vista\":\" · com desconto\");document.querySelector(\"#mnt-hero-offer strong\").textContent=d[condition];if(chosen)lead.textContent=d.lead;\nif(img.getAttribute(\"src\")!==photo.src){source.setAttribute(\"srcset\",photo.set);img.src=photo.src;img.alt=photo.alt}\nconst option=byId(\"mt-lead-intent\")?.querySelector('option[value^=\"Condições e disponibilidade\"]');if(option)option.value=\"Condições e disponibilidade — Nova Vivere, unidade \"+unit+(cash?\", à vista\":\", com desconto\");}\nbuttons.forEach(b=>b.addEventListener(\"click\",()=>{select(b.dataset.mntUnit,b.dataset.mntCondition,true);const url=new URL(location.href);url.searchParams.set(\"unidade\",b.dataset.mntUnit);url.searchParams.set(\"condicao\",b.dataset.mntCondition);history.replaceState(history.state,\"\",url.pathname+url.search+url.hash)}));\nconst query=new URLSearchParams(location.search);select(query.get(\"unidade\"),query.get(\"condicao\"),query.has(\"unidade\"));})();</script>"
  ],
  [
   "select(new URLSearchParams(location.search).get(\"unidade\")===\"708\"?\"105\":\"72\")",
   "select([\"708\",\"2803\"].includes(new URLSearchParams(location.search).get(\"unidade\"))?\"105\":\"72\")"
  ],
  [
   ".mnt-commercial-note{max-width:780px;color:#5f5a52;margin:10px 0 0}",
   ".mnt-commercial-note{max-width:780px;color:#5f5a52;margin:10px 0 0}.mnt-commercial-cash{margin:10px 0 0;font-size:1.15rem;color:#171813}#valores .mnt-condition-options{margin-bottom:16px}#valores #mnt-unit-table{margin:0 0 8px}.mnt-hero-offer{margin:22px 0 0;font-size:1rem;color:#fff}.mnt-hero-offer strong{display:block;font:400 clamp(1.9rem,4vw,2.8rem)/1.1 Georgia,serif}"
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
   "<section class=\"mnt-commercial\" id=\"valores\" aria-labelledby=\"garden-design-price-title\"><div class=\"wrap mnt-commercial-grid\"><div><div class=\"mnt-condition-options\" role=\"group\" aria-label=\"Metragem e condição\"><button type=\"button\" data-mnt-unit=\"101\" data-mnt-condition=\"tabela\" aria-pressed=\"true\">62 m²</button><button type=\"button\" data-mnt-unit=\"101\" data-mnt-condition=\"avista\" aria-pressed=\"false\">62 m² à vista</button><button type=\"button\" data-mnt-unit=\"114\" data-mnt-condition=\"tabela\" aria-pressed=\"false\">76 m²</button><button type=\"button\" data-mnt-unit=\"114\" data-mnt-condition=\"avista\" aria-pressed=\"false\">76 m² à vista</button></div><div aria-live=\"polite\"><p class=\"mnt-commercial-label\" id=\"mnt-unit-label\">Valor com desconto</p><h2 id=\"garden-design-price-title\" class=\"mnt-commercial-price\">R$ 683.000</h2><p class=\"mnt-commercial-cash\" id=\"mnt-unit-other\">À vista: <strong>R$ 630.000</strong></p><p class=\"mnt-commercial-note\" id=\"mnt-unit-note\">Unidade 101 · 62 m² · 2 dormitórios · 1 vaga · valores de dezembro de 2026. Confirme metragem, disponibilidade e condições.</p></div></div>"
  ],
  [
   "<a class=\"hero-cta\" href=\"#formulario\" data-event=\"mnt_intent\" data-form-intent=\"conditions\">Receba condições e agende sua visita ↓</a>",
   "<p class=\"mnt-hero-offer\" id=\"mnt-hero-offer\"><span>62 m² · com desconto</span> <strong>R$ 683.000</strong></p><a class=\"hero-cta\" href=\"#formulario\" data-event=\"mnt_intent\" data-form-intent=\"conditions\">Receba condições e agende sua visita ↓</a>"
  ],
  [
   "</script>\n</body></html>",
   "</script>\n<script>(()=>{\"use strict\";const units={\"101\":{area:\"62 m²\",tabela:\"R$ 683.000\",avista:\"R$ 630.000\",lead:\"Apartamento de 62 m² com 2 dormitórios, suíte e 1 vaga, em um residencial com lazer e paisagismo integrado ao Caminhos da Lapa.\"},\"114\":{area:\"76 m²\",tabela:\"R$ 855.000\",avista:\"R$ 785.000\",lead:\"Apartamento de 76 m² com 2 dormitórios, suíte e 1 vaga, em um residencial com lazer e paisagismo integrado ao Caminhos da Lapa.\"}};\nconst root=document.querySelector(\".hero\"),img=root.querySelector(\".hero-poster\"),source=root.querySelector(\"source\"),lead=root.querySelector(\".hero-lead\"),initial={src:img.getAttribute(\"src\"),set:source.getAttribute(\"srcset\"),alt:img.alt};\nconst photo=(name,alt)=>({src:\"/assets/resf/garden-design/tegra-garden-design-\"+name+\"-1400.webp\",set:\"/assets/resf/garden-design/tegra-garden-design-\"+name+\"-640x574.webp 640w\",alt});\nconst photos={\"101\":{tabela:initial,avista:photo(\"living-62m2\",\"Living do apartamento de 62 m² do Garden Design\")},\"114\":{tabela:photo(\"living-76m2\",\"Living do apartamento de 76 m² do Garden Design\"),avista:photo(\"espaco-gourmet\",\"Perspectiva ilustrada do espaço gourmet do Garden Design\")}};\nconst buttons=document.querySelectorAll(\"#valores [data-mnt-unit]\"),byId=id=>document.getElementById(id);\nfunction select(unit,condition,chosen){if(!Object.hasOwn(units,unit))unit=\"101\";if(condition!==\"avista\")condition=\"tabela\";\nconst d=units[unit],cash=condition===\"avista\",p=photos[unit][condition];\nbuttons.forEach(b=>b.setAttribute(\"aria-pressed\",String(b.dataset.mntUnit===unit&&b.dataset.mntCondition===condition)));\nbyId(\"mnt-unit-label\").textContent=cash?\"Valor à vista\":\"Valor com desconto\";byId(\"garden-design-price-title\").textContent=d[condition];\nbyId(\"mnt-unit-other\").firstChild.textContent=cash?\"No fluxo normal de tabela: \":\"À vista: \";document.querySelector(\"#mnt-unit-other strong\").textContent=cash?d.tabela:d.avista;byId(\"mnt-unit-note\").textContent=\"Unidade \"+unit+\" · \"+d.area+\" · 2 dormitórios · 1 vaga · valores de dezembro de 2026. Confirme metragem, disponibilidade e condições.\";\ndocument.querySelector(\"#mnt-hero-offer span\").textContent=d.area+(cash?\" · à vista\":\" · com desconto\");document.querySelector(\"#mnt-hero-offer strong\").textContent=d[condition];if(chosen)lead.textContent=d.lead;\nif(img.getAttribute(\"src\")!==p.src){source.setAttribute(\"srcset\",p.set);img.src=p.src;img.alt=p.alt}\nconst option=byId(\"mt-lead-intent\")?.querySelector('option[value^=\"Condições e disponibilidade\"]');if(option)option.value=\"Condições e disponibilidade — Garden Design, unidade \"+unit+(cash?\", à vista\":\", com desconto\");}\nbuttons.forEach(b=>b.addEventListener(\"click\",()=>{select(b.dataset.mntUnit,b.dataset.mntCondition,true);const url=new URL(location.href);url.searchParams.set(\"unidade\",b.dataset.mntUnit);url.searchParams.set(\"condicao\",b.dataset.mntCondition);history.replaceState(history.state,\"\",url.pathname+url.search+url.hash)}));\nconst query=new URLSearchParams(location.search);select(query.get(\"unidade\"),query.get(\"condicao\"),query.has(\"unidade\"));})();</script>\n</body></html>"
  ],
  [
   ".mnt-commercial-note{max-width:780px;color:#5f5a52;margin:10px 0 0}",
   ".mnt-commercial-note{max-width:780px;color:#5f5a52;margin:10px 0 0}.mnt-commercial-cash{margin:10px 0 0;font-size:1.15rem;color:#171813}.mnt-condition-options{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:16px}.mnt-condition-options button{min-height:48px;padding:12px 18px;background:transparent;color:#171813;border:1px solid #595247;border-radius:12px;font:700 .85rem/1.2 Arial,sans-serif;cursor:pointer}.mnt-condition-options button[aria-pressed=\"true\"]{background:#ebb92e;border-color:#ebb92e}.mnt-condition-options button:focus-visible{outline:3px solid #171813;outline-offset:3px}.mnt-hero-offer{margin:22px 0 0;font-size:1rem;color:#fff}.mnt-hero-offer strong{display:block;font:400 clamp(1.9rem,4vw,2.8rem)/1.1 Georgia,serif}"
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
