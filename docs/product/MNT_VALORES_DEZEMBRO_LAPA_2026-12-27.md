# Valores de dezembro/2026: Nova Vivere e Garden Design

Ordem do Wagner, 27/12/2026. Fonte: `Tegra/Dezembro/Dezembro.md` (`main` `d7081dd8`).

| Card | Unidade | Valor normal | Com desconto | À vista | Antes no site |
|---|---|---|---|---|---|
| Nova Vivere 1 | 701 · 72,82 m² | R$ 944.000 | R$ 845.000 | R$ 780.000 | R$ 852.586,08 |
| Nova Vivere 2 | 2803 · 105 m² | R$ 1.620.000 | R$ 1.458.000 | R$ 1.285.000 | unidade 708, R$ 1.129.900 à vista |
| Garden 1 | 101 · 62 m² | não informado | R$ 683.000 | R$ 630.000 | R$ 695.600 |
| Garden 2 (novo) | 114 · 76 m² | não informado | R$ 855.000 | R$ 785.000 | não existia |

## O que mudou
- Hub: três cards atualizados, um card novo, cada um abrindo a unidade certa na página.
- Nova Vivere: seletor 72/105 m² com valor normal, com desconto e à vista. Link antigo `?unidade=708` abre a 2803.
- Garden: seletor 62/76 m² novo. A unidade escolhida vai para o formulário.
- FAQ e dados estruturados iguais ao texto visível. `/regioes/`: Lapa também na faixa de 1,2 a 2 milhões.
- `scripts/lib/december-values-delta-20261227.mjs`: autoriza só estas substituições no teste de igualdade.

## A confirmar pelo Wagner
1. 2803: o arquivo traz dois "Valor normal" (1.458.000 e 1.620.000). Lido como 1.620.000 normal e 1.458.000 com desconto (exatamente 10%, o VPL do arquivo).
2. 114: RESOLVIDO. Wagner confirmou 76 m² em 27/12/2026 (a tabela Tegra de agosto dá 78,51 m² para o final 14).

## Pendente, não alterado
- `measurement-core.js` só conhece as unidades 701 e 708. Até incluir a 2803, o clique no botão 105 m² não gera evento de seleção. O seletor do Garden também não gera.

Reversão: `git revert` deste commit.
