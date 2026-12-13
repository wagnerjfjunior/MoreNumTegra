# MNT — Estado da mensuração (GTM / GA4 / formulários) — 13/12/2026

Documento de **estado e parâmetros** para qualquer IA ou pessoa que assuma a frente de mensuração sem ter visto as conversas. Fonte primária de estado continua sendo o `main` e `docs/NEXT_SAFE_ACTION.md`; este arquivo **não** define próxima ação nem substitui o bootstrap. Onde algo não foi verificado, está escrito "não verificado".

Escopo: site MoreNumTegra (www.moretegra.com.br). JDP (Jardim das Perdizes) tem stack própria e está descrita só como referência (seção 8).

## 1. Identificadores

| Item | Valor |
|---|---|
| GTM container MNT | `GTM-PGCR4R47` |
| GA4 MNT | `G-57M2XR0CY2` |
| Clarity MNT | `yyop6wf72m` |
| Green/GDigital (endpoint) | `POST https://back.gdigital.com.br/form/register` (multipart: `tenant_id`, `form_id`, `title`, `nome`, `email`, `telefone`, `texto-livre`) |
| Form SP | `form_id` 46 |
| Form RJ | `form_id` 47 |
| Form JDP | `form_id` 48 (stack própria, ver seção 8) |

Padronização exigida pelo Wagner: os 3 formulários (SP, RJ, JDP) devem seguir o mesmo contrato de eventos e parâmetros.

## 2. Versões GTM (publicadas pelo Wagner; IA nunca publica)

| Versão | Data | Mudança | Evidência |
|---|---|---|---|
| v16 | 12/12/2026 | base Consent V3 / MNT V16 | `handoffs/CURRENT.md` (seção 12/12) |
| v17 | 13/12/2026 ~10:02 | tag **51** (GA4 – Event – `generate_lead`): adicionado parâmetro `contact_channel` | print do painel de versões enviado por Wagner |
| v18 | 13/12/2026 ~10:18 | tag **50** (GA4 – Event – `mnt_form_submit_attempt`): adicionado parâmetro `contact_channel` | print do painel de versões enviado por Wagner |

Rollback: versão anterior no painel do GTM (v17 → v16, v18 → v17). Antes de editar de novo: "Update Workspace". Tag 49: não verificada nesta frente.
A tag 50 já mapeava `project_name` e `offer_name` antes da v18.

## 3. Eventos do funil MNT (contrato em `docs/cro/MNT_FUNNEL_EVENT_CONTRACT_V1.json`)

