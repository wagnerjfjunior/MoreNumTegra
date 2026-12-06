# Relatório validado — placement floating/map e ícone do badge de WhatsApp (2026-12-06)

PRs abertos, sem merge e sem deploy: MoreNumTegra #691 (branch fix/badges-wa-placement-mapa-icone-20261206, partindo da main 25a3e55) e CaminhosdaLapaTegra #18 (branch fix/caminhos-mapa-placement-20261206, main 7382a2e).

## Fatos medidos (clique real em 165 páginas do MoreNumTegra e 6 do Caminhos, consentimento total)
| Item | Antes | Depois |
|---|---|---|
| Páginas com badge de WhatsApp de ícone errado | 22 | 0 |
| Páginas com badge de WhatsApp correto | 59 | 81 |
| Placement emitido (floating / map / content) | 45 / 0 / 143 | 149 / 70 / 0 |
| Links de badge e formulário flutuante a corrigir (MoreNumTegra) | 106 | 2 (experimentos) |
| Links do mapa a corrigir (MoreNumTegra) | 64 | 6 (experimentos) |
| Links do mapa a corrigir (Caminhos) | 12 | 0 |
| Eventos duplicados | 0 | 0 |
| Validadores (45 ok, 11 falham) | linha de base | igual; as 11 falhas já existem na main |

Alterado: measurement-core.js, blog/measurement-editorial.js, 9 empreendimentos (quick-wa), 13 páginas de regiões (nav.actions), 6 páginas do Caminhos (data-placement="map" em 12 links) e scripts/lib/wa-badge-delta-20261206.mjs (autoriza a troca nos snapshots exatos das 22 rotas).

## Fora do escopo ou pendente (fato)
- 8 links em experiments/ (fora do sitemap e do vercel.json, sem consent-v3): não alterados.
- 6 botões quick-main do Caminhos sem evento: o HTML publicado do Caminhos não carrega GTM nem GA4, então nenhum evento cdl_* chega ao GA4.
- 20 links de WhatsApp no corpo das páginas continuam sem evento (decisão anterior: fora do escopo).
- 90 páginas sem badge de WhatsApp (blog etc.) não foram tocadas.
- 11 validadores já falham na main (shallow clone, snapshots antigos); não dá para afirmar que a troca do badge passa neles quando forem consertados.

## Falta de acesso / não verificado
- Captura de tela do badge no celular: bloqueada nesta sessão; o ícone foi aferido por estilo computado (fundo rgb(37,211,102), 54x54, imagem presente) nas 81 páginas.
- Nada foi verificado em produção: a medição rodou sobre os arquivos da branch.
- GA4: as dimensões personalizadas placement, intent_type, contact_channel e project_name precisam estar registradas para aparecerem nos relatórios.

## Próximos passos (dependem do Wagner)
1. Revisar e aprovar os PRs #691 e #18 (merge só por ordem dele).
2. Depois do deploy, Quick Preview/Tag Assistant em bem-moema e numa página de região para confirmar floating e map no GA4.
3. Excluir o lead 3014 do Green.
