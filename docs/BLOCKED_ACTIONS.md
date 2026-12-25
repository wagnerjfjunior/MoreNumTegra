## 25/12/2026 — Limites da frente de retorno ao Google Ads

- **Autorizado pelo Wagner (23/12, 10:47):** retorno de Visita Agendada e Ganho do MoreTegra SP, como conversões secundárias. É exceção delimitada à trava de 06/12 (M6-07/M6-08) e ao M6-03, seção 17 e D17, que ainda dizem não autorizado. Conciliar o contrato fica pendente. O JDP foi ligado com ações do próprio Wagner na conta em 24/12.
- **Sem autorização:** tornar as conversões principais ou usá-las em lances, dar valor, enviar e-mail ou telefone, CAPI da Meta por este fluxo, estender a outros sites além do JDP, ativar campanha ou aumentar verba.
- **Não fazer:** mover o 3081 antes de o GBRAID estar provado; mudar a ordem ou o nome da primeira aba da planilha; alterar o banner de cookies por causa desta frente.
- **Exceção do lead 3076:** encerrada; ele está na lista de testes. A data inicial 23/12 foi escolhida só para esse teste e continua ativa. O envio comercial depende de decisão específica do Wagner, ainda pendente; a data sozinha não prova autorização do lead.
- **Privacidade:** nenhum dado pessoal, código de clique, endereço do webhook ou da planilha no GitHub.
- Merge, deploy, publicação e mídia seguem por ordem explícita do Wagner, uma a uma.

Detalhe: [RETORNO_GOOGLE_ADS_GREENN_2026-12-23.md](/docs/measurement/RETORNO_GOOGLE_ADS_GREENN_2026-12-23.md).

---

## 12/12/2026 — MNT GTM V16 / Consent V3, equalização administrativa JDP V7

Estado observado, não inferido: runtime main 752a907586f4b9ae8ef3f22f6fbe2925039cf35c; Vercel Production READY dpl_96o3wXfgM1WMUmt7YkW4im3VqaVc, mesmo SHA. PR #698 MERGED após revisão independente APPROVED e CI 5/5; push 2/2. GTM V16 Live confirmado no painel de versões; rollback V15. JDP V7 Live, rollback V6. Publicações efetuadas pelo Wagner. [Checkpoint detalhado](/docs/sfjm/MNT_GTM_V16_JDP_V7_CYR_HANDOFF_2026-12-12.md), [QA Preview V6](https://github.com/wagnerjfjunior/MoreNumTegra/pull/698#issuecomment-7654942779), [recibo V16](https://github.com/wagnerjfjunior/MoreNumTegra/pull/698#issuecomment-7654986769). Registros históricos abaixo não constituem estado live; ordens sobre versões anteriores superadas somente nesta frente.

Próxima ação: smoke sem lead fora do Preview de MNT V16 e JDP V7; verificar versão, consentimento e transporte (não confundir publicação com QA de rede). Triggers MNT antigos 7/10 sem referência direta de tag; divergências JDP priority e offer_name registradas, sem mudança automática. CYR import-first proposto, adaptar matriz JDP V7 + melhorias MNT V16 após resolver estado live de ProjetosCyrela; não importar export bruto, não sobrescrever container existente. Exports integrais preservados em evidência privada, não nesta main pública. Nenhum lead real, campanha, gasto, alteração Maps, CRM, promoção RESF/PAID_READY ou alteração CYR autorizados nesta PR documental. Não reabrir #697 histórica às cegas; manter contratos Forms46/47, S04-B ACK semântico aberto, Clarity UCM000007605848, Ads destination, dados processados, higiene e falhas preexistentes; CRO-06 e dashboards seguem fila. Preserve snapshots e baselines.

---

## 10/12/2026 — MNT-CRO: promoção delimitada autorizada / S04-C publicado

Main observada `3db88f6456c31e44252a3e83bfda831806ded1c2`, Vercel READY `dpl_FrMbJxDYjzNqkmRCoQrM94J3euEM`, PR #696 MERGED, CI 11/11. S04-C redireciona /obrigado/ limpo, Form46/47 e marcador preservados; Claude 64/64 Chromium, transporte interceptado sem l_/p_id; cache HTTP pós-produção e recepção dos fornecedores ainda não certificados. [Recibo #696](https://github.com/wagnerjfjunior/MoreNumTegra/pull/696#issuecomment-7591915377).

Wagner autorizou em 10/12/2026 o pacote condicionado aos testes: consolidar documentação e gates necessários à mensuração; atualizar, mesclar e publicar S01/S02; homologar e publicar exclusivamente as três alterações existentes do GTM; construir CRO-06 GA4. Sem campanhas, gasto, CRM ou integrações futuras. N1/N2: aceite delimitado para esta slice, não conclusão global nem PAID_READY. N1: preservados os registros históricos #683/#690 e plano CRO #692; JSONs derivados anteriores permanecem históricos, não fonte de estado live. N2: 6/6 P0 cadastrados, WA DebugView comprovado, inventário de transporte delimitado, S04-C em produção. S04-B, Clarity UCM000007605848, ação Ads, dados processados, higiene e nove falhas preexistentes seguem abertos. Manter Consent V3, UPD automático OFF, medição otimizada OFF, Form46 SP/47 RJ, mapa Google e pipeline Padrão4, snapshots protegidos. Não declarar conclusão RESF/SEO global.

S01 #694 2ab33374669ef015fe4a2b4af3b899facee64689 CI 7/7; S02 #695 4b25b447ffca1d84fd8d8ccb4484ba359a3e0002 CI 8/8; [Claude APPROVED integrado](https://github.com/wagnerjfjunior/MoreNumTegra/pull/692#issuecomment-7591680137), 0 regressões novas. Próxima execução: promover candidatos exatos após CI, verificar produção; Tag Assistant validar área→galeria→FAQ→navegação, sem lead real; só publicar GTM workspace14 (2 DLV e tag36 9→12) se transporte PASS; não encaminhar selected_unit; depois CRO-06. Rollback v14 GTM e revert somente S01/S02, preservando #696. [Plano](/docs/cro/MASTER_PLAN.md), [grafo](/docs/cro/TASK_GRAPH.json), [handoff](/docs/cro/AI_HANDOFF.md), [preparação](https://github.com/wagnerjfjunior/MoreNumTegra/pull/692#issuecomment-7592066400). Não mesclar PRs documentais históricas às cegas. Registros abaixo são históricos, inclusive estados e ordens superados.

---

## 06/12/2026 — Bloqueios vigentes (consentimento, mapa, mídia)

- **Merge, deploy, publicação e gasto em mídia:** só com ordem explícita do Wagner. A autorização de 06/12 para o PR #689 não se estende a nenhum outro PR.
- **Mapa do Google:** decisão do Wagner (05/12) é manter. Não reabrir carregamento condicionado a consentimento, troca por OSM nem pino de endereço exato sem pedido novo. A página do Bem Moema continua snapshot exato do G01 (`scripts/lib/resf-g01-approved-snapshot.mjs`): qualquer edição exige exceção exata com teste negativo e autorização específica.
- **GTM:** o Claude não publica nem edita o GTM; só o Wagner. Antes de nova edição, "Update Workspace". Ponto de retorno: versão 13.
- **Consentimento:** não alterar `consent-v3.js` nem a query `?v=20261125-final` (travada por `scripts/test-consent-v3.mjs` nas 157 páginas) sem PR própria e autorização.
- **Google Ads M6-07 e M6-08:** continuam diferidos pela trava de mídia paga. Não criar conversão nem campanha antes de nova decisão registrada (teto R$ 1.000 x R$ 840 a reconciliar).
- **Testes:** o Wagner encerrou os testes de consentimento em 06/12. Não declarar verificado o que ficou na lista de não testados em `docs/NEXT_SAFE_ACTION.md`.
- **Branches remotas sem uso, não apagadas:** `feat/bem-moema-mapa-osm-20261205`, `fix/bem-moema-volta-google-20261205`, `feat/mapa-osm-24-paginas-20261205`. Apagar só com ordem do Wagner.

---

