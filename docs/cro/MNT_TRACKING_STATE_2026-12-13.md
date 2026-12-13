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
| #704 (candidato, **não integrado**) | head `6e2217488934f68c10c924add8fe03a1f5428983`, CI 12/12; revisão funcional do ChatGPT (comentários 7673464423 e 7673574939) respondida neste head; aguarda revisão independente do novo head e ordem do Wagner | CI_OBSERVED |
| JDP #28 (MoreJardimDasPerdizes) | head `2b1edf6`, **APPROVED** por revisão independente do Claude (77 unit + 172 E2E reproduzidos); aguarda integração/deploy | REPRODUCED |
| GTM MNT `GTM-PGCR4R47` | **V19** publicada 13/12 12:32 (painel); delta exibido: `GA4 - Event - mnt_form_start`, `contact_channel → {{DLV - contact_channel}}`, destino `G-57M2XR0CY2`; rollback V18 | SCREENSHOT_OBSERVED |
| GTM JDP `GTM-PZF2JG2P` | **V8** Live/Latest 12:34 (3 tags com `contact_channel`); rollback V7. **V9** exportada (inclui `offer_name` na tag 47); **status Live da V9 não comprovado** | SCREENSHOT_OBSERVED / EXPORT_OBSERVED |
| Paridade MNT V19 × JDP V9 | 8/8 eventos GA4, 90/90 mapeamentos equivalentes após normalizar namespaces; 24 DLV; `contact_channel` e `offer_name` mapeados nos eventos de formulário | EXPORT_OBSERVED (relato do ChatGPT; Claude não leu os JSON) |
| Transporte/recebimento GA4 após V19/V9 | **NOT_VERIFIED** (configuração ≠ transporte) | NOT_VERIFIED |

Exports (apenas identificação, arquivos não anexados): MNT `GTM-PGCR4R47_v8.json` (versão interna 19) SHA256 `1ce12312…6648`; JDP V8 SHA256 `f670132f…92cf`; JDP V9 SHA256 `d2b2b4ca…5ce`. Equivalência de **mapeamentos** não é equivalência **semântica** dos emissores.

### Histórico de versões do GTM MNT
| Versão | Data | Mudança | Classe |
|---|---|---|---|
| V16 | 12/12/2026 | base Consent V3 | MAIN_OBSERVED (`handoffs/CURRENT.md`) |
| V17 | 13/12/2026 ~10:02 | tag 51 (`generate_lead`): + `contact_channel` | SCREENSHOT_OBSERVED por Claude + USER_REPORTED |
| V18 | 13/12/2026 ~10:18 | tag 50 (`mnt_form_submit_attempt`): + `contact_channel` | SCREENSHOT_OBSERVED por Claude + USER_REPORTED |
| V19 | 13/12/2026 12:32 | `mnt_form_start`: + `contact_channel` | SCREENSHOT_OBSERVED (ChatGPT) |

Rollback: versão imediatamente anterior no painel (V19→V18→V17→V16). Antes de editar o GTM de novo: "Update Workspace". Tag 49: `NOT_VERIFIED`. Publicação de GTM é sempre do Wagner.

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

`page_view` é nome de **destino GA4**; o evento de origem é `mnt_page_view`. `contact_channel:"form"` é emitido em início/tentativa por #700 e no sucesso por #702.

## 5. Dimensões e parâmetros GA4

**Sete** dimensões de escopo de evento: seis P0 cadastradas em 09/12/2026 (`placement`, `intent_type`, `contact_channel`, `project_name`, `offer_name`, `funnel_stage`; ver `RESF_GA4_P0_DIMENSIONS.json`) + `component_type` (10/12/2026, para `mnt_section_click`). Parâmetros como `section_target` e `selected_area_m2` **não** são essas dimensões. `reason` (do candidato) não é dimensão. Valor "não se aplica": `not_applicable`.

## 6. Produção × candidato (Green)

