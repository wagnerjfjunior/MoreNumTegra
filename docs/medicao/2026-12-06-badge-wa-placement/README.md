# Handoff para avaliação por outra IA — badge flutuante de WhatsApp (placement e ícone)

Data: 2026-12-06. Autor: Claude (sessão do projeto "Imobiliário — Sites Tegra e Cyrela"). Solicitante: Wagner (corretor, não desenvolvedor).
Branch: `fix/badges-wa-placement-mapa-icone-20261206` (base: main `25a3e554`). PR par no repo Caminhos: CaminhosdaLapaTegra #18 (base `7382a2e`).
Nada aqui foi mesclado nem publicado. Merge e deploy só com ordem do Wagner.

## 1. Pedido original (palavras do Wagner, resumidas)
1. Corrigir em 100% das páginas do MoreNumTegra e do Caminhos da Lapa a marcação dos cliques: badge flutuante de WhatsApp e botão flutuante de formulário devem emitir `placement=floating`; links de WhatsApp dentro do cartão do mapa devem emitir `placement=map` (antes caíam em `content`).
2. Corrigir o ícone do badge flutuante de WhatsApp, errado em algumas páginas (ex.: Bem Moema). Referência correta: a home https://www.moretegra.com.br/ (círculo verde #25d366, 54x54, imagem `whatsapp-removebg.webp` 32x32).
3. Ordem de trabalho: mapear todas as páginas, depois alterar, depois entregar relatório validado.

Regras do projeto (SFJM): mudança só por branch e PR; não inventar dados; separar fato, hipótese e falta de acesso; o motor de medição só muda com diff consentido; Claude não publica nem edita o GTM.

## 2. O que foi alterado (commits da branch)
| Commit | Conteúdo |
|---|---|
| `b0d52841` | `src-greenn/preview/measurement-core.js` (CORE) e `src-greenn/blog/measurement-editorial.js` (EDIT): placement `floating`/`map`; dock do Rio e badge das regiões passam a gerar evento. 9 páginas de `empreendimentos/` e 13 de `regioes/`: badge de texto "WhatsApp" vira círculo verde 54x54 com imagem 32x32 e `aria-label`. |
| `ad4102d8` | `scripts/lib/wa-badge-delta-20261206.mjs` + 2 libs de validador: ajuste autorizado dos snapshots exatos para as 22 rotas (ver seção 6). |
| `a60490f8` | `measurement-core.js`: `quick-lead` com `href="#formulario"` sem `data-form-intent` (studios-berrini) passa a `floating`. |
| (este commit) | Esta pasta de documentação, scripts, dados brutos e CSVs. |

