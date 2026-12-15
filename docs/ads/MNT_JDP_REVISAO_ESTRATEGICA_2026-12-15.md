# Revisão estratégica do pacote Google Ads — qual empreendimento recebe o piloto

> Corrige o critério de priorização usado na primeira versão da PR #716. Nenhuma campanha ativada,
> nenhum gasto, nenhum merge ou deploy. Zero Adspirer.

## 1. Os dois erros de método da versão anterior

**Erro 1 — volume regional usado como proxy de demanda pelo empreendimento.** Eu ranqueei por "Tatuapé
64.250" e concluí que o Tatuapé era o primeiro. Isso mede o bairro, não o produto.

**Erro 2 — soma de baldes do Keyword Planner.** O corpus de 29/09 traz os volumes já arredondados em
baldes. A distribuição real dos 13.686 termos é:

| Balde | Termos |
|---:|---:|
| 50.000 | 53 |
| 5.000 | 613 |
| 500 | 3.054 |
| **50** | **9.643** |
| 0 | 323 |

**70% dos termos estão no piso de 50.** Somar 133 termos de Tatuapé, a maioria no piso, produz um número
que não representa demanda — representa contagem de variantes. Todos os totais somados da versão anterior
("64.250", "32.150", "31.500") ficam **retirados** e não devem ser usados para decidir nada.

## 2. Demanda por empreendimento, separada por tipo

### A. Demanda específica (pelo nome do empreendimento)

| Empreendimento | Planner — volume SP capital | GSC 21/08–21/11 (impressões / cliques / CTR / posição) | Fonte |
|---|---|---|---|
| **Ária Higienópolis** | **1.600/mês** (grupo "ária higienópolis", com e sem acento) · CPC SP **R$ 1,33** | 491 / 7 / 1,43% / 9,3 | A06 L01, 24/11/2026 |
| **Universo Tatuapé Órbita** | **NÃO VERIFICADO** | 260 / **9** / **3,46%** / 9,5 | A06 L01, 24/11/2026 |
| **Sequoia (JDP)** | **NÃO VERIFICADO** | **NÃO VERIFICADO** (fora da tabela A06) | — |
| **Nova Vivere (Caminhos da Lapa)** | **NÃO VERIFICADO** | **NÃO VERIFICADO** (fora da tabela A06) | — |

**O achado que muda a decisão.** O corpus de 29/09 tem 13 termos com "universo tatuapé", e os dois de maior
volume são **`universo tatuapé estrela` (500)** e **`universo tatuapé astro` (500)** — **Estrela e Astro são
outras torres do Universo Tatuapé, não a Órbita.** Busca por `orbita` ou `órbita` no corpus inteiro:
**nenhum termo**. Os demais 11 termos estão todos no piso de 50.

Ou seja: a demanda de marca que eu atribuí ao Órbita pertence a produtos diferentes. Comprar esse tráfego
levaria o visitante a uma landing de outra torre. Isso é desalinhamento de produto, não oportunidade.

### B. Demanda regional (genérica de compra)

| Região | Volume SP capital | Fonte e metodologia |
|---|---|---|
| Higienópolis | `apartamento higienopolis` **720/mês**, CPC R$ 1,58 · `studio higienopolis` 70/mês, CPC R$ 3,79 | A06 L01, 24/11 — volume **SP capital** |
| Tatuapé, Perdizes, Lapa | **NÃO COMPARÁVEL** | corpus 29/09 em baldes nacionais, sem recorte de SP capital |

As duas fontes **não são comparáveis**: períodos diferentes, geografia diferente (nacional × SP capital) e
agrupamento de variantes diferente. Só o bloco de Higienópolis tem volume de SP capital medido.

### C. Demanda comercial qualificada (compatível com o produto real)

| Empreendimento | Produto na página | Encaixe com a demanda medida |
|---|---|---|
| **Ária Higienópolis** | Studios e apartamentos **prontos**, 22 a 53 m² | Alto: casa com `studio higienopolis` e com a marca; ticket de entrada |
| **Universo Tatuapé Órbita** | 28 a 69 m² | Médio: produto compatível, mas a demanda de nome medida é de outras torres |
| **Sequoia (JDP)** | 121 a 175 m² | Baixo no piloto: ticket alto, público estreito, sem demanda medida |
| **Nova Vivere** | 72 e 105 m² | Médio: sem demanda de nome medida |

