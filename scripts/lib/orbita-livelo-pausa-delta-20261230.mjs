// Órbita: campanha Livelo encerrada, retirada da página por ordem do Wagner (30/12/2026).
// Pode voltar: os blocos originais estão guardados aqui, no primeiro texto de cada par.
// Para reativar com nova vigência confirmada: reverter esta PR e atualizar arte, data e regulamento.
import assert from "node:assert/strict";
const PATH="src-greenn/empreendimentos/universo-tatuape-orbita/index.html";
const deltas=[
 ["{\"@type\":\"Question\",\"name\":\"Como acumular pontos Livelo com a entrada do Órbita?\",\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":\"A campanha divulgada apresenta a equivalência de R$ 1 pago na entrada para 1 ponto Livelo. A participação do empreendimento e da unidade, a vigência e o crédito dos pontos dependem do regulamento e das condições da promoção. Confirme a elegibilidade antes de contratar.\"}},",""],
 ["</head>","<style id=\"orbita-sem-livelo\">@media(min-width:851px){.orbita-opps-answers{grid-template-columns:1fr}.orbita-opps-fgts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:clamp(28px,4vw,56px);align-content:center}.orbita-opps-fgts>*{grid-column:1}.orbita-opps-fgts>.orbita-opps-fgts-media{grid-column:2;grid-row:1/span 7;align-self:center;margin:0}.orbita-opps-fgts>.orbita-opps-link{align-self:end}}</style>\n</head>"],
 ["Entenda a campanha de pontos Livelo, as possibilidades de uso do FGTS e como avaliar","Entenda as possibilidades de uso do FGTS e como avaliar"],
 ["<section class=\"orbita-opps-answer orbita-opps-livelo\" id=\"livelo\" aria-labelledby=\"orbita-livelo-title\"><p class=\"orbita-opps-kicker\">Livelo + Tegra · Campanha especial</p><h2 id=\"orbita-livelo-title\">Como transformar a entrada do seu Órbita em pontos Livelo?</h2><h3 class=\"orbita-livelo-promise\">Seu novo apartamento é só o começo. Sua próxima viagem pode começar aqui!</h3><p class=\"orbita-livelo-rate\" aria-label=\"Na campanha, um real pago na entrada equivale a um ponto Livelo, sujeito ao regulamento\"><strong>R$ 1</strong><span>na entrada =</span><strong>1 ponto Livelo<sup>*</sup></strong></p><p>Imagine conquistar seu apartamento no <strong>Universo Tatuapé Órbita</strong> e transformar cada real pago na entrada em pontos Livelo.</p><p>Você conquista seu novo lar e ainda acumula pontos para aproveitar em <strong>viagens, produtos e experiências</strong>. <strong>Uma conquista. Dois motivos para comemorar.</strong></p><p class=\"orbita-livelo-note\">*Campanha sujeita ao regulamento, à elegibilidade do empreendimento e à vigência da promoção.</p><figure class=\"orbita-opps-livelo-media\"><picture><source media=\"(max-width: 640px)\" srcset=\"https://s3-gdigital.s3.amazonaws.com/gdigital/313/Pontos_Livelo_no_Universo_Tatuape%CC%81_9x16.webp\" type=\"image/webp\"><img src=\"https://s3-gdigital.s3.amazonaws.com/gdigital/313/Entrada_que_vira_pontos_Livelo.webp\" width=\"1536\" height=\"1024\" loading=\"lazy\" decoding=\"async\" alt=\"Arte da campanha Livelo e Tegra com etapas de conversão da entrada do imóvel em pontos Livelo e condições promocionais\"></picture></figure><a class=\"orbita-opps-link\" href=\"#formulario\" data-form-intent=\"conditions\">Quero aproveitar meus pontos Livelo <span aria-hidden=\"true\">↗</span></a></section>\n",""],
 ["<details><summary>Como acumular pontos Livelo com a entrada do Órbita?</summary><p>A campanha divulgada apresenta a equivalência de R$ 1 pago na entrada para 1 ponto Livelo. A participação do empreendimento e da unidade, a vigência e o crédito dos pontos dependem do regulamento e das condições da promoção. Confirme a elegibilidade antes de contratar.</p></details>",""]
];
export function applyOrbitaLiveloPausa(html,path){
 if(path!==PATH)return html;
 for(const [oldValue,newValue] of deltas){
  assert.equal(html.split(oldValue).length,2,path+": exactly one approved baseline for the Livelo pause");
  html=html.replace(oldValue,()=>newValue);
 }
 return html;
}
export function hasOrbitaLiveloPausa(path){return path===PATH;}