## 03/12/2026 — Consent V3: homologação funcional delimitada / auditoria independente pendente

Recibo desta frente: [Consent V3 — evidências de produção](/docs/sfjm/MNT_CONSENT_V3_PRODUCTION_EVIDENCE_2026-12-03.md). Main observado db4d5c8ebbd43f4c27c510e22dab1f87410ad419; PR #682 MERGED, head e05e6b5a3b7df3468e349f2e6153f10c03f58d69, 24/24 CI SUCCESS; Vercel Production READY dpl_EANLaRV3iRVbfuqcug9ZWy5o95id, alias www confirmado. GTM candidato QUICK_PREVIEW; Submit NÃO autorizado. Form46 DSG e Form47 Kronos com CRM e conversão/antiduplicidade comprovados nos cenários testados; quatro sinais e quatro rotas corrigidas PASS; ausência de coleta nos novos carregamentos com recusa nas rotas testadas. Revogação instantânea (hit GA4 #97), máscara de valores digitados/payload e auditoria independente ainda abertos. PR #681 continua OPEN/UNMERGED. Maps em backlog próprio, sem autorização runtime. Próxima ação desta frente: auditoria Claude em leitura, resolução/aceite explícito dos resíduos, autorização separada antes de Submit. Este bloco não encerra outras frentes nem altera baseline/horas RESF; registros antigos preservados, estado global alheio a esta frente não reauditado.

---

Bloqueios específicos: não publicar GTM, não mesclar #681 ou esta PR sem autorização específica, não afirmar 100% de homologação real ou LGPD integral, não ativar mídia nem modificar Maps/CRM/runtime. Não versionar HAR/exports brutos com segredos ou PII.

## 26/11/2026 — RESF G01 INDEX_SUBMISSION_COMPLETE / G02 PREPARED

Runtime #661 `da69974eb1a959401cad92406eff458a1e2649fd`, Vercel Production READY dpl_835EpVEGLGRV4J3ZNVG62RAF7p1u. G01 Google 10/10 solicitações USER_REPORTED, IndexNow 10/10 submitted (processamento não confirmado); QA residual aberto. Baseline comercial Ampère 5/6 por uma unidade, consulta Órbita/ODE 4/4, hub Home 3/3, RJ específico. Telefone #659: 28 países + OTHER, Brasil primeiro, OTHER segundo; substitui a proposta histórica de catálogo completo/Brasil-only. Form46 SP, Form47 RJ. Inventário atual 92 URLs distintas, G02 dez propostas sem sobreposição. Ler [recibo e plano](/docs/sfjm/MNT_RESF_G01_CLOSE_G02_PLAN_2026-11-26.md). Próxima ação segura: auditoria prévia G02 e autorização específica de implementação; retestes G01 independentes. Sem alteração runtime, de validadores, CRM, consentimento, infra, mídia ou oferta nesta consolidação. Restrições das demais frentes permanecem vigentes. Os blocos abaixo são históricos quanto ao estado RESF G01/G02.

---

## 26/11/2026 — MNT-PERF-V7 / RESF performance reference

Owner approved consolidation of homepage V7 and documentation for scale. Runtime PR #646 MERGED, SHA `14c5b2536eff26ed3a2aaa7d998ded7dd8326e58`, Vercel READY `dpl_AauxUVtEYxmzx8gS3VBNFuU8WHAd`, www alias verified, CI 13/13 applicable. Three USER_REPORTED mobile PSI runs 98/100/100, median LCP 1.4 s, CLS 0, SI 2.3 s (0.8–4.0), SEO/accessibility/best practices 100 and agentic 6/6 each. OWNER_APPROVED_REFERENCE / LAB_BATTERY_INCOMPLETE (3/5); no CrUX or functional QA certification. Evidence: `docs/sfjm/MNT_PERF_V7_RESPONSIVE_MEDIA_2026-11-26.md`. Consumer RESF procedure: `docs/performance/MNT_RESF_PERFORMANCE_SCALE_RUNBOOK_2026-11-26.md`; addendum to existing responsive-media standard and exact-project standard. Other fronts unchanged. No mass mutation, frozen-page/validator exception, consent/CRM changes, provider release, or new PR merge without explicit specific authorization. No claim of field validation or universal 100.

---

## 25/11/2026 — Exceção específica de consentimento V3

A missão executiva de 25/11 autoriza editar código transversal do consent manager, scripts compartilhados, HTML completos, testes estritamente relacionados ao contrato V3, documentação, PR e publicação. Não equivale a autorização para alterar preço, catálogo, identidade comercial, Form46/47, endpoint ou outras frentes SEO. Preservar as invariantes dos validadores; ajustar apenas as asserções de bootstrap GTM que exigiam V2. **Bloqueado afirmar GTM/GA4/Clarity administrativamente reconciliados sem acesso efetivo; bloqueada publicação com falha conhecida de privacidade, CRM ou CI obrigatório.** Exigir comprovante live antes de declarar deploy, medir CWV antes de declarar metas alcançadas.

---

## 24/11/2026 — Bloqueios vigentes (Rio e Órbita)

Não restaurar `Product`/`Offer` no Órbita com preço histórico ou disponibilidade não comprovada; só após preço vigente confirmado e PR própria. Não relaxar validadores das demais páginas. Alterações em testes e em produção são entregas distintas. Rio: não inventar preço, metragem, endereço ou métrica; não afirmar que as perguntas dos H2 são idênticas às do Google; não trocar o H1 do hub sem decisão do Wagner. Merge/deploy somente com autorização explícita e específica de cada PR. Sem IndexNow ou gasto em mídia.

---

## 23/11/2026 — ESCOPO ATUALIZADO PR #595: FGTS TRANSVERSAL

A aprovação posterior “sim, claro” **autoriza** reestruturar artigo/links para múltiplos empreendimentos residenciais prontos SP, incluir atalho de catálogo na home e **editar somente a allowlist de URLs do blog** em `scripts/validate-two-images-39-pages.mjs` para o artigo FGTS, com teste negativo. **Não autoriza** relaxar outros contratos, mudar preço, Form46, Livelo, Rio, campanhas, páginas congeladas, GTM, publicar ou mesclar. O bloqueio genérico de alteração de validadores registrado abaixo continua valendo **para qualquer outro validador ou regra**.

**Não presumir FGTS aprovado para empreendimento pronto:** conferir tipo residencial, enquadramento do comprador, imóvel e operação. Não criar landing SEO de query parametrizada; canonical da homepage permanece `/`. Gate: CI + LOCAL_LIVE_SYNC + aprovação específica de merge. Dossiê §9: `docs/seo/MNT_FGTS_ORBITA_CLUSTER_2026-11-23.md`.

---

## 23/11/2026 — GATES ESPECÍFICOS DA FRENTE SEO FGTS/ÓRBITA

A autorização “ótimo vamos fazer” permite **preparar em branch e PR** artigo FGTS, links, hub, rewrite e sitemap. **Não autoriza merge, deploy, IndexNow, alteração de validadores, Form46, medição, preços, campanhas ou outra página.** Validação de branch: **LOCAL_LIVE_SYNC**, sem Preview. A elegibilidade FGTS do comprador/unidade deve ser avaliada; não divulgar teto de avaliação em fontes oficiais conflitantes. Risco Livelo 1:1 permanece fora do escopo. Dossiê: `docs/seo/MNT_FGTS_ORBITA_CLUSTER_2026-11-23.md`.

---

## 15/11/2026 — BLOQUEIOS CONSOLIDADOS (reconciliação)

Esta seção é a mais nova e vale junto com a próxima ação de 15/11 em `docs/NEXT_SAFE_ACTION.md`. O inventário das frentes está em `docs/PROJECT_STATUS.md` (15/11). As seções de 05/11 (Complexo) e anteriores continuam valendo **no contexto de cada frente**; onde esta seção for mais restritiva, vale esta.