## 3. Matriz de decisão

| Critério | Ária Higienópolis | Órbita | Sequoia (JDP) | Nova Vivere |
|---|---|---|---|---|
| Demanda específica | **1.600/mês SP** (A06, 24/11) | NÃO VERIFICADO | NÃO VERIFICADO | NÃO VERIFICADO |
| Demanda regional | 720/mês SP (A06) | NÃO COMPARÁVEL | NÃO COMPARÁVEL | NÃO COMPARÁVEL |
| Desempenho orgânico | 491 imp · CTR 1,43% · pos 9,3 | 260 imp · **CTR 3,46%** · pos 9,5 | NÃO VERIFICADO | NÃO VERIFICADO |
| Concorrência | Baixa a média no grupo de marca | Média a alta nos termos de bairro | NÃO VERIFICADO | Média (família Caminhos da Lapa) |
| CPC | **R$ 1,33** marca · R$ 1,58 bairro (A06) | NÃO VERIFICADO p/ o nome | NÃO VERIFICADO | NÃO VERIFICADO |
| Produto | Studios e aptos prontos, 22–53 m² | 28–69 m² | 121–175 m² | 72 e 105 m² |
| Disponibilidade | **NÃO VERIFICADO** — não há espelho no repositório | NÃO VERIFICADO | NÃO VERIFICADO | NÃO VERIFICADO |
| Landing page | `/empreendimentos/aria-higienopolis/` · form ✔ · WhatsApp ✔ · JSON-LD ✔ | `/empreendimentos/universo-tatuape-orbita/` · form ✔ · WhatsApp ✔ | site JDP próprio · form ✔ · WhatsApp ✔ | `/empreendimentos/nova-vivere/` · form ✔ · WhatsApp ✔ |
| Mensuração | GA4 `553742649` + conversão `7784537645` — **estado live NÃO VERIFICADO** | idem | GA4 `569046814` + `7941732881` — **NÃO VERIFICADO** | idem MNT |
| Operação comercial | **NÃO VERIFICADO** — capacidade de atendimento é informação do proprietário | NÃO VERIFICADO | NÃO VERIFICADO | NÃO VERIFICADO |
| Risco | "ária"/"aria" é palavra ambígua (música, nomes próprios) — exige negativas | **Confusão entre torres** (Estrela, Astro) | Canibalização com "Perdizes" genérico | Família "Caminhos da Lapa" tem concorrente (Helbor) nos mesmos termos |

**Nenhuma disponibilidade de estoque foi assumida.** O repositório não contém espelho comercial, e a ordem
veda exigir esse dado como condição para avançar — por isso consta como NÃO VERIFICADO, não como zero.

## 4. Ranking fundamentado

1. **Ária Higienópolis.** É o único dos quatro com demanda **pelo próprio nome medida em volume de SP
   capital** (1.600/mês) e com **CPC conhecido e baixo** (R$ 1,33). Tem landing pronta, formulário,
   WhatsApp e produto de ticket de entrada, que é o que converte mais rápido em teste curto. O desempenho
   orgânico (491 impressões, posição 9,3) mostra que a demanda existe e **não** está sendo capturada —
   7 cliques em três meses. É exatamente a lacuna que mídia paga fecha.
2. **Universo Tatuapé Órbita.** Melhor CTR orgânico do conjunto (3,46%), o que indica título e página
   eficientes. Fica em segundo porque a demanda de nome medida **pertence a outras torres**, e entrar por
   termos de bairro reintroduz o erro que esta revisão corrige.
3. **Nova Vivere.** Produto e landing prontos, mas sem demanda de nome medida e com concorrente direto
   disputando os mesmos termos da família Caminhos da Lapa.
4. **Sequoia (JDP).** Último no piloto por ticket alto e ausência de qualquer métrica nas duas fontes.
   Não é juízo sobre o produto: é que um teste de R$ 150 não produz leitura confiável em público estreito.

## 5. Plano de teste inicial — teto de R$ 150

Uma campanha, um grupo, só marca. O objetivo do teste **não** é volume: é medir CPC real, CTR e taxa de
conversão da landing com tráfego pago, para decidir a escala com dado próprio.

