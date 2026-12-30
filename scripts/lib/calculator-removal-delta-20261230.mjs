// Retirada da calculadora de rentabilidade (ordem do Wagner, 30/12/2026): o resultado de exemplo desestimulava a compra.
// Substituições exatas [antes, depois, ocorrências] por página; qualquer outro byte continua governado por consent-v3-migration.mjs.
import assert from "node:assert/strict";
const deltas=new Map(Object.entries({
 "src-greenn/blog/mercado/investir-em-studios-sao-paulo/index.html": [
  [
   "<div class=\"fgts-next\"><a href=\"/investimentos/calculadora-rentabilidade-imovel/\">Calcule a rentabilidade do seu studio →<br><small>Compare aluguel líquido, CDI e poupança gratuitamente.</small></a></div>",
   "",
   1
  ],
  [
   "<div class=\"fgts-next\"><a href=\"/investimentos/calculadora-rentabilidade-imovel/\">Compare studio, CDB e poupança →<br><small>Use suas próprias premissas de aluguel, custos e taxas.</small></a></div>",
   "",
   1
  ],
  [
   " A calculadora permite ajustar esses parâmetros e estimar a tributação dentro das premissas informadas.",
   "",
   1
  ]
 ],
 "src-greenn/blog/mercado/imovel-ou-poupanca/index.html": [
  [
   "<div class=\"fgts-next\"><a href=\"/investimentos/calculadora-rentabilidade-imovel/\">Simule a rentabilidade do imóvel →<br><small>Compare aluguel líquido, CDB e poupança.</small></a></div>",
   "",
   1
  ]
 ],
 "src-greenn/blog/mercado/melhores-bairros-investir-studios-sao-paulo/index.html": [
  [
   "<div class=\"fgts-next\"><a href=\"/investimentos/calculadora-rentabilidade-imovel/\">Simule a rentabilidade do imóvel →<br><small>Compare aluguel líquido, CDB e poupança.</small></a></div>",
   "",
   1
  ]
 ],
 "src-greenn/blog/mercado/studio-residencial-ou-nr/index.html": [
  [
   "<div class=\"fgts-next\"><a href=\"/investimentos/calculadora-rentabilidade-imovel/\">Simule a rentabilidade do imóvel →<br><small>Compare aluguel líquido, CDB e poupança.</small></a></div>",
   "",
   1
  ]
 ],
 "src-greenn/blog/mercado/como-calcular-roi-yield-imobiliario/index.html": [
  [
   "<div class=\"fgts-next\"><a href=\"/investimentos/calculadora-rentabilidade-imovel/\">Simule a rentabilidade do imóvel →<br><small>Compare aluguel líquido, CDB e poupança.</small></a></div>",
   "",
   1
  ],
  [
   " Use a calculadora MoreTegra.",
   "",
   5
  ],
  [
   " A calculadora MoreTegra permite testar renda de locação e aplicações financeiras sem confundir valorização com aluguel.",
   "",
   1
  ],
  [
   "Altere preço, aluguel, despesas, vacância e premissas financeiras na calculadora de rentabilidade.",
   "Refaça a conta com valores diferentes de preço, aluguel, despesas e vacância e compare os resultados.",
   2
  ]
 ],
 "src-greenn/blog/mercado/comprar-sala-comercial-para-alugar/index.html": [
  [
   "<div class=\"fgts-next\"><a href=\"/investimentos/calculadora-rentabilidade-imovel/\">Simule a rentabilidade do imóvel →<br><small>Compare aluguel líquido, CDB e poupança.</small></a></div>",
   "",
   1
  ],
  [
   "Informe preço, despesas iniciais, aluguel, vacância, manutenção e tributação na calculadora de rentabilidade.",
   "Desconte do aluguel a vacância, a manutenção e a tributação e compare o resultado com o preço de compra somado às despesas iniciais.",
   2
  ]
 ],
 "src-greenn/blog/mercado/imovel-ou-cdi/index.html": [
  [
   "<div class=\"fgts-next\"><a href=\"/investimentos/calculadora-rentabilidade-imovel/\">Compare os investimentos na calculadora →<br><small>Simule aluguel líquido, CDB e poupança com suas premissas.</small></a></div>",
   "",
   1
  ],
  [
   "<a class=\"cdi-link\" href=\"/investimentos/calculadora-rentabilidade-imovel/\">Simule com seus valores →</a>",
   "",
   1
  ],
  [
   "<div class=\"fgts-next\"><a href=\"/investimentos/calculadora-rentabilidade-imovel/\">Simular imóvel, CDI e poupança →<br><small>Teste diferentes valores de aquisição, aluguel, despesas e taxas.</small></a></div>",
   "",
   1
  ],
  [
   " A calculadora de renda compara aluguel sem valorização.",
   "",
   2
  ],
  [
   " A calculadora MoreTegra permite atualização opcional de referências históricas e edição manual das taxas; não utiliza essas referências como promessa de retorno.",
   "",
   1
  ]
 ],
 "src-greenn/blog/mercado/compra-imovel-investimento-longo-prazo/index.html": [
  [
   "<a href=\"/investimentos/calculadora-rentabilidade-imovel/\">",
   "<a href=\"/investimentos/studios-e-salas-comerciais/\">",
   1
  ],
  [
   "<strong>Calculadora de rentabilidade imobiliária</strong><span>Simule renda de aluguel, despesas, vacância e compare com CDI e poupança.</span><b>Calcular rentabilidade →</b>",
   "<strong>Studios e salas comerciais Tegra em São Paulo</strong><span>Compare bairro, metragem e fase da obra.</span><b>Ver opções →</b>",
   1
  ]
 ],
 "src-greenn/blog/mercado/fii-ou-imovel-fisico-comparacao/index.html": [
  [
   "<a href=\"/investimentos/calculadora-rentabilidade-imovel/\">",
   "<a href=\"/investimentos/studios-e-salas-comerciais/\">",
   1
  ],
  [
   "<strong>Calculadora de rentabilidade imobiliária</strong><span>Simule renda de aluguel, despesas, vacância e compare com CDI e poupança.</span><b>Calcular rentabilidade →</b>",
   "<strong>Studios e salas comerciais Tegra em São Paulo</strong><span>Compare bairro, metragem e fase da obra.</span><b>Ver opções →</b>",
   1
  ]
 ],
 "src-greenn/blog/mercado/index.html": [
  [
   "<p><a href=\"/investimentos/calculadora-rentabilidade-imovel/\">Calcular rentabilidade do imóvel ↗</a></p>",
   "",
   1
  ]
 ],
 "src-greenn/investimentos/studios-e-salas-comerciais/index.html": [
  [
   "<section class=\"invest-editorial\" id=\"simulador-rentabilidade\"><div class=\"wrap\"><span class=\"eyebrow\">Planeje seu investimento</span><h2>Simule a rentabilidade de studios e salas comerciais</h2><p><a href=\"/investimentos/calculadora-rentabilidade-imovel/\">Abrir calculadora de rentabilidade imobiliária completa →</a></p><p>Compare o potencial de renda de um studio ou sala comercial considerando o custo total da compra, a vacância e as despesas do proprietário.</p><div class=\"invest-calc\" aria-label=\"Calculadora de rentabilidade imobiliária\"><h3>Dados do investimento</h3><div class=\"invest-calc-fields\"><label for=\"calc-price\">Preço de compra (R$)<input id=\"calc-price\" type=\"text\" inputmode=\"decimal\" autocomplete=\"off\" maxlength=\"24\" value=\"450.000,00\"></label><label for=\"calc-rent\">Aluguel mensal previsto (R$)<input id=\"calc-rent\" type=\"text\" inputmode=\"decimal\" autocomplete=\"off\" maxlength=\"24\" value=\"3.000,00\"></label><label for=\"calc-initial\">Custos de aquisição e mobiliário (R$)<input id=\"calc-initial\" type=\"text\" inputmode=\"decimal\" autocomplete=\"off\" maxlength=\"24\" value=\"30.000,00\"></label></div><h3>Despesas mensais</h3><div class=\"invest-calc-fields\"><label for=\"calc-condo\">Condomínio pago pelo proprietário (R$/mês)<input id=\"calc-condo\" type=\"text\" inputmode=\"decimal\" autocomplete=\"off\" maxlength=\"24\" value=\"0,00\"></label><label for=\"calc-tax\">IPTU pago pelo proprietário (R$/mês)<input id=\"calc-tax\" type=\"text\" inputmode=\"decimal\" autocomplete=\"off\" maxlength=\"24\" value=\"0,00\"></label><label for=\"calc-insurance\">Seguro e outras despesas fixas (R$/mês)<input id=\"calc-insurance\" type=\"text\" inputmode=\"decimal\" autocomplete=\"off\" maxlength=\"24\" value=\"0,00\"></label><label for=\"calc-admin\">Taxa de administração sobre aluguel (%)<input id=\"calc-admin\" type=\"text\" inputmode=\"decimal\" autocomplete=\"off\" maxlength=\"24\" value=\"8\"></label></div><h3>Premissas de locação</h3><div class=\"invest-calc-fields\"><label for=\"calc-vacancy\">Vacância anual (%)<input id=\"calc-vacancy\" type=\"text\" inputmode=\"decimal\" autocomplete=\"off\" maxlength=\"24\" value=\"8,33\"></label><label for=\"calc-maintenance\">Manutenção anual (% do preço)<input id=\"calc-maintenance\" type=\"text\" inputmode=\"decimal\" autocomplete=\"off\" maxlength=\"24\" value=\"1\"></label></div><h3>Comparação com renda fixa</h3><div class=\"invest-calc-fields\"><label for=\"calc-cdi\">CDI anual de referência (%)<input id=\"calc-cdi\" type=\"text\" inputmode=\"decimal\" value=\"13,65\" maxlength=\"24\"></label><label for=\"calc-saving\">Poupança anual de referência (%)<input id=\"calc-saving\" type=\"text\" inputmode=\"decimal\" value=\"8,10\" maxlength=\"24\"></label></div><p id=\"calc-rate-status\" role=\"status\"><small>Taxas ilustrativas da referência de março/2026, editáveis; não são cotações atuais.</small></p><button type=\"button\" id=\"calc-rates\">Atualizar referências do Banco Central</button><p><small>CDI: acumulado dos últimos 12 meses completos (SGS 4391). Poupança: última taxa mensal disponível para depósitos novos (SGS 195), anualizada. Indicadores históricos, não previsão.</small></p><p><small>Valores ilustrativos editáveis. Informe somente despesas que serão pagas pelo proprietário. Use vírgula para centavos e ponto para milhares.</small></p><div class=\"invest-calc-actions\"><button type=\"button\" id=\"calc-run\">Calcular rentabilidade</button><button type=\"button\" id=\"calc-reset\">Restaurar exemplo</button></div><p id=\"calc-error\" role=\"alert\" hidden></p><div class=\"invest-calc-results\" aria-live=\"polite\"><div><span>Rentabilidade bruta anual</span><output id=\"calc-gross\">—</output></div><div><span>Rentabilidade líquida anual estimada</span><output id=\"calc-net\">—</output></div><div><span>Renda líquida mensal média</span><output id=\"calc-income\">—</output></div><div><span>Capital total investido</span><output id=\"calc-total\">—</output></div><div><span>Renda líquida anual</span><output id=\"calc-annual\">—</output></div><div><span>Despesas anuais estimadas</span><output id=\"calc-expenses\">—</output></div><div><span>Prazo de retorno simples</span><output id=\"calc-payback\">—</output></div></div><h3>Imposto de renda estimado sobre aluguel</h3><p><output id=\"calc-ir\">—</output> ao ano. Simulação de pessoa física residente no Brasil, aluguel como única renda tributável, tabela mensal de 2026, com desconto simplificado de R$ 607,20 e redução legal. Considera condomínio, IPTU e administração pagos pelo locador como exclusões do aluguel; seguro e manutenção não são abatidos na base fiscal. Vacância modelada em meses equivalentes de ocupação. Não substitui apuração fiscal individual.</p><h3>Imóvel x CDB 100% CDI x poupança</h3><p>Mesmo capital inicial e horizonte de 12 meses. CDB hipotético a 100% do CDI, IR de 17,5% sobre rendimento, sem taxas; poupança de pessoa física isenta. Imóvel: renda líquida de aluguel, sem valorização ou reinvestimento.</p><div class=\"invest-calc-compare\" id=\"calc-compare\" aria-live=\"polite\"><div><strong>Imóvel — renda líquida</strong><div class=\"calc-comparison-track\"><span id=\"calc-bar-property\"></span></div><output id=\"calc-cmp-property\">—</output></div><div><strong>CDB 100% CDI — líquido</strong><div class=\"calc-comparison-track\"><span id=\"calc-bar-cdb\"></span></div><output id=\"calc-cmp-cdb\">—</output></div><div><strong>Poupança</strong><div class=\"calc-comparison-track\"><span id=\"calc-bar-saving\"></span></div><output id=\"calc-cmp-saving\">—</output></div></div><p><small>O imóvel possui riscos de vacância, custos de transação e menor liquidez; aplicações financeiras também têm riscos e taxas variáveis. A comparação não inclui valorização, inflação, financiamento ou imposto sobre venda. Prazo de retorno simples pressupõe renda constante e positiva. Não há garantia de rentabilidade.</small></p><noscript><p>Ative JavaScript para calcular os resultados.</p></noscript><a class=\"btn\" href=\"#formulario\">Receber opções para meu perfil de investimento →</a></div></div></section>",
   "",
   1
  ],
  [
   "<p><a href=\"#simulador-rentabilidade\">Simular rentabilidade do imóvel →</a></p>",
   "",
   1
  ],
  [
   "<script src=\"/src-greenn/investimentos/calculadora-rentabilidade.js\" defer></script>",
   "",
   1
  ]
 ]
}));
export function applyCalculatorRemovalDelta(html,path){
 for(const [oldValue,newValue,count] of deltas.get(path)||[]){
  assert.equal(html.split(oldValue).length-1,count,path+": exact approved count for the calculator removal");
  html=html.split(oldValue).join(newValue);
 }
 return html;
}
export function hasCalculatorRemovalDelta(path){return deltas.has(path);}
