# CRO Fast Track — matriz de cobertura de medição (TASK 04) — 2026-12-13

Base: `main` @ `8d803f1`. Candidato: branch `claude/cro-coverage-20261213`. Evidência: `qa/cro/coverage/audit.mjs` (Playwright hermético, 37 rotas: home, /rio-de-janeiro/ e 35 empreendimentos; Green e GA4 mockados; nenhum lead real) e `qa/cro/fasttrack/selectors.mjs` (20 casos).
Classes de evidência: `REPRODUCED` (harness local), `NOT_VERIFIED` (não provado). Nada aqui prova entrega ao GA4: isso exige homologação de transporte.

## 1. Metodologia da auditoria (e suas limitações)
- Classifica componentes clicáveis por DOM (faq, whatsapp, filter, project_interest, form_cta, aerial, siteplan, floorplan_area, gallery, map, nav_internal), clica **até 8 por classe e página** (amostragem: `CAP = 8`) e registra os eventos `mnt_*` do dataLayer.
- Componente sem evento é **rechecado em página recarregada** (cliques sequenciais mudam o estado da página).
- Cada componente clicado cai em **um** destes cinco baldes (`outcome()` em `audit.mjs`):
  - `EMITTED`: emitiu evento `mnt_*`.
  - `ACTIVE_NOOP`: controle **já ativo** (aria-selected/pressed/current ou classe active); não emite por desenho (a seleção não mudou; mesma semântica do piloto Nova Vivere).
  - `AUXILIARY`: âncora/link auxiliar sem semântica de conteúdo (links "Ampliar"/arquivos, links externos, navegação interna do topo da própria página, créditos/legal/rodapé, portais na mesma aba).
  - `FAILURE`: interação que **deveria** emitir e não emitiu (falha efetiva de emissão).
  - `NOT_CLICKED`: não clicado (acima do limite de amostragem, ou erro/timeout do clique do auditor). **Não** conta como cobertura nem como falha.
- Limitações: heurística de DOM; amostragem limitada a 8 por classe/página; o auditor não envia nada ao GA4.
- **Semântica (correção):** `EMITTED` significa **clique classificado** (o handler empurrou um `mnt_*`), **não** prova de mudança efetiva de estado, nem de que um usuário real conseguiria clicar. A auditoria usa `click({force:true})` (exploratória; preserva os números históricos), e `force` pode atravessar um elemento que cobre o controle (foi o caso do DSG). Por isso a auditoria registra, em separado, `covered` (um clique natural alcançaria o elemento?) e `stateChanged` (o DOM da seção mudou?) — ver §2-B. Prova de clicabilidade natural e de estado vem dos testes com clique sem `force` (`selectors.mjs` FT-23/FT-24, `map-click.mjs`).
- **Os 305 `NOT_CLICKED` NÃO são cobertura nem aprovação**: permanecem como lacuna de cobertura sem veredito.

## 2. Resultado da auditoria final (candidato, 37 rotas: home, /rio-de-janeiro/ e 35 empreendimentos)
Auditoria completa de 13/12/2026 (`node qa/cro/coverage/audit.mjs --out <arquivo>`; saída JSON não versionada). Contagens por classe: componentes detectados | EMITTED | ACTIVE_NOOP | AUXILIARY | FAILURE | NOT_CLICKED.
| Classe | Componentes | EMITTED | ACTIVE_NOOP | AUXILIARY | FAILURE | NOT_CLICKED |
|---|---|---|---|---|---|---|
| aerial | 5 | 5 | 0 | 0 | 0 | 0 |
| faq | 260 | 231 | 0 | 3 | 0 | 26 |
| filter | 11 | 7 | 1 | 0 | 0 | 3 |
| floorplan_area | 168 | 78 | 22 | 12 | 0 | 56 |
| form_cta | 135 | 134 | 0 | 0 | 0 | 1 |
| gallery | 303 | 206 | 29 | 3 | 0 | 65 |
| map | 9 | 9 | 0 | 0 | 0 | 0 |
| nav_internal | 301 | 182 | 0 | 0 | 0 | 119 |
| project_interest | 32 | 0 | 0 | 0 | 0 | 32 |
| siteplan | 4 | 3 | 1 | 0 | 0 | 0 |
| whatsapp | 136 | 132 | 0 | 0 | 1 | 3 |
| **Total** | **1.364** | **987** | **53** | **18** | **1** | **305** |

