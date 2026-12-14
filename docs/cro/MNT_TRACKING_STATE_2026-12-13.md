# MNT — Estado da mensuração (GTM / GA4 / formulários) — 13/12/2026

Documento de **estado e parâmetros** para qualquer IA ou pessoa que assuma a frente sem ter visto as conversas. O estado autoritativo é o `main` e `docs/NEXT_SAFE_ACTION.md`; este arquivo **não** define próxima ação, não concede autorização e não encerra S04-B/PAID_READY. Cada fato traz sua **classe de evidência**; o que não foi provado está como `NOT_VERIFIED`.

Classes: `MAIN_OBSERVED` (lido no GitHub), `PROD_OBSERVED` (lido do site em produção), `CI_OBSERVED`, `REPRODUCED` (rodado por Claude), `SCREENSHOT_OBSERVED` (captura enviada pelo Wagner nesta sessão; **não** anexada ao repo público), `EXPORT_OBSERVED` (JSON do GTM lido por programa; **não** anexado), `HAR_OBSERVED` (HAR do Wagner; só estrutura, sem PII), `USER_REPORTED`, `NOT_VERIFIED`.

## 1. Estado verificado em 13/12/2026

| Item | Estado | Classe |
|---|---|---|
| `main` | `8d803f1ee3e0a8a713b4535803d0042ba87fa123` (#703) | MAIN_OBSERVED |
| Produção Vercel | deployment do SHA `8d803f1`, status `success`, criado 2026-12-13 13:17:48 UTC | MAIN_OBSERVED (API de deployments do GitHub) |
| Runtime em produção (`runtime.js`) | **ainda** `if (!response.ok) throw ...` seguido de marcador/redirect: qualquer 2xx vira "lead". Não contém `readAck` | PROD_OBSERVED |
| PRs #700 (Codex), #701, #702, #703 (Codex) | mergeados e em produção | MAIN_OBSERVED |
| #704 (**INTEGRADO e em produção** em 13/12/2026 ~21h) | `main` `7894a4eb99416ce82f9d597f29d420beea06139e`; head de correção `ea0d764` (fallback WhatsApp regional SP/RJ) com CI 12/12 e revisão independente aprovada (#704 comentário 7683495585); deploy Vercel `dpl_4tQ9TKX2XTsHSb8MCjFMeC2yEGZe` READY; CI pós-merge 5/5 (registro ChatGPT, #706). Runtimes em produção byte-idênticos ao `main` (curl, 13/12 noite). Rollback: `dpl_19Z6jjZhb3NwSoqKHhm8jJGFUMRw` | PROD_OBSERVED (arquivos) / CI_OBSERVED |
| JDP #28 (MoreJardimDasPerdizes, repositório privado) | **MERGED/publicado pelo Wagner** (13/12/2026); `main` do JDP `e7701d9620890a07f4216cadd619fbcc39d2e28d`. Antes do merge: head `2b1edf6`, APPROVED por revisão independente do Claude (77 unit + 172 E2E reproduzidos). QA ponta a ponta de `contact_channel=form` pós-deploy: `NOT_VERIFIED` | REPRODUCED (revisão) / USER_REPORTED (merge/publicação, handoff #706) |
| #705 (este documento, docs-only) e #707 (cobertura CRO, rascunho) | candidatos não integrados; #705 só documentação, #707 altera `measurement-core.js`, QA e docs (ver §15) | CI_OBSERVED |
| GTM MNT `GTM-PGCR4R47` | **V19** publicada 13/12 12:32 (painel); delta exibido: `GA4 - Event - mnt_form_start`, `contact_channel → {{DLV - contact_channel}}`, destino `G-57M2XR0CY2`; rollback V18 | SCREENSHOT_OBSERVED |
| GTM JDP `GTM-PZF2JG2P` | **V9 Live** (inclui `offer_name` na tag 47; V8 tinha 3 tags com `contact_channel`); rollback **V8**. Atualização do handoff #706 (13/12); o estado anterior deste documento tratava a V9 como apenas exportada | USER_REPORTED (handoff #706) / EXPORT_OBSERVED |
| Paridade MNT V19 × JDP V9 | 8/8 eventos GA4, 90/90 mapeamentos equivalentes após normalizar namespaces; 24 DLV; `contact_channel` e `offer_name` mapeados nos eventos de formulário | EXPORT_OBSERVED (relato do ChatGPT; Claude não leu os JSON) |
| Dimensões personalizadas GA4 (escopo de evento) | **7/7 cadastradas nas duas propriedades**: MNT `G-57M2XR0CY2` e JDP `G-1LRQ3740HB` (`placement`, `intent_type`, `contact_channel`, `project_name`, `offer_name`, `funnel_stage`, `component_type`) | SCREENSHOT_OBSERVED / USER_REPORTED (handoff #706) |
| Explorações CRO-06 (MNT) | **6 explorações / 24 abas**; 3 segmentos: todos os usuários; S01 (fontes de teste, regex `^(tagassistant\.google\.com / referral|localhost:8081 / referral|qa / test)$`); S02 (complemento). Dados processados e leitura: `NOT_VERIFIED` | USER_REPORTED (handoff #706) |
| Transporte/recebimento GA4 após V19/V9 | **NOT_VERIFIED** (configuração ≠ transporte) | NOT_VERIFIED |

Exports (apenas identificação, arquivos não anexados): MNT `GTM-PGCR4R47_v8.json` (versão interna 19) SHA256 `1ce12312…6648`; JDP V8 SHA256 `f670132f…92cf`; JDP V9 SHA256 `d2b2b4ca…5ce`. Equivalência de **mapeamentos** não é equivalência **semântica** dos emissores.

### Histórico de versões do GTM MNT
| Versão | Data | Mudança | Classe |
|---|---|---|---|
| V16 | 12/12/2026 | base Consent V3 | MAIN_OBSERVED (`handoffs/CURRENT.md`) |
| V17 | 13/12/2026 ~10:02 | tag 51 (`generate_lead`): + `contact_channel` | SCREENSHOT_OBSERVED por Claude + USER_REPORTED |
| V18 | 13/12/2026 ~10:18 | tag 50 (`mnt_form_submit_attempt`): + `contact_channel` | SCREENSHOT_OBSERVED por Claude + USER_REPORTED |
| V19 | 13/12/2026 12:32 | `mnt_form_start`: + `contact_channel` | SCREENSHOT_OBSERVED (ChatGPT) |

Rollback: versão imediatamente anterior no painel (V19→V18→V17→V16). JDP: V9→V8. Antes de editar o GTM de novo: "Update Workspace". Tag 49: `NOT_VERIFIED`. Publicação de GTM é sempre do Wagner.

## 2. Consentimento (Consent V3) — o que o código faz de fato

Em `src-greenn/preview/consent-v3.js` (`apply()`, ~linha 101): `if (p && (p.analytics || p.marketing)) loadGTM();` — o **GTM é carregado com analytics OU marketing**. Isso **não** significa coleta GA4: com "só marketing" o GTM carrega, mas as tags GA4 exigem `analytics_storage` concedido (9 tags GA em cada container exigem, EXPORT_OBSERVED). Separar sempre três coisas: (1) **carregamento** do GTM, (2) **emissão de eventos** `mnt_*` no dataLayer (`MNTConsent.allowed("analytics")`), (3) **transporte** GA4 (depende das tags/consent mode). Clarity: parcial só com analytics (`loadClarityPartial`). Nenhuma mudança de runtime neste documento. Os formulários funcionam independentemente do consentimento.

## 3. Identificadores

GTM `GTM-PGCR4R47`; GA4 `G-57M2XR0CY2`; Clarity `yyop6wf72m`; Green: `POST https://back.gdigital.com.br/form/register` (multipart `tenant_id`, `form_id`, `title`, `nome`, `email`, `telefone`, `texto-livre`). Forms: SP=46, RJ=47, JDP=48. Os três devem seguir o mesmo contrato.

## 4. Eventos MNT (contrato em `docs/cro/MNT_FUNNEL_EVENT_CONTRACT_V1.json`)

| Evento dataLayer | Quando | Emissor |
|---|---|---|
| `mnt_page_view` | carga | measurement-core |
| `mnt_intent` | clique de intenção | measurement-core |
| `mnt_form_start` | primeiro uso do formulário | measurement-form (#700, Codex) |
| `mnt_form_submit_attempt` | **clique** no botão de envio (`[data-moretegra-form-submit]`), antes da validação | measurement-form (#700, Codex) |
| `mnt_lead_success` → GA4 `generate_lead` | só em `/obrigado/` com marcador `mnt.lead.pending.v2` (uso único, TTL 10 min) | thank-you-measurement (#702) |
| `mnt_lead_unconfirmed` | **só no candidato #704** | runtime (candidato) |

`page_view` é nome de **destino GA4**; o evento de origem é `mnt_page_view`. **Nomenclatura:** o evento de destino no GA4 é `generate_lead` (não "gerar_lead"); o evento de origem no dataLayer é `mnt_lead_success`. `contact_channel:"form"` é emitido em início/tentativa por #700 e no sucesso por #702.

## 5. Dimensões e parâmetros GA4

**Sete** dimensões de escopo de evento: seis P0 cadastradas em 09/12/2026 (`placement`, `intent_type`, `contact_channel`, `project_name`, `offer_name`, `funnel_stage`; ver `RESF_GA4_P0_DIMENSIONS.json`) + `component_type` (10/12/2026, para `mnt_section_click`). Parâmetros como `section_target` e `selected_area_m2` **não** são essas dimensões. `reason` (do candidato) não é dimensão. Valor "não se aplica": `not_applicable`.

## 6. Produção × candidato (Green)

- **Produção hoje (PROD_OBSERVED):** qualquer HTTP 2xx (`response.ok`) grava o marcador e redireciona para `/obrigado/`. Compatibilidade com o marcador V1 (`mnt.lead.pending.v1`) mantida.
- **#704 (em produção desde 13/12/2026):** só confirma com o ACK completo observado em HAR real (4 respostas: Form46, Form47 ×2, Form48 — mesmo formato): HTTP 200, `lead.id` inteiro seguro > 0, `register_form` igual ao form enviado, `status:"active"`, `origin:"Cadastro formulario"`, eco de nome/e-mail/telefone. Sem ACK válido: sem redirect, sem "Solicitação recebida", sem marcador/`generate_lead`, dados mantidos, sem reenvio, WhatsApp sem PII, evento `mnt_lead_unconfirmed` (enum fechado, sem PII). Formato de **falha** da Green: `NOT_VERIFIED` (nunca observado).
- **Rollback do #704:** `git revert` do commit do #704 no `main` (`7894a4e`) ou promover o deployment de rollback `dpl_19Z6jjZhb3NwSoqKHhm8jJGFUMRw`; ordem do Wagner necessária.
- **Homologação comercial pós-deploy: PENDENTE (reconciliação passiva do próximo lead legítimo).** O ACK real da Greenn (lead 3037, Form46, status active, origem "Cadastro formulario", 100% de correspondência de nome/e-mail/telefone) foi observado em HAR de 19h24–19h40, **antes** do deploy das 21h23 (análise do ChatGPT, #706 comentário 7683732550): valida o contrato com a lógica do `readAck()` por comparação, **não** a execução do novo runtime. Wagner decidiu não repetir cadastros manuais.
- **Lacuna conhecida do #704 (igual à main anterior):** Consent V3 recarrega a página ao revogar durante um envio pendente, cancelando a continuação do fetch; documentada como `R.gap` em `qa/cro/fasttrack/funnel.mjs`. Consent V3 não foi alterado.
- **Referência Form48 (JDP):** ACK documentado e validado no repositório privado do JDP — issue #5, comentários `7653197429` (HAR pós-publicação: HTTP 200, `lead.id` positivo, `register_form` 48, status/origin, identidade normalizada) e `7653273117` (CRM e GA4 realtime PASS); implementação em `src/runtime/lead-form48-adapter.js:51-64`. Usado como **referência**, não como prova para 46/47: o contrato de 46/47 foi verificado separadamente nos HARs.

## 7. Lacunas conhecidas

- **`mnt_form_submit_attempt` dispara por clique no botão**, não por submissão válida: contam cliques que a validação bloqueia (YPY: 4 attempts, 1 POST). Não dispara em envio por tecla Enter, pois o listener é de `click` (hipótese a verificar, ver slice de cobertura).
- Pós-V19, em um envio válido da home SP (HAR com Tag Assistant) o attempt foi entregue 13 ms antes do POST; não prova que o problema anterior sumiu (modo depuração pode mudar o timing). Antes: attempt não apareceu nos HARs das homes SP/RJ nem nos envios válidos do YPY; apareceu nos cliques inválidos. Padrão em amostra pequena; causa **`NOT_VERIFIED`**. A réplica local do container V18 mostra que o hit de um envio válido só sai no descarregamento (agrupamento do GA4) mas não reproduziu a perda. Diagnóstico completo e procedimento de homologação: `docs/cro/FORM_EVENT_DIAGNOSIS_2026-12-13.md` (#707).
- **QA-01** (`contact_channel` ausente no `mnt_form_start`, 0/3 em 13/12): o dataLayer sempre o emite; os HARs são do container **V18**, cuja tag 49 não mapeava o parâmetro. V19 corrige a configuração; **HAR_OBSERVED pós-V19** (13/12 ~22:25 UTC, `gtm.js` v19, home SP/Form46, com Tag Assistant): `mnt_form_start` com `ep.contact_channel=form` → QA-01 fechado para MNT/home SP (Rio e projetos não repetidos). Dados anteriores à V19 não têm o parâmetro. Segundo HAR pós-V19 (home SP, empreendimento Château Jardin escolhido pelo card): `mnt_intent` (`project_interest`, `request_project_conditions`), `mnt_form_start`, `mnt_form_submit_attempt` e `generate_lead` com `project_name=offer_name=Château Jardin` e `contact_channel=form` → QA-08 não reproduzido pós-V19 nesse fluxo. HARs adicionais **sem Tag Assistant** (13/12 ~22:36–22:40 UTC, v19): página Kronos by Tegra e home do Rio (Form47) — `mnt_form_start`, `mnt_form_submit_attempt` e `generate_lead` com `contact_channel=form` e `project_name=offer_name` = `Kronos by Tegra` / `not_applicable`. QA-01 e QA-08 ficam **fechados** para SP home, SP com projeto, Form47 projeto e Form47 home (HAR_OBSERVED, 1 envio por cenário); páginas de projeto restantes e JDP não repetidos. Attempt de envio válido entregue nos 4 envios pós-V19; causa da ausência anterior segue `NOT_VERIFIED`.
- **QA-08** (`project_name` ausente em parte dos attempts): o dataLayer sempre o carrega (`not_applicable` sem seleção); a tag 50 histórica (export de 10/11) não o mapeava; a V18 live o mapeia. Data exata da mudança: `NOT_VERIFIED`.
- **JDP também registrou lacuna de attempt:** HAR pós-publicação (issue #5, comentário `7653197429`) mostra POST Form48 sem `submit_attempt` observado; o próprio recibo trata navegação rápida/batching como hipótese, **sem causa provada**.
- Sem tag/gatilho GTM para `mnt_lead_unconfirmed` (o `mnt_lead_unconfirmed` já está em produção via #704).
- Recepção GA4/Clarity pós V19/V9 e processamento dos dados nas dimensões/explorações: `NOT_VERIFIED`.
- Semântica do `mnt_form_submit_attempt` (G2): **decidida pelo Wagner em 13/12 (opção A)** — mantida como tentativa de envio antes da validação, sem equipar a POST/lead; alternativas B–E não implementadas. Nenhum evento/parâmetro novo sem aprovação. Decisões e sequência de integração: `docs/cro/DECISOES_E_SEQUENCIA_INTEGRACAO_2026-12-13.md`. V18 permanece como risco residual (sem reabrir GTM).

## 8. JDP (referência; território do Codex)

Repo privado `wagnerjfjunior/MoreJardimdasPerdizes`: GTM `GTM-PZF2JG2P`, GA4 `G-1LRQ3740HB`, eventos `jdp_*`, `form_id` 48, `form_provider:"greenn"` (MNT usa `"green"`). Divergências de nomenclatura registradas, não alteradas. #28 foi integrado e publicado em 13/12 (`main` `e7701d9`); a verificação ponta a ponta de `contact_channel=form` (dataLayer → GTM V9 → hit GA4) segue `NOT_VERIFIED`. Contagem de variáveis (24 DLV + 5 builtin = 29) reconciliada pelo ChatGPT.

## 9. Registros de teste

Três cadastros de teste existem na Green (SP, RJ, JDP). **Identificadores e rótulos não são publicados neste repositório público**; ficam em referência privada sanitizada com o Wagner. Limpeza é decisão dele. Nenhum lead real foi criado por IA. Este documento não afirma remoção retroativa de dados do histórico git de branches anteriores.

## 10. Omnichannel

fecha.ai PR #363 (rascunho, não mergear) é **evidência relatada pelo Claude** sobre `supabase/proposed/omnichannel-core-v1/`; não foi consultada nesta slice por outro agente e está **fora desta slice**.

## 11. QA reproduzível

`node qa/cro/fasttrack/funnel.mjs` (`FT_REPORT=<arquivo>`); validadores: `validate-m5-07-lead-semantics`, `test-vercel-thank-you-consent`, `test-thank-you-lead-guard`, `test-consent-v3`, `validate-measurement-region-rj`, `validate-resf-phone-g01-payload`. Falhas preexistentes no `main` sem relação: `validate-commercial-channels-rj-sp` (kronos, riio), `validate-home-consent-desktop-width`, `validate-mercado-editorial-20261028`.

## 12. Limites vigentes

Sem lead real, campanha, gasto, alteração de CRM/Maps/Supabase; nenhuma alteração de GTM/GA4 por IA; nenhum merge/deploy por Claude; `consent-v3.js` e `?v=` intocados; mudança só por branch + PR. Este documento é informativo.

## 13. Backlog de QA e dados (QA-01 a QA-08)

| ID | Tema | Estado |
|---|---|---|
| QA-01 | `contact_channel` ausente no `mnt_form_start` | **fechado** (HAR_OBSERVED pós-V19) em SP home, SP+projeto, Form47 projeto e Form47 home; causa na V18 era o mapeamento da tag 49; demais projetos/JDP não repetidos |
| QA-02 | landing page "(not set)" | aberto |
| QA-03 | ACK/CRM (confirmação do cadastro) | #704 em produção; homologação comercial pendente (reconciliação passiva do próximo lead legítimo) |
| QA-04 | agregação dos relatórios | aberto |
| QA-05 | repetição de eventos | aberto; harness não observa duplicação (FD-04 e funil) |
| QA-06 | resíduo técnico | aberto |
| QA-07 | cobertura universal de eventos de intenção | em andamento no #707 (ver §15) |
| QA-08 | `project_name` ausente em attempt/contrato | **não reproduzido pós-V19** nos mesmos 4 cenários; causa histórica = mapeamento antigo da tag 50 (§7); contrato mantém `not_applicable` |
Fonte: handoff #706 (comentário `7680628933`); estados acima são os do handoff, não verificados novamente nos painéis do GA4.

## 14. Produção × candidatos (resumo)
**Produção:** `main` `7894a4e` (inclui #704), GTM MNT V19, GTM JDP V9, JDP `main` `e7701d9`. **Candidatos (nada integrado):** #705 (este documento), #707 (cobertura CRO, head `3f2bba3` sobre `7894a4e`, CI 8/8, aguarda revisão independente do ChatGPT), #708 (DSG Itaim: botão do mapa coberto por overlay, CSS `position:relative;z-index:2` + teste `map-click.mjs`; rascunho). Qualquer item dos candidatos só vale em produção após merge/deploy ordenados pelo Wagner.

## 15. Cobertura CRO (#707)
Matriz: `docs/cro/CRO_COVERAGE_MATRIX_2026-12-13.md`; diagnóstico dos formulários e avaliação do G2: `docs/cro/FORM_EVENT_DIAGNOSIS_2026-12-13.md`. Gates do #707: `selectors.mjs`, `funnel.mjs`, `form-diagnostic.mjs` e validadores globais de mensuração. A integração local combinada #704+#707 (sem merge remoto) está registrada nos comentários do #706/#707.

## 16. Evidência, limitações e rollback
- Classes de evidência preservadas por linha; nada neste documento promove `NOT_VERIFIED` a fato.
- Limitações: HARs e containers do GTM **não** são versionados (contêm dados de navegação); transporte GA4, DebugView e dados processados não foram verificados por IA.
- Rollback: GTM MNT V19→V18; GTM JDP V9→V8; runtime por `git revert` do commit de merge efetivo no `main`. Este documento é só informativo e não requer rollback.
- Gates não concedidos: PAID_READY/RESF, merge/deploy/publicação GTM, alteração administrativa GA4, CRM, Supabase, FECH.AI, campanhas e gasto.

## Histórico deste documento
- 13/12/2026 (manhã): estado inicial (V19/V9 exportada, #704 candidato).
- 13/12/2026 (18h+): incorporado o handoff #706 — JDP #28 integrado, JDP V9 Live, 7/7 dimensões nas duas propriedades, CRO-06 (6 explorações/24 abas/3 segmentos), backlog QA-01..08, diagnóstico QA-01/QA-08 e nomenclatura `generate_lead`. As linhas anteriores foram corrigidas no lugar, não apagadas do histórico do git.
- 13/12/2026 (noite): consolidação com o estado efetivamente publicado — #704 integrado (`7894a4e`) e em produção, runtimes verificados por curl, homologação do ACK pendente (passiva), #707 atualizada sobre a nova main, #708 aberto (DSG Itaim). Google Ads/ADS-02 fora do escopo do Claude (ChatGPT + Adspirer). Nada neste registro autoriza merge, deploy, campanha ou gasto.
