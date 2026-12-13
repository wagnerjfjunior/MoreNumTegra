# CRO Fast Track — matriz de cobertura de medição (TASK 04) — 2026-12-13

Base: `main` @ `8d803f1`. Candidato: branch `claude/cro-coverage-20261213`. Evidência: `qa/cro/coverage/audit.mjs` (Playwright hermético, 37 rotas: home, /rio-de-janeiro/ e 35 empreendimentos; Green e GA4 mockados; nenhum lead real) e `qa/cro/fasttrack/selectors.mjs` (19 casos).
Classes de evidência: `REPRODUCED` (harness local), `NOT_VERIFIED` (não provado). Nada aqui prova entrega ao GA4: isso exige homologação de transporte.

## 1. Metodologia da auditoria (e suas limitações)
- Classifica componentes clicáveis por DOM (faq, whatsapp, filter, project_interest, form_cta, aerial, siteplan, floorplan_area, gallery, map, nav_internal), clica até 8 por classe/página e registra os eventos `mnt_*` no dataLayer.
- Componente sem evento é **rechecado em página recarregada** (cliques sequenciais mudam o estado da página).
- Controle **já selecionado** (aria-selected/pressed/current ou classe active) não emite por desenho (a seleção não mudou; mesma semântica do piloto Nova Vivere) e é contado à parte (`active_noop`), não como furo.
- Limitação: a auditoria classifica por heurística de DOM; links de âncora de navegação ("Plantas" no topo), links "Ampliar" (lightbox/asset) e links externos de crédito não foram tratados como interação de galeria/planta.

## 2. Cobertura antes → depois (clicados / emitindo)
| Classe | Antes (main) | Depois (candidato) | Observação |
|---|---|---|---|
| aerial (vista aérea) | 5 / 1 | 5 / 5 | cenas aéreas contam como `gallery` (sem enum novo) |
| siteplan (implantação) | 4 / 1 | 4 / 3 (+1 já ativo) | detectada pelo rótulo "implanta"/"siteplan" |
| gallery | 238 / 9 | 238 / 204 (+29 já ativos, 5 não-botão) | setas, abas de cena, thumbs, filtros do RIIO |
| floorplan_area (plantas/metragens) | 112 / 7 | 112 / 74 (+22 já ativos, 16 âncoras) | `selected_area_m2` extraído do rótulo "NN m²" (15–600) |
| faq | 234 / 182 | 234 / 231 | `<summary>` fora de `.mt-faq`/`#faq` (ex.: `.rio-faq`, `.faqlist`) |
| form_cta | 135 / 125 | 135 / 135 | CTAs `#contato` da Rio + placement `hero` para `.rio-hero` |
| whatsapp | 133 / 128 → 137 / 135 | 137 / 135 | sem mudança de código |
| nav_internal | 182 / 180 → 182 / 181 | idem | sem mudança de código |
| map | 9 / 9 | 9 / 9 | |
| filter | 8 / 7 | 8 / 7 (+1 já ativo) | "Todas" já ativo |
| project_interest | 32 / 0 clicados | 32 / 0 | **NOT_VERIFIED**: o auditor não consegue clicar (cards de catálogo); coberto apenas pelos testes existentes do funil |

Números "antes" da primeira passada (sem recheck) subestimam parte dos casos; a coluna "antes" de whatsapp/nav/form_cta usa a passada com recheck em `main`.

## 3. Mudança de código (somente `src-greenn/preview/measurement-core.js`)
1. `genericSelection(t)`: em páginas de empreendimento (exceto o piloto Nova Vivere, que mantém `pilotSelection`), botões/abas dentro de contêineres de galeria/cena/planta emitem `mnt_section_click` (`section_target` `gallery` ou `floorplans`, `placement` `content`, `component_type` `gallery|floorplan|siteplan`). Emite só quando a seleção muda (ou setas prev/next); respeita consentimento de analytics; exclui forms, `[data-form-intent]`, `[data-interest]`, FAQ, nav/header, calculadoras, WhatsApp/contato.
2. FAQ: seletor ampliado para `[class*="faq"] summary,[id*="faq"] summary`.
3. `href="#contato"` tratado como CTA de formulário (mesmo caminho de `#formulario`); `.rio-hero` reconhecido como `hero`.
Nenhum enum novo (paridade com `docs/measurement/MNT_SECTION_CLICK_REGISTRY_V1.json` preservada); nenhum dado pessoal; `consent-v3.js` e `runtime*.js` intocados.

## 4. Testes
- `qa/cro/fasttrack/selectors.mjs` (novo, no CI): 19 casos PASS com o candidato. **Mutation:** com o `measurement-core.js` de `main`, 11 falham.
- `qa/cro/fasttrack/funnel.mjs`: 143 PASS / 6 gaps conhecidos / 0 FAIL. `validate-global-measurement`, `validate-measurement-region-rj`, `validate-m5-07-lead-semantics`, `test-consent-v3` e mais 5 validadores: exit 0. `validate-resf-html-regression` e `validate-resf-v2-postal-address-contract` falham igual em `main` (dependem de ref git do ambiente local), não são regressão.

## 5. Investigação: `mnt_form_submit_attempt` ausente nas homes SP/RJ
- `REPRODUCED`: nas duas homes, o evento chega ao dataLayer **uma vez** tanto por clique quanto por Enter (envio implícito) — `selectors.mjs` FT-23.h (4 casos).
- Logo a ausência nos HARs **não é falha de emissão no dataLayer**. Hipótese não provada (`NOT_VERIFIED`): o hit do GA4 disparado imediatamente antes do POST/redirecionamento para `/obrigado/` é perdido no descarregamento da página (ou agrupado). Confirmar exige GA4 DebugView/BigQuery ou HAR com "preservar log"; não alterei o transporte nem o runtime.
- Decisão G2 (semântica da tentativa: dispara antes da validação) permanece aberta e é do Wagner/ChatGPT.

## 6. Lacunas declaradas
- Páginas sem scripts de medição: `capiitolo-piero-lissoni` e `dsg-itaim` não carregam `measurement-core.js` (apenas consent-v3); o WhatsApp do mapa nelas emite via `mnt-map-*` próprio, mas galeria/plantas/FAQ ficam fora até receberem o core (HTML = área do Codex).
- Âncoras "Plantas" do topo, links "Ampliar" e "Créditos e licenças" não emitem (decisão de produto: não são seleção de conteúdo).
- GA4: nenhum destes eventos tem prova de chegada; as dimensões `component_type`/`selected_area_m2` dependem do mapeamento já existente na tag de `mnt_section_click` (**NOT_VERIFIED** para estas combinações novas).
- `selected_area_m2` depende do rótulo visível; rótulos sem "NN m²" emitem `null`.

## 7. Rollback
Reverter o commit de merge do PR (um único arquivo de runtime compartilhado: `measurement-core.js`; o teste e o workflow saem junto).