Leitura dos 305 `NOT_CLICKED`: 269 foram apenas **acima do limite de amostragem** (8 por classe/página); 36 tiveram **erro/timeout do clique do auditor** (30 s em cards do catálogo e links da home; botões de planta fora da área visível em 4 empreendimentos, `scrollIntoView` 1,5 s; botões "Tipo/Decorado" de `universo-tatuape-orbita`). Esses 305 ficam **sem veredito** desta auditoria (não é cobertura provada).

**Única falha efetiva:** WhatsApp "Receber localização exata" do mapa em `/empreendimentos/dsg-itaim/`. **Causa real (REPRODUCED, corrige a primeira leitura deste documento):** a página **carrega** `measurement-core.js` (via adaptador); o `.mnt-map-card` é filho direto de `section.location` e ficava coberto pelo overlay `.location:after`, então o botão **não recebia clique de usuário real** (Playwright: "section.location intercepts pointer events") e nada era emitido. A auditoria clica com `force:true`, que despachou o clique sobre o overlay. Correção candidata, isolada e já revisada como tecnicamente adequada: **#708** (`position:relative;z-index:2` no card; sem alteração de JS). Até o #708 ser integrado e publicado, a falha **continua em produção**.

**Resíduos investigados:**
- FAQ "Créditos e licenças" (`bem-moema-studios-offices`, `mozae`), rodapé legal (`ode-perdizes`), "Ampliar"/asset, links externos e âncoras "Plantas" do topo: `AUXILIARY` (não são seleção de conteúdo).
- RIIO (setas de galeria/planta, filtro): o auditor acusava falha por artefato (chave de recheck); corrigido o auditor; testes diretos em `selectors.mjs` provam emissão.
- Navegação "Bairros do Rio" (`/rio-de-janeiro/regioes/`): era furo **real** (caminho exato sem match no `internalNavigation`); corrigido (§3, item 4) e coberto por FT-23.i.
- `project_interest`: 0/32 pelo auditor por erro de clique; em sonda direta, clicar o próprio `<a data-interest>` emite `mnt_intent:project_interest:catalog_card:<projeto>`; o `funnel.mjs` cobre os cards existentes. Cobertura em massa pelo auditor: `NOT_VERIFIED`.
- Números anteriores (primeira passada: 238 galeria, 112 plantas, 234 FAQ) não são comparáveis diretamente: o auditor final detecta mais componentes (seletor de FAQ ampliado, âncoras) e separa os cinco baldes.

## 2-B. Segunda dimensão (re-execução isolada, 13/12 noite): clique natural × mudança de estado

A auditoria foi **re-executada** em uma cópia limpa do head do #707 (sem alterar a árvore durante a execução) com duas medidas novas, **separadas** do balde de emissão: `covered` (no ponto do clique, outro elemento receberia um clique natural?) e `stateChanged` (o DOM da seção mudou?). A primeira passada (§2) é preservada como registro histórico; esta é uma segunda execução (nº de componentes detectados varia levemente entre execuções: 1.369 aqui × 1.364 em §2).

Baldes (mesma definição): EMITTED 991 · ACTIVE_NOOP 53 · AUXILIARY 18 · **FAILURE 2** · NOT_CLICKED 305 (mesmos 305: **sem veredito, não são cobertura**).

