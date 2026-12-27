# Valores de dezembro/2026: Nova Vivere e Garden Design

Ordem do Wagner, 27/12/2026. Fonte: `Tegra/Dezembro/Dezembro.md` (`main` `d7081dd8`).

| Card | Unidade | Valor normal | Com desconto | À vista | Antes no site |
|---|---|---|---|---|---|
| Nova Vivere 1 | 701 · 72,82 m² | R$ 944.000 | R$ 845.000 | R$ 780.000 | R$ 852.586,08 |
| Nova Vivere 2 (novo) | 2803 · 105 m² | R$ 1.620.000 | **R$ 1.458.000** | — | não existia |
| Nova Vivere 3 | 2803 · 105 m² à vista | R$ 1.620.000 | — | **R$ 1.285.000** | unidade 708, R$ 1.129.900 à vista |
| Garden 1 | 101 · 62 m² | não informado | R$ 683.000 | R$ 630.000 | R$ 695.600 |
| Garden 2 (novo) | 114 · 76 m² | não informado | R$ 855.000 | R$ 785.000 | não existia |

## O que mudou
- Hub: três cards atualizados e dois novos (Nova Vivere 105 m² no fluxo de tabela e Garden 76 m²), cada um abrindo a opção certa na página.
- Nova Vivere: uma página, 4 seletores (72, 72 à vista, 105, 105 à vista). Mudam valor, foto, texto e valor do hero, plantas e assunto do formulário. H1, canonical, FAQ e dados estruturados não mudam. Parâmetros: `unidade` e `condicao` (`tabela` ou `avista`). Link antigo `?unidade=708` abre a 2803 à vista.
- Garden: seletor 62/76 m² novo. A unidade escolhida vai para o formulário.
- FAQ e dados estruturados iguais ao texto visível. `/regioes/`: Lapa também na faixa de 1,2 a 2 milhões.
- `scripts/lib/december-values-delta-20261227.mjs`: autoriza só estas substituições no teste de igualdade.

## A confirmar pelo Wagner
1. 2803: RESOLVIDO. Wagner confirmou em 27/12/2026: de R$ 1.620.000 por R$ 1.458.000 no fluxo normal de tabela.
2. 114: RESOLVIDO. Wagner confirmou 76 m² em 27/12/2026 (a tabela Tegra de agosto dá 78,51 m² para o final 14).

## Medição
- `measurement-core.js`: unidade 2803 incluída (autorizado pelo Wagner em 27/12/2026). Os botões tabela e à vista geram o mesmo evento, com a mesma unidade; a condição ainda não é distinguida.
- O seletor do Garden ainda não gera evento de seleção.

Reversão: `git revert` dos commits da branch.