**Autorizações: nenhuma se propaga.** Merge, deploy, publicação, gasto em mídia, alteração de validador e mudança de regra RESF só com ordem explícita e específica do Wagner. Preparar, auditar e executar são atos distintos. PRs abertos (#565, #581, #582, #583, #584) são propostas, não estado do `main`.

**Escopo da restrição de 05/11.** "Não realizar ... alteração SEO/Form46 ... sem solicitação pertinente" (seção de 05/11 abaixo) vale para a frente do Complexo Lapa–Pirituba. As frentes SEO de 14–15/11 (#573–#580) foram feitas por solicitação e autorização do Wagner; elas **não** liberam nada além do que cada autorização cobriu.

**Proibido sem autorização específica do Wagner:**
- mesclar qualquer PR; fazer deploy; publicar; gastar em mídia;
- editar validador (`scripts/validate-*`, `scripts/test-*`) ou versão de referência de validador, inclusive para trocar "Sabrina" nas páginas travadas;
- alterar as páginas congeladas por `validate-resf-html-regression` (Aria, Château Jardin, Garden Design, Ledge, Mozae, Nova Vivere, Reserva) ou travadas por snapshot (Ampère, Bem Moema, Bem Moema Studios, Ypy) sem a exceção exata já usada no #581, com teste negativo; a página do Jerivás sem autorizar a mudança de `validate-jerivas-commercial`;
- alterar o rodapé comercial (nome, CRECI, telefone, endereço, perfil), qualquer JSON-LD fora do escopo autorizado, links `wa.me`/`tel:`, Form 46/47, medição e consentimento;
- publicar disponibilidade ou unidades vivas ("últimas unidades"); endereço exato fora do rodapé; preço, metragem, endereço, data ou métrica sem fonte;
- propagar "Time Tegra Vendas" para o Rio; citar Sabrina, CRECI de SP ou "equipe Tegra Vendas" em página ou post do Rio (R7); usar o canal de uma região na outra;
- linkar site oficial da Tegra ou de concorrente nas páginas de venda (R1; exceção: tour 360) e publicar texto de proveniência (R3). Isso bloqueia a frente "Fontes e créditos" até o Wagner decidir (divergência D3 do inventário);
- afirmar que as imagens são "autorizadas pela Tegra Vendas" sem confirmação escrita da Tegra Vendas;
- mudar C1–C7 do Complexo, mesclar a branch C8/C9 ou publicar editores sem pontos;
- iniciar o topo do funil (portal neutro/Órulo) ou criar domínio.

**Gates que continuam abertos (não declarar validado em produção):** Rio P3, P4, P6b, P8, P9, P7; QA visual de iPhone do cenário 3 do Complexo; reenvio de sitemap e IndexNow pós-#567/#568 (não reverificados); comparação de 28 dias do Search Console.

**Não afirmar sem evidência nova:** que PR mesclado equivale a tarefa concluída; que a produção Vercel corresponde ao `main`; que os JSON derivados (`CURRENT_PROGRAM_STATE`, `PROJECT_READ_MODEL`, `PROGRAM_TASK_GRAPH`) descrevem o estado atual além do bloco `continuity_2026_11_15`; que o gate de migração é PASS enquanto houver divergência material não resolvida (ver inventário, D1–D5).

---

## 05/11/2026 — BLOQUEIOS VIGENTES: COMPLEXO LAPA–PIRITUBA

- **Proibido sem autorização específica:** merge/publicação da branch divergente `feat/complexo-cenarios8-9-editor-prancha7-20261105` ou de editores C8/C9 sem pontos; alterar traçados aprovados, frotas, cores, velocidades, mapa-base e controles C1–C7.
- Não declarar a correção de espaço branco do C3 visualmente aprovada: PR #550 está em produção READY, mas **aguarda captura/QA de iPhone posterior ao merge**.
- Não recolocar notas SFJM/LVR/SVG, contagens/cores hex, listas de ruas, controles duplicados, avisos de engenharia e explicações repetitivas na interface pública dos cenários. Manter informações factuais de origem/projeto histórico na área informativa e FAQ.
- Não realizar force-push/reset da main, publicação Greenn, reestruturação de framework, alteração SEO/Form46 nem deploy extra sem solicitação pertinente.
- Referência: `docs/sfjm/MNT_COMPLEXO_HANDOFF_INTEGRAL_ESTADO_LIVE_2026-11-05.md`. Bloqueios históricos abaixo devem ser interpretados em seu contexto temporal, sem desfazer releases já autorizadas #542–#550.

---

## 02/11/2026 — Substituição do bloqueio histórico de merge da PR #528

- **Autorização nova:** o usuário solicitou expressamente merge e produção. PR #528 já **MERGED**, Vercel production READY. Portanto o bloqueio histórico desta PR enquanto Draft foi superado somente para esta release.
- **Continuam bloqueados sem novo pedido:** alterações nas rotas azuis, circulação da rotatória, ajustes adicionais de geometria aprovados, publicação separada na Greenn, desbloqueio de `noindex,nofollow` ou qualquer alteração além do Complexo.
- Fonte de evidência: `docs/sfjm/MNT_COMPLEXO_RELEASE_PR528_PRODUCAO_2026-11-02.md`.

---

## 01/11/2026 — Restrições explícitas · Simulador 3, PR #528

- **Bloqueado sem autorização explícita:** merge da PR #528, publicação, troca da imagem de fundo, intervenção na rota azul `23.d` ou no sentido da rotatória, alterações de geometria já aprovadas no LVR e regressões nos outros simuladores.
- Baseline visual aprovada: `158e23a8c44057fe024986874f1b37542dbdb5d3`. Documento de aceite: `docs/sfjm/MNT_COMPLEXO_SIMULADOR3_ACEITE_LVR_2026-11-01.md`.
- Rotas principais azul/laranja visíveis; 8 carros em cada percurso; tráfego ambiente neutro 8+8 por dois sentidos, sem linhas auxiliares visíveis. Exigir nova homologação LVR em caso de mudança material.

---

## 28/10/2026 — ESTADO VIGENTE: Mercado e RIIO em produção (PR #507)

**Supera os avisos históricos de preparação/noindex abaixo para estas 12 páginas.** PR #507 MERGED; head final `99ff6710b1d792468d43a8cca3f38c1fc1b7b3e8` com 10/10 checks SUCCESS; merge/runtime `0b1de5b1218fb1c4c83c2683366bdfe11ad60d44`; Vercel Production READY `dpl_8iiXm3RtVDbMhNSbHdpaJBq6KjjG`. Onze artigos Mercado + RIIO HTTP200, indexáveis, canonical www e JSON-LD sintaticamente válido; hub/Blog/catálogo/sitemap atualizados (73 URLs no sitemap). Isso não comprova indexação Google/Bing.

Ler integralmente `docs/sfjm/MNT_MERCADO_RIIO_PRODUCAO_CONTINUIDADE_2026-10-28.md` e JSON homônimo. Preservar cards/badges/rodapé RESF, IPTU atemporal, novo hero Inventário, ficha integral/galerias/bairro do RIIO e atendimento inicial remoto sem credencial RJ inventada. QA visual independente, testes oficiais schema/performance e entrega CRM do lote seguem pendentes. Não reabrir redação/publicação do lote. Próxima ação: resolver live e QA pós-release em leitura; prioridade de negócio continua cliques qualificados. Este pedido atualiza documentação, sem novo runtime/Core/CRM/campanhas. Prompt: `handoffs/PROMPT_RETOMADA_MERCADO_RIIO_2026-10-28.md`.

---

## 27/10/2026 — Continuidade integral: SEO, cliques, Blog e Bing

Leitura obrigatória, na íntegra: `docs/sfjm/MNT_SEO_BLOG_BING_CONTINUIDADE_INTEGRAL_2026-10-27.md` e seu JSON de evidências. O histórico abaixo foi preservado.

- Dicas: **12 artigos indexados no Google, USER_CONFIRMED em 27/10**. Dez releases #486–#495 já publicados; não reiniciar redação, publicação ou aprovação. IndexNow aceitou 13 URLs com www. Indexação do hub no Google não confirmada.
- Prioridade: cliques qualificados. GSC de 27/09 a 24/10: More 37 cliques/1.563 impressões (20 linhas diárias), Caminhos 5/370. Investigar Ampère/Mozae, preservar Ária, conferir mensuração Caminhos. Auditorias OpenSEO concluídas; links e dados no handoff.
- Bing: chamado de favicon aberto pelo usuário, sem protocolo; redirects 308/301 funcionam nas amostras, com alguns dois saltos; painel mostra 3 Indexed/33 Warning/0 Error/1 Excluded, total 37, no nó exibido sem www. Total global www não confirmado. Novo Quadras indexado conforme print.
- Nove CSVs de 26/10 lidos integralmente e preservados: 21 URLs únicas More/10 Caminhos, sem coluna de status de indexação. Não pedir reenvio. OpenSEO Key pages remove www automaticamente; canonical do site e IndexNow permanecem com www.
- Pendências: dois links legados, sitemap e migração de cozinha/iluminação natural; Mercado com 11 reservados e Lapa publicado, fichas insuficientes para 2.000 palavras; QA externo/mobile/performance não certificado.
- Live na base deste pacote: main `10682d1a0da22223a4997ee0a1dad2ecd812d229` (documental), runtime `35c157f03f2a7477dde9fae5f0fc35a304c29e3a`, deployment `dpl_EbqLXnC4bpz6YnVMD3m9rBPLDP25` READY. Resolver live novamente. Três JSONs correntes com drift de 06/10 foram reconciliados.
- Prompt: `handoffs/PROMPT_RETOMADA_SEO_BLOG_BING_2026-10-27.md`. Atualização DOCUMENTATION_ONLY.

---

## Atualização — 26/10/2026 — dez artigos Dicas & Decoração PUBLICADOS

PRs #486–#495 integrados individualmente. Produção Vercel READY, deploy `dpl_EbqLXnC4bpz6YnVMD3m9rBPLDP25`, source `35c157f03f2a7477dde9fae5f0fc35a304c29e3a`. Dez URLs HTTP 200, canonical/robots/source conferidos; dez URLs antigas HTTP 301; sitemap/catálogo atualizados. 40/40 workflows SUCCESS. 27 recursos/destinos HTTP 200. IndexNow aceitou 21 URLs. GSC ainda informa que não reconhece as dez URLs novas; sem indexação ou solicitação individual Google alegadas.

A reiteração expressa do usuário determinou a publicação já autorizada. Declarações históricas de “dez rascunhos bloqueados”, “cinco heroes faltantes” ou “não publicar” para estes artigos ficam superadas. Os cinco heroes conceituais estão publicados com legenda de IA. Schema.org/Google oficiais, render mobile e performance permanecem NÃO EXECUTADOS; não foram declarados PASS. Próxima ação: QA visual/testes oficiais quando o navegador estiver disponível e acompanhamento da cobertura de busca, sem repetir aprovação para o escopo autorizado.

Recibo: [MNT_DECOR_10_PUBLICACAO_2026-10-26.md](sfjm/MNT_DECOR_10_PUBLICACAO_2026-10-26.md); JSON HTTP e execução atualizados em docs/sfjm. Histórico anterior abaixo preservado.

---

## 2026-10-26 — Dez artigos Dicas & Decoração preparados; release bloqueado por QA

- Prompt mestre autoriza os dez releases individualmente após gates, sem novas aprovações editoriais repetidas. Dez pesquisas lidas integralmente e dez textos autorais implementados em PRs Draft **#486–#495**; quatro workflows por head, **40/40 SUCCESS**. JSON-LD/SEO estruturais verificados; isso não comprova render mobile, testes oficiais ou indexação.
- **0 novos artigos publicados/submetidos.** Robots noindex, sitemap e origens preservados. Schema.org/browser e instalação de navegador local bloqueados pela revisão automática; render mobile/performance não executados. Faltam heroes para garagem, brinquedoteca, quadras, recarga e Claris; demais mídias exigem revisão visual.
- Recibo e DE/PARA completos: `docs/sfjm/MNT_DECOR_10_EXECUCAO_2026-10-26.md` + JSON homônimo. Preservar arquivos de pesquisa/hashes e recibos individuais nas PRs. Retomar do código pronto, sem reiniciar a redação ou pedir reenvio das fontes já localizadas.
- Próximo: resolver bloqueio de validação/mídias, reconciliar cada branch com main (categoria/vercel compartilhados), validar e publicar sequencialmente conforme autorização. Nunca marcar CI como teste Google/mobile e nunca submeter noindex.

## 2026-10-26 — Handoff Bing / IndexNow / proteção de originalidade (DOCUMENTATION_ONLY)

- **LEITURA OBRIGATÓRIA antes de retomar SEO/Bing/IndexNow:** `docs/sfjm/MNT_BING_INDEXNOW_EDITORIAL_CONTINUITY_2026-10-26.md` em conjunto com `docs/sfjm/MNT_BLOG_ORIGINALIDADE_INTEGRAL_HANDOFF_2026-10-20.md`. Preservar decisões comerciais #472/#474, handoffs anteriores e proteção `EDITORIAL_PENDING/noindex`. Investigação do Bing confirmou `noindex,follow` **em um artigo específico**; não extrapolar para os outros 19 avisos. 46 URLs MoreTegra + 6 Caminhos enviadas ao IndexNow; submissão não é indexação. Nenhuma alteração runtime autorizada nesta atualização documental.

## 2026-10-20 — Gates de proteção: auditoria editorial do Blog MoreTegra

- BLOQUEADO publicar em massa, renomear todas as 48 slugs ou criar redirects 301 sem inventário de páginas publicadas, mapeamento atual→destino, evidência SEO e aprovação por lote.
- BLOQUEADO copiar ou parafrasear superficialmente títulos, H1, estrutura e corpo dos artigos originais Tegra. Conteúdo deve ser substantivamente original do MoreTegra, com fontes e intenção próprias.
- BLOQUEADO afirmar que os 48 cartões de `catalogo-tegra-referencia.json` são 48 artigos indexados/duplicados; verificar status de cada rota e HTML.
- BLOQUEADO tocar em páginas `/regioes/`, `/empreendimentos/`, CRM/Form 46, WhatsApp, consentimento ou RESF sem aprovação específica.
- Documento: `docs/sfjm/MNT_BLOG_ORIGINALIDADE_INTEGRAL_HANDOFF_2026-10-20.md`.

## 2026-10-18 — Guardrails do handoff Vila Nova Conceição

- Proibido declarar cluster Vila Nova Conceição CLOSED: somente Bueno Brandão 257 recebeu aprovação de usuário neste ciclo. Tièl e página regional seguem sem aceite final.
- Não reintroduzir documentação de memorial, datas da ficha técnica ou justificativas na copy do Bueno; dúvidas via Sabrina da Tegra. Não modificar preço, unidade ou estoque sem evidência comercial.
- Não presumir testes externos JSON-LD, GSC, Form46 real, mobile ou Core Web Vitals apenas por CI e deploy READY.
- Não publicar nem alterar outras páginas sem PR, validação, autorização e plano de rollback. Referência: `docs/sfjm/MNT_VNC_CLUSTER_HANDOFF_2026-10-18.md`.

## 2026-10-16 — Guardrails pós-Órbita PR #418

- O aceite visual desktop das unidades 2408/1305 não autoriza marcar Form46, mobile, HTTP/SEO externo, Core Web Vitals ou indexação como PASS.
- Não alterar preços, dados de unidade ou schema comercial por inferência. Não publicar outras páginas por extensão da aprovação da PR #418.
- Reversão do merge `6bffd089ee3cf7b5da6ea5cee8013e2f26567fa8` somente por PR rastreável e análise de impacto; sem force-push/reset de main.

## 2026-10-14 — Decisão específica sobre treinamento por IA

- O operador autorizou explicitamente `Training: allow` em `/.well-known/ai.txt`, acompanhado de `GPTBot Allow: /` no `robots.txt`; esta autorização substitui o valor anterior `deny` somente após merge e publicação governados.
- A decisão de permitir rastreamento não concede licenças de imagens, plantas, logos e outros materiais de terceiros. Não declarar direitos inexistentes nem prometer cumprimento por plataformas de IA.

## 2026-10-14 — Restrições adicionais do contrato RESF de IA

- Não remover nem substituir sem autorização a identificação de Sabrina da Tegra, WhatsApp +55 11 96077-9328 e orientação de solicitação de atendimento no estande das superfícies de descoberta/comercial afetadas.
- Não inferir licenças de terceiros, garantir uso por bots ou afirmar melhora de ranking/visibilidade apenas por publicar `llms.txt` ou `ai.txt`.
- Não alterar políticas Training/Scraping/Indexing/Caching no `/.well-known/ai.txt` sem autorização específica.
- Não marcar HTTP público PASS com base apenas em merge GitHub ou deployment Vercel READY.
- Não transplantar fatos comerciais do `llms.txt` para páginas sem fonte exata nem fazer reescrita geral do catálogo por causa deste adendo.

## 2026-10-12 — Guardrails do RESF V1 fechado para escala

- **Padrão fechado não significa 30 páginas finalizadas** nem autorização para edição/migração em massa; ~30 é estimativa fornecida pelo usuário até inventário por rota.
- Aplicações a páginas já existentes requerem fact packs, conflitos comerciais resolvidos, gate de fotos/licenças, QA mobile/lead/SEO/schema, aprovação e merge/release específicos. Uma PR não transfere autorização a outras páginas.
- Não substituir indiscriminadamente fotos/hero, preços, plantas, metragem, disponibilidade, tipologias, agentes ou dados JSON-LD; não inventar fatos. `FACTS_DATA_GAP` exige exceção governada. Crédito de imagem somente pode perder hyperlink se a licença realmente permitir; manter atribuição necessária.
- Não confundir o sucesso do teste de lead em Tièl, confirmado pelo usuário, com garantia de envio de todas as próximas páginas, nem CI com medição Lighthouse, HTTP público ou indexação. As demais proibições existentes abaixo continuam ativas.

## 2026-10-11 — RESF V1 closure guardrails (active)

- RESF exact-project build standard V1 is canonical for **new builds** after PRs #390/#391; no automatic existing-page retrofit, rollout, code mutation, index request, campaign or redeploy is authorized by standard adoption alone.
- Ampère Brooklin PR #389 deployed READY, but post-release public/mobile/form/Google/performance QA was not independently verified during documentary closure. Never convert UNKNOWN into PASS or claim a performance/rank/conversion improvement.
- No mass rewriting of existing project prices, layout, FAQ counts, graph sizes, footer addresses or hero imagery based on Ampère, Reserva or Ária examples. Each page requires its own governed facts and bounded gate.
- Keep RESF V2 drafts, schema/image/address changes and validator debt gated and reconcile overlaps by live PR state. `DOCS_ONLY_DEPLOYMENT_CANCELED` does not imply `WEB_PRODUCTION_FAILED`.
- Existing blocks, including paid media, CRM integrations, identity, consent, DNS and Form 46, remain effective; this section adds safeguards without removing older restrictions.

# 2026-10-06 — Search-image and lp migration guardrails

Current topology supersedes older `lp` fallback wording:
```text
lp.moretegra.com.br = permanent 308 -> www.moretegra.com.br
GSC Change of Address lp -> www = USER_CONFIRMED active from 2026-10-06
```

Blocked without a new explicit Product Authority decision:
- reverting `lp` to Green/fallback hosting;
- canceling the active GSC Change of Address as normal maintenance;
- restoring Sabrina as direct `CollectionPage.mentions` on Home;
- restoring the YouTube thumbnail as Home primary image;
- eager-loading the YouTube iframe on initial Home HTML;
- moving the long negotiation block back above the project catalog;
- global robots/image suppression of Sabrina;
- claiming all exact-project pages use the new Mozae facts pattern before migration evidence exists.

Allowed:
- read-only Search/AI/SERP observation;
- GSC inspection/recrawl requests;
- site-wide primary-image inventory;
- bounded page-specific proposals.

# Ações Bloqueadas — MoreNumTegra

- Atualizado em: `2026-09-25`
- Fonte canônica: `wagnerjfjunior/MoreNumTegra` / `main`
- Functional baseline: `docs/baseline/FUNCTIONAL_BASELINE_V2.md`
- Technical baseline vigente após integração: `docs/baseline/TECHNICAL_BASELINE_V2_3.md`
- Production decision: `docs/adr/ADR-006-VERCEL-COMMERCIAL-PRODUCTION-WWW-CANONICAL.md`
- Regra: ausência nesta lista não constitui autorização.

## 1. Estado de produção aceito

```text
WEB PRODUCTION = Vercel
CANONICAL HOST = https://www.moretegra.com.br/
APEX moretegra.com.br = 308 -> www
DNS AUTHORITY = Cloudflare / DNS only
CLOUDFLARE HTTP PROXY = OFF
GREEN/GDIGITAL = Form 46 provider + CRM
LP host = Green fallback / non-canonical
VERCEL DEPLOYMENT = GIT_DRIVEN_FILTERED_AUTOMATIC
```

Historical documents that describe Green Builder as the web production host or `lp.moretegra.com.br` as the Vercel canonical surface are point-in-time evidence and are superseded for current production semantics by ADR-006 + Technical Baseline V2.3.

## 2. Bloqueios ativos — código / runtime / deploy

| Ação bloqueada | Motivo | Condição de liberação |
|---|---|---|
| alterar produção fora de branch/PR sem necessidade emergencial comprovada | quebra rastreabilidade | branch/PR + lifecycle governado |
| promover estado Vercel diferente de `main` aprovado | drift de produção | alinhar ao SHA autorizado |
| desabilitar deploy Git-driven automático sem nova decisão | ADR-004 é vigente | nova ADR/gate explícito |
| remover filtro docs-only sem necessidade comprovada | consome build sem benefício | decisão infra + QA |
| tratar Deploy Hook manual como caminho normal | supersedido por ADR-004 | usar apenas fallback/emergência |
| adicionar framework/bundler/backend complexo sem requisito | viola simplicidade V1 | necessidade comprovada + decisão arquitetural |
| segredo/token no HTML/JS | risco de segurança | arquitetura server-side segura aprovada |

## 3. Bloqueios ativos — DNS / domínio / hosting

| Ação bloqueada | Motivo | Condição de liberação |
|---|---|---|
| novas mudanças DNS/domínio sem gate | risco de indisponibilidade/SEO | decisão explícita + rollback/QA |
| ativar Cloudflare orange-cloud/proxy na frente da Vercel | muda caminho HTTP, cache e segurança | necessidade comprovada + testes específicos |
| trocar novamente o canonical host | impacto SEO/redirect/measurement | decisão Search + infra + migration plan |
| reutilizar target DNS por memória em futura mudança | pode estar stale | usar valor live fornecido pelo provedor |
| remover `lp` fallback sem decisão | pode afetar rollback/Green legado | gate próprio |
| mexer em MX/SPF/DKIM/DMARC por causa do web cutover | escopo diferente | gate de e-mail próprio |

## 4. Bloqueios ativos — Form 46 / lead / CRM

Contrato vigente:

```text
tenant_id = 313
form_id = 46
title = MoreEmUmTegra
POST = https://back.gdigital.com.br/form/register
```

| Ação bloqueada | Motivo | Condição de liberação |
|---|---|---|
| substituir Green/GDigital como provider sem nova arquitetura | Form 46 real foi validado | necessidade + decisão + migration QA |
| adicionar backend intermediário sem necessidade comprovada | aumenta complexidade e superfície de falha | requisito técnico/segurança explícito |
| expor token/segredo no cliente | risco crítico | proibido; usar arquitetura segura |
| usar seletor global `form` para mutação/interceptação | risco de colisão | usar seletor específico do MoreNumTegra |
| remover validação/E.164/double-submit prevention | regressão funcional | nova decisão funcional + QA |
| emitir lead success por CTA, foco ou submit attempt | semântica incorreta | somente lifecycle de lead aceito |
| considerar `/obrigado` sozinho como prova de conversão | pode duplicar/ser acesso direto | manter marcador fresco/consumível ou arquitetura superior |

## 5. Bloqueios ativos — Measurement / GA4 / consent

```text
GTM = GTM-PGCR4R47
GA4 property = 553742649
GA4 stream = 15759638334
GA4 measurement_id = G-57M2XR0CY2
primary source = mnt_lead_success
primary GA4 mapping = generate_lead
business host = www.moretegra.com.br
```

| Ação bloqueada | Motivo | Condição de liberação |
|---|---|---|
| adicionar segundo GTM container para a mesma superfície | viola single dispatcher | decisão arquitetural superseding |
| adicionar `gtag()` project-owned direto fora do GTM | risco de duplicação | decisão explícita |
| criar property/stream GA4 duplicados | ativos vigentes já existem | necessidade comprovada |
| substituir IDs por inferência | IDs canônicos observados | nova evidência explícita |
| marcar `mnt_form_start` ou `mnt_form_submit_attempt` como conversão | taxonomy vigente os classifica como não-conversão | revisão de taxonomy |
| criar `form_submit` redundante como conversão | duplicação semântica | revisão de contrato |
| enviar nome/e-mail/telefone/texto livre para Measurement | PII proibida | nova arquitetura privacy/security aprovada |
| habilitar enhanced conversions/user-provided data/advanced matching | não autorizado | privacy + ads gate específico |
| usar preço do imóvel como conversion value do lead | não representa valor de lead | modelo de lead value governado |
| inventar número da versão GTM publicada do cutover `www` | não registrado | evidência observada |

Consent Mode vigente:

```text
default = denied
accept = granted nos quatro sinais
reject = denied nos quatro sinais
```

## 6. Bloqueios ativos — Search / SEO / conteúdo

- publicar rota apenas porque está reservada na IA;
- inserir URL 404/não publicada/não indexável no sitemap;
- criar doorway por preço/metragem/planta/endereço/modificador quando o owner é a página exata do projeto;
- criar localização sem conjunto de projetos verificado;
- usar stage membership como prova de disponibilidade comercial;
- indexar `/obrigado/`;
- indexar `*.vercel.app` previews;
- alterar canonical/redirect sem gate Search + infra;
- inventar preço, metragem, endereço, disponibilidade, estágio ou claim;
- keyword stuffing;
- schema sem conteúdo visível/factual correspondente;
- tratar teste de Rich Results sem item elegível como falha de indexação básica;
- considerar sitemap deployment igual a sitemap processado pelo GSC sem evidência.

Namespace governado:

```text
/
/caminhos-da-lapa/
/empreendimentos/<project-slug>/
/estagios/<stage>/
/regioes/<verified-location>/
```

Future `/blog/...` requires its own content/ownership gate.

## 7. Meta / Ads / automação

Permanece bloqueado sem gate específico:

- inventar/criar Meta Dataset/Pixel por ausência de evidência;
- `fbq()` project-owned direto;
- Meta CAPI/Partner Gateway;
- Standard Events/Custom Conversions inferidos;
- Google Ads conversion tags/linkagem sem autorização;
- campaign/spend;
- FECH.AI/n8n/Make.

## 8. MNT-RESF / programa

- MNT-M5-10 Slice 01 Elo Duo está concluído; qualquer slice adicional continua bloqueado até nova decisão explícita da Product Authority.
- task planejada != task autorizada;
- merge de uma task != autorização automática da próxima;
- Product Authority continua sendo necessária para lifecycle material;
- SFJM/read model não pode inventar estado/horas/autorização;
- residual factual conhecido não pode ser tratado como PASS por conveniência.

## 9. Residuals atuais que não devem ser apagados

- HISTORICAL: `/favicon.ico` retornou 404 no HAR Pingdom pós-cutover; superseded by PR #241 (`/favicon.ico` now HTTP 200);
- número exato da versão GTM publicada para o delta `www` não foi registrado;
- status de submissão/processamento do sitemap no GSC deve ser evidenciado separadamente;
- residual factual Mozae 45m² vs registry governado 46m²/73m² permanece sujeito ao gate Product Truth/Search;
- Rich Results/JSON-LD permanece trilha separada.

## 10. Regras de interpretação

```text
MAIN_MERGED != SMOKE_TESTED
DEPLOYMENT_SUCCESS != BUSINESS_FLOW_VALIDATED
SITEMAP_DEPLOYED != GSC_PROCESSED
URL_INDEXED != RICH_RESULT_ELIGIBLE
FORM_SUBMIT_ATTEMPT != LEAD_SUCCESS
LEAD_SUCCESS_QA != PERMISSION_TO SEND PII TO ANALYTICS
TOOL_CAPABILITY != AUTHORIZATION
PLANNED != AUTHORIZED
```


## M5-10 post-Slice-01 gate — 2026-09-21

- MNT-M5-10 Slice 01 Elo Duo media A/B is complete.
- No additional M5-10 runtime slice is authorized by sequence.
- Product Authority must choose the next bounded slice before further performance mutation.
- Do not infer approval to modify Ária, CAPIITOLO, GTM, Form 46, SEO/canonical, or additional Elo assets from Slice 01 completion.


## M5-10 post-Slice-07 gate — 2026-09-22

- Slice 07 late GTM bootstrap is retained and Production-validated at runtime SHA `8d99996edddd66a59835992da161edbbb3579ad0`.
- This retention does **not** authorize further GTM/GA4 changes, another Elo optimization, Ária optimization, Form 46 mutation, or any other runtime slice.
- No direct project `gtag()`, second GTM container, duplicate GA4 destination, or change to `mnt_lead_success -> generate_lead` is authorized.
- No M5-10 task hours are accepted merely from Slice 07.
- Product Authority must explicitly choose the next bounded M5-10 slice.


## M5-10 post-Slice-08 gate — 2026-09-22

- Slice 08 responsive Elo hero is retained and Production-validated at runtime SHA `90745255775129638b3d8f061ab067d8ecc1c425`.
- Elo Duo current five-run lab median LCP is `2,383 ms`, therefore the current `<=2,500 ms` lab target is met.
- This result does **not** authorize another Elo mutation, Ária optimization, CAPIITOLO optimization, GTM/GA4 change, Form 46 change, or any other runtime slice.
- The retained mobile derivatives are small essential assets; the large source remains external.
- No M5-10 task hours are accepted merely from Slice 08.
- Product Authority must explicitly select the next bounded M5-10 slice.


## M5-10 post-Slice-09 gate — 2026-09-22

- Slice 09 Ária responsive media is retained at runtime SHA `ac7958db2f2f4cd3d3bfccf4b6e9592f81a5d739`.
- Ária current lab target `LCP <=2,500 ms` is replicated across two independent five-run Production batteries.
- `docs/performance/RESPONSIVE_MEDIA_DELIVERY_STANDARD_V1.md` is adopted as the canonical photographic delivery pattern for new exact-project pages.
- Standard adoption does **not** authorize an automatic bulk rewrite of existing project pages.
- CAPIITOLO remains a separate bounded slice because its hero composition/bootstrap differ materially.
- No M5-10 task hours are accepted merely from Slice 09.
- Product Authority must explicitly authorize the next material runtime slice.


## M5-10 Ária Hero Candidate 1 gate — 2026-09-22

- Candidate 1 residential-access hero is live at runtime SHA `5a0df7b6757930bf34664d04d66b9a41e841f577`.
- Deployment `dpl_AmvdNUQdqA6URbcL8JaWfJyPLmPc` is READY.
- Both independent candidate five-run batteries pass `LCP <=2,500 ms`.
- Candidate LCP direction is inconclusive: one batch is slower than contemporaneous control and the second is faster.
- Candidate deterministic payload is ~16.5 KB heavier for the hero and ~3.09% heavier for total transfer.
- Do not claim Candidate 1 is faster or slower overall from current lab evidence.
- The rooftop-pool image supplied by Product Authority was not tested and remains blocked until a new explicit decision.
- Do not introduce a hero slider/carousel or second hero image under the Candidate 1 authorization.
- No M5-10 task hours are accepted merely from this A/B.
- Product Authority must choose retain Candidate 1 or restore the prior hero before another Ária hero mutation.


## Post-M5 closure gate — 2026-09-22

- MNT-M5-10 is COMPLETE / ACCEPTED and Ária Candidate 1 is retained.
- MNT-M5 is COMPLETE / ACCEPTED at 168h.
- MNT-M2-10 is historically COMPLETE / ACCEPTED_WITH_V1_RESIDUAL via PR #54; do not rerun/count it merely because stale surfaces previously showed PLANNED.
- Program accepted progress is 920/1240h = 74.19%.
- Do not introduce the rooftop-pool hero, carousel or rotation without a new bounded authorization.
- MNT-M6-01 is the next gate but is not authorized by this closure.
- No Ads spend, campaign launch, conversion-action creation, Meta implementation or external paid-media mutation is authorized.


## M6-01 closure gate — 2026-09-22

- MNT-M6-01 is COMPLETE / DESIGN_CANONICALIZED / NO_RUNTIME_MUTATION.
- Canonical attribution model = FIRST_ELIGIBLE_TOUCH + LAST_ELIGIBLE_TOUCH.
- Event/campaign/click/lead/person identifier namespaces must remain separated.
- No project-owned user ID, cross-device identity or fingerprinting is authorized.
- No hashed PII / enhanced-conversion implementation is authorized by M6-01.
- No UTM persistence or CRM attribution transport is implemented yet.
- Google click IDs are reserved as opaque attribution data only.
- Meta identifier semantics remain deferred.
- Historical M2-02 non-www host wording must not override current ADR-006/www canonical host.
- MNT-M6-02 requires explicit Product Authority authorization.
- No Ads spend, campaign launch, external paid-media mutation, GTM/GA4 mutation or Meta implementation is authorized.


## M6-02 closure gate — 2026-09-22

- MNT-M6-02 is COMPLETE / DESIGN_CANONICALIZED / NO_RUNTIME_MUTATION.
- No active campaign was created.
- Only governed source/medium/campaign tuples may populate future project UTM attribution.
- Paid launch additionally requires stable project `utm_id`.
- Internal UTM propagation is forbidden.
- Direct/internal arrivals must not overwrite eligible acquisition state.
- Untagged organic/referral remains vendor-native only in project V1.
- Project attribution persistence is not implemented; future design requires affirmative consent and fixed 30-day project window.
- CRM attribution transport remains not authorized.
- No Ads conversion action, account link, spend, offline import, enhanced conversions, GTM/GA4 mutation or Meta mutation is authorized.
- MNT-M6-03 requires explicit Product Authority authorization.


## M6-03 closure gate — 2026-09-22

- MNT-M6-03 is COMPLETE / DESIGN_CANONICALIZED / NO_EXTERNAL_MUTATION.
- V1 Google Ads conversion source is GA4 generate_lead from project semantic mnt_lead_success.
- Initial action state is Secondary / observe only.
- Count = One; conversion value is undefined; click window = 30 days.
- No parallel native Google Ads lead tag is allowed in V1.
- Enhanced conversions and offline conversion imports remain unauthorized.
- CRM transport of click IDs remains unauthorized.
- Existing Google Ads/GA4 live account/link/key-event/settings state must be resolved before any external implementation.
- If an existing conversion already represents the same Form 46 lead semantic, implementation must STOP for duplicate adjudication.
- MNT-M6-04 requires explicit Product Authority authorization.
- No campaign creation, keyword upload, spend, conversion-action creation, GTM/GA4 mutation or external Ads mutation is authorized.


## M6-04 closure gate — 2026-09-22

- MNT-M6-04 is COMPLETE / DESIGN_CANONICALIZED / INTERNAL_REGISTRY_ONLY / NO_EXTERNAL_MUTATION.
- Four internal planned Search campaign records exist; zero Google Ads campaigns were created.
- Initial match types are Exact + Phrase only.
- Broad, campaign-level Broad Match and AI Max are not authorized for initial launch.
- Competitor conquest is not authorized.
- Queries for products without canonical pages remain catalog gaps and do not authorize paid campaigns.
- Thirty planned keyword seeds exist and remain gated by M6-05 landing relevance.
- Search Console evidence is qualitative only and must not be used to infer volume, CPA or budget.
- MNT-M6-05 requires explicit Product Authority authorization.
- No external Google Ads mutation, keyword upload, spend or landing-page runtime change is authorized.


## M6-05 closure gate — 2026-09-22

- MNT-M6-05 is COMPLETE / LANDING_QUERY_MAP_ACCEPTED / RUNTIME_REGRESSION_FIXED.
- PR #231 restored the Home post-interest gallery/context journey and enriched visible card semantics.
- Production runtime is `124b620855175a583c528733462d6d0f4f44cd41` / `dpl_9xYzKZnnVM8qAKDEgnBNXCUvPv7C` / READY.
- Seed mapping: 30 total / 29 READY / 1 BLOCKED_DO_NOT_TARGET / 0 HOLD.
- `tegra vendas` remains blocked for paid buyer targeting under the earlier M3-06 corporate/partner intent decision.
- Search volume or Search Console appearance does not supersede query-intent ownership.
- The post-interest gallery is conversion UX and must not be treated as primary SEO evidence because it requires user interaction.
- No hidden keyword text or keyword stuffing is authorized.
- MNT-M6-06 requires explicit Product Authority authorization.
- No Ads budget, spend, campaign creation, keyword upload, bid change, conversion-action creation or external Ads mutation is authorized.


## M6-06 active monetary gate — 2026-09-22

- Product Authority authorized M6-06 design execution.
- The bounded budget/spend proposal is documented at `docs/attribution/MNT_M6_06_BUDGET_SPEND_AUTHORIZATION_GATE_2026-09-22.md`.
- Current authorized Ads spend remains `R$ 0`.
- Recommended but not yet authorized: R$ 1,000 total / 30 days / staged average daily budgets up to R$ 32/day / Maximize Clicks / R$ 10 max CPC bid limit.
- No Google Ads campaign creation, keyword upload, conversion-action mutation, bid/budget mutation or spend is authorized before explicit monetary approval.
- M6-07 remains NOT_AUTHORIZED.
- Meta Pixel/Dataset/CAPI remains a separate explicit gate.

- 2026-09-22 Product Authority set the Google Ads pilot financial ceiling to R$ 1,000 for 30 days. External spend remains R$ 0 until M6-07 authorization and implementation.

- GA4 audience accumulation is explicitly authorized by Product Authority; this exception does not authorize remarketing campaigns/spend, Customer Match, CRM/PII uploads, Meta audiences or any consent bypass.


## 2026-09-22 — Post-M6-06 paid-media freeze

Product Authority closed M6-06 with the future Search envelope authorized, then froze paid media.

Blocked until explicit reopening:

- Google Ads campaign/ad group/ad creation;
- keyword/negative upload;
- budget/bidding/geo/language mutation;
- Search activation/spend;
- remarketing campaign activation/spend;
- M6-08 paid conversion QA that depends on live M6-07 implementation.

Allowed while frozen:

- manual GA4 audience creation under `docs/attribution/MNT_GA4_AUDIENCE_MANUAL_RUNBOOK_V1_2026-09-22.md`;
- zero-spend verification of created audiences.

Future account `560-869-4042 / SWL Consultoria de imoveis` is user-designated but not yet M6-07 preflight validated. User-provided screenshot showed overdue balance / ads not serving; remediation is deferred until paid media is resumed.

Looker Studio is deferred by Product Authority and is not a current blocking action.


## M7-02 Product Truth gate — CLOSED 2026-09-22

The prior P1 Product Truth blockers were closed by direct Product Authority recertification of the current Home commercial state.

Authority:

`docs/product/PA_MNT_HOME_COMMERCIAL_TRUTH_2026-09-22.md`

Re-adjudication:

`docs/qa/MNT_M7_02_PRODUCT_TRUTH_READJUDICATION_2026-09-22.md`

Current severity:

```text
P0 = 0
P1 = 0
P2 = 2
P3 = 0
```

Do not reinterpret the older M7-02 P1 report as current blocking state.


## Commercial Data Plane v3 gate — 2026-09-22

Blocked until provider/publication-owner selection and proof:

- migrating the Home consumer to an unproven remote source;
- direct browser reads from FECH.AI internal operational tables;
- exposing Supabase/service-role/provider secrets in browser code;
- treating repository-local `src-greenn/data/commercial-values.json` as the final independent update medium;
- changing current Home commercial values during architecture migration;
- publishing a candidate snapshot as current without explicit publish authority;
- provider adoption without versioning, rollback, audit and fail-closed proof.

Allowed now:

- provider-neutral schema/contract work;
- candidate snapshot generation from the recertified Home;
- read-only provider discovery;
- projectId/offerId crosswalk and parity validation.

Current Home commercial truth must remain preserved until separately changed by Product Authority.


## M7-13 provider intake gate — CLOSED 2026-09-23

Provider intake completed through `wagnerjfjunior/Blogs-sites-portais-seo` PR #15 and merge `c8cf9c8f49982c30d641b6c590ddf53018802e52`.

Exact-head workflow passed and independent SES Documentation Auditor returned `PASS_WITH_RESIDUAL_RISK`.

No framework lifecycle or registry promotion occurred.

M7-13 is COMPLETE and the M7/RESF closure is recorded in:

`docs/sfjm/MNT_RESF_PROGRAM_CLOSURE_2026-09-23.md`



## Paid-media scope after RESF closure — 2026-09-23

MNT-RESF is closed with 40h explicitly deferred:

```text
M6-07 = 24h / DEFERRED / PAID_MEDIA_FROZEN
M6-08 = 16h / DEFERRED / DEPENDS_ON_M6-07
```

Blocked without a new explicit Product Authority decision:

- creating or activating Google Ads campaigns;
- spending against the R$1,000 ceiling;
- performing M6-08 as if M6-07 existed;
- reclassifying either deferred task as accepted merely to display 100%;
- treating zero-row Ads observation as paid-conversion QA.

A future reopening of M6-07/M6-08 is allowed only as a new paid-media decision and does not reopen the already completed M7 evidence chain automatically.


## Estado atual de pendências — dashboard authority 2026-09-23

Current dashboard/WBS reconciliation:

`docs/sfjm/MNT_DASHBOARD_WBS_STATE_RECONCILIATION_2026-09-23.md`

For current open/deferred visibility, this section supersedes older point-in-time residual/gate wording when the two conflict.

### Deferred paid media

```text
MNT-M6-07 = DEFERRED / PAID_MEDIA_FROZEN / NOT_ACCEPTED / 24h
MNT-M6-08 = DEFERRED / DEPENDS_ON_M6_07 / NOT_ACCEPTED / 16h
```

Blocked until a new explicit Product Authority paid-media decision.

### Commercial Data Plane

Current decomposition:

```text
MNT-CDP-01 = ACTIVE / provider selection
MNT-CDP-02 = PLANNED / public-read + protected-admin-write proof
MNT-CDP-03 = PLANNED / PENDING / spreadsheet-CSV value update path
MNT-CDP-04 = PLANNED / approval-publish-version-rollback-audit
MNT-CDP-05 = PLANNED / NOT_AUTHORIZED / runtime migration
MNT-CDP-06 = PLANNED / E2E update-without-site-deploy + rollback proof
```

Blocked:

- treating spreadsheet/CSV as a direct browser/runtime data source;
- importing spreadsheet values without schema/business validation;
- inventing missing commercial facts during import;
- migrating the site before provider/read/write/version/rollback proof;
- exposing admin/provider secrets in browser code;
- publishing a candidate snapshot without approval/current-pointer semantics.

### Current known residuals

```text
MNT-RES-01 = OPEN / P2 / CAPIITOLO client-side editorial composition
MNT-RES-02 = SITE_SIDE_FIXED / AWAITING_GOOGLE_RECRAWL / NOT_OBSERVED
MNT-RES-03 = NOT_OBSERVED / physical-device mobile QA
MNT-RES-04 = NOT_OBSERVED / screen-reader validation
MNT-RES-05 = NOT_OBSERVED / field CWV / field INP
```

No P0/P1 release blocker is currently open.


## Public surface remediation state — 2026-09-23

Site-side favicon defect is no longer blocked:

```text
/favicon.ico = HTTP 200
format = ICO
public pages = /favicon.ico
Google SERP visual refresh = external recrawl pending
```

Do not treat the lack of immediate Google visual refresh as a code failure.

CAPIITOLO search-variant remediation is live on the single canonical page. Do not create a duplicate `Capitolo` landing page.

Still open:

- CAPIITOLO client-side editorial composition — P2;
- physical-device QA — not observed;
- screen-reader validation — not observed;
- field CWV / field INP — not observed.

Paid-media and Commercial Data Plane blocks remain unchanged.


## MNT-PERF-01 remediation gate — 2026-09-23

Authorized now:

- read-only/live performance measurement;
- cold/warm favicon request timing;
- Lighthouse mobile batteries;
- comparison with prior accepted evidence;
- exact prior-deployment control if accessible;
- evidence/adjudication.

Not authorized automatically:

- removing favicon declarations;
- changing favicon files again;
- adding/removing preload;
- changing cache headers;
- changing hero/media;
- changing GTM/GA4;
- changing Form46;
- changing commercial data;
- deploying a remediation candidate.

Reason:

```text
favicon visual = WORKING / USER_CONFIRMED
perceived delay = USER_REPORTED
LCP regression = NOT_PROVEN
```

Any runtime remediation requires evidence from MNT-PERF-01 plus a separate Product Authority decision.


## Rastreabilidade / direct-main

Governed by:

`docs/governance/MNT_CHANGE_TRACEABILITY_STANDARD_V1.md`

Blocked as normal workflow:

- material direct-to-`main` commits without PR;
- material mutation documented only in chat;
- merge without exact-head validation where applicable;
- production claims without deployment/source-SHA resolution;
- declaring failed/superseded attempts as if they never occurred;
- leaving `CURRENT`/status/read-model pointers stale after a material sequence.

Four Sep-24 direct-main source-data commits are historical process exceptions and are reconciled in:

`docs/governance/MNT_TRACEABILITY_AUDIT_2026-09-25.md`

## Current performance gate

`MNT-PERF-02` is COMPLETE / evidence canonicalized / no runtime mutation.

Canonical evidence:
`docs/performance/MNT_PERF_02_CURRENT_RUNTIME_VERIFICATION_2026-09-25.md`.

Remediation backlog:
`GitHub issue #266`.

Blocked until a separately authorized bounded remediation slice:

- changing Home YouTube/hero behavior;
- changing DSG or CAPIITOLO media/runtime;
- further Elo asset/runtime mutation;
- changing Ária gallery/thumb sources;
- changing GTM/GA4 to chase lab TBT/LCP;
- changing Form46, commercial data, SEO/canonical/schema or paid media as part of performance remediation;
- treating Lighthouse TBT as field INP;
- batching multiple route remediations into one unbounded change.

Allowed without new runtime authorization:

- read-only investigation;
- source/dimension/byte accounting;
- deterministic candidate design;
- exact bounded remediation proposal for Product Authority decision.


## MNT-PERF-03A post-production gate — 2026-09-25

The Home YouTube intent-load runtime slice is authorized, merged and live at `02feb3804a4a87c6d07bc12a5b9c7b983816b6ed`.

Allowed now:
- five-run Mobile performance remeasurement of Home;
- read-only validation of initial-load network behavior;
- retain/rollback adjudication after measurement.

Still blocked without a new bounded authorization:
- further Home runtime remediation beyond PR #268;
- DSG/CAPIITOLO/Elo/Ária runtime remediation;
- GTM/GA4 changes;
- Form46 changes;
- commercial-data changes;
- paid-media activation;
- claiming LCP improvement before the post-change battery.


## 11. Local Live Sync validation — 2026-09-28

`docs/governance/MNT_LOCAL_LIVE_SYNC_VALIDATION_STANDARD_V1.md` is an approved pre-merge validation option when hosted Preview is unavailable, prohibited, rate-limited or intentionally avoided.

It does not authorize merge/deploy and does not replace Production-only evidence. A local PASS must never be reported as Preview or Production PASS.