- **Produção hoje (PROD_OBSERVED):** qualquer HTTP 2xx (`response.ok`) grava o marcador e redireciona para `/obrigado/`. Compatibilidade com o marcador V1 (`mnt.lead.pending.v1`) mantida.
- **Candidato #704 (não integrado):** só confirma com o ACK completo observado em HAR real (4 respostas: Form46, Form47 ×2, Form48 — mesmo formato): HTTP 200, `lead.id` inteiro seguro > 0, `register_form` igual ao form enviado, `status:"active"`, `origin:"Cadastro formulario"`, eco de nome/e-mail/telefone. Sem ACK válido: sem redirect, sem "Solicitação recebida", sem marcador/`generate_lead`, dados mantidos, sem reenvio, WhatsApp sem PII, evento `mnt_lead_unconfirmed` (enum fechado, sem PII). Formato de **falha** da Green: `NOT_VERIFIED` (nunca observado).
- **Rollback do #704:** `git revert` do **commit de merge efetivo** no `main` (quando existir); não há rollback de "head antigo".
- **Referência Form48 (JDP):** ACK documentado e validado no repositório privado do JDP — issue #5, comentários `7653197429` (HAR pós-publicação: HTTP 200, `lead.id` positivo, `register_form` 48, status/origin, identidade normalizada) e `7653273117` (CRM e GA4 realtime PASS); implementação em `src/runtime/lead-form48-adapter.js:51-64`. Usado como **referência**, não como prova para 46/47: o contrato de 46/47 foi verificado separadamente nos HARs.

## 7. Lacunas conhecidas

- **`mnt_form_submit_attempt` dispara por clique no botão**, não por submissão válida: contam cliques que a validação bloqueia (YPY: 4 attempts, 1 POST). Não dispara em envio por tecla Enter, pois o listener é de `click` (hipótese a verificar, ver slice de cobertura).
- Attempt não apareceu nos HARs das homes SP/RJ; apareceu na página de projeto (YPY). Causa: `NOT_VERIFIED`.
- **JDP também registrou lacuna de attempt:** HAR pós-publicação (issue #5, comentário `7653197429`) mostra POST Form48 sem `submit_attempt` observado; o próprio recibo trata navegação rápida/batching como hipótese, **sem causa provada**.
- Sem tag/gatilho GTM para `mnt_lead_unconfirmed` (e candidato não integrado).
- Recepção GA4/Clarity pós V19/V9 e dimensões: `NOT_VERIFIED`.

## 8. JDP (referência; território do Codex)

Repo privado `wagnerjfjunior/MoreJardimdasPerdizes`: GTM `GTM-PZF2JG2P`, GA4 `G-1LRQ3740HB`, eventos `jdp_*`, `form_id` 48, `form_provider:"greenn"` (MNT usa `"green"`). Divergências de nomenclatura registradas, não alteradas. `contact_channel=form` efetivo só após deploy do #28 e QA. Contagem de variáveis (24 DLV + 5 builtin = 29) reconciliada pelo ChatGPT.

## 9. Registros de teste

Três cadastros de teste existem na Green (SP, RJ, JDP). **Identificadores e rótulos não são publicados neste repositório público**; ficam em referência privada sanitizada com o Wagner. Limpeza é decisão dele. Nenhum lead real foi criado por IA. Este documento não afirma remoção retroativa de dados do histórico git de branches anteriores.

## 10. Omnichannel

fecha.ai PR #363 (rascunho, não mergear) é **evidência relatada pelo Claude** sobre `supabase/proposed/omnichannel-core-v1/`; não foi consultada nesta slice por outro agente e está **fora desta slice**.

## 11. QA reproduzível

`node qa/cro/fasttrack/funnel.mjs` (`FT_REPORT=<arquivo>`); validadores: `validate-m5-07-lead-semantics`, `test-vercel-thank-you-consent`, `test-thank-you-lead-guard`, `test-consent-v3`, `validate-measurement-region-rj`, `validate-resf-phone-g01-payload`. Falhas preexistentes no `main` sem relação: `validate-commercial-channels-rj-sp` (kronos, riio), `validate-home-consent-desktop-width`, `validate-mercado-editorial-20261028`.

## 12. Limites vigentes

Sem lead real, campanha, gasto, alteração de CRM/Maps/Supabase; nenhuma alteração de GTM/GA4 por IA; nenhum merge/deploy por Claude; `consent-v3.js` e `?v=` intocados; mudança só por branch + PR. Este documento é informativo.
