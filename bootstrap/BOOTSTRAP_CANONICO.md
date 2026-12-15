<!-- SFJM-PONTEIRO-INICIO -->
> ## ⚠️ Leia o checkpoint executivo antes deste arquivo
> **Estado vigente:** issue [#706](https://github.com/wagnerjfjunior/MoreNumTegra/issues/706) —
> checkpoint de 15/12/2026 ([7724375863](https://github.com/wagnerjfjunior/MoreNumTegra/issues/706#issuecomment-7724375863))
> e adendo do GTM JDP ([7724626222](https://github.com/wagnerjfjunior/MoreNumTegra/issues/706#issuecomment-7724626222)).
>
> **Os cabeçalhos e seções abaixo são HISTÓRICOS.** Datas, SHAs e pendências neste arquivo podem estar
> defasados e **não** devem ser lidos como estado corrente sem reconciliar com o checkpoint acima.
>
> **Assuntos ENCERRADOS — não reabrir sem evidência concreta de regressão:** mascaramento de formulários
> pelo Clarity (`FORM_MASKING = CLOSED`, `data-clarity-mask` no código dos dois projetos, MNT PR #689 /
> `25a3e554`); Consent V3 e UPD centralizado no banner, sem checkbox nos formulários; cobertura integral
> das 137 rotas (PR #715); publicação do GTM do JDP.
<!-- SFJM-PONTEIRO-FIM -->

## 12/12/2026 — MNT GTM V16 / Consent V3, equalização administrativa JDP V7

Estado observado, não inferido: runtime main 752a907586f4b9ae8ef3f22f6fbe2925039cf35c; Vercel Production READY dpl_96o3wXfgM1WMUmt7YkW4im3VqaVc, mesmo SHA. PR #698 MERGED após revisão independente APPROVED e CI 5/5; push 2/2. GTM V16 Live confirmado no painel de versões; rollback V15. JDP V7 Live, rollback V6. Publicações efetuadas pelo Wagner. [Checkpoint detalhado](/docs/sfjm/MNT_GTM_V16_JDP_V7_CYR_HANDOFF_2026-12-12.md), [QA Preview V6](https://github.com/wagnerjfjunior/MoreNumTegra/pull/698#issuecomment-7654942779), [recibo V16](https://github.com/wagnerjfjunior/MoreNumTegra/pull/698#issuecomment-7654986769). Registros históricos abaixo não constituem estado live; ordens sobre versões anteriores superadas somente nesta frente.

Próxima ação: smoke sem lead fora do Preview de MNT V16 e JDP V7; verificar versão, consentimento e transporte (não confundir publicação com QA de rede). Triggers MNT antigos 7/10 sem referência direta de tag; divergências JDP priority e offer_name registradas, sem mudança automática. CYR import-first proposto, adaptar matriz JDP V7 + melhorias MNT V16 após resolver estado live de ProjetosCyrela; não importar export bruto, não sobrescrever container existente. Exports integrais preservados em evidência privada, não nesta main pública. Nenhum lead real, campanha, gasto, alteração Maps, CRM, promoção RESF/PAID_READY ou alteração CYR autorizados nesta PR documental. Não reabrir #697 histórica às cegas; manter contratos Forms46/47, S04-B ACK semântico aberto, Clarity UCM000007605848, Ads destination, dados processados, higiene e falhas preexistentes; CRO-06 e dashboards seguem fila. Preserve snapshots e baselines.

---

## 10/12/2026 — MNT-CRO: promoção delimitada autorizada / S04-C publicado

Main observada `3db88f6456c31e44252a3e83bfda831806ded1c2`, Vercel READY `dpl_FrMbJxDYjzNqkmRCoQrM94J3euEM`, PR #696 MERGED, CI 11/11. S04-C redireciona /obrigado/ limpo, Form46/47 e marcador preservados; Claude 64/64 Chromium, transporte interceptado sem l_/p_id; cache HTTP pós-produção e recepção dos fornecedores ainda não certificados. [Recibo #696](https://github.com/wagnerjfjunior/MoreNumTegra/pull/696#issuecomment-7591915377).

Wagner autorizou em 10/12/2026 o pacote condicionado aos testes: consolidar documentação e gates necessários à mensuração; atualizar, mesclar e publicar S01/S02; homologar e publicar exclusivamente as três alterações existentes do GTM; construir CRO-06 GA4. Sem campanhas, gasto, CRM ou integrações futuras. N1/N2: aceite delimitado para esta slice, não conclusão global nem PAID_READY. N1: preservados os registros históricos #683/#690 e plano CRO #692; JSONs derivados anteriores permanecem históricos, não fonte de estado live. N2: 6/6 P0 cadastrados, WA DebugView comprovado, inventário de transporte delimitado, S04-C em produção. S04-B, Clarity UCM000007605848, ação Ads, dados processados, higiene e nove falhas preexistentes seguem abertos. Manter Consent V3, UPD automático OFF, medição otimizada OFF, Form46 SP/47 RJ, mapa Google e pipeline Padrão4, snapshots protegidos. Não declarar conclusão RESF/SEO global.

S01 #694 2ab33374669ef015fe4a2b4af3b899facee64689 CI 7/7; S02 #695 4b25b447ffca1d84fd8d8ccb4484ba359a3e0002 CI 8/8; [Claude APPROVED integrado](https://github.com/wagnerjfjunior/MoreNumTegra/pull/692#issuecomment-7591680137), 0 regressões novas. Próxima execução: promover candidatos exatos após CI, verificar produção; Tag Assistant validar área→galeria→FAQ→navegação, sem lead real; só publicar GTM workspace14 (2 DLV e tag36 9→12) se transporte PASS; não encaminhar selected_unit; depois CRO-06. Rollback v14 GTM e revert somente S01/S02, preservando #696. [Plano](/docs/cro/MASTER_PLAN.md), [grafo](/docs/cro/TASK_GRAPH.json), [handoff](/docs/cro/AI_HANDOFF.md), [preparação](https://github.com/wagnerjfjunior/MoreNumTegra/pull/692#issuecomment-7592066400). Não mesclar PRs documentais históricas às cegas. Registros abaixo são históricos, inclusive estados e ordens superados.

---

## 03/12/2026 — Consent V3: homologação funcional delimitada / auditoria independente pendente

Recibo desta frente: [Consent V3 — evidências de produção](/docs/sfjm/MNT_CONSENT_V3_PRODUCTION_EVIDENCE_2026-12-03.md). Main observado db4d5c8ebbd43f4c27c510e22dab1f87410ad419; PR #682 MERGED, head e05e6b5a3b7df3468e349f2e6153f10c03f58d69, 24/24 CI SUCCESS; Vercel Production READY dpl_EANLaRV3iRVbfuqcug9ZWy5o95id, alias www confirmado. GTM candidato QUICK_PREVIEW; Submit NÃO autorizado. Form46 DSG e Form47 Kronos com CRM e conversão/antiduplicidade comprovados nos cenários testados; quatro sinais e quatro rotas corrigidas PASS; ausência de coleta nos novos carregamentos com recusa nas rotas testadas. Revogação instantânea (hit GA4 #97), máscara de valores digitados/payload e auditoria independente ainda abertos. PR #681 continua OPEN/UNMERGED. Maps em backlog próprio, sem autorização runtime. Próxima ação desta frente: auditoria Claude em leitura, resolução/aceite explícito dos resíduos, autorização separada antes de Submit. Este bloco não encerra outras frentes nem altera baseline/horas RESF; registros antigos preservados, estado global alheio a esta frente não reauditado.

---

## 26/11/2026 — RESF G01 INDEX_SUBMISSION_COMPLETE / G02 PREPARED

Runtime #661 `da69974eb1a959401cad92406eff458a1e2649fd`, Vercel Production READY dpl_835EpVEGLGRV4J3ZNVG62RAF7p1u. G01 Google 10/10 solicitações USER_REPORTED, IndexNow 10/10 submitted (processamento não confirmado); QA residual aberto. Baseline comercial Ampère 5/6 por uma unidade, consulta Órbita/ODE 4/4, hub Home 3/3, RJ específico. Telefone #659: 28 países + OTHER, Brasil primeiro, OTHER segundo; substitui a proposta histórica de catálogo completo/Brasil-only. Form46 SP, Form47 RJ. Inventário atual 92 URLs distintas, G02 dez propostas sem sobreposição. Ler [recibo e plano](/docs/sfjm/MNT_RESF_G01_CLOSE_G02_PLAN_2026-11-26.md). Próxima ação segura: auditoria prévia G02 e autorização específica de implementação; retestes G01 independentes. Sem alteração runtime, de validadores, CRM, consentimento, infra, mídia ou oferta nesta consolidação. Restrições das demais frentes permanecem vigentes. Os blocos abaixo são históricos quanto ao estado RESF G01/G02.

---

## 26/11/2026 — Reconciliação Consent V3 / RESF / Órbita

PR #647 integrada em `98f9f4bb6fde60c611333b38794dec2b0f7eb084`; preservado histórico #649 em `docs/sfjm/MNT_CONSENT_PERF_ORBITA_HANDOFF_2026-11-26.md`. Gap analysis estática concluída em `docs/performance/MNT_ORBITA_RESF_GAP_ANALYSIS_2026-11-26.md`. Próxima ação segura: completar evidência lab e trace, confirmar runtime e propor slice de mídia existente; Form46 Brasil-only solicitado para Órbita diverge do padrão internacional e requer reconciliação específica antes de alterar runtime. Nenhuma alteração runtime ou autorização em lote; demais gates preservados.

---

## 26/11/2026 — MNT-PERF-V7 / RESF performance reference

Owner approved consolidation of homepage V7 and documentation for scale. Runtime PR #646 MERGED, SHA `14c5b2536eff26ed3a2aaa7d998ded7dd8326e58`, Vercel READY `dpl_AauxUVtEYxmzx8gS3VBNFuU8WHAd`, www alias verified, CI 13/13 applicable. Three USER_REPORTED mobile PSI runs 98/100/100, median LCP 1.4 s, CLS 0, SI 2.3 s (0.8–4.0), SEO/accessibility/best practices 100 and agentic 6/6 each. OWNER_APPROVED_REFERENCE / LAB_BATTERY_INCOMPLETE (3/5); no CrUX or functional QA certification. Evidence: `docs/sfjm/MNT_PERF_V7_RESPONSIVE_MEDIA_2026-11-26.md`. Consumer RESF procedure: `docs/performance/MNT_RESF_PERFORMANCE_SCALE_RUNBOOK_2026-11-26.md`; addendum to existing responsive-media standard and exact-project standard. Other fronts unchanged. Existing constraints and historic evidence preserved; scale requires individual gates and specific authorization.

---

## 25/11/2026 — Consent Mode V3: implementação transversal e gates

Autorização expressa do proprietário para executar a frente de consentimento granular, incluindo PR, CI, merge e produção. Implementação técnica em `feat/consent-granular-v3-20261125`: manager singleton, `mnt.consent.v3`, quatro sinais, persistência de 365 dias, banner e footer em 157 documentos HTML completos; cobertura de 137 rewrites e 92 URLs do sitemap; Form46/47 preservados. Testes remotos da nova matriz (27) e thank-you (9), e verificadores de rotas e RJ passaram na branch de trabalho. **Não confundir implementação local com PR mergeada ou deploy; registrar as provas live após completar.** Dossiê: `docs/sfjm/MNT_CONSENT_MODE_V3_FINAL_RESOLUTION.md`.

A configuração administrativa efetiva do GTM `GTM-PGCR4R47` e GA4/Clarity não foi auditada e não deve ser declarada publicada. Não habilitar publicidade antes da conciliação dos triggers de consentimento e verificação Tag Assistant. Fora deste escopo, decisões e bloqueios históricos preservados.

---

> **15/11/2026 — PRÓXIMA AÇÃO: leia o topo de `docs/NEXT_SAFE_ACTION.md` (seção de 15/11), que é o único registro autoritativo.** Os avisos abaixo, até o título "# Bootstrap Canônico — MoreNumTegra", são **históricos** (inclusive o de 28/10 com "próxima ação: cliques qualificados" e o de 05/11 do Complexo). Ponto de entrada para IA: `CLAUDE.md` na raiz, quando estiver no `main` (PR #583). Manifesto LVR: `.sfjm/project.json`. Inventário de frentes: `docs/PROJECT_STATUS.md` (15/11). Protocolo SFJM: repositórios privados `wagnerjfjunior/StopJuniorMode` e `wagnerjfjunior/sfjm-workspace`; sem acesso, declare a lacuna.

---

## 05/11/2026 — COMPLEXO LAPA–PIRITUBA: handoff live e releases #542–#550

Atualização canônica desta frente: **docs/sfjm/MNT_COMPLEXO_HANDOFF_INTEGRAL_ESTADO_LIVE_2026-11-05.md**. A produção funcional foi confirmada no commit `0f5a059d1c42b1ad4b33c96e5a542a18e8d6181c` (PR #550), Vercel READY `dpl_7BY6Jjk6Vq3vdh9WBAtspJtCSX7q`, alias www sem erro. O ponto de rollback anterior é `dpl_NNXvsx7EyThGjhiuyERzvrnkLFSW` (PR #549). O **teste visual no iPhone pós-PR #550 segue pendente**. Branch de editores C8/C9 divergente e **não autorizada para merge**. Para esta frente, ler o handoff integral antes dos blocos históricos abaixo; não confundir publicação com aceite visual.

---

## 28/10/2026 — ESTADO VIGENTE: Mercado e RIIO em produção (PR #507)

**Supera os avisos históricos de preparação/noindex abaixo para estas 12 páginas.** PR #507 MERGED; head final `99ff6710b1d792468d43a8cca3f38c1fc1b7b3e8` com 10/10 checks SUCCESS; merge/runtime `0b1de5b1218fb1c4c83c2683366bdfe11ad60d44`; Vercel Production READY `dpl_8iiXm3RtVDbMhNSbHdpaJBq6KjjG`. Onze artigos Mercado + RIIO HTTP200, indexáveis, canonical www e JSON-LD sintaticamente válido; hub/Blog/catálogo/sitemap atualizados (73 URLs no sitemap). Isso não comprova indexação Google/Bing.

Ler integralmente `docs/sfjm/MNT_MERCADO_RIIO_PRODUCAO_CONTINUIDADE_2026-10-28.md` e JSON homônimo. Preservar cards/badges/rodapé RESF, IPTU atemporal, novo hero Inventário, ficha integral/galerias/bairro do RIIO e atendimento inicial remoto sem credencial RJ inventada. QA visual independente, testes oficiais schema/performance e entrega CRM do lote seguem pendentes. Não reabrir redação/publicação do lote. Próxima ação: resolver live e QA pós-release em leitura; prioridade de negócio continua cliques qualificados. Este pedido atualiza documentação, sem novo runtime/Core/CRM/campanhas. Prompt: `handoffs/PROMPT_RETOMADA_MERCADO_RIIO_2026-10-28.md`.

---

> **27/10/2026 — Retomada integral SEO/Blog/Bing:** leia `docs/sfjm/MNT_SEO_BLOG_BING_CONTINUIDADE_INTEGRAL_2026-10-27.md` e seu JSON de evidências. Doze artigos Dicas indexados no Google por confirmação do usuário; prioridade atual é gerar cliques qualificados. Favicon com chamado aberto; redirects e cobertura Bing são frentes distintas. Três modelos SFJM reconciliados após drift de 06/10. Prompt: `handoffs/PROMPT_RETOMADA_SEO_BLOG_BING_2026-10-27.md`. Resolver GitHub/Vercel live; preservar todos os históricos abaixo.

> **2026-10-18 — Handoff Vila Nova Conceição:** Bueno Brandão 257 USER_APPROVED após PR #428 merged (`44e44c370d1c53a45a7f12d52c157cc12be4b4ef`, CI 8/8, Vercel READY `dpl_2iru2kNyo13qK2NQpSAjdDz4oMvR`). Cluster VNC **IN_PROGRESS**: Tièl e região pendentes. Fonte: `docs/sfjm/MNT_VNC_CLUSTER_HANDOFF_2026-10-18.md`. Nenhuma confirmação automática de teste externo.

> **2026-10-16 — Handoff Órbita PR #418:** merge `6bffd089ee3cf7b5da6ea5cee8013e2f26567fa8`, Vercel Production READY `dpl_33MEpNw9UHJ9xQCaG5nFuXR5eefx`, CI 12/12; aceite visual desktop USER_CONFIRMED para 2408/1305. Recibo: `docs/sfjm/MNT_ORBITA_PR418_PRODUCTION_ACCEPTANCE_2026-10-16.md`. Mobile/Form46/HTTP/SEO independente ainda NÃO VERIFICADOS. Resolver live novamente antes de nova alteração.

> **SFJM / RESF — reconciliação 2026-10-12:** Padrão V1 canônico e operacionalmente fechado para escala por página, com adendo de tipografia, copy, galeria, bairro, facts, WhatsApp, mídia/atribuição e gates de publicação em `docs/frameworks/resf/v1/EXACT_PROJECT_PAGE_BUILD_STANDARD_V1_2026-10-11.md` §10. Recibo Tièl e matriz de expansão: `docs/frameworks/resf/v1/RESF_TIEL_RELEASE_EVIDENCE_AND_SCALE_HANDOFF_2026-10-12.md`. PR #395 merge `57970a878b08b0dde577b3af00a323ab91684cae`; PR #396 merge `b2e02ace0d1391f6570f14fa7c056e9defb41b8b`, Vercel READY `dpl_HSMTSZnARCDKwDDVei6YDUGZT7EF`. QA visual/lead USER_CONFIRMED; smoke HTTP completo e Lighthouse não certificados. Aproximadamente 30 páginas a inventariar: não declarar revisadas e não executar edição/publicação em lote sem gates individuais. Entradas de 2026-10-11 abaixo são históricas.

# Bootstrap Canônico — MoreNumTegra

> **SFJM live reconciliation — 2026-10-11:** RESF Exact Project Page Build Standard V1 is canonical for new exact-project pages after PR #390 and #391. Standard: `docs/frameworks/resf/v1/EXACT_PROJECT_PAGE_BUILD_STANDARD_V1_2026-10-11.md`; documentary closure: `docs/frameworks/resf/v1/RESF_EXACT_PROJECT_RELEASE_CLOSURE_2026-10-11.md`. Current observed GitHub main before this pointer PR: `40946fed2d7dcc3729361f391a9f9a80b997ae78`. Latest independently observed READY runtime deployment is Ampère PR #389 at `b6497954e45d77cf37dd639dbea3c18bd29a4040` / `dpl_6QQCpeSGVrpVJsFkap9o99Zbbw3M`; docs-only #390/#391 deployments were CANCELED, so GitHub HEAD and deployed runtime SHA intentionally differ. Re-resolve live before any mutation. Ampère post-release functional QA remains OPEN, and adopting the standard does not automatically authorize changing existing pages.



> Ponto de entrada operacional para iniciar ou retomar o projeto sem depender do histórico de uma conversa.

## 1. Identificação

- Projeto: `MoreNumTegra`
- Repositório canônico: `wagnerjfjunior/MoreNumTegra`
- Branch canônica: `main`
- Fonte de verdade integrada: GitHub `main`
- Baseline funcional vigente: `docs/baseline/FUNCTIONAL_BASELINE_V2.md`
- Baseline técnica vigente: `docs/baseline/TECHNICAL_BASELINE_V2_3.md`
- Baseline técnica anterior: `docs/baseline/TECHNICAL_BASELINE_V2_2.md`
- Padrão canônico de mídia responsiva: `docs/performance/RESPONSIVE_MEDIA_DELIVERY_STANDARD_V1.md`
- Contrato canônico de atribuição/identificadores: `docs/attribution/MNT_M6_01_ATTRIBUTION_MODEL_IDENTIFIER_BOUNDARIES_V1_2026-09-22.md`
- Contrato canônico UTM/source/medium/campaign: `docs/attribution/MNT_M6_02_UTM_SOURCE_MEDIUM_CAMPAIGN_CONTRACT_V1_2026-09-22.md`
- Contrato UTM machine-readable: `docs/attribution/MNT_UTM_CONTRACT_V1.json`
- Arquitetura canônica de conversão Google Ads: `docs/attribution/MNT_M6_03_GOOGLE_ADS_CONVERSION_ARCHITECTURE_V1_2026-09-22.md`
- Arquitetura Google Ads machine-readable: `docs/attribution/MNT_GOOGLE_ADS_CONVERSION_ARCHITECTURE_V1.json`
- Contrato canônico SEM campanha/query: `docs/attribution/MNT_M6_04_SEM_CAMPAIGN_QUERY_CONTRACT_V1_2026-09-22.md`
- Contrato SEM machine-readable: `docs/attribution/MNT_SEM_QUERY_CONTRACT_V1.json`
- Mapeamento canônico landing/query: `docs/attribution/MNT_M6_05_LANDING_PAGE_QUERY_MAPPING_V1_2026-09-22.md`
- Mapa landing/query machine-readable: `docs/attribution/MNT_PAID_LANDING_QUERY_MAP_V1.json`
- ADRs operacionais atuais: ADR-004, ADR-005 e ADR-006
- Autoridade comercial transitória da Home: `docs/product/PA_MNT_HOME_COMMERCIAL_TRUTH_2026-09-22.md`
- Commercial Data Plane v3: `docs/architecture/MNT_COMMERCIAL_DATA_PLANE_V3.md`
- Schema comercial v3: `docs/architecture/MNT_COMMERCIAL_DATA_SCHEMA_V3.schema.json`
- Programa Search-to-Lead: `MNT-RESF — MoreNumTegra Search-to-Lead 2026`
- WBS: `docs/roadmap/MNT_RESF_SEARCH_TO_LEAD_WBS.md`
- Read model: `docs/sfjm/PROJECT_READ_MODEL.json`
- Task graph: `docs/sfjm/PROGRAM_TASK_GRAPH.json`
- Dashboard/WBS reconciliation: `docs/sfjm/MNT_DASHBOARD_WBS_STATE_RECONCILIATION_2026-09-23.md`
- Change traceability standard: `docs/governance/MNT_CHANGE_TRACEABILITY_STANDARD_V1.md`
- Local validation standard: `docs/governance/MNT_LOCAL_LIVE_SYNC_VALIDATION_STANDARD_V1.md`
- Latest traceability audit: `docs/governance/MNT_TRACEABILITY_AUDIT_2026-09-25.md`
- Historical planning baseline archive: `docs/roadmap/archive/MNT_RESF_PLANNING_BASELINE_2026-09-10.md`
- Data de referência desta revisão: `2026-09-23`
- Reconciliação de continuidade: `2026-11-15` (banner no topo, §3 e `docs/NEXT_SAFE_ACTION.md`). As demais seções (arquitetura, deploy, formulário, medição, SEO) seguem com a revisão de 2026-09-23 e **não foram reauditadas** nesta data.

## 2. Regra de canonicalidade

A fonte canônica do estado integrado é `main`.

Em caso de divergência:

1. resolver lifecycle GitHub, SHA, base, checks e mergeability live;
2. requisitos funcionais vêm da baseline funcional vigente;
3. arquitetura/runtime vêm da baseline técnica vigente e ADRs integrados;
4. `handoffs/CURRENT.md` descreve o handoff operacional atual;
5. `docs/NEXT_SAFE_ACTION.md` define a única próxima ação segura;
6. `docs/BLOCKED_ACTIONS.md` preserva ações ainda gated;
7. WBS/task graph não transformam trabalho planejado em autorização;
8. branches/PRs são propostas até merge;
9. informação ausente não é preenchida por inferência;
10. conflito material usa a interpretação mais restritiva até reconciliação.

## 2.1. Definição operacional de estado live

`Estado live` é o estado real e atual do projeto, resolvido diretamente nas fontes canônicas no momento da ação. Ele não deve ser inferido de memória, de uma conversa anterior, de um handoff histórico ou de um SHA previamente observado.

Antes de qualquer mudança material, resolver no mínimo:

- SHA atual de `main`;
- branches e PRs relevantes ao escopo;
- relação da branch de trabalho com `main` (ahead/behind/mergeability quando aplicável);
- checks do head exato quando houver PR;
- deployment correspondente ao SHA aprovado quando a tarefa envolver release;
- coerência entre `handoffs/CURRENT.md`, `docs/PROJECT_STATUS.md`, `docs/NEXT_SAFE_ACTION.md` e o estado real observado;
- bloqueios ou mudanças de prioridade que tenham surgido desde a última reconciliação.

Regra de interpretação:

```text
DOCUMENTED_STATE = fotografia histórica/reconciliada
LIVE_STATE = estado atual observado diretamente nas fontes canônicas
LIVE_STATE > memória de conversa
LIVE_STATE > SHA histórico
LIVE_STATE > suposição operacional
```

Se houver divergência entre documentação e estado live, não prosseguir por inferência: registrar a divergência, reconciliar a fonte canônica aplicável e só então continuar.

## 3. Ordem mínima de leitura

0a. `CLAUDE.md` na raiz, quando existir no `main` (ponteiro de entrada e precedência, sem estado)
0b. `.sfjm/project.json` (manifesto LVR: push e deploy só com ordem explícita)
1. `handoffs/CURRENT.md`
2. `docs/governance/MNT_CHANGE_TRACEABILITY_STANDARD_V1.md`
2a. `docs/governance/MNT_LOCAL_LIVE_SYNC_VALIDATION_STANDARD_V1.md`
3. `docs/baseline/FUNCTIONAL_BASELINE_V2.md`
4. `docs/baseline/TECHNICAL_BASELINE_V2_3.md`
5. ADR-006 — produção Vercel / `www` canônico
6. ADR-004 — deploy Git-driven filtrado
7. ADR-005 — contrato Form 46 + Measurement
8. `docs/PROJECT_STATUS.md`
9. `docs/NEXT_SAFE_ACTION.md`
10. `docs/BLOCKED_ACTIONS.md`
11. `docs/sfjm/PROJECT_READ_MODEL.json` e `docs/sfjm/PROGRAM_TASK_GRAPH.json` quando programa/horas/progresso forem materiais
12. evidências específicas referenciadas pela tarefa;
13. `docs/sfjm/HANDOFF.md` **somente** como histórico de branch: no `main` ele nunca define a próxima ação (a regra é de `docs/NEXT_SAFE_ACTION.md`).

Os arquivos `docs/NEXT_SAFE_ACTION.md`, `docs/PROJECT_STATUS.md`, `docs/BLOCKED_ACTIONS.md` e `handoffs/CURRENT.md` são pilhas de seções datadas, mais novas no topo: leia a seção do topo e as que ela cita. Se a data do topo de `docs/NEXT_SAFE_ACTION.md` for anterior a PRs mesclados no `main`, o kit está defasado e isso é divergência material.

Historical baselines/ADRs remain valid as point-in-time evidence, but current production semantics are governed by V2.3 + ADR-006.

## 4. Arquitetura V1 atual

- HTML5 semântico;
- CSS mobile-first;
- JavaScript vanilla;
- sem React/Next.js como requisito;
- sem bundler complexo;
- sem backend próprio obrigatório;
- GitHub `main` = fonte canônica;
- Vercel Preview = validação de branch/runtime;
- Vercel Production = produção web comercial;
- Green Sales/GDigital = backend de captação/CRM Form 46;
- Cloudflare = DNS autoritativo somente, sem proxy HTTP.

Topologia:

```text
Registro.br
-> Cloudflare authoritative DNS / DNS only
   -> moretegra.com.br -> Vercel -> 308 -> www.moretegra.com.br
   -> www.moretegra.com.br -> Vercel Production
   -> lp.moretegra.com.br -> Vercel permanent 308 -> www.moretegra.com.br
```

Host comercial/canônico:

`https://www.moretegra.com.br/`

`*.vercel.app` permanece não canônico e `noindex,nofollow`.

## 5. Deploy Vercel

ADR-004 governa:

```text
runtime change em branch
-> Vercel Preview automático

merge runtime em main
-> Vercel Production automático

docs-only
-> Ignored Build Step
-> sem build real
```

Deploy Hook manual é fallback, não caminho normal.

## 6. Formulário / Green Sales

Contrato vigente:

```text
provider = Green Sales / GDigital
tenant_id = 313
form_id = 46
title = MoreEmUmTegra
POST = https://back.gdigital.com.br/form/register
required = nome, email, telefone
optional = texto-livre
```

O frontend Vercel usa formulário project-owned com seletor específico, `fetch` nativo + `FormData`, normalização E.164, país/DDI, validação, `Enviando...`, prevenção de duplo clique, sucesso, erro e falha de rede.

Não expor segredo/token. Não criar backend intermediário sem necessidade comprovada.

Produção real de Form 46 é habilitada no host `www.moretegra.com.br`; previews arbitrários não devem transmitir leads reais.

## 7. Thank-you / conversão

Rota única:

`https://www.moretegra.com.br/obrigado/`

Ela atende home e futuras páginas de empreendimento. O contexto do projeto/oferta deve viajar por estado governado do formulário/dataLayer, não por uma thank-you URL separada para cada empreendimento.

`/obrigado/` permanece `noindex,nofollow`.

`mnt_lead_success` só pode ocorrer após sucesso real do Form 46 e consumo único de marcador fresco; acesso direto/refresh não pode duplicar conversão.

## 8. Measurement / consent

```text
GTM = GTM-PGCR4R47
GA4 property = 553742649
GA4 stream = 15759638334
GA4 measurement_id = G-57M2XR0CY2
primary source = mnt_lead_success
primary GA4 mapping = generate_lead
```

Host comercial de negócio: `www.moretegra.com.br`.

Taxonomia preservada:

```text
mnt_page_view
mnt_section_click
mnt_catalog_filter
mnt_catalog_search
mnt_intent
mnt_form_start
mnt_form_submit_attempt
mnt_lead_success -> generate_lead
```

Consent Mode:

- default denied;
- aceite -> quatro sinais granted;
- recusa -> quatro sinais denied.

Nunca enviar nome, e-mail, telefone ou texto livre para GA4/dataLayer.

O número exato da versão GTM publicada para o cutover `www` não deve ser inventado quando não estiver registrado.

## 9. SEO / Search

Homepage canônica:

`https://www.moretegra.com.br/`

Estado validado em 2026-09-14:

```text
HTTP 200 = PASS
robots index,follow = PASS
canonical declarado www = PASS
GSC URL indexed = PASS
crawl allowed = PASS
indexing allowed = PASS
Google-selected canonical = www = PASS
```

Discovery:

- `/robots.txt` aponta para o sitemap;
- `/sitemap.xml` contém somente URLs reais, publicadas, indexáveis e canônicas;
- `/obrigado/`, previews e fallback Green não entram no sitemap.

Rich Results/JSON-LD é trilha separada e não é pré-condição para a indexação básica do site.

## 10. Namespace de rotas Search

Governado por M3/M4:

```text
/                                           portfolio root
/caminhos-da-lapa/                          master development
/empreendimentos/<project-slug>/            exact project
/estagios/<stage>/                          stage discovery
/regioes/<verified-location>/               verified location discovery
```

Future `/blog/...` requires its own ownership/content gate.

Rota reservada != rota publicada. Não inserir URL planejada no sitemap antes de existir, ser factual, indexável e self-canonical.

## 11. Identidade / mobile / performance

- amarelo Tegra: `#EBB92E`;
- logo amarelo transparente: `https://s3-gdigital.s3.amazonaws.com/gdigital/313/Logo_Tegra_Amarelo%20666X375%20SemFundo.webp`;
- logo cinza: `https://s3-gdigital.s3.amazonaws.com/gdigital/313/Logo_Tegra_Cinza.webp`;
- não substituir o logo por `T` genérico.

Mobile é primeiro caminho de aceite. O relato `>90% mobile` permanece USER_REPORTED até analytics comprovar.

Targets:

- LCP <= 2,5 s;
- INP <= 200 ms;
- CLS <= 0,1.

Nenhuma função principal depende de hover. Vídeo/media não pode bloquear catálogo, filtros, CTA ou formulário.

Para páginas exatas e remediação fotográfica, aplicar `docs/performance/RESPONSIVE_MEDIA_DELIVERY_STANDARD_V1.md`: hero descobrível no HTML inicial, derivados responsivos sem upscale, budgets mobile, gallery/thumb derivatives e fallback governado.

## 12. Produto / catálogo

Não inventar preço, disponibilidade, metragem, endereço, estágio ou característica.

Dados comerciais e claims continuam subordinados ao Product Fact & Claim Registry, decisões posteriores de Product Authority e gates de revalidação aplicáveis.

Desde 2026-09-22, a Home atual em Production possui autoridade comercial transitória explícita por `PA-MNT-HOME-COMMERCIAL-TRUTH-2026-09-22`. Essa decisão preserva os valores atuais enquanto o Commercial Data Plane v3 é desenhado; não autoriza mudanças automáticas de preço nem integração direta com FECH.AI.

Known project-fact residuals are not waived by the Vercel/DNS cutover.

## 13. SFJM / RESF / SES

O repositório MoreNumTegra continua dono da verdade. SFJM/RESF/SES são camadas de consumo, planejamento ou especialização e não transferem Product Authority.

Preservar:

```text
MORENUMTEGRA MAIN = PROJECT TRUTH
PROJECT_READ_MODEL = DERIVED CONSUMER ENTRYPOINT
PROGRAM_TASK_GRAPH = PROJECT-PUBLISHED PROGRAM STRUCTURE
WBS CURRENT STATE = DASHBOARD INPUT
WBS ARCHIVE_ONLY != CURRENT STATE
WBS PLANNED != AUTHORIZED
TOOL_CAPABILITY != AUTHORIZATION
SEARCH_RECOMMENDATION != IMPLEMENTATION_AUTHORIZATION
```

Para detalhe de adoção/roteamento SES e RESF, resolver os documentos project-owned referenciados pelo read model e pelo manifesto de adoção em `docs/frameworks/resf/`.

## 14. Gates separados

Exigem decisão própria:

- novas mudanças DNS/domínio;
- Cloudflare orange-cloud/proxy;
- futuras mutações GTM/GA4 fora de gate;
- Meta/CAPI;
- Google Ads/linkagem/spend;
- CMS/database/backend próprio;
- FECH.AI/n8n/Make;
- segredo/token no cliente;
- novas famílias materiais de rotas/conteúdo;
- claims comerciais sem evidência.

## 15. Próxima ação segura

Autoridade: `docs/NEXT_SAFE_ACTION.md`.


## 16. Rastreabilidade obrigatória

Contrato canônico:

`docs/governance/MNT_CHANGE_TRACEABILITY_STANDARD_V1.md`

Regra operacional:

```text
MATERIAL_CHANGE
-> BRANCH
-> PR
-> EXACT-HEAD VALIDATION
-> MERGE
-> DEPLOYMENT RESOLUTION
-> PRODUCTION VALIDATION
-> CURRENT-STATE RECONCILIATION
```

Nenhuma conversa é fonte de verdade por si só.

Mudança material não pode ficar documentada apenas no chat.

Commit direto em `main` é exceção, não fluxo normal, e deve ser reconciliado no próximo PR de governança.
