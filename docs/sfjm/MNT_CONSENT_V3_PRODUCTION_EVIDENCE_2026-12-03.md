# Consent V3 — recibo de homologação, ressalvas e gate de publicação GTM

Data: 03/12/2026 (BRT). Estado: RUNTIME_PRODUCTION_READY / GTM_CANDIDATE_PREVIEW / FUNCTIONAL_QA_PASS_BOUNDED / PRIVACY_RESIDUAL_OPEN / INDEPENDENT_REVIEW_PENDING. Autorização atual: atualizar documentação; não publicar GTM, não alterar runtime, não mesclar esta PR sem autorização específica.

## 1. Proveniência e estado live

- Fonte canônica: wagnerjfjunior/MoreNumTegra, main observado em 03/12: db4d5c8ebbd43f4c27c510e22dab1f87410ad419.
- PR #682 MERGED, base original cfead0173d61f5f55bad6316491493397a1470e8, head e05e6b5a3b7df3468e349f2e6153f10c03f58d69. 24/24 workflows pull_request SUCCESS reconfirmados no head exato.
- Vercel alias www.moretegra.com.br resolvido novamente: Production READY dpl_EANLaRV3iRVbfuqcug9ZWy5o95id, source db4d5c8ebbd43f4c27c510e22dab1f87410ad419, aliasError null. Ponto de rollback anterior registrado na execução: dpl_3nEpoRFi2KzWo3kVK9rohYxDH6h3 (não executado; resolver live antes de usar).
- Proprietário autorizou teste em Production sem Vercel Preview. Isso não equivale a aprovação independente ou autorização de Submit GTM.
- PR #681 OPEN/UNMERGED, head df1c842be86595ca42bfe27f82cc4a00800d73bf: cobertura global/guard de consentimento em proposta; não confundir com #682. Reconciliar com main, auditar e validar head antes de eventual merge.
- 161 HTML (157 completos e 4 fragmentos), 137 rewrites HTML, 92 URLs sitemap, 45 rewrites fora do sitemap: inventário estático da auditoria anterior; não é certificação de rede por rota. Classificação das 45 pelo proprietário: 39 editoriais/hubs planejados, 5 Complexo Lapa–Pirituba e /obrigado/. Não incluir automaticamente no sitemap.
- Referências: [resolução V3 de 25/11](MNT_CONSENT_MODE_V3_FINAL_RESOLUTION.md), [reparo das quatro rotas](MNT_CONSENT_MEASUREMENT_FOUR_ROUTES_2026-12-03.md). O registro original de autorização sem merge era da fase inicial; autorização posterior do proprietário permitiu #682 em produção.

## 2. Contrato e GTM candidato

Manager singleton src-greenn/preview/consent-v3.js?v=20261125-final; localStorage mnt.consent.v3, version 3, analytics/marketing booleanos, savedAt/expiresAt, TTL 365 dias; default denied, restaurar escolha válida, revogar e recarregar. Form46 SP e Form47 RJ, tenant 313, POST Greenn preservados, captura independente de analytics. Não transportar PII para dataLayer/GA4. Basic Consent Mode é o objetivo: scripts de mensuração não iniciam sem permissão válida; não prometer ausência absoluta de comunicação na transição com SDK já carregado.

Export original GTM-PGCR4R47_v13 (1).json; candidato GTM-PGCR4R47-consent-v3-CANDIDATO.json e diff GTM-consent-v3-alteracoes.diff, disponíveis nos anexos da sessão, não versionados em bruto. Import USER_REPORTED em workspace MNT Consent V3, Merge / Overwrite conflicting, 16 modificados / 3 adicionados / 0 excluídos. Tag Assistant confirma QUICK_PREVIEW; versão publicada efetiva não consultada administrativamente nesta atualização. Não afirmar que candidato foi publicado. Mudanças registradas: template default lê V3 e valida validade/tipos; grant-all exige evento/flags coerentes, deny-all, novo granular; triggers legados desassociados das tags de consentimento; nove tags GA4 exigem analytics_storage; Google Tag send_page_view:false, once per load, prioridade 100; Clarity GTM com guarda de consentimento integral e duplicação, máscara de forms existentes, revogação sem reload duplicado; analytics-only usa manager direto. 19 casos mock reportados na preparação; não substituem runtime GTM. Sem tag Ads/Meta nova nesta frente.