| Evento dataLayer | Quando | Observação |
|---|---|---|
| `mnt_page_view` | carga de página | |
| `mnt_intent` | clique de intenção (WhatsApp, visita, condições, negociar) | exige `intent_type` |
| `mnt_form_start` | primeiro foco/uso do formulário | |
| `mnt_form_submit_attempt` | clique em enviar | dispara **a cada clique**, mesmo se a validação bloquear (lacuna G2, ver seção 7) |
| `mnt_lead_success` → GA4 `generate_lead` | **só** em `/obrigado/` com marcador válido | marcador de uso único `mnt.lead.pending.v2` (sessionStorage, TTL 10 min), gravado só após resposta confirmada da Green |
| `mnt_lead_unconfirmed` | Green respondeu 200 sem `lead.id` (PR #704, ainda não mergeado) | diagnóstico, sem PII, só com consentimento de analytics; **não há tag/trigger no GTM ainda** |

Sem consentimento de analytics: GTM não carrega (fail-closed, Consent V3).

## 4. Parâmetros e dimensões GA4

Seis dimensões P0 de escopo de evento, todas cadastradas no GA4 em 09/12/2026 (`docs/cro/RESF_GA4_P0_DIMENSIONS.json`): `placement`, `intent_type`, `contact_channel`, `project_name`, `offer_name`, `funnel_stage`.
Além delas: `component_type`, cadastrada em 10/12/2026 para `mnt_section_click` (não faz parte desta frente).

Valor para "não se aplica": `not_applicable` (ex.: home não tem projeto/oferta).
`contact_channel` ∈ {`form`, `whatsapp`, ...}; nos formulários é sempre `form`.
`reason` (em `mnt_lead_unconfirmed`) **não** é dimensão registrada no GA4.

## 5. PRs desta frente (repositório MoreNumTegra)

| PR | Estado | O que faz |
|---|---|---|
| #700 (Codex) | mergeado | `measurement-form.js` — não alterar sem PR própria |
| #701 | mergeado | harness hermético `qa/cro/fasttrack/` (FT-01..FT-24), contrato JSON, auditoria `FAST_TRACK_MEASUREMENT_AUDIT_2026-12-13.md`, workflow `cro-fasttrack-measurement.yml` |
| #702 | mergeado | `src-greenn/preview/thank-you-measurement.js`: `generate_lead` passa a levar `contact_channel:"form"`, `project_name:"not_applicable"`, `offer_name:"not_applicable"` (defaults antes do `...leadContext`) |
| #703 (Codex) | mergeado | filtros de zona (home) |
| #704 | aberto (CI verde, aguarda ordem de merge do Wagner) | só confirma lead com `lead.id` na resposta da Green; ver seção 6 |

Fora do MoreNumTegra: fecha.ai PR #363 (rascunho, **não mergear**) — núcleo omnichannel proposto (`supabase/proposed/omnichannel-core-v1/`, schema `omni`, 40 testes locais PASS). Não tem relação com os 3 formulários; pendências: ponte de tenant com `my_empresa_id()`, retenção LGPD, teste em Supabase real.

## 6. Contrato da resposta da Green (G1)

Observado nos HARs reais do Wagner (leads de teste): sucesso = **HTTP 200** + corpo JSON `{"lead":{"id":<n>,"status":"active","origin":"Cadastro formulario",...},"query_params":...}`.
**Formato de falha: desconhecido** (nunca observado). Por isso a regra é conservadora.

Regra do PR #704 (`runtime.js` Form46 SP, 63 páginas; `runtime-resf-phone-v1.js`, 28 páginas, cobre RJ/RESF):
- 200 + `lead.id` → grava marcador → `/obrigado/` → `generate_lead`.
- 200 sem `lead.id` (erro, não-JSON, vazio) → cliente **segue** para `/obrigado/` sem ser bloqueado, **sem** marcador e **sem** `generate_lead`; empurra `mnt_lead_unconfirmed` (`funnel_stage:"intent"`, `form_provider:"green"`, `form_id`, `reason:"missing_lead_id"`).
- Rollback do #704: `git revert` do commit.
- Merge dispara deploy de produção (JS compartilhado por 91 páginas).

## 7. Lacunas conhecidas (não corrigidas)

- **G2**: `mnt_form_submit_attempt` dispara por clique mesmo quando a validação bloqueia; o teste YPY mostrou 4 attempts, 1 POST, 1 lead.
- Nos HARs das homes SP/RJ o evento attempt não apareceu (causa não verificada); apareceu na página de projeto (YPY).
- Gatilho GTM para `mnt_lead_unconfirmed` inexistente.
- Recepção real pelos fornecedores (GA4/Clarity) pós-produção não certificada nesta frente; PII (nome/e-mail/telefone) não foi encontrada em requisições Google/Clarity nos HARs analisados.

## 8. JDP (referência; território do Codex)

Repo `wagnerjfjunior/MoreJardimdasPerdizes`. GTM `GTM-PZF2JG2P`, GA4 `G-1LRQ3740HB`, eventos `jdp_*`, `form_id` 48, `form_provider:"greenn"` (MNT usa `"green"`). Diferenças de nomenclatura frente ao MNT existem e estão **registradas, não alteradas**. Não verificado: se o Form48 devolve `lead.id` no mesmo formato.

## 9. Leads de teste na Green (limpeza é decisão do Wagner)

IDs 3030 (teste-lead-ypy), 3032 (teste-claude-rio), 3033 (teste-jdp). Nenhum lead real foi criado por IA. Exclusão não autorizada a IA.

## 10. QA reproduzível

- Harness: `node qa/cro/fasttrack/funnel.mjs` (relatório com `FT_REPORT=<arquivo>`). Estado no #704: 164 PASS / 5 gaps conhecidos / 0 FAIL.
- Validadores usados: `validate-m5-07-lead-semantics`, `test-vercel-thank-you-consent`, `test-thank-you-lead-guard`, `test-consent-v3`, `validate-measurement-region-rj`.
- Falhas pré-existentes no `main` (sem relação): `validate-commercial-channels-rj-sp` em kronos-by-tegra e riio-by-piero-lissoni.

## 11. Limites vigentes

Sem lead real, campanha, gasto, alteração de CRM/Maps; nenhum validador editado para ficar verde (o mock da Green no smoke m5-07 foi alinhado ao formato real observado, com `lead.id`); `consent-v3.js` e sua query `?v=` intocados; mudança só por branch + PR; merge/deploy/publicação GTM só com ordem explícita do Wagner.