**Falhas efetivas: 2, ambas o mesmo defeito de sobreposição** — "Receber localização exata" em `dsg-itaim` (#708) e o card **estático duplicado** de `capiitolo-piero-lissoni` (na primeira passada o CAPIITOLO aparecia como coberto porque o outro card, injetado pelo runtime, emite).

| Classe | EMITTED | com mudança de estado | sem mudança detectada |
|---|---|---|---|
| faq | 231 | 223 | 8 |
| gallery | 206 | 187 | 19 |
| floorplan_area | 78 | 68 | 10 |
| aerial | 5 | 5 | 0 |
| siteplan | 3 | 3 | 0 |
| filter | 7 | 4 | 3 |
| form_cta, map, nav_internal, whatsapp | 461 | 7 | 454 |

Leitura (honesta, sem promover a "aprovado"):
- Em links/CTAs/WhatsApp/mapa/navegação o clique **não muda o DOM por desenho** (abre WhatsApp, rola, navega com `preventDefault` no harness): "sem mudança de estado" é esperado e **não** é defeito.
- Nas classes de **seleção de conteúdo** (faq, gallery, floorplan, aerial, siteplan, filter), 40 de 530 emissões (8+19+10+0+0+3) **não** tiveram mudança de estado detectada. Pode ser cego da assinatura (`SIG` olha atributos aria/classes/imagens da seção) ou emissão sem mudança real. **`NOT_VERIFIED`**: é um ponto de partida para investigação, não um veredito. `selectors.mjs` FT-24.a/.c provam, em famílias representativas, que emissão **com** mudança real ocorre e que no-op não emite.
- `covered`: 37 componentes apontados, 22 só no RIIO. Isto é **possível obstrução** no ponto de clique após `scrollIntoViewIfNeeded` (ex.: cabeçalho fixo), **não** prova de inclicabilidade: os controles do RIIO são clicáveis naturalmente (FT-23.a riio, sem `force`). Confirmados como inclicáveis por clique natural: apenas o botão do DSG Itaim (`map-click.mjs`, mutação) e o card estático do CAPIITOLO (GAP). Os demais 35: `NOT_VERIFIED` (clicabilidade natural não confirmada).

## 3. Mudança de código (somente `src-greenn/preview/measurement-core.js`)
1. `genericSelection(t)`: em páginas de empreendimento (exceto o piloto Nova Vivere, que mantém `pilotSelection`), botões/abas dentro de contêineres de galeria/cena/planta emitem `mnt_section_click` (`section_target` `gallery` ou `floorplans`, `placement` `content`, `component_type` `gallery|floorplan|siteplan`). Emite só quando a seleção muda (ou setas prev/next); respeita consentimento de analytics; exclui forms, `[data-form-intent]`, `[data-interest]`, FAQ, nav/header, calculadoras, WhatsApp/contato.
2. FAQ: seletor ampliado para `[class*="faq"] summary,[id*="faq"] summary`.
3. `href="#contato"` tratado como CTA de formulário (mesmo caminho de `#formulario`); `.rio-hero` reconhecido como `hero`.
4. `internalNavigation`: o caminho exato `/rio-de-janeiro/regioes` (link do cabeçalho "Bairros do Rio", após remover a barra final) passa a emitir `section_click` `section_target=region`, `placement=header_nav`, `intent_type=navigation`; antes só o prefixo com barra era reconhecido.
Nenhum enum novo (paridade com `docs/measurement/MNT_SECTION_CLICK_REGISTRY_V1.json` preservada); nenhum dado pessoal; `consent-v3.js` e `runtime*.js` intocados.

## 4. Testes
- `qa/cro/fasttrack/selectors.mjs` (novo, no CI): **cliques naturais (sem `force`)**; 33 PASS + 1 GAP conhecido com o candidato (FT-23: RIIO, FT-23.h attempt por clique/Enter, FT-23.i "Bairros do Rio"; **FT-24**: teclado Enter/Espaço com mudança de estado comprovada, controle desabilitado, controle já ativo/no-op, ação auxiliar inerte, e o GAP FT-24.e do vídeo da home). **Mutation** com o `measurement-core.js` de `main`: 16 FAIL (12 de FT-23 + 4 de FT-24.a). **Mutation:** com o `measurement-core.js` de `main`, 11 falham nos 19 casos anteriores (o caso FT-23.i foi adicionado depois).
- `qa/cro/fasttrack/form-diagnostic.mjs` (novo, no CI): 27 verificações (payload `contact_channel`/`project_name`/`offer_name`/`form_id`/`placement`/`funnel_stage` em 5 contextos, clique × Enter, 4 entradas inválidas, duplo clique, consentimento concedido/negado/revogado, ausência de PII, `mnt_event_id` único).
- `qa/cro/fasttrack/funnel.mjs`: 143 PASS / 6 gaps conhecidos / 0 FAIL. `validate-global-measurement`, `validate-measurement-region-rj`, `validate-m5-07-lead-semantics`, `test-consent-v3` e mais 5 validadores: exit 0. `validate-resf-html-regression` e `validate-resf-v2-postal-address-contract` falham igual em `main` (dependem de ref git do ambiente local), não são regressão.

## 5. Investigação: `mnt_form_submit_attempt` ausente nas homes SP/RJ
Movida e ampliada em `docs/cro/FORM_EVENT_DIAGNOSIS_2026-12-13.md` (camadas dataLayer × GTM × transporte × GA4; QA-01; QA-08; réplica do container V18; avaliação do G2; procedimento de homologação). Resumo: o dataLayer emite 1 attempt por clique e por Enter; a causa da ausência dos hits de envios válidos nos HARs **permanece `NOT_VERIFIED`**. A decisão G2 é do Wagner (opção A recomendada).

## 6. Lacunas declaradas
- **Correção de uma afirmação anterior:** `capiitolo-piero-lissoni` e `dsg-itaim` **carregam** `measurement-core.js` via adaptador (o HTML-fonte em `experiments/` inclui o script; confirmado por execução). A causa do DSG é o overlay (§2), não a ausência do core.
- **CAPIITOLO (investigação, nada removido):** a página tem **dois** cards de mapa: um injetado por `runtime-resf-phone-v1.js` dentro de `.location-card` ("Solicitar localização", recebe clique e emite) e um **estático duplicado** do HTML-fonte ("Receber localização exata", fora do `.location-card`, coberto pelo mesmo overlay: não recebe clique natural). Registrado como GAP em `map-click.mjs`; HTML do CAPIITOLO é do Codex/ChatGPT; não alterado, nenhum elemento removido.
- **Elementos interativos que não são `<a>`/`<button>`:** o handler usa `closest("a,button")`. Varredura de home, Rio e empreendimentos: **nenhum** `role=tab` fora de button/a; o único caso real é o quadro de vídeo da home (`div[role=button]`, "Reproduzir filme da campanha"), **não medido** (GAP FT-24.e). Medi-lo exigiria evento novo (contrato), fora deste PR.
- **Sem controles `disabled` reais** nas rotas varridas (13/12/2026); FT-24.b desabilita um botão em tempo de execução para provar que o handler não classifica clique impossível.
- Âncoras "Plantas" do topo, links "Ampliar" e "Créditos e licenças" não emitem (decisão de produto: não são seleção de conteúdo).
- GA4: nenhum destes eventos tem prova de chegada; as dimensões `component_type`/`selected_area_m2` dependem do mapeamento já existente na tag de `mnt_section_click` (**NOT_VERIFIED** para estas combinações novas).
- `selected_area_m2` depende do rótulo visível; rótulos sem "NN m²" emitem `null`.

## 7. Rollback
Reverter o commit de merge do PR (um único arquivo de runtime compartilhado: `measurement-core.js`; o teste e o workflow saem junto).