| Escolha | analytics_storage | ad_storage | ad_user_data | ad_personalization |
|---|---|---|---|---|
| Aceitar | granted | granted | granted | granted |
| Somente analytics | granted | denied | denied | denied |
| Somente marketing | denied | granted | granted | granted |
| Recusar | denied | denied | denied | denied |

Quatro escolhas: evidência Tag Assistant na sessão de testes, 16/16 sinais conforme esperado. Antes da escolha GTM não detectado; em recusa total não deve carregar nos novos documentos. Marketing-only não autoriza GA4/Clarity. Teste de rede isolado de cada preferência granular ainda não certificado.

## 3. Defeitos, correções e regressão

Antes #682, com aceite total: DSG e CAPIITOLO sem eventos no Tag Assistant; Ária/Elo com dois mnt_page_view. Emissores duplicados locais removidos, preservando interesse/CTA/fallback. DSG/CAPIITOLO deixaram document.open/write/close, preservam Document e ativam scripts editoriais em ordem, sem sobrescrever versão do consent manager. A associação da troca de Document com a perda de eventos era hipótese causal; o reteste comprova resolução no cenário, não isolamento causal. Ajustado placement do CTA visita Ária (content, não negotiation). Histórico de falhas CI em asserções legadas V2, lastmod e placement reconciliado até head aprovado. Não esconder tentativas anteriores.
 
| Rota | Antes mnt_page_view | Depois | GTM registro pós-release |
|---|---:|---:|---:|
| DSG Itaim | 0 | 1 | 11 |
| CAPIITOLO | 0 | 1 | 41 |
| Ária Higienópolis | 2 | 1 | 70 |
| Elo Duo | 2 | 1 | 101 |

Export (5): 103 mensagens GTM, 7 grupos correntes, 7 page views, 43 execuções de tags bem-sucedidas, 0 erros de execução; GA4 histórico separado por groupId. Clarity tag chamada em accept e page_view; guard de script não prova unicidade de rede em todas as rotas. CI incluiu 20 cenários browser (5 x 4), transporte stubado, matriz V3/negativos, CTA/form Chromium/Firefox/WebKit e SEO/schema. Não equivale a testes reais em 92 URLs ou a QA física mobile. Não alterar métricas de horas RESF.

## 4. Conversões e CRM

| Critério | SP DSG — Form46 | RJ Kronos — Form47 |
|---|---|---|
| mnt_intent / form_start / submit_attempt | PASS (134/135/140) | PASS (16/17/23) |
| mnt_lead_success / tag generate_lead executada | PASS (153) | PASS (36) |
| form_id / lead_method | 46 / green_form_46 | 47 / green_form_47 |
| Greenn | USER_EVIDENCE 15:23 BRT, origem MoreEmUmTegra, tag MORETEGRA | USER_EVIDENCE 17:44 BRT, origem Formulário Tegra Rio de Janeiro, tag MORETEGRA-RJ, Pipeline Padrão4 Start |
| Interesse / atribuição | DSG Itaim / Condições e disponibilidade / Sabrina da Tegra | Kronos by Tegra / Condições e disponibilidade / Sabrina da Tegra |
| 3 refreshes + acesso direto /obrigado/ | 0 conversões adicionais (156–207) | 0 conversões adicionais (39–90) |

Capturas CRM confirmam recepção e classificação dos leads teste; não reproduzir nome/e-mail/telefone/IDs. Export (7): 207 GTM, 1045 GA4; único mnt_lead_success GTM153 e GA4 990. Export (9): 90 GTM, 93 GA4; único GTM36 e GA4 37. Não somar exports cumulativos. Execução tag não equivale a confirmação de processamento em relatórios GA4 ou atribuição Ads. Não foi testado envio real sem analytics nesta bateria; independência de CRM é contrato a preservar e critério de auditoria. Obrigado noindex; acesso direto não gera lead.