Não foi alterado: `intent_type`, `contact_channel`, nomes de eventos, GTM, consent-v3, a versão `?v=` dos scripts nas páginas.
No Caminhos (#18): só `data-placement="map"` nos 2 links de mapa de cada uma das 6 páginas (12 links); nenhuma linha de JS.

## 3. Como foi medido (`scripts/medicao_real.py`)
Playwright (Chrome) abre cada HTML local do repo, com interceptação de rota para simular o host `www.moretegra.com.br` (o emissor exige esse host). O consentimento é concedido com `MNTConsent.save(true,true)` (o objeto é congelado, então não dá para simular de outra forma) e espera de 200 ms. Para cada link de WhatsApp e cada botão flutuante de formulário o script faz o clique real, impede a navegação, e lê os eventos novos do `dataLayer`. Também lê estilo computado do badge (cor, largura, altura, presença de imagem).
`build_mapa.py <antes|depois> <pasta>` transforma os JSON em CSVs. `run_validators.sh <repo> <saida.tsv>` roda todos os `scripts/validate-*.mjs` e `scripts/test-*.mjs` e grava o código de saída (use caminho absoluto na saída).
Os scripts têm caminhos fixos `/home/claude/...` e `/usr/bin/google-chrome`; ajuste para reproduzir.

## 4. Resultados (arquivos em `csv/`, `dados-brutos/`, `validadores/`)
| Medida | Antes | Depois |
|---|---|---|
| Páginas medidas (MoreNumTegra / Caminhos) | 165 / 6 | 165 / 6 |
| Páginas com badge de WhatsApp de ícone errado | 22 | 0 |
| Páginas com badge correto | 59 | 81 |
| Placement emitido nos cliques de escopo (floating / map / content) | 45 / 0 / 143 | 149 / 70 / 0 |
| Links de badge e formulário flutuante a corrigir (MoreNumTegra) | 106 | 2 (experiments) |
| Links de mapa a corrigir (MoreNumTegra) | 64 | 6 (experiments) |
| Links de mapa a corrigir (Caminhos) | 12 | 0 |
| Eventos duplicados | 0 | 0 |
| Validadores: ok / falha | 45 / 11 | 45 / 11 (os mesmos 11) |

Pendências que o CSV "depois" ainda lista como CORRIGIR (14): 8 em `experiments/` (pasta na raiz do repo, fora do sitemap e do vercel.json, sem consent-v3) e 6 botões `quick-main` do Caminhos (sem evento).

## 5. Limitações e pontos para o avaliador conferir (honestidade)
- **Fato:** medição feita sobre os arquivos da branch, não sobre produção. Nada foi medido em GA4.
- **Fato:** o HTML publicado do Caminhos não carrega GTM nem GA4; os eventos `cdl_*` não chegam ao GA4. O `quick-main` (formulário) do Caminhos não emite evento. Fora deste PR.
- **Fato:** 20 links de WhatsApp no corpo das páginas continuam sem evento; 90 páginas (blog etc.) não têm badge de WhatsApp. Fora do escopo.
- **Falta de acesso:** captura de tela do badge no celular não foi feita (bloqueada na sessão). O ícone foi aferido por estilo computado (fundo `rgb(37, 211, 102)`, 54x54, `<img>` presente), não por inspeção visual; o carregamento da imagem na página não foi aferido visualmente.
- **Hipótese:** as 11 falhas de validador existentes na main (shallow clone, snapshots antigos, ex.: `validate-mercado-editorial-20261028` falha em `runtime.js` antes de chegar ao `measurement-core.js`) mascaram qualquer efeito desta mudança. Se forem consertadas, os validadores `validate-mercado-editorial` e `validate-tiel-resf-v1-schema-quality` provavelmente reprovarão por causa da mudança no `measurement-core.js` e no Tièl. O workflow `mercado-editorial-20261028.yml` não dispara neste PR (os caminhos alterados não estão no filtro). Comparei a saída de cada validador falho entre main e branch: igual, exceto ruído de pid e o trecho do Tièl.
- **Risco aceito:** `aria-label` de 6 páginas de empreendimento sem rótulo próprio (ayla-moema, bem-moema, chez-vous-moema, key-moema, teg-sacoma, viso-moema) foi escrito por mim ("Falar no WhatsApp sobre <nome>"); revisar a redação. As demais usam o rótulo que a página já tinha.
- **Cache:** JS é servido com `max-age=3600, must-revalidate`; não bumpei `?v=` (bumpar tocaria centenas de páginas e quebraria mais snapshots).
- **GA4:** as dimensões personalizadas `placement`, `intent_type`, `contact_channel`, `project_name` precisam estar registradas pelo Wagner para aparecer nos relatórios. WhatsApp é conversão secundária; `mnt_intent` não é evento-chave.
- O lead de teste 3014 (teste de consentimento negado, 14:46) ainda precisa ser excluído no Green pelo Wagner.

## 6. Mudança nos validadores (decisão a avaliar)
Os validadores `validate-consent-v3-migration`, `validate-bem-moema-ap0202-product-offer` e `validate-bem-moema-orbita-graph-parity` comparam cada página, byte a byte, com um snapshot aprovado (G01/G02/G03). O comentário do próprio código exige "atualização explícita de contrato por rota" para edições posteriores. `wa-badge-delta-20261206.mjs` aplica ao snapshot a mesma troca (texto → imagem, CSS) apenas nas 22 rotas, exige exatamente uma ocorrência de cada trecho e falha se o padrão antigo não existir. Alternativa: atualizar os hashes/snapshots; escolhi o delta por preservar a comparação exata do resto.

## 7. Sugestão de perguntas para o avaliador
1. O patch em `measurement-core.js` (constantes `FB`/`MB`, bloco pré-raiz de badge, ramo `#formulario`) pode gerar falso positivo de `floating` em algum link que não seja badge? Seletores: `nav.quick, nav.actions, nav.floating, nav.rio-dock, .mt-quick-actions`.
2. A estratégia de delta de validador é aceitável frente ao protocolo SFJM?
3. Falta alguma família de badge que o scanner (`flutuantes_scan1.py`, `flutuantes_render.py`, `medicao_real.py`) não enxerga (ex.: botão injetado por JS depois do carregamento)?
4. Vale cobrir os 20 links de WhatsApp do corpo das páginas num PR separado?