| Parâmetro | Valor | Justificativa |
|---|---|---|
| Campanha | `MNT \| Ária Higienópolis \| Marca` | Pesquisa, sem parceiros, sem Display |
| Orçamento diário | **R$ 21,00** | 7 dias × R$ 21 = **R$ 147**, dentro do teto de R$ 150 |
| Duração | **7 dias corridos** | cobre semana inteira, inclusive fim de semana |
| Lance | Maximizar cliques com **CPC teto R$ 2,00** | acima do R$ 1,33 medido, com folga para leilão |
| Geografia | SP capital, presença ("estão ou visitam regularmente") | nunca "interesse" |
| Keywords exatas | `[aria higienopolis]`, `[ária higienópolis]`, `[aria higienopolis tegra]`, `[aria tegra]`, `[tegra aria higienopolis]` | todas observadas no GSC |
| Keywords de frase | `"aria higienopolis"`, `"studio higienopolis"` | capta variantes sem abrir demais |
| Negativas obrigatórias | `aluguel`, `alugar`, `locação`, `ópera`, `música`, `cantora`, `letra`, `partitura`, `hotel`, `Aria Hotel`, `quinto andar`, `olx`, `viva real`, `zap` | "ária/aria" é ambíguo; sem isso o teste queima verba |
| Conversão primária | `7784537645` (GA4 `553742649`) | **conferir estado live antes de ativar** |
| URL final | `https://www.moretegra.com.br/empreendimentos/aria-higienopolis/` | form, WhatsApp e JSON-LD verificados |

**Regras de interrupção** — qualquer uma dispara pausa e análise, sem esperar o fim dos 7 dias:
1. CPC médio acima de **R$ 3,00** por dois dias seguidos.
2. CTR abaixo de **2%** depois de 50 cliques (marca deveria render muito mais).
3. **Zero conversões** depois de 60 cliques.
4. Mais de **30% dos termos de busca** irrelevantes no relatório (sinal de correspondência vazando).
5. Qualquer divergência entre cliques no Ads e sessões no GA4 acima de 20% (sinal de medição quebrada).

**Leitura esperada ao fim:** CPC real, CTR de marca, taxa de conversão da landing e custo por lead. Com
isso, a decisão de escalar passa a ter dado próprio, não estimativa de terceiro.

## 6. Correções necessárias na PR #716

| # | Correção | Status |
|---|---|---|
| 1 | Trocar a recomendação de primeiro piloto: **Ária**, não Tatuapé | **aplicar** |
| 2 | Retirar todos os totais somados de volume (64.250 / 32.150 / 31.500) e a tabela que os ordena | **aplicar** |
| 3 | Declarar que 70% do corpus está no balde de 50 e que somar variantes não mede demanda | **aplicar** |
| 4 | Separar Órbita de Estrela e Astro; não usar o volume das outras torres | **aplicar** |
| 5 | Substituir o orçamento de R$ 262,90/dia pelo teste de R$ 147 em 7 dias | **aplicar** |
| 6 | Deixar explícito que **nenhum orçamento está autorizado** para gasto | **aplicar** |
| 7 | Rever negativas excessivas: `loft` é tipologia legítima e `abc` é ambíguo — retirar das listas | **aplicar** |
| 8 | Grupo "Perdizes" mistura ODE (156–157 m²) com Soma (41–45 m²); separar em dois grupos quando for a vez deles | **aplicar na fase 2** |
| 9 | Preservar: estrutura de campanhas, RSAs validados por código, sitelinks, separação MNT × JDP e negativas cruzadas | **manter** |
| 10 | Preservar a separação Jardim das Perdizes × Perdizes genérico | **manter** |

## 7. Pendências e próximos gates

| Item | Estado |
|---|---|
| Estado live das conversões `7784537645` e `7941732881` | **NÃO VERIFICADO** — a única ferramenta de Ads nesta sessão é o Adspirer, com consumo proibido |
| Disponibilidade comercial dos quatro empreendimentos | **NÃO VERIFICADO** — informação do proprietário |
| Capacidade de atendimento e agendamento | **NÃO VERIFICADO** |
| Volume de marca de Sequoia e Nova Vivere | **NÃO VERIFICADO** — ausente das duas fontes |
| Aprovação do orçamento de teste | pendente do proprietário |

Nenhum anúncio foi ativado, nenhum gasto realizado, nenhum merge ou deploy executado.