## 5. Rede, revogação e privacidade

HARs relidos nesta consolidação. Horários UTC nos arquivos, BRT = UTC-3. As escolhas são contexto informado pelo operador, não prova do localStorage em HAR.

| Arquivo (nome original) | Entradas | Observação |
|---|---:|---|
| www.moretegra.com.br-moretegra DSG(1).har | 29 | Aceite total confirmado pelo operador; 22 host GTM (inclui debug), 2 scripts Clarity, 5 collect 204; nenhum /g/collect identificado. Página associada Kronos, apesar do nome DSG. |
| www.moretegra.com.br-moretegra kronos.har | 42 | 4 cargas; 3 últimas sem container GTM real, GA4 collect ou Clarity; 6 gtag/js id=DUMMY compatíveis com depuração. 10 collect Clarity no histórico anterior às últimas cargas; não atribuir a recusa sem timestamp. |
| www.moretegra.com.br-moretegra kronos v2.har | 31 | Sem Tag Assistant segundo procedimento; 3 cargas, 21 recursos próprios e 10 S3, zero requisições GTM/GA4/Clarity/DUMMY observadas. PASS limitado ao cenário Kronos com recusa persistida. |
| www.moretegra.com.br-moretegra cookies.har | 105 | 6 collect Clarity 204 antes de primeira nova carga; depois, zero GTM/GA4/Clarity observados em Kronos, Claris, Gran Thai. |

Tag Assistant (10): GTM 0 mensagens corrente, 0 páginas tagged; GA4 97 mensagens históricas, índice 95 mnt_consent_reject, 96 update denied, 97 user_engagement com hit /g/collect, gcs=G100, npa=1, todos quatro denied, mesma página Obrigado previamente inicializada. Trata-se de hit observado pelo debugger, compatível com ping sem armazenamento autorizado, não prova ausência de identificadores ou recepção HTTP. Não descartar como erro de ferramenta nem declarar violação legal. Investigar causa, contrato Basic Consent Mode e política de revogação imediata; se exigência de zero comunicação após clique for mantida, resolver ou obter decisão explícita e documentada após auditoria. Não confundir com zero hits em novas páginas.

cookies.har: último collect Clarity 20:45:30.271 BRT, primeira nova carga 20:45:35.466, Claris 20:45:40.725, Gran Thai 20:46:01.673. Clique de recusa não timestampado: não prova interrupção instantânea; nenhum novo hit GA4 neste HAR. Captura positiva e replay Clarity mostram gravação e máscara visual de formulário Kronos, labels/seletores/telefone não legíveis; campos nome/e-mail vazios no frame e capturas em momentos distintos. PASS_VISUAL_BOUNDED, valores digitados no mesmo instante e payload bruto NÃO CERTIFICADOS. Não armazenar dados fictícios ou pessoais em relatório. Confirmar replay sincronizado e ausência de PII em payload (inclusive parâmetros de URL), testar formulários SP/RJ e formulários montados depois de script; testar revogação de analytics e downgrade marketing separadamente. Não declarar compliance LGPD integral.

Novo apontamento não bloqueador automático: cookies.har 49 requisições em hosts agrupados como Maps (32 maps.googleapis.com, 12 www.google.com, 3 maps.gstatic.com, 2 maps.google.com; confirmar finalidade individual antes de classificar todos os www.google.com), 26 MoreTegra, 14 S3/Azure, 6 fonts, 6 Clarity, 4 outros. 49/105 = 46,7% de requisições, não bytes/tempo. Avaliar mapa sob demanda e tratamento de terceiros em frente própria; nenhuma alteração Maps autorizada.

## 6. Índice de evidências (SHA-256 dos originais)

Arquivos originais permanecem na sessão do proprietário; não foram armazenados no GitHub. Hash permite comparar arquivo apresentado ao auditor, não comprova cadeia de custódia independente. Export Tag Assistant pode conter credenciais de Preview, identificadores, URL de lead; HAR pode conter cookies/headers/payload. Não anexar originais a GitHub nem compartilhar sem revisão/redação.

Prefixo TA = tag_assistant_moretegra_com_br_2026_12_03; sufixos:

| Sufixo | SHA-256 | Uso |
|---|---|---|
| .json | 15fda311af961377e3528eff6d845892f8c93e395f31c61d78dd201d9288f850 | Aceite |
| (1).json | ee1bbd6a60e9f2e47a3d0b787d764b9de75f1547b8cc5befbb7bc32f71871579 | Analytics |
| (2).json | b972388a2028772a1578d30e5c021bc543c2816f1581fa8996ce4e2fa5fea3bb | Marketing |
| (3).json | 5cec0fa68e3bf400a721c593f4a4b9924ca865ecadd6477fd026c9f76d777ac8 | Recusa |
| (4).json | 906a950a64a40e9b682dd757a943295e6f897115bcff2c6d55a99944b98345c3 | Antes #682 |
| (5).json | b73f8589b61ae806799abfdc44ca61d0152f98898b031e2e778a117f7188038c | Depois #682 |
| (6).json | 376d9e762b78d74230bd31fd65af64ef3a77d02d9b584d0e33aa8c18cd90ff58 | SP conversão |
| (7).json | 19fbfc9270322aef00b0cea3058a812e31fffc0c9e766e6d012bc664468f156f | SP antiduplicidade |
| (8).json | ae68312b949641ba601c92d67dac34aa86143bb3af2e3244056b081510064ede | RJ conversão |
| (9).json | 626dfc515055b01baac261b712302b7c20f25d9d09a19b4ecee88e1b376bd791 | RJ antiduplicidade |
| (10).json | ee2ac939972ad90c1aaf664b9e9f766e4f6d9499bacf45bbde2b1f26f474d68b | Revogação/ping |

| HAR (sufixo após moretegra) | SHA-256 |
|---|---|
| DSG(1).har | 4a4b3876333fb9ebf983d373a3a25638a0d359f33c30e2c683b24d9cc6342a2f |
| kronos.har | de80df4b22abee2fe3a0be2e8c7a18fa69f21a93749da3bd9f5f1264accca4f3 |
| kronos v2.har | 8d2e7fc175b55bf6ba3bbf4eb365f34d8107c99450e126365e7184d30a3ea3f2 |
| cookies.har | 2286ca6121679a78b9c5abb110d78b68078a2eb3c273a5685a5eea60a2212084 |

Capturas: CRM SP 15:25:41, RJ 17:49:18, Clarity 18:45:58 e formulário preenchido 18:50:30, fornecidas pelo operador. Os percentuais de progresso exibidos em conversa não são KPI canônico; usar matriz de critérios e limites acima.

## 7. Próxima ação e auditoria independente

Claude deve auditar em leitura: resolver main/alias/PRs live; confrontar export original/candidato com workspace efetivo sem publicar; confirmar quatro escolhas, ordem default/update, triggers e tags adicionais; verificar schema TTL e guard de singleton, logs e diferenciação histórica; conferir evento residual #97 e transição com marca temporal do clique; confirmar máscara e PII em replay/payload; testar SP/RJ sem analytics com dado fictício autorizado; avaliar cobertura estática vs teste real, PR #681 separadamente, e classificação Maps. Emitir PASS / PASS_WITH_RESIDUAL_RISK / FAIL por critério, evidência, severidade, correção proposta e condições para publicação. Não aprovar com base apenas no resumo; se originais não acessíveis, declarar lacuna. Nenhuma publicação por inferência.

Gate: parecer independente + resolução/aceite explícito dos resíduos de privacidade + autorização específica do proprietário para Submit. Antes de Submit exportar versão publicada atual e workspace aprovado, registrar número, snapshot, diff e rollback GTM (republicar versão anterior apenas mediante autorização). Depois de Submit confirmar versão live, smoke sem Preview em aceite/recusa, GA4 DebugView/relatório quando disponível, CRM e duplicidade; registrar recibo separado. Rollback frontend só com regressão comprovada e autorização, reconciliar GitHub via revert PR; não resetar main. Não ativar Ads/Meta, alterar Maps, SEO, CRM, formulários, ou ampliar escopo nesta documentação. Demais frentes permanecem com seus gates.
