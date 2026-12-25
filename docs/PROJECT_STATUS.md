## 25/12/2026 — Origem do lead no CRM; visita importada no Google Ads

Estado observado em 25/12, 07:50 (BRT): `main` `66cdcdf9`. Motor JavaScript de atribuição sem mudança desde a PR #735; política publicada na #737; contrato M6-02 na #738 (só documentação). **Importação de visita provada com um lead de teste** em 23/12, 17h50; venda, JDP e lead comercial sem importação observada. JDP ligado à mesma planilha, com conversões próprias. Matriz de evidência, lacunas e reversão: [RETORNO_GOOGLE_ADS_GREENN_2026-12-23.md](/docs/measurement/RETORNO_GOOGLE_ADS_GREENN_2026-12-23.md).

| Frente | Situação |
|---|---|
| Motor de atribuição do Form 46 | Em produção pela #735, merge `362d8317`, que incorporou a #734 |
| Greenn → Make → planilha | Ao vivo nas tags 189, 192, 195, 196 e 200; demais sem prova |
| Planilha → Google Ads | Visita do MoreTegra provada com 1 lead de teste; venda e JDP sem prova |
| Termo e número do anúncio | Sufixo salvo segundo o Wagner; sem lead real ainda |
| JDP | Form 48 com origem; estado do site no repositório MoreJardimDasPerdizes |
| Rio, Caminhos da Lapa e Cyrela | Fora do piloto; estado não verificado |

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

## 06/12/2026 — Consent V3 em produção (GTM v14 + PR #689)

Estado verificado em 06/12/2026, `main` `25a3e554`:
- **GTM GTM-PGCR4R47 versão 14 "Live, Latest"**, publicada por Wagner em 05/12/2026 19:44 (15 tags, 14 triggers). Versão 13 (16/10/2026) é o ponto de retorno. Antes de editar o GTM de novo: "Update Workspace".
- **PR #689 integrada** (`25a3e554`, ordem do Wagner): `src-greenn/preview/consent-v3.js` passa a marcar todo `<form>` com `data-clarity-mask="true"` em "só analytics" (também em `DOMContentLoaded`) e não inicia segundo Clarity. CI 5 verdes + 1 skipped; script com `maskForms` confirmado em produção. Nenhum HTML alterado (query `?v=20261125-final` mantida nas 157 páginas).
- **Mapa do Bem Moema:** PR #687 trocou o iframe do Google por OSM estático; PR #688 desfez (página idêntica à de antes do #687). Decisão do Wagner (05/12): **manter o Google**. Sobraram duas correções independentes do mapa: `#!` na linha 1 de `validate-bem-moema-ap0202-product-offer.mjs` e `validate-bem-moema-orbita-graph-parity.mjs`, e `lastmod` do Bem Moema em `sitemap.xml` = 2026-12-05.
- **Testes de produção (06/12, Wagner):** máscara presente em "só analytics" (SP e RJ); replay do Clarity com campos tampados; lead de SP com Análise recusada e Publicidade aceita: chegou no CRM Green (Padrão4 / Qualificação), sem requisição de coleta GA4/Clarity/anúncios no HAR e sem `generate_lead` no Tag Assistant. Detalhe e limites: documento do projeto `claude/consent-v3-resultado-producao-2026-12-06.md`.
- **Decisão (Wagner, 06/12):** leads de SP e Rio ficam no **Pipeline Padrão4**. A etapa de entrada do RJ (Start, registro de 03/12) e a do lead de SP testado (Qualificação) não foram igualadas; configuração da Green, fora do site.
- **Encerramento:** "chega de teste". Não testados e aceitos como risco: Recusar todos (SP e RJ), só marketing em RJ, controle "aceitar tudo" (1 `generate_lead`), HAR fora do Quick Preview, ping `user_engagement` ao recarregar após revogar (não observado neste HAR, cenário não repetido), divergência 15 vs 16 mudanças do diff do GTM. O teste do lead rodou no Quick Preview do Tag Assistant, não no container publicado puro.

**Divergência material (kit defasado):** o topo anterior deste arquivo é de 26/11/2026. Desde então entraram no `main`, por título e sem reconciliação de estado aqui: #665 a #674 e #677 (RESF G01/G02/G03, 26 e 27/11), #679 e #680 (Nova Vivere, 30/11), #682 (Consent V3 e mensuração, 03/12), #687, #688 e #689. PRs abertos (#678, #681, #683 e os rascunhos #684, #685, #686 etc.) são propostas, não estado do `main`; nenhuma foi tocada.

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

## 25/11/2026 — A06-L02C YPY e backlog SEO

PR #627 publicada em `531043561e32c9e6d93e0b7f059a78e3f4fe26c6`, Vercel READY `dpl_3RNRPceJfip42bBuiUhHumxXZ8Wt`, CI 14/14, HTTP 200 YPY e Mozae. A06-L02C autorizada para reconciliação comercial YPY, catálogo e hub; ver `docs/seo/auditorias/2026-11-23/MNT_A06_L02C_YPY_STATUS_2026-11-25.md`. Gates desta release ainda pendentes até evidência live. SEO Control Center permanece BACKLOG, sem implementação. Próxima ação após release: QA/reindexação e estudo Elo Duo. Não substituir pendências históricas de outras frentes.

---

## 24/11/2026 — Rio: #601, #605 e #608 em produção; MNT Órbita integrada (#604)

Main `ed9978d`. As 10 páginas do Rio têm title, meta e H2 alinhados ao estudo; hub e Barra com H2 em pergunta e FAQ novo da Barra; 6 empreendimentos com H2 em pergunta. MNT Órbita (#604, `3fe3b0b`): testes reconciliados, `Product`/`Offer` ausentes de forma temporária e intencional. Pendências: RIIO e `/regioes/` sem H2 em pergunta; reindexação no Search Console; dois validadores que falham (Órbita parity e home-consent). Fonte: `handoffs/CURRENT.md` (24/11) e `docs/seo/MNT_ORBITA_RECONCILIACAO_JSONLD_2026-11-24.md`.

---

## 23/11/2026 — F20 atualizado: FGTS transversal SP, PR #595 DRAFT

| Frente | Decisão posterior do proprietário | Implementado em branch | Bloqueio |
| --- | --- | --- | --- |
| F20 — cluster FGTS residencial SP | “sim, claro” para deixar de priorizar Órbita e incluir prontos de outras regiões, com validador de sitemap exato e sem merge | Guia universal com imagem neutra, CTA catálogo `/?estagio=pronto#oportunidades` e Form46 home, links Elo Duo/Órbita/Soma, trechos contextuais nas páginas Elo Duo e Soma, whitelist de sitemap com teste negativo | CI/LVR/aceite editorial, **merge somente mediante ordem específica** |

Nenhuma página comercial congelada por baseline foi editada, além do link Órbita já presente na primeira fase da PR. A matriz completa de candidatos e ressalvas sobre FGTS estão no dossiê `docs/seo/MNT_FGTS_ORBITA_CLUSTER_2026-11-23.md` §9. O registro F20 anterior abaixo é histórico e foi superado pela decisão atual. F02 H2/H3 permanece aberta.

---

## 23/11/2026 — F20: CLUSTER SEO FGTS/ÓRBITA (proposta isolada)

| Frente | Autorização | Estado nesta branch | Próximo gate |
| --- | --- | --- | --- |
| F20 — FGTS/Órbita + blog Mercado | “ótimo vamos fazer” após proposta de PR isolada sem merge | Artigo HTML, enriquecimento do card FGTS, links internos, hub 13/13, rewrite e sitemap preparados em `feat/seo-fgts-orbita-guia-20261123`; **não integrados à main** | CI, QA `LOCAL_LIVE_SYNC`, aceite do proprietário, autorização específica de merge e verificação Production |

A frente F02 (H2/H3 Lote 1) da seção de 15/11 permanece pendente; não foi substituída em escopo. Fonte: `docs/seo/MNT_FGTS_ORBITA_CLUSTER_2026-11-23.md`. Base live inicial `cc78efe0640bc4af2283f464137849b41afe72f4`; não presumir que main ou produção permaneçam nesse SHA após esta escrita.

---

## 15/11/2026 — INVENTÁRIO DAS FRENTES E MATRIZ DE COBERTURA (reconciliação)

`main` ao vivo na escrita: `0867ba67786f90116b1274b337633425ce123b18`. A próxima ação única está em `docs/NEXT_SAFE_ACTION.md` (15/11) e **este inventário não a altera**: ele existe para que nenhuma outra frente se perca. **PR mesclado não significa tarefa concluída**: a coluna "Estado" separa o que foi verificado no `main` nesta data do que vem só do corpo do PR ou de registro. Não verificado: Vercel/produção (sem acesso nesta rodada), Search Console, Bing, GTM/GA4, Green/CRM.

Legenda de evidência: **[main]** conferido no código do `main` em 15/11; **[reg]** declarado em registro/PR e não reverificado; **[teste]** bateria local de 46 validadores no `main` + docs (43 passam, 3 falham, ver "Validadores").

| # | Frente | PRs | Estado em 15/11 | Falta / critério de conclusão | Dependência e dono |
|---|---|---|---|---|---|
| F01 | SEO SP: H1 estratégicos | #579, #580 mesclados; #581 aberto (rascunho) | H1 de 10 páginas no `main` [reg]; Ampère e desbloqueio de Aria, Mozae, Ledge, Ypy só no #581 | Concluída quando: #581 mesclado com ordem do Wagner; IndexNow de aria, mozae, ledge, ampere, ypy; prioridade no Search Console (Aria, Ledge, Ampère) | Wagner (merge); Claude (IndexNow/GSC depois) |
| F02 | SEO SP: H2/H3 do Lote 1 (**próxima ação**) | nenhum | Não iniciada. Padrão confirmado pelo Wagner em 15/11; texto do padrão só no PR #582 | Concluída quando: títulos copy-first aplicados nas páginas livres, paridade HTML↔JSON-LD, validadores sem regressão, PR em rascunho com antes/depois e **merge autorizado** | Lista do Lote 1 na planilha "Mestre de títulos H1/H2/H3" (Projeto Claude); coluna "Título proposto" RETIRADA |
| F03 | SEO SP: H2/H3 dos Lotes 2 e 3 | nenhum | Lote 2 (exceção exata): Aria, Mozae, Ledge, Ampère, Ypy, Bem Moema e Bem Moema Studios. Lote 3 (congeladas): Garden Design, Nova Vivere, Reserva, Château Jardin; Jerivás tem validador próprio | Depende de F02 e de autorização por página para exceção exata em validador (padrão do #581, com teste negativo) | Wagner autoriza; Claude executa |
| F04 | Links internos / módulo `#mais-no-bairro` | #573, #578 mesclados; #581 aberto | **[main]** 13 de 27 produtos de SP têm o módulo; +5 no #581 = 18. Sem módulo: Bem Moema, Bem Moema Studios, Capiitolo, Château Jardin, DSG Itaim, Garden Design, Jerivás, Nova Vivere, Reserva | Concluída quando as 9 restantes tiverem o módulo ou a exclusão estiver registrada. DSG e Capiitolo são shells: o conteúdo vive em `experiments/<slug>-editorial-v3/` | Mesma autorização de F03 |
| F05 | Time Tegra Vendas no corpo das páginas de SP | #574 mesclado | **[main]** 17 de 27 páginas de produto ainda têm "Sabrina" no corpo (fora rodapé/scripts/estilos). Por heurística de texto, 3 só na frase do estande (Capiitolo, DSG Itaim, Studios Berrini) e 14 com outras menções (Ampère, Aria, Bem Moema ×2, Bueno Brandão, Château, Garden, Jerivás, Ledge, Mozae, Nova Vivere, Reserva, Universo Tatuapé, Ypy). Classificação página a página **não feita** | Concluída quando só restarem a frase do estande (E1), o rodapé (D1) e exceções registradas. Troca nas travadas exige atualizar as versões de referência dos validadores | Autorização do Wagner (validadores/snapshots); Jerivás (E2) exige mudar `validate-jerivas-commercial` |
| F06 | DSG Itaim e Capiitolo | #575, #577 mesclados | [reg] título/descrições por produto e local; sem "últimas unidades" | Título de `/regioes/itaim-bibi/` aguarda o Wagner confirmar o que está à venda no DSG | Wagner |
| F07 | Fontes e créditos no rodapé | nenhum | Não iniciada. Proposta só no PR #582 | **Conflita com o RESF** (ver "Divergências remanescentes" D3). Depende da posição escrita da Tegra Vendas sobre o uso das imagens e do rodapé legal | Wagner decide a regra; Tegra Vendas confirma |
| F08 | Medição SEO | nenhum (planilha no Claude) | Marco 15/11/2026; planilha "Medição SEO — Time Tegra Vendas e links internos (base 14/11/2026)" [reg] | Concluída quando 28 dias de Search Console antes/depois forem comparados; Bing Webmaster conferido por volta de 18/11 | Claude (OpenSEO/GSC) |
| F09 | Indexação e sitemap | #567, #568 mesclados | [reg] IndexNow aceita URLs do Rio; `<lastmod>` nas 83 URLs. **Não reverificado**: IndexNow das 3 URLs do Rio após #567; reenvio do sitemap ao Bing e ao Google após #568 | Concluída quando enviado e confirmado no painel de cada buscador | Wagner/Claude |
| F10 | Rio em produção (canais, form 47, bairros, slugs) | #561–#564 mesclados | **[main]** hub, `/rio-de-janeiro/regioes/` e Barra sem `noindex`; nó `Organization #tegra-vendas` no JSON-LD do hub. Gates de produção **abertos**: P3 (GTM publicado e dimensão `form_id`), P4 (2 defeitos no GTM), P6b, P8 (resposta de negócio da Green no form 47), P9 (consentimento em `/obrigado/`) e P7 (IndexNow/Search Console) | Concluída quando P3, P4, P6b, P8, P9, P7 tiverem evidência de produção. B3 (menu do hub com "Home nacional" e "São Paulo") e S4 (preço visível no RIIO) abertos | Wagner (GTM/Green) + Claude |
| F11 | Rio: preço e selo divergentes do site oficial | nenhum | **[main]** Kronos mostra R$ 1.471.000 e Claris Rosas R$ 3.647.000; o registro de 13/11 (`MNT_RJ_SP_CANAIS…` §14) diz que, nos sites oficiais da Tegra, estavam R$ 1.484.000 e R$ 4.350.000 (promoção até 30/11/2026), e o selo do Kronos seria "Lançamento". **Não reverificado nos sites oficiais** | PR própria com aprovação; valor, FAQ e `priceRange` têm de mudar juntos | Wagner confirma os valores vigentes |
| F12 | Rio: plano SEO por especialista independente | #565 aberto | Era a próxima ação de 13/11. Preservada como frente aberta; superada como "única" pela decisão de 15/11 | Concluída quando o plano das 10 páginas do Rio for entregue e aprovado. **#565 conflita com #584** em `NEXT_SAFE_ACTION.md` e `HANDOFF.md` (ver NSA) | Wagner decide a ordem de merge |
| F13 | Rio: blog e canal | #566, #570 mesclados | [reg] 8 posts do Rio no canal RJ, sem Sabrina. Posts do blog não carregam GTM (cliques não medidos); "Continue sua busca" do post da orla aponta para páginas de SP | Decisão do Wagner se medir o blog do Rio e trocar o bloco | Wagner |
| F14 | Complexo Lapa–Pirituba | #551–#558 mesclados | **Não reverificado** desde 05/11: QA visual no iPhone do cenário 3 pós-#550 pendente; editores C8/C9 só na branch divergente, sem coordenadas, **sem autorização de merge**; versão V2 isolada (#554–#558) | Concluída quando houver captura/QA de iPhone e decisão sobre C8/C9 | Wagner (iPhone); Claude |
| F15 | Validadores e CI | #571, #572, #576 mesclados | **[teste]** 43 de 46 passam. Falham os 3 de sempre: `test-riio-gallery-20261028` (falta `jsdom`), `validate-home-consent-desktop-width` (guarda de PR antigo), `validate-mercado-editorial-20261028` (compara `vercel.json.redirects` com baseline antigo) | Decisão do Wagner: aposentar os dois obsoletos e atualizar o baseline do terceiro. Follow-up do #571: atualizar o Playwright 1.55.0→1.61+ e voltar ao ubuntu-26.04. Por que `postal`/`schema-parity`/`draft-quality` só rodam em PR que toca `empreendimentos/**` ou blog: ver `MNT_SESSAO_TIME_TEGRA_DSG_LIMPEZA_2026-11-15.md` | Wagner autoriza mudança de validador |
| F16 | Blog / Mercado / RIIO (out/2026) | #507 e anteriores | [reg] 12 artigos Dicas e 11 Mercado/RIIO publicados; indexação no Google confirmada pelo Wagner só para os 12 Dicas. Pendentes em 28/10: QA visual independente, testes oficiais schema/performance, entrega CRM do lote; favicon com chamado aberto; redirects e cobertura Bing | Não reverificado. Prioridade de negócio: cliques qualificados | Wagner/Claude |
| F17 | Programa M5–M7, mídia paga | histórico | RESF fechado; **mídia paga congelada** (M6-06). Previsão residual do programa: 40 h no JSON derivado, não reverificada | Qualquer gasto exige aprovação explícita | Wagner |
| F18 | Topo do funil (portal neutro, API Órulo) | nenhum | Não iniciada; repo `orulo` sem código; exige domínio próprio | Sem critério definido | Wagner |
| F19 | Ponto de entrada SFJM | #583, #584 abertos; #582 aberto | Esta reconciliação. Teste de retomada T0/T1 (Claude e ChatGPT) **não executado** | Concluída quando #583 e #584 forem mesclados com ordem do Wagner e o teste T1 passar; esperado depois: gate de migração PASS | Wagner |

### Regras vigentes (fonte)

- **SP:** corpo das páginas usa "Time Tegra Vendas"; o rodapé mantém Sabrina da Tegra, CRECI-SP 209.905-F, telefone, endereço e perfil (D1); JSON-LD não muda (D2); WhatsApp (11) 96077-9328 e Form 46 (D4); frase do estande fica com o nome (D5). Fonte: `MNT_ATENDIMENTO_TIME_TEGRA_VENDAS_SPEC_2026-11-14.md`. Home só de SP: `MNT_RJ_SP_CANAIS…` §11.
- **Disponibilidade:** nunca publicar unidades vivas nem "últimas unidades". Espelho de vendas: azul = vendida, branca = disponível. Endereço exato só no rodapé. Fonte: `MNT_SESSAO_TIME_TEGRA_DSG_LIMPEZA_2026-11-15.md`.
- **RJ:** central RJ (11) 95166-7227, Form 47; nenhuma menção à Sabrina, ao CRECI de SP nem a "equipe Tegra Vendas" (R7); `telephone` do estande com a central RJ por decisão de 13/11; slugs `/rio-de-janeiro/regioes/...`, sem 301 de `/rj/regioes/`. Fonte: RESF guardrails 09/11, `MNT_RJ_SP_CANAIS…` §10, §13, §14.
- **RESF:** R1 (sem links para fora do funil, inclusive sites oficiais da Tegra, exceto o tour 360), R2 (mídia só de ativos Tegra/Green/próprios), R3 (a página de venda não se justifica: sem texto de proveniência), R5, R6. Fonte: `docs/frameworks/resf/v1/RESF_CONVERSION_GUARDRAILS_2026-11-09.md`; validador `validate-resf-conversion-guard.mjs`.
- **Validadores:** nenhuma alteração de validador sem autorização do Wagner (E5); exceção exata com teste negativo é o padrão do #581.

### Divergências remanescentes (decisão do Wagner; não resolvidas por este documento)

- **D1 — #565 × #584** em `NEXT_SAFE_ACTION.md` e `HANDOFF.md` (conflito simulado, ver NSA).
- **D2 — RESF R7 × #574.** A última linha da R7 diz que "São Paulo não muda: Sabrina, ..., CTAs e JSON-LD preservados". O #574 trocou textos e CTAs do corpo das páginas de SP para "Time Tegra Vendas" (JSON-LD e rodapé preservados). A regra escrita está defasada em relação à decisão de 14/11. Alterar a regra exige o Wagner (Product Authority).
- **D3 — Fontes e créditos × RESF R1/R3.** A proposta do PR #582 inclui link para a página oficial da Tegra (a R1 proíbe link para site oficial da Tegra, exceto tour 360) e texto de origem das informações (a R3 proíbe texto de proveniência). Antes de F07, o Wagner decide: emendar a regra ou reduzir o bloco a crédito de imagem sem link.
- **D4 — Prompt do PR #582** manda ler `docs/sfjm/HANDOFF.md` e não cita bootstrap, NSA, BLOCKED nem `.sfjm/project.json`. Fora das branches autorizadas nesta rodada; correção proposta: apontar para `CLAUDE.md` e para o topo do NSA.
- **D5 — Banner de 28/10 no topo do bootstrap** ("cliques qualificados") e os três JSON derivados (28/10): marcados como superados em #584; a verdade segue no NSA.

---

## 05/11/2026 — STATUS LIVE: COMPLEXO LAPA–PIRITUBA

Consultar **`docs/sfjm/MNT_COMPLEXO_HANDOFF_INTEGRAL_ESTADO_LIVE_2026-11-05.md`** para histórico completo e baselines. Releases #542–#550 `MERGED`. Funcionalidade em `main` no commit `0f5a059d1c42b1ad4b33c96e5a542a18e8d6181c`; Vercel Production READY `dpl_7BY6Jjk6Vq3vdh9WBAtspJtCSX7q` e alias www sem erro. Rollback anterior: `dpl_NNXvsx7EyThGjhiuyERzvrnkLFSW`. C3 recebeu resize responsivo via PR #550; **QA visual no iPhone pós-publicação pendente**. Editor C8/C9 não publicado, branch divergente. Não confundir status de implementação/compilação com aceite visual.

---

## 02/11/2026 — Capa única PR #533 PUBLICADA para teste

Autorização do usuário: “Vou testar em produção mas cuide do rollback”. PR #533 MERGED, runtime `60b8bdb839e3a34f987f80558595188e7c683305`; Vercel `dpl_GaocVCL1UD8UMrTbLp7R3oP3Prg8` READY com alias www sem erro. HTTP 200, capa presente e cards antigos ausentes; três acessos conferidos em browser de produção. Aceite do proprietário e teste físico mobile pendentes. Supera a espera por LVR descrita abaixo.

Rollback preparado e não executado: deployment anterior `dpl_4vAHBB7UXbyYX3JofdaojFnwXoYK`, source `96703353b0bc6b6bffbc5ca2bb0c6eb3602a2022`. Procedimento: `docs/sfjm/MNT_COMPLEXO_CAPA_UNICA_RELEASE_PR533_2026-11-02.md`. Preservar trajetos, curvas e carros.

---

## 02/11/2026 — Capa única solicitada: candidato para LVR

Os três cards foram substituídos, na branch `ux/complexo-capa-unica-20261102`, pela capa fornecida pelo usuário, com três acessos funcionais e botões mobile. Detalhes e QA: `docs/sfjm/MNT_COMPLEXO_CAPA_UNICA_2026-11-02.md`. **Sem merge ou novo deploy de produção nesta etapa.** Produção permanece PR #532. Próximo: avaliação visual no LVR desta branch; preservar geometria e animação dos três simuladores.

---

## 28/10/2026 — ESTADO VIGENTE: Mercado e RIIO em produção (PR #507)

**Supera os avisos históricos de preparação/noindex abaixo para estas 12 páginas.** PR #507 MERGED; head final `99ff6710b1d792468d43a8cca3f38c1fc1b7b3e8` com 10/10 checks SUCCESS; merge/runtime `0b1de5b1218fb1c4c83c2683366bdfe11ad60d44`; Vercel Production READY `dpl_8iiXm3RtVDbMhNSbHdpaJBq6KjjG`. Onze artigos Mercado + RIIO HTTP200, indexáveis, canonical www e JSON-LD sintaticamente válido; hub/Blog/catálogo/sitemap atualizados (73 URLs no sitemap). Isso não comprova indexação Google/Bing.

Ler integralmente `docs/sfjm/MNT_MERCADO_RIIO_PRODUCAO_CONTINUIDADE_2026-10-28.md` e JSON homônimo. Preservar cards/badges/rodapé RESF, IPTU atemporal, novo hero Inventário, ficha integral/galerias/bairro do RIIO e atendimento inicial remoto sem credencial RJ inventada. QA visual independente, testes oficiais schema/performance e entrega CRM do lote seguem pendentes. Não reabrir redação/publicação do lote. Próxima ação: resolver live e QA pós-release em leitura; prioridade de negócio continua cliques qualificados. Este pedido atualiza documentação, sem novo runtime/Core/CRM/campanhas. Prompt: `handoffs/PROMPT_RETOMADA_MERCADO_RIIO_2026-10-28.md`.

---

## 28/10/2026 — Revisão solicitada no LVR, PR507

Correções de cards/badges RESF, IPTU atemporal, hero de Inventário e primeira página RJ **RIIO by Piero Lissoni**, escolhida pelo usuário. Dossiê: `docs/editorial/mercado-2026-10-28/revisao-usuario-2026-10-28.md`. Mesma branch de preparação; noindex, sem merge/publicação. Após atualizar LVR, revisar novas telas e fluxo inicial RJ. A leitura da aba do usuário ainda mostrou o hero/dock anteriores; não confundir isso com QA dos novos arquivos.

---

## 28/10/2026 — Candidato Mercado: onze artigos preparados, sem publicação

Somente nesta branch de preparação: `editorial/mercado-11-preparacao-20261028`. Onze textos/HTML noindex e matriz de 61 termos preparados para avaliação; nenhuma publicação ou alteração da produção. Recibo: `docs/sfjm/MNT_MERCADO_11_PREPARACAO_2026-10-28.md`; pacote: `docs/editorial/mercado-2026-10-28/README.md`. Revisão editorial/visual e testes oficiais continuam pendentes; merge/indexação requerem autorização individual. Esta nota não promove o candidato a estado integrado nem substitui históricos de release abaixo.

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

## Continuidade após autorização e falha do handoff — 26/10/2026

O usuário autorizou o navegador isolado. O acesso chegou ao CAPTCHA de tráfego incomum; repasse de controle não funcionou para o usuário e uma recarga manteve o bloqueio. Não houve tentativa de resolver ou contornar o CAPTCHA. Schema.org e Google Rich Results permanecem NÃO EXECUTADOS. Sem nova solicitação de autorização para o mesmo acesso.

As cinco imagens de abertura antes pendentes foram substituídas por ilustrações editoriais conceituais geradas com IA, explicitamente identificadas, sem retratar/atribuir características a empreendimentos Tegra. WebP 1200px, de 38.020 a 139.316 bytes. PRs #487/#489/#491/#492/#493 atualizadas; 20/20 workflows SUCCESS nos novos heads. As demais PRs preservam os heads anteriores. As dez continuam Draft/noindex; nenhuma publicação ou submissão. QA visual mobile/desktop e performance continuam pendentes. Este adendo supera somente a pendência de mídia e os SHAs anteriores dessas cinco PRs; não transforma CI em teste visual.

## 2026-10-26 — Dez artigos Dicas & Decoração preparados; release bloqueado por QA

- Prompt mestre autoriza os dez releases individualmente após gates, sem novas aprovações editoriais repetidas. Dez pesquisas lidas integralmente e dez textos autorais implementados em PRs Draft **#486–#495**; quatro workflows por head, **40/40 SUCCESS**. JSON-LD/SEO estruturais verificados; isso não comprova render mobile, testes oficiais ou indexação.
- **0 novos artigos publicados/submetidos.** Robots noindex, sitemap e origens preservados. Schema.org/browser e instalação de navegador local bloqueados pela revisão automática; render mobile/performance não executados. Faltam heroes para garagem, brinquedoteca, quadras, recarga e Claris; demais mídias exigem revisão visual.
- Recibo e DE/PARA completos: `docs/sfjm/MNT_DECOR_10_EXECUCAO_2026-10-26.md` + JSON homônimo. Preservar arquivos de pesquisa/hashes e recibos individuais nas PRs. Retomar do código pronto, sem reiniciar a redação ou pedir reenvio das fontes já localizadas.
- Próximo: resolver bloqueio de validação/mídias, reconciliar cada branch com main (categoria/vercel compartilhados), validar e publicar sequencialmente conforme autorização. Nunca marcar CI como teste Google/mobile e nunca submeter noindex.

## 2026-10-26 — Blog: modelo editorial ampliado com cards de empreendimentos (USER_APPROVED)

- Após publicação do Artigo 2 de iluminação natural (PR #483, merge `d18c2ccb0ce8f4e249b25f6b7de9fcf06298cd3f`; indexação PR #484, merge `419431cfa5e092d55c5cc059094b1d29f6b4a6e0`), proprietário aprovou adendo ao padrão do Blog V1: cards horizontais de empreendimentos pertinentes ao assunto, com relação factual verificável e links canônicos, sem obrigatoriedade em toda pauta. Regras e QA SEO/mobile em `docs/sfjm/MNT_BLOG_PADRAO_EDITORIAL_V1_2026-10-26.md` §5A. Atualização documental; produção inalterada.

## 2026-10-26 — Blog MoreTegra: padrão editorial V1 aprovado

- Primeira página autoral (cozinha de apartamento) publicada via PRs #478–#481; proprietário aprovou reutilizar seu padrão **visual, editorial e operacional**, não o texto nem a indexação automática. Padrão: `docs/sfjm/MNT_BLOG_PADRAO_EDITORIAL_V1_2026-10-26.md`. Continuidade: segundo artigo com brief original, DE/PARA, PR individual, QA, merge e gate separado para indexação. Esta atualização é documental, sem alteração de runtime.

## 2026-10-26 — Handoff Bing / IndexNow / proteção de originalidade (DOCUMENTATION_ONLY)

- **LEITURA OBRIGATÓRIA antes de retomar SEO/Bing/IndexNow:** `docs/sfjm/MNT_BING_INDEXNOW_EDITORIAL_CONTINUITY_2026-10-26.md` em conjunto com `docs/sfjm/MNT_BLOG_ORIGINALIDADE_INTEGRAL_HANDOFF_2026-10-20.md`. Preservar decisões comerciais #472/#474, handoffs anteriores e proteção `EDITORIAL_PENDING/noindex`. Investigação do Bing confirmou `noindex,follow` **em um artigo específico**; não extrapolar para os outros 19 avisos. 46 URLs MoreTegra + 6 Caminhos enviadas ao IndexNow; submissão não é indexação. Nenhuma alteração runtime autorizada nesta atualização documental.

## 2026-10-23 — Release comercial Match Point PR #474

- USER_APPROVED, CI 17/17 PASS, merge squash `89bf0182d4e190fcc47a09fa7e157c0856579894`, Vercel Production READY `dpl_qcM2JvYTUF2TsFMsPiHMkUcQcyFe` com SHA idêntico. Atualização de Home, studios e páginas exatas em condições YPY, Mozae, Ária, Órbita, Bem Moema e Garden Design. Fonte: `docs/sfjm/MNT_PR474_MATCHPOINT_PRODUCTION_RELEASE_RECEIPT_2026-10-23.md`. Não inferir HTTP/browser externo, lead real ou vigência de campanha apenas do CI.

## 2026-10-23 — Ampère + CAPIITOLO: release PR #472

- USER_APPROVED em LVR Live Sync: condições comerciais, seletor, WhatsApp RESF, hero e FACTS 2×2 mobile. PR #472 13/13 CI PASS no HEAD `d9c9ce3`; squash na main `6d20e9102659c3288f7da18ac20871138904b2a2`. Vercel Production READY deployment `dpl_AfKcdWavJxVEskWGSwUkMBpGZYH9` com SHA de runtime idêntico.
- Limites: HTTP/browser público pós-release, Form46 real/CRM, GA4, CWV e indexação NOT_VERIFIED; não inferir esses resultados de CI/READY. Dados aprovados: Ampère unidade 62 R$ 3.990.700/R$ 3.791.165; CAPIITOLO unidade 33 R$ 3.350.000/R$ 3.135.000.
- Recibo: `docs/sfjm/MNT_AMPERE_CAPIITOLO_PR472_PRODUCTION_RELEASE_RECEIPT_2026-10-23.md`.

## 2026-10-20 — Blog: nova diretriz editorial de originalidade integral

- Proprietário identificou risco de slugs, H1 e conteúdo excessivamente parecidos com o blog Tegra. A revisão de Lapa (#462) estabelece o padrão autoral para o **inventário inteiro**.
- Catálogo de referência: 48 cartões (12 Mercado, 12 Dicas & Decoração, 12 Lifestyle, 12 Tegra+), sem inferir 48 páginas efetivamente indexadas; marcadores `EDITORIAL_PENDING/noindex` requerem inspeção do HTML e da rota.
- Próximo gate: matriz auditável URL/status/slug/H1/title/intent/conteúdo vs referências Tegra, plano de migração por lotes e aceitação do usuário. Sem autorização de substituição ou merge em massa.
- Documento canônico: `docs/sfjm/MNT_BLOG_ORIGINALIDADE_INTEGRAL_HANDOFF_2026-10-20.md`. Esta entrada registra decisão e não declara artigos revisados ou publicados.

## 2026-10-19 — Hub regional SEO/RESF, PR #440 em produção

- PR #440 MERGED via squash `f9960079cd43aad3ee880b0ce17e71888a31d40f`; Vercel Production READY `dpl_2J3Wz6khzVc8LzPQ5PYUNnvTviHF` no mesmo SHA. Dois workflows observados SUCCESS (favicon e duas imagens). Usuário confirmou aceite visual.
- `/regioes/`: indicadores regionais informativos, compra na planta, financiamento, atendimento consultivo Sabrina antes do FAQ; três CTAs (Formulário, Ligar, Mensagem WhatsApp) por guia, Sabrina e FAQ, rodapé RESF. PR #439 encerrada sem merge como redundante.
- Não declarar PASS para HTTP independente, mobile real, Form46/CRM, GA4/GSC ou ranking. Cluster VNC permanece IN_PROGRESS. Recibo: `docs/sfjm/MNT_REGIOES_PR440_RELEASE_ACCEPTANCE_2026-10-19.md`.

## 2026-10-18 — Vila Nova Conceição: Bueno Brandão aprovado; cluster ativo

- Bueno: PR #428 MERGED, CI 8/8 PASS; production READY `dpl_2iru2kNyo13qK2NQpSAjdDz4oMvR` no merge SHA `44e44c370d1c53a45a7f12d52c157cc12be4b4ef`; USER_APPROVED. Preservar fatos e textos comerciais.
- Tièl e página da região: existentes, ainda não auditadas neste ciclo; cluster `IN_PROGRESS`, não marcar CLOSED.
- Evidências e plano: `docs/sfjm/MNT_VNC_CLUSTER_HANDOFF_2026-10-18.md`.

## 2026-10-16 — Órbita PR #418: merge e aceite visual de produção (handoff atual)

- PR [#418](https://github.com/wagnerjfjunior/MoreNumTegra/pull/418) **MERGED** na main, squash SHA `6bffd089ee3cf7b5da6ea5cee8013e2f26567fa8`; head validado `63d596a29f063a3c261a8af7e8e4ceb5e509d789`; **12/12 GitHub checks SUCCESS** no head da PR.
- Vercel Production deployment `dpl_33MEpNw9UHJ9xQCaG5nFuXR5eefx` **READY**, SHA do deployment igual ao merge. Host canônico: `https://www.moretegra.com.br/`.
- Alterações: dois cards comerciais do Universo Tatuapé Órbita na Home e seletor na página exata por `?unidade=2408#valores` e `?unidade=1305#valores`; schema Product/Offer de referência 2408 alinhado e validators `verify`/`postal` reconciliados.
- **USER_CONFIRMED**: usuário testou Home e ambas URLs públicas, inclusive com `utm_source=chatgpt.com`, e confirmou funcionamento; capturas mostram 2408 (51 m², 2 dormitórios, vaga, R$ 540.000) e 1305 (69 m², 3 dormitórios, vaga, R$ 655.000), seleção visual correta. Isso é aceite **visual/funcional do seletor em desktop**, não certificação de todos os fluxos.
- **OPEN/NOT_VERIFIED**: submissão real e contexto de unidade no Green Sales Form 46, mobile touch/responsividade, métricas Lighthouse/CWV, inspeção independente de HTTP/SEO e indexação. Não marcar esses gates PASS sem evidência.
- Rollback rastreável: reverter o squash commit `6bffd089ee3cf7b5da6ea5cee8013e2f26567fa8` por PR governada após análise de impacto, sem reset forçado da main.
- **Próxima ação segura deste slice:** QA mobile + Form 46 (preferir validação sem lead real; envio real apenas com consentimento/teste autorizado), e inspeção SEO/HTTP; registrar evidências e encerrar o slice. Outras páginas exigem gate próprio.
- Recibo detalhado: `docs/sfjm/MNT_ORBITA_PR418_PRODUCTION_ACCEPTANCE_2026-10-16.md`.

## 2026-10-14 — RESF adendo de descoberta por IA (documentação em homologação)

- O contrato RESF V1 passa a explicitar `/llms.txt` (índice editorial de regiões/empreendimentos) e `/.well-known/ai.txt` (preferências de uso de IA, draft não normativo) com ownership, gatilhos de atualização, validação HTTP e rollback.
- Identidade comercial protegida: Sabrina da Tegra, Tegra Vendas, CRECI-SP 209.905-F, WhatsApp +55 11 96077-9328; no estande, solicitar expressamente Sabrina da Tegra.
- Referência integrada pré-adendo: PRs #399/#401/#402, SHA `b23ccdb205b2956beeeb411adc82011de6c91425` e Vercel Production READY. HTTP 200 individual, ingestão por IA e rankings não certificados.
- A presente mudança é documental: não altera políticas de IA existentes, rotas, Form46 ou páginas. Não representa auditoria site-wide concluída.

## 2026-10-12 — RESF V1 fechamento operacional para reutilização

```text
RESF_V1_STANDARD = CANONICAL_AND_SCALE_READY
RESF_V1_CONSUMER_STANDARD = docs/frameworks/resf/v1/EXACT_PROJECT_PAGE_BUILD_STANDARD_V1_2026-10-11.md (inclui adendo §10)
RESF_TIEL_RECEIPT = docs/frameworks/resf/v1/RESF_TIEL_RELEASE_EVIDENCE_AND_SCALE_HANDOFF_2026-10-12.md
TIEL_PR_395 = MERGED / 57970a878b08b0dde577b3af00a323ab91684cae
TIEL_PR_396 = MERGED / b2e02ace0d1391f6570f14fa7c056e9defb41b8b
TIEL_VERCEL_PRODUCTION = READY / dpl_HSMTSZnARCDKwDDVei6YDUGZT7EF / SHA b2e02ace0d1391f6570f14fa7c056e9defb41b8b
TIEL_LEAD_AND_VISUAL = USER_CONFIRMED
TIEL_PR_395_396_CI = 8_OF_8_SUCCESS_PER_HEAD
TIEL_EXTERNAL_HTTP_AND_LIGHTHOUSE = NOT_INDEPENDENTLY_VERIFIED
TIEL_EFFECTIVE_GOOGLE_INDEXATION = NOT_YET_CONFIRMED
APPROX_30_PAGES_TO_REVIEW = USER_REPORTED / UNINVENTORIED
BULK_MIGRATION = NOT_AUTHORIZED
```

RESF specification is now the baseline for future *bounded*, fact-governed exact-project updates. This documentation closes the standard; it does not mark all pages completed or implicitly waive gates for individual commercial claims, images, mobile QA, Form 46, consent, search metadata, or production acceptance. Older checkpoints below are historical.

## 2026-10-11 — RESF V1 closure reconciliation (current documentary status)

```text
RESF_V1_EXACT_PROJECT_BUILD_STANDARD = CANONICAL_FOR_NEW_EXACT_PROJECT_BUILDS
PR_390 = MERGED
PR_391 = MERGED
GITHUB_MAIN_OBSERVED_BEFORE_POINTER_RECONCILIATION = 40946fed2d7dcc3729361f391a9f9a80b997ae78
LATEST_READY_WEB_RUNTIME = b6497954e45d77cf37dd639dbea3c18bd29a4040
LATEST_READY_PRODUCTION_DEPLOYMENT = dpl_6QQCpeSGVrpVJsFkap9o99Zbbw3M
DOCS_ONLY_DEPLOYMENTS_390_391 = CANCELED
AMPERE_POST_RELEASE_FUNCTIONAL_QA = OPEN
```

Build standard: `docs/frameworks/resf/v1/EXACT_PROJECT_PAGE_BUILD_STANDARD_V1_2026-10-11.md`.
Release closure evidence: `docs/frameworks/resf/v1/RESF_EXACT_PROJECT_RELEASE_CLOSURE_2026-10-11.md`.
GitHub merged docs are canonical independently of a Vercel docs-only build. Do not label Ampère live mobile/form/performance/Google checks PASS without new evidence. Subsequent exact-project work uses independent scoped Product Authority gate; RESF V2 drafts are not automatically promoted.

# 2026-10-06 — Current runtime/search-image reconciliation

```text
CANONICAL_RUNTIME_SHA = 1ec9cc1ad812d4e0b9f81b1713fe8d07560d502c
PRODUCTION_DEPLOYMENT = dpl_6LJK4RRu41AGN8LwivL32det2rBN
PRODUCTION_STATE = READY
CANONICAL_HOST = https://www.moretegra.com.br/
LP_HOST = permanent 308 -> www.moretegra.com.br
GSC_LP_CHANGE_OF_ADDRESS = USER_CONFIRMED_ACTIVE / start 2026-10-06
```

Release sequence now integrated:
- #352 favicon source/package;
- #353 Mozae search-image ownership;
- #354 Mozae one-band facts pattern + gallery order;
- #355 Home 1200x630 primary image + delayed muted autoplay + mobile negotiation-block relocation.

Durable evidence:
`handoffs/HANDOFF-2026-10-06-SEARCH-IMAGE-FAVICON-HOME-GSC.md`

Residuals:
- Google SERP/AI thumbnails remain external, query-dependent and asynchronously reprocessed;
- Home/Soma may still show Sabrina in some queries;
- Mozae can already show a project image in product-specific/AI contexts;
- no further Home image churn is justified until recrawl/observation evidence is collected.

# Status do Projeto — MoreNumTegra

Atualizado em `2026-09-28`.

Fonte canônica: GitHub `main`. Resolver estado live antes de qualquer mutação.

## 1. Estado integrado

```text
CANONICAL_MAIN_RUNTIME = 95567db0d16e15d2c6971d8047ab7327d3171578
PRODUCTION_DEPLOYMENT = dpl_4r1JK6YPLsQC99dPumd8i7SCuwJW
PRODUCTION_STATE = READY

MNT-RESF = CLOSED / COMPLETE_WITH_DEFERRED_PAID_MEDIA_SCOPE
MNT-M5 = COMPLETE / ACCEPTED
MNT-M6 = DEFERRED / PAID_MEDIA_FROZEN / 40H_UNACCEPTED
MNT-M7 = COMPLETE / ACCEPTED
MNT-M7-01 = COMPLETE / NO_ACTIVE_PREVIEW_CANDIDATE / EXISTING_RELEASE_EVIDENCE_REUSED
MNT-M7-02 = COMPLETE / ACCEPTED_WITH_P2_RESIDUALS
MNT-M7-03 = COMPLETE / ACCEPTED
MNT-M7-04 = COMPLETE / ACCEPTED
MNT-M7-05 = COMPLETE / ACCEPTED
MNT-M7-06 = COMPLETE / ACCEPTED / P0_P1_GATE_PASS
MNT-M7-07 = COMPLETE / ACCEPTED
MNT-M7-08 = COMPLETE / ACCEPTED_BY_SUPERSESSION
MNT-M7-09 = COMPLETE / ACCEPTED
MNT-M7-10 = COMPLETE / ACCEPTED
MNT-M7-11 = COMPLETE / ACCEPTED / PAID_MEDIA_FROZEN
MNT-M7-12 = COMPLETE / ACCEPTED
MNT-M7-13 = COMPLETE / PROVIDER_INTAKE_MERGED
MNT-M6-01 = COMPLETE / DESIGN_CANONICALIZED / NO_RUNTIME_MUTATION
MNT-M6-06 = COMPLETE / BUDGET_SPEND_POLICY_AUTHORIZED / PAID_MEDIA_FROZEN
MNT-M5-01 = COMPLETE / ACCEPTED_WITH_EXPLICIT_RESIDUALS
MNT-M5-02 = COMPLETE / LAB_BASELINE_ESTABLISHED / FIELD_CWV_NOT_OBSERVED
MNT-M5-03 = COMPLETE / STRATEGY_ESTABLISHED / NO_RUNTIME_MUTATION
MNT-M5-04 = COMPLETE / PRODUCTION_REGRESSION_PASS / PHYSICAL_DEVICE_NOT_OBSERVED
MNT-M5-05 = COMPLETE / ARCHITECTURE_CANONICALIZED / NO_RUNTIME_MUTATION
MNT-M5-06 = COMPLETE / PRODUCTION_JOURNEY_PASS / SEARCH_VARIANT_PRESERVED
MNT-M5-07 = COMPLETE / PRODUCTION_GA4_PASS / GTM_VERSION_12_LIVE
MNT-M5-08 = COMPLETE / CRM_HANDOFF_CONTRACT_CANONICALIZED / NO_RUNTIME_MUTATION
MNT-M5-09 = COMPLETE / CONVERSION_QA_PASS / NO_RUNTIME_MUTATION
MNT-M5-10 = COMPLETE / ACCEPTED / CANDIDATE1_RETAINED / TARGET_PASS / PERFORMANCE_DIRECTION_INCONCLUSIVE

FORECAST_TOTAL_HOURS = 1240
ACCEPTED_SCOPE_EQUIVALENT_HOURS = 1200
REMAINING_FORECAST_HOURS = 40
ACCEPTED_PERCENT = 96.77
```

## 2. M5-06 CTA/Form journey

Canonical evidence:

`docs/conversion/MNT_M5_06_CTA_FORM_JOURNEY_CLOSURE_2026-09-20.md`

Runtime PR #189 introduced allowlisted CTA -> Form 46 intent preservation.

Examples:

- Home `Quero negociar meu cenário` -> `Negociar meu cenário`;
- Ária `Agendar uma visita` -> `Agendar visita`;
- Ária `Simular possibilidades de pagamento` -> `Simular forma de pagamento`;
- CAPIITOLO `Receber condições` -> `Condições e disponibilidade`;
- CAPIITOLO `Agendar visita` -> `Agendar visita`.

Candidate validation:

`35543109536 / SUCCESS`

Production validation:

```text
RUN = 35543247914
PASS = 24
FAIL = 0
TOTAL = 24
ARTIFACT = 10615004501
```

No validation lead was submitted.

## 3. CAPIITOLO / Capitolo

Official brand/title/H1 remain `CAPIITOLO`.

The same canonical exact-project page now naturally covers `Capitolo Tegra` and `Capitolo by Piero Lissoni`.

No alias/duplicate route was introduced and the canonical remains:

`https://www.moretegra.com.br/empreendimentos/capiitolo-piero-lissoni/`

## 4. Production

```text
CANONICAL_HOST = https://www.moretegra.com.br/
PRODUCTION_SOURCE_SHA = 95567db0d16e15d2c6971d8047ab7327d3171578
PRODUCTION_DEPLOYMENT = dpl_4F8SF29FyNj7EcpyqM9zT57oYAoi
PRODUCTION_STATE = READY
```

## 5. M5-07 — Lead semantics

Status:

```text
MNT-M5-07 = COMPLETE / PRODUCTION_GA4_PASS / GTM_VERSION_12_LIVE
```

Canonical decision packet:

`docs/conversion/MNT_M5_07_LEAD_SEMANTICS_DECISION_GATE_2026-09-20.md`

Existing contracts resolve all currently observed semantic mappings except one: `Simular forma de pagamento`.

Product Authority approved on 2026-09-21:

- `Simular forma de pagamento` remains precise in Form 46/Green CRM;
- Measurement normalizes that action to `negotiate_scenario / form / SECONDARY`;
- controlled `project_name` / `offer_name` must continue through `mnt_lead_success` and the GA4 `generate_lead` destination;
- no visitor PII or raw `texto-livre` enters Measurement.

M5-07 is accepted. Progress is `864 / 1240h = 69.68%`.

MNT-M5-07, MNT-M5-08 and MNT-M5-09 are complete. MNT-M5-10 is active; Slice 01 is complete and the next slice requires a new Product Authority decision.

## 6. M5-07 GTM Preview validation

Evidence: `docs/conversion/MNT_M5_07_GTM_PREVIEW_VALIDATION_2026-09-21.md`

- runtime PR #194 merged;
- Production semantics run `35596887663` = SUCCESS;
- GTM Preview proves `mnt_lead_success -> generate_lead` carries `project_name` and `offer_name` to `G-57M2XR0CY2`;
- uploaded GTM state is `QUICK_PREVIEW`, therefore publication is still required before acceptance.


## 7. M5-07 final acceptance

Final evidence confirms:

- GTM `GTM-PGCR4R47` version `12` = Live / Latest;
- version name = `Update "GA4 - Event - generate_lead - mnt_lead_success" tag`;
- GA4 `G-57M2XR0CY2` receives `generate_lead` with `project_name` and `offer_name`;
- normal-site Pixel Helper export contains no `gtm_debug`;
- no PII or raw `texto-livre` was added to Measurement.

M5-07 is COMPLETE and M5-08 is released under continuing Product Authority authorization.


## 8. M5-08 Green/Form 46 CRM handoff

Canonical contract:
`docs/conversion/MNT_M5_08_GREEN_FORM46_CRM_HANDOFF_CONTRACT_2026-09-21.md`

Accepted boundary:
- frontend sends Form 46 contract fields plus controlled `texto-livre`;
- real Green evidence proves project + commercial intent reach CRM;
- tag and seller are Green downstream enrichment, not frontend-owned payload;
- no runtime mutation required.

M5-08 is COMPLETE. M5-09 is authorized to start.


## 9. M5-09 Form/CTA conversion QA

Canonical evidence:
`docs/conversion/MNT_M5_09_FORM_CTA_CONVERSION_QA_2026-09-21.md`

Run `35602579028` = SUCCESS.

```text
candidate lead/privacy = 36 PASS / 0 FAIL
candidate + Production CTA/Form matrix = 42 PASS / 0 FAIL
```

No additional real Green lead was created by the diagnostic. Accepted M5-07/M5-08 real Green + GA4 evidence remained applicable because effective Production runtime is unchanged.

M5-09 is COMPLETE.

Next gate: M5-10 performance remediation remains explicitly not authorized and requires Product Authority decision.


## 10. M5-10 Elo Duo slice 01 authorization

Product Authority authorized a bounded practical trial with two Green/GDigital-hosted Elo Duo images.

Media probe run `35606609562`:

```text
current hero = 236596 B JPEG / 694x930
Green hero = 175392 B WebP / 1080x1350
current complex = 62606 B WebP / 835x467
Green complex = 83076 B WebP / 1126x630
```

The raw uploaded Complexo PNG was 1318029 B and Green emitted an 83076 B WebP at the same dimensions (~93.7% reduction), supporting direct-original upload as the default workflow.

Authorization is limited to these two Elo Duo assets. Other M5-10 slices remain blocked pending evidence after this trial.


## 11. M5-10 Elo Duo Slice 01 — final A/B state

Canonical transition evidence:

`handoffs/HANDOFF-2026-09-21-M5-10-ELO-MEDIA-AB-SESSION-TRANSITION.md`

Production:

```text
SHA = 5b60e5862fd8581996b92ca8e1e40ce93285b4e4
DEPLOYMENT = dpl_2FsJfM4L8o95vUzHTiV2Cp4ePrr8
STATE = READY
```

Current Elo Duo media:

- hero = compact-source Green WebP, `160,918 B`;
- complex/Rua Jardim = raw-source Green WebP, `83,076 B`.

Hero five-run medians:

```text
compact = LCP 3,947 ms / score 70 / transfer 1,062,054 B
original = LCP 4,037 ms / score 65 / transfer 1,086,450 B
```

The compact hero is selected, but the `<=2,500 ms` LCP target remains unmet.

The manually pre-compressed complex-source experiment was rejected because Green generated a larger WebP (`106,720 B`) than from the raw source (`83,076 B`).

M5-10 remains ACTIVE. No task hours are accepted from Slice 01 alone. The next performance slice requires a Product Authority decision.


## 12. M5-10 Elo Duo Slice 07 — retained late GTM bootstrap

Canonical evidence:

`docs/performance/MNT_M5_10_ELO_DUO_LATE_GTM_BOOTSTRAP_SLICE07_2026-09-22.md`

Runtime:

```text
PR = #217 / MERGED
SHA = 8d99996edddd66a59835992da161edbbb3579ad0
DEPLOYMENT = dpl_6BP6WssMhisgJMdy91TbFSLyFVXX
STATE = READY
```

The retained implementation keeps `GTM-PGCR4R47` as the sole dispatcher and keeps the canonical `gtm.js` queue marker immediate, but delays the GTM network bootstrap to `window.load` or first pointer/keyboard interaction.

Validation:

```text
PR #217 exact-head gates = 7/7 SUCCESS
Production QA run 35736764272 = SUCCESS
Final Consent/GA4 proof run 35737706576 = SUCCESS
Form46 lead submissions during QA = 0
```

Five-run Production median:

```text
LCP = 3,279 ms
score = 84
TBT = 237 ms
CLS = 0.0307
clean-control LCP = 3,676 ms
delta = -397 ms / -10.80%
```

The performance gain is material and Slice 07 is retained. The project target `LCP <= 2,500 ms` remains unmet.

No M5-10 task hours are accepted from Slice 07 alone. The next runtime slice requires a new Product Authority decision.


## 13. M5-10 Elo Duo Slice 08 — responsive hero retained

Canonical evidence:

`docs/performance/MNT_M5_10_ELO_DUO_RESPONSIVE_HERO_SLICE08_2026-09-22.md`

Runtime:

```text
PR = #219 / MERGED
SHA = 90745255775129638b3d8f061ab067d8ecc1c425
DEPLOYMENT = dpl_6Dw473nRdfcCgAiEBQGAk5Uer6QL
STATE = READY
```

Retained mobile delivery:

```text
640x557 WebP = 52,278 B
828x720 WebP = 72,376 B
393x852 DPR2.75 selected = 828w
desktop fallback = original Green/S3 hero
```

Production QA run `35740314881` = SUCCESS.

Five-run medians:

```text
LCP = 2,383 ms
score = 92
CLS = 0.0325
TBT = 248 ms
hero transfer ~= 72.6 KB
total transfer = 974,092 B
```

Delta vs retained Slice 07:

```text
LCP 3,279 -> 2,383 ms
delta = -896 ms / -27.33%
score 84 -> 92
transfer delta = -88,516 B
```

Elo Duo now meets the current laboratory target `LCP <= 2,500 ms`.

No M5-10 task hours are accepted from Slice 08 alone. The next runtime slice requires a new Product Authority decision.


## 14. M5-10 Ária Slice 09 — responsive media replicated / standard adopted

Canonical evidence:

- `docs/performance/MNT_M5_10_ARIA_RESPONSIVE_MEDIA_SLICE09_2026-09-22.md`
- `docs/performance/RESPONSIVE_MEDIA_DELIVERY_STANDARD_V1.md`

Runtime:

```text
PR = #221 / MERGED
SHA = ac7958db2f2f4cd3d3bfccf4b6e9592f81a5d739
DEPLOYMENT = dpl_6bepVcnUTT9hDhgkHbQsAdtkoE8T
STATE = READY
```

Pre-change Ária baseline:

```text
hero = 221,132 B JPEG
gallery1 = 314,816 B JPEG
LCP median = 5,621 ms
score = 74
transfer = 886,131 B
```

Retained mobile derivatives:

```text
hero 640x557 = 70,822 B
hero 714x621 = 82,846 B
gallery1 640x480 = 66,072 B
gallery1 828x621 = 102,838 B
thumb 240x180 = 10,474 B
```

No hero derivative upscales beyond the 714px-wide source. The 1080w gallery candidate at 151,796 B was excluded because it exceeded the preferred M5-03 mobile gallery budget.

Production QA attempt 1:

```text
RUN = 35743393547 / attempt 1
JOB = 106798642833
LCP median = 1,906 ms
delta = -66.09%
score = 88
transfer ~= 535.7 KB
```

Independent Production QA attempt 2:

```text
RUN = 35743393547 / attempt 2
JOB = 106800317696
LCP median = 1,442 ms
delta = -74.35%
score = 97
TBT median = 201 ms
transfer ~= 535.7 KB
```

Both independent post-change batteries meet `LCP <=2,500 ms`. Public browser smoke preserved gallery navigation/accessibility semantics, GTM/GA4 presence and zero Form46 lead submissions.

Cross-project consequence:

```text
ELO RESPONSIVE MEDIA = VALIDATED / TARGET PASS
ARIA RESPONSIVE MEDIA = VALIDATED / TARGET PASS / REPLICATED
RESPONSIVE_MEDIA_DELIVERY_STANDARD_V1 = ADOPTED
```

The standard is the default for new exact-project photographic media. Existing-page bulk mutation remains unauthorized; each remediation stays bounded.

M5-10 remains ACTIVE and no task hours are accepted from Slice 09 alone.


## 15. M5-10 Ária Hero Candidate 1 — residential-access A/B

Canonical evidence:

`docs/performance/MNT_M5_10_ARIA_HERO_ACCESS_CANDIDATE1_2026-09-22.md`

Runtime:

```text
PR = #223 / MERGED
SHA = 5a0df7b6757930bf34664d04d66b9a41e841f577
DEPLOYMENT = dpl_AmvdNUQdqA6URbcL8JaWfJyPLmPc
STATE = READY
```

Candidate source supplied by Product Authority:

```text
Green source = 1600x853 WebP / 219,786 B
mobile 640x557 = 64,508 B
mobile 828x720 = 99,308 B
```

Contemporaneous control immediately before the hero change:

```text
RUN = 35743393547 / attempt 3
LCP median = 1,853 ms
score = 95
CLS = 0.0287
TBT = 244 ms
transfer = 535,700 B
hero transfer ~= 83,042 B
```

Candidate Production attempt 1:

```text
RUN = 35748892328 / attempt 1
JOB = 106817504327
LCP median = 2,149 ms
delta vs control = +296 ms / +15.97%
score = 92
transfer = 552,273 B
target <=2,500 ms = PASS
```

Candidate Production attempt 2, with no code/runtime mutation:

```text
RUN = 35748892328 / attempt 2
JOB = 106818874846
LCP median = 1,464 ms
delta vs control = -389 ms / -20.99%
score = 89
transfer = 552,242 B
target <=2,500 ms = PASS
```

Interpretation:

- both candidate batteries meet the LCP target;
- opposite LCP directions make a speed win/loss claim unsupported;
- descriptive pooled candidate 10-run median ~= 1,818 ms, effectively tied with the five-run 1,853 ms contemporaneous control but not a controlled ten-run comparison;
- deterministic hero payload increases by ~16.5 KB / ~19.85%;
- deterministic total transfer increases by ~3.09%;
- gallery, GTM/GA4, Form46, canonical and commercial contracts passed;
- zero QA Form46 leads were submitted;
- rooftop-pool candidate was not tested.

M5-10 remains ACTIVE. Product Authority must decide whether Candidate 1 is retained or the prior hero is restored. No M5-10 task hours are accepted from this A/B.


## 16. M5 final closure / M2-10 reconciliation

Canonical closure:

`docs/sfjm/MNT_M5_10_M5_PHASE_CLOSURE_2026-09-22.md`

Product Authority retained the live Ária Candidate 1 hero and accepted M5-10.

```text
MNT-M5-10 = COMPLETE / ACCEPTED / 24h
MNT-M5 = COMPLETE / ACCEPTED / 168h
```

Candidate 1 remains within the laboratory LCP target but its speed direction versus the prior hero remains inconclusive. No performance-win claim is made.

Live GitHub verification also confirmed historical M2-10 closure:

```text
PR #54 = MERGED
merge SHA = 5d2db073a4b345ae4e0067b675cab1cfb4a068ed
MNT-M2-10 = COMPLETE / ACCEPTED_WITH_V1_RESIDUAL
MNT-M2 = COMPLETE
```

M2-10 is reconciled without adding hours again.

Current aggregate:

```text
FORECAST_TOTAL_HOURS = 1240
ACCEPTED_SCOPE_EQUIVALENT_HOURS = 920
REMAINING_FORECAST_HOURS = 320
ACCEPTED_PERCENT = 74.19
```

Next gate: `MNT-M6-01 — Attribution model and identifier boundaries` / explicit authorization required.


## 17. M6-01 — Attribution model and identifier boundaries

Canonical contract:

`docs/attribution/MNT_M6_01_ATTRIBUTION_MODEL_IDENTIFIER_BOUNDARIES_V1_2026-09-22.md`

Status:

```text
MNT-M6-01 = COMPLETE / DESIGN_CANONICALIZED / NO_RUNTIME_MUTATION
MNT-M6 = ACTIVE_WAITING_NEXT_TASK_AUTHORIZATION
```

Core decisions:

```text
project attribution model = FIRST_ELIGIBLE_TOUCH + LAST_ELIGIBLE_TOUCH
project event identity = mnt_event_id
project user identity = NOT_DEFINED
cross-device identity = NOT_IMPLEMENTED
fingerprinting = FORBIDDEN
UTM class = RESERVED / exact contract deferred to M6-02
Google click IDs = gclid/wbraid/gbraid / OPAQUE / RESERVED
Meta click identifier contract = DEFERRED
CRM attribution transport = NOT_AUTHORIZED
Green l_/p_id = NOT lead/attribution IDs
enhanced conversions / hashed PII = NOT_AUTHORIZED
canonical host for M6 = www.moretegra.com.br
```

The historical M2-02 non-www canonical-host clause is point-in-time evidence and is superseded by ADR-006/current Technical Baseline for M6 work.

M6-01 performs no runtime, GTM, GA4, Google Ads, Meta, Green, DNS or budget mutation.

Program progress:

```text
FORECAST_TOTAL_HOURS = 1240
ACCEPTED_SCOPE_EQUIVALENT_HOURS = 936
REMAINING_FORECAST_HOURS = 304
ACCEPTED_PERCENT = 75.48
```

Next gate: `MNT-M6-02 — UTM/source/medium/campaign contract — 8h / AUTHORIZATION_REQUIRED`.


## 18. M6-02 — UTM / source / medium / campaign contract

Canonical authority:

- `docs/attribution/MNT_M6_02_UTM_SOURCE_MEDIUM_CAMPAIGN_CONTRACT_V1_2026-09-22.md`
- `docs/attribution/MNT_UTM_CONTRACT_V1.json`

Status:

```text
MNT-M6-02 = COMPLETE / DESIGN_CANONICALIZED / NO_RUNTIME_MUTATION
MNT-M6 = ACTIVE_WAITING_NEXT_TASK_AUTHORIZATION
```

Core decisions:

```text
minimum governed UTM tuple = utm_source + utm_medium + utm_campaign
future paid-launch tuple = utm_id + utm_source + utm_medium + utm_campaign
stable campaign key = utm_id / mnt-cmp-NNNNNN
paid source v1 = google/facebook/instagram/youtube
paid medium v1 = cpc/paid_social/paid_video
google search = google/cpc
facebook = facebook/paid_social
instagram = instagram/paid_social
youtube = youtube/paid_video
utm_content = optional controlled creative variant
utm_term = optional controlled term / never raw user query
inbound attribution allowlist = UTMs + gclid/wbraid/gbraid
direct/internal = never overwrite eligible touch
untagged referral/organic = vendor-native only in project V1
pre-consent = memory only
future persistence after grant = localStorage mnt_attribution_v1
project attribution window = fixed 30 days
internal UTM propagation = forbidden
destructive query cleanup = disabled by default
CRM attribution transport = still not authorized
active campaigns created = 0
```

No runtime, GTM, GA4, Google Ads, Meta, Green/Form46 or budget mutation occurred.

Program progress:

```text
FORECAST_TOTAL_HOURS = 1240
ACCEPTED_SCOPE_EQUIVALENT_HOURS = 944
REMAINING_FORECAST_HOURS = 296
ACCEPTED_PERCENT = 76.13
```

Next gate: `MNT-M6-03 — Google Ads conversion architecture — 16h / AUTHORIZATION_REQUIRED`.


## 19. M6-03 — Google Ads conversion architecture

Canonical authority:

- `docs/attribution/MNT_M6_03_GOOGLE_ADS_CONVERSION_ARCHITECTURE_V1_2026-09-22.md`
- `docs/attribution/MNT_GOOGLE_ADS_CONVERSION_ARCHITECTURE_V1.json`

Status:

```text
MNT-M6-03 = COMPLETE / DESIGN_CANONICALIZED / NO_EXTERNAL_MUTATION
MNT-M6 = ACTIVE_WAITING_NEXT_TASK_AUTHORIZATION
```

Core decisions:

```text
V1 conversion source = GA4 generate_lead
project semantic = mnt_lead_success
category = Submit lead form
initial optimization = Secondary / observe only
promotion to Primary = only after M6-06 + M6-08 + explicit activation
counting = One
conversion value = none
click window = 30 days
attribution = Data-driven where available
credit channel target = Google paid channels / live-setting gate
Ads<->GA4 link = required
auto-tagging = required
gclid/wbraid/gbraid survival = required
parallel native Ads lead tag = forbidden in V1
enhanced conversions = not authorized
offline conversion import = not authorized
CRM click-ID transport = not authorized
property price as value = forbidden
```

M6-03 explicitly does not create any conversion action or external Ads mutation.

Program progress:

```text
FORECAST_TOTAL_HOURS = 1240
ACCEPTED_SCOPE_EQUIVALENT_HOURS = 960
REMAINING_FORECAST_HOURS = 280
ACCEPTED_PERCENT = 77.42
```

Next gate: `MNT-M6-04 — SEM campaign/query contract — 24h / AUTHORIZATION_REQUIRED`.


## 20. M6-04 — SEM campaign/query contract

Canonical authority:

- `docs/attribution/MNT_M6_04_SEM_CAMPAIGN_QUERY_CONTRACT_V1_2026-09-22.md`
- `docs/attribution/MNT_SEM_QUERY_CONTRACT_V1.json`

Status:

```text
MNT-M6-04 = COMPLETE / DESIGN_CANONICALIZED / INTERNAL_REGISTRY_ONLY / NO_EXTERNAL_MUTATION
MNT-M6 = ACTIVE_WAITING_NEXT_TASK_AUTHORIZATION
```

Internal planned Search registry:

```text
mnt-cmp-000001 = Ária Higienópolis
mnt-cmp-000002 = Elo Duo
mnt-cmp-000003 = CAPIITOLO
mnt-cmp-000004 = Portfolio Tegra
external campaigns created = 0
```

Search V1:

```text
network = Search only
initial match = Exact + Phrase
Broad = not authorized initially
Broad-match campaign setting / AI Max = not authorized
competitor targeting = forbidden V1
ambiguous single-token positive keywords = blocked by default
final URL mapping = deferred to M6-05
geo targeting = deferred
```

Live Search Console read-only evidence:

```text
property = sc-domain:moretegra.com.br
window = last 90 days including today
query-page rows = 12
impressions = 29
clicks = 1
```

The sample is explicitly too small for demand/CPA/budget estimation and was used only as qualitative query evidence.

Observed project/portfolio query evidence includes:

- `aria higienopolis`;
- `caminhos da lapa elo`;
- `capítulo tegra`;
- `tegra vendas`.

Observed product queries without canonical exact-project pages remain catalog gaps and do not authorize paid campaigns.

Planned keyword seed registry = `30` records, all gated by M6-05 landing/query acceptance.

Program progress:

```text
FORECAST_TOTAL_HOURS = 1240
ACCEPTED_SCOPE_EQUIVALENT_HOURS = 984
REMAINING_FORECAST_HOURS = 256
ACCEPTED_PERCENT = 79.35
```

Next gate: `MNT-M6-05 — Landing-page/query mapping — 16h / AUTHORIZATION_REQUIRED`.


## 21. M6-05 — Landing-page/query mapping

Canonical authority:

- `docs/attribution/MNT_M6_05_LANDING_PAGE_QUERY_MAPPING_V1_2026-09-22.md`
- `docs/attribution/MNT_PAID_LANDING_QUERY_MAP_V1.json`

Status:

```text
MNT-M6-05 = COMPLETE / LANDING_QUERY_MAP_ACCEPTED / RUNTIME_REGRESSION_FIXED
MNT-M6 = ACTIVE_WAITING_NEXT_TASK_AUTHORIZATION
```

Result:

```text
planned seeds = 30
READY = 29
BLOCKED_DO_NOT_TARGET = 1
HOLD = 0
blocked seed = prt-006 / tegra vendas
external keywords uploaded = 0
Ads spend = 0
```

Landing families:

- Ária Higienópolis -> exact-project page / READY
- Elo Duo -> exact-project page / READY
- CAPIITOLO -> exact-project page / READY
- Portfolio Tegra -> Home / READY

M6-05 runtime correction:

```text
PR = #231
runtime SHA = 124b620855175a583c528733462d6d0f4f44cd41
Production deployment = dpl_9xYzKZnnVM8qAKDEgnBNXCUvPv7C
Production state = READY
```

The Home post-interest mount/gallery journey was restored without duplicating `#formulario`. Visible project cards now use natural project/location semantics and regular priced cards use `Preço a partir de`; commercial facts were not changed.

Historical progress immediately after M6-05/M6-06 closure:

```text
FORECAST_TOTAL_HOURS = 1240
ACCEPTED_SCOPE_EQUIVALENT_HOURS_AT_M6_CLOSURE = 1008
REMAINING_FORECAST_HOURS_AT_M6_CLOSURE = 232
ACCEPTED_PERCENT_AT_M6_CLOSURE = 81.29
```

Current progress is resolved from section 1 / `CURRENT_PROGRAM_STATE.json`. Paid-media continuation remains frozen by Product Authority.


## 22. M6-06 — Budget / spend authorization gate

Canonical policy:

`docs/attribution/MNT_M6_06_BUDGET_SPEND_AUTHORIZATION_GATE_2026-09-22.md`

Status:

```text
MNT-M6-06 = COMPLETE / BUDGET_SPEND_POLICY_AUTHORIZED / PAID_MEDIA_FROZEN
AUTHORIZED_SPEND_NOW = R$ 0
EXTERNAL_GOOGLE_ADS_MUTATIONS = 0
ACCEPTED_HOURS = 8
```

Read-only provider evidence observed during design on 2026-09-22:

- two connected Google Ads customer candidates exist, but the exact MoreNumTegra customer account is not adjudicated by M6-06;
- the current read path returned zero campaign/metric rows for both candidates;
- Keyword Planner was read for São Paulo city / Portuguese / Google Search;
- measurable canonical seeds showed average CPC values from approximately R$ 3.72 to R$ 12.25;
- the six canonical seed families with non-null average CPC had median ~= R$ 5.89 and mean ~= R$ 6.38.

Final authorized future envelope:

```text
financial ceiling = R$ 1,000
pilot = 30 days
full-stage configured average daily total = R$ 32/day
initial bidding = Maximize Clicks
max CPC bid limit = R$ 10.00
stages = Ária + Elo -> CAPIITOLO -> Portfolio
```

Product Authority then froze paid media. Campaign creation, keyword upload, conversion-action mutation and spend remain deferred; manual GA4 audience accumulation is the authorized zero-spend continuation.


M6-06 financial decision update:

```text
FINANCIAL_CEILING = R$ 1,000 / AUTHORIZED
PILOT_WINDOW = 30 days / AUTHORIZED
RECOMMENDED_CONFIGURED_DAILY_TOTAL = R$ 32/day
AUTHORIZED_SPEND_NOW = R$ 0
```


## M6 audience accumulation authorization

```text
GA4_AUDIENCE_ACCUMULATION = AUTHORIZED
REMARKETING_ACTIVATION = DEFERRED
REMARKETING_SPEND = R$ 0
CUSTOMER_MATCH = NOT_AUTHORIZED
GA4_ADMIN_WRITE_CAPABILITY_CURRENT_RUNTIME = NOT_EXPOSED
```

Canonical contract:
`docs/attribution/MNT_M6_AUDIENCE_ACCUMULATION_CONTRACT_V1_2026-09-22.md`


## M6-06 final closure / paid-media freeze

Product Authority approved the complete bounded Search policy and then froze paid media.

```text
MNT-M6-06 = COMPLETE / BUDGET_SPEND_POLICY_AUTHORIZED / PAID_MEDIA_FROZEN
accepted_hours = 8
program_progress_at_M6_06_closure = 1008 / 1240h = 81.29%
financial ceiling = R$ 1,000 / 30 days
configured average daily total = R$ 32/day
bidding = Maximize Clicks
max CPC = R$ 10
geo = São Paulo city
language = Portuguese
Search Partners = OFF initially
Display expansion = OFF
Broad = NOT_AUTHORIZED
AI Max = NOT_AUTHORIZED
current paid spend = R$ 0
external Google Ads mutations = 0
```

Future M6-07 preflight target designated by Product Authority:

```text
customer_id = 560-869-4042
display_name = SWL Consultoria de imoveis
state = USER_DESIGNATED_TARGET / NOT_YET_PREFLIGHT_VALIDATED
```

A user-provided screenshot showed overdue balance and ads not serving. Remediation is deferred while paid media is frozen.

GA4 audience accumulation remains authorized with zero spend. Because the connected GA4 integration exposes no write actions, creation is manual using:

`docs/attribution/MNT_GA4_AUDIENCE_MANUAL_RUNBOOK_V1_2026-09-22.md`

Looker Studio connection/dashboard is deferred.

Canonical closure handoff:

`handoffs/HANDOFF-2026-09-22-M6-06-COMPLETE-PAID-MEDIA-FROZEN.md`


## GA4 audience manual setup complete

Manual GA4 audience creation was completed on 2026-09-22 for property `553742649 / MoreNumTegra`.

Observed custom audiences: `11`. Existing `All Users` was retained and not duplicated.

Canonical evidence:
`docs/attribution/MNT_GA4_AUDIENCE_MANUAL_COMPLETION_2026-09-22.md`

Important GA4 semantic mapping:

```text
project source event = mnt_lead_success
GA4 destination event = generate_lead
GA4 lead-dependent audience rules = generate_lead
```

Paid media remains frozen:

```text
Search spend = R$ 0
remarketing spend = R$ 0
M6-07 = DEFERRED
Looker Studio = DEFERRED
```


## M7-01 / M7-02 QA state

M7-01 closed without an artificial Preview because no active runtime candidate exists and the effective runtime is already Production READY.

Canonical evidence:

- `docs/qa/MNT_M7_01_PREVIEW_VALIDATION_ADJUDICATION_2026-09-22.md`
- runtime SHA `124b620855175a583c528733462d6d0f4f44cd41`
- Production deployment `dpl_9xYzKZnnVM8qAKDEgnBNXCUvPv7C / READY`

M7-02 technical/content QA was executed against the four canonical sitemap URLs.

Observed technical baseline:

```text
4/4 canonical URLs = HTTP 200
4/4 = self-canonical
4/4 = index,follow
4/4 = one H1
robots.txt = PASS
sitemap.xml = PASS / 4 canonical URLs
exact-project visible price vs Offer = PASS for CAPIITOLO / Elo Duo / Ária
```

Open findings:

```text
P0 = 0
P1 = 2
P2 = 2
P3 = 0
```

P1:

1. Home volatile commercial objects remain hardcoded/duplicated without current release-time revalidation and drift from newer exact-project commercial snapshots.
2. ODE Production Home runtime still exposes `De R$ 2.200.000 por R$ 2.090.000`; canonical M3-04 states the older R$ 2.200.000 comparative is not recertified and remains prohibited.

P2:

1. CAPIITOLO critical body is composed client-side from the editorial source through fetch/DOMParser/document replacement.
2. Historical M7-02 finding: Google Search favicon eligibility was unresolved for the former WebP favicon. Superseded by PR #241 on 2026-09-23.

Canonical M7-02 evidence:

`docs/qa/MNT_M7_02_TECHNICAL_CONTENT_QA_2026-09-22.md`

M7-02 remains ACTIVE at 0 accepted hours. RESF C15 P0=0/P1=0 release posture is not met. Product Authority/current commercial evidence is required before progression.


## M7-02 Product Truth re-adjudication

Product Authority explicitly recertified the current Home commercial state as interim commercial truth:

`docs/product/PA_MNT_HOME_COMMERCIAL_TRUTH_2026-09-22.md`

Re-adjudication:

`docs/qa/MNT_M7_02_PRODUCT_TRUTH_READJUDICATION_2026-09-22.md`

Result:

```text
P0 = 0
P1 = 0
P2 = 2
P3 = 0
MNT-M7-02 = COMPLETE / ACCEPTED_WITH_P2_RESIDUALS
accepted hours = 16
program progress = 1040 / 1240h = 83.87%
```

The closure is by direct Product Authority recertification, not by inference from the September Endomarket source.

The Home runtime remains unchanged.

## Commercial Data Plane v3 re-entry

Product Authority directed work on the commercial update medium while preserving the current Home exactly as-is.

Canonical architecture:

- `docs/architecture/MNT_COMMERCIAL_UPDATE_MEDIUM_REENTRY_2026-09-22.md`
- `docs/architecture/MNT_COMMERCIAL_DATA_PLANE_V3.md`
- `docs/architecture/MNT_COMMERCIAL_DATA_SCHEMA_V3.schema.json`

Candidate data artifacts:

- `docs/architecture/data/MNT_HOME_COMMERCIAL_SNAPSHOT_V3_CANDIDATE_2026-09-22.json`
- `docs/architecture/data/MNT_HOME_CARD_COMMERCIAL_BINDINGS_V1_2026-09-22.json`

Validation:

```text
projects = 21
offers = 25
Home cards = 23
runtime primary price parity = 23/23
runtime old/comparative price parity = PASS
provider = NOT_SELECTED
runtime mutation = 0
```

Live FECH.AI read-only discovery at `main@0e9573552cf96d4bad780f35d0517aefd6463d2c` found useful internal MesaCliente inventory structures but no proven public MoreNumTegra publication context. FECH.AI remains a candidate upstream only; direct browser access to internal FECH.AI tables is forbidden.


## M7-03 through M7-12 closure

Product Authority authorized continuation of the non-paid M7 sequence while M6-07/M6-08 remain frozen.

Canonical evidence:

- `docs/qa/MNT_M7_03_INDEPENDENT_MOBILE_QA_2026-09-23.md`
- `docs/qa/MNT_M7_04_TRACKING_LEAD_E2E_QA_2026-09-23.md`
- `docs/qa/MNT_M7_05_REGRESSION_SUITE_2026-09-23.md`
- `docs/qa/MNT_M7_06_P0_P1_RELEASE_ADJUDICATION_2026-09-23.md`
- `docs/qa/MNT_M7_07_VERCEL_PRODUCTION_HOMOLOGATION_2026-09-23.md`
- `docs/qa/MNT_M7_08_GREEN_PUBLICATION_READJUDICATION_2026-09-23.md`
- `docs/qa/MNT_M7_09_PRODUCTION_SMOKE_2026-09-23.md`
- `docs/observability/MNT_M7_10_POST_RELEASE_MEASUREMENT_2026-09-23.md`
- `docs/observability/MNT_M7_11_GSC_GA4_ADS_OBSERVATION_WINDOW_2026-09-23.md`
- `docs/observability/MNT_M7_12_RESULT_PROVENANCE_REGISTRY_2026-09-23.md`

Key receipts:

```text
Production runtime = 124b620855175a583c528733462d6d0f4f44cd41
Production tree = b40b9afb5b834b0fc0abdd32d3486f82198d0e9e
Production deployment = dpl_9xYzKZnnVM8qAKDEgnBNXCUvPv7C / READY

mobile touch QA = 27 PASS / 0 FAIL
browsers = Chromium + Firefox + WebKit
physical device = NOT_OBSERVED / explicit residual

P0 = 0
P1 = 0
P2 = 2
P3 = 0

Vercel runtime errors / last 24h = none observed
post-release Home traffic = observed after deployment READY
GSC current available window = captured
Google Ads target account last-7-day rows = 0 / paid media frozen
```

M7-08 was accepted by supersession, not by a synthetic Green web publication. ADR-006 makes Vercel Production the commercial web runtime and preserves Green/GDigital as Form46/CRM provider.

Current program progress:

```text
accepted = 1184 / 1240h
remaining = 56h
progress = 95.48%
```

Remaining forecast:

```text
M7-13 = 16h / provider evidence intake / next
M6-07 = 24h / deferred / paid media frozen
M6-08 = 16h / deferred / depends on M6-07
```

No Ads mutation, spend, synthetic paid conversion or new runtime deployment was used to obtain these closures.


## M7-13 / RESF final closure

Canonical closure:

`docs/sfjm/MNT_RESF_PROGRAM_CLOSURE_2026-09-23.md`

Provider evidence intake was merged:

```text
provider = wagnerjfjunior/Blogs-sites-portais-seo
PR = #15
consumer source = e6fc4fee3a375afc45988d456220891cbe11cb15
provider intake head = 6eb812f805bc1a6412f51dd1806b6699187b03dc
provider merge = c8cf9c8f49982c30d641b6c590ddf53018802e52
provider main after merge = c8cf9c8f49982c30d641b6c590ddf53018802e52
validate-agent-framework run = 35856574031 / success
SES Documentation Auditor = PASS_WITH_RESIDUAL_RISK
```

The provider intake remained classification-only:

```text
RESF provider lifecycle = CANDIDATE
framework lifecycle mutation = NO
framework registry mutation = NO
consumer mutation = NO
```

M7 final:

```text
MNT-M7 = COMPLETE / ACCEPTED
accepted = 192 / 192h
P0 = 0
P1 = 0
P2 = 2
P3 = 0
```

Program closure:

```text
MNT-RESF = CLOSED / COMPLETE_WITH_DEFERRED_PAID_MEDIA_SCOPE
forecast = 1240h
accepted = 1200h
deferred = 40h
accepted percent = 96.77%
```

The 40h deferred scope is exactly:

- M6-07 = 24h / Google Ads external implementation / PAID_MEDIA_FROZEN;
- M6-08 = 16h / Paid conversion QA / DEPENDS_ON_M6-07.

No paid-media mutation or spend was used to close RESF.

The active priority after RESF closure is Commercial Data Plane v3 provider/publication-owner selection, outside RESF accepted-hour accounting.


## Dashboard/WBS reconciliation — 2026-09-23

Canonical reconciliation:

`docs/sfjm/MNT_DASHBOARD_WBS_STATE_RECONCILIATION_2026-09-23.md`

The stale historical planning table was removed from the active WBS current-state surface and archived at:

`docs/roadmap/archive/MNT_RESF_PLANNING_BASELINE_2026-09-10.md`

Current phase truth exposed to dashboard consumers:

```text
M0 = COMPLETE / 160h accepted
M1 = COMPLETE / ACCEPTED / 96h
M2 = COMPLETE / ACCEPTED / 144h
M3 = COMPLETE / ACCEPTED / 144h
M4 = COMPLETE / ACCEPTED / 208h
M5 = COMPLETE / ACCEPTED / 168h
M6 = 88h accepted / 40h DEFERRED / PAID_MEDIA_FROZEN
M7 = COMPLETE / ACCEPTED / 192h

TOTAL = 1200 / 1240h accepted
DEFERRED = 40h
```

The structured task graph was also reconciled: stale M1 ACTIVE and M3/M4 PLANNED states were corrected to their later accepted lifecycle.

### Frozen work must remain visible

```text
MNT-M6-07 = DEFERRED / PAID_MEDIA_FROZEN / NOT_ACCEPTED / 24h
MNT-M6-08 = DEFERRED / DEPENDS_ON_M6_07 / NOT_ACCEPTED / 16h
```

### Post-RESF operational backlog

Current priority workstream is outside RESF accounting:

`COMMERCIAL_DATA_PLANE_REENTRY`

Published children:

```text
MNT-CDP-01 = ACTIVE / provider selection
MNT-CDP-02 = PLANNED / public-read + protected-admin-write contract
MNT-CDP-03 = PLANNED / PENDING / planilha-CSV para atualização de valores
MNT-CDP-04 = PLANNED / approval-publish-version-rollback-audit
MNT-CDP-05 = PLANNED / NOT_AUTHORIZED / runtime consumer migration
MNT-CDP-06 = PLANNED / first value-only update E2E + rollback proof
```

The spreadsheet/CSV is an operator input channel. It must be normalized/validated into a governed candidate snapshot; the browser must not consume the spreadsheet directly.

### General residual status

No current P0/P1 release blocker remains.

Still open/observable:

```text
MNT-RES-01 = OPEN / P2 / CAPIITOLO client-side editorial composition
MNT-RES-02 = SITE_SIDE_FIXED / AWAITING_GOOGLE_RECRAWL / NOT_OBSERVED
MNT-RES-03 = NOT_OBSERVED / physical-device mobile QA
MNT-RES-04 = NOT_OBSERVED / screen-reader validation
MNT-RES-05 = NOT_OBSERVED / field CWV / field INP
```

These residuals are not hidden PASS conditions and remain dashboard-visible.


## General live audit — 2026-09-23

Live Production verification:

```text
deployment = dpl_9xYzKZnnVM8qAKDEgnBNXCUvPv7C
state = READY
runtime SHA = 124b620855175a583c528733462d6d0f4f44cd41
runtime errors / last 24h = NONE OBSERVED

Home = HTTP 200
CAPIITOLO = HTTP 200
Elo Duo = HTTP 200
Ária = HTTP 200
```

Not all residuals are eliminated:

```text
/favicon.ico = HISTORICAL_HTTP_404 / SUPERSEDED_BY_PR_241
CAPIITOLO client-side editorial composition = P2 / still open
physical-device QA = NOT_OBSERVED
screen-reader validation = NOT_OBSERVED
field CWV / field INP = NOT_OBSERVED
```

Therefore:

```text
P0 = 0
P1 = 0
P2 = 2
critical release blockers = NONE
all known problems eliminated = NO
```

The remaining items are explicitly visible in the dashboard/read-model backlog and do not invalidate the completed M7/RESF release gate.


## Public surface remediation — PR #241

Production:

```text
main = 1543bb2a16d2ecace4d697fa6f381f9353df7582
deployment = dpl_GAKSbqFmB3xExV2wYhPMN1iErJfp
state = READY
runtime errors / post-deploy = NONE OBSERVED
```

Validated live:

```text
/favicon.ico = HTTP 200 / image/vnd.microsoft.icon
Home = 200 / favicon=/favicon.ico / social image 1280x720
CAPIITOLO = 200 / favicon=/favicon.ico / Capitolo variant metadata live
Elo Duo = 200 / social metadata live
Ária = 200 / social metadata live
```

CAPIITOLO search handling keeps one canonical page and supports `Capitolo Tegra` through visible clarification, FAQ, schema alternateName and redirect aliases.

Current residual disposition:

```text
CAPIITOLO client-side editorial composition = OPEN / P2
Search favicon site-side defect = CLOSED
Google SERP favicon refresh = AWAITING_EXTERNAL_RECRAWL / NOT_OBSERVED
physical-device QA = NOT_OBSERVED
screen-reader validation = NOT_OBSERVED
field CWV / field INP = NOT_OBSERVED
```


## Final Tegra T favicon package — 2026-09-23

```text
PR = #244
runtime = 847a2f4460894e1f0fdcc30501f6b6396ec67b75
deployment = dpl_AeLHW8cj3w7kDgUdueLL56ezCeS7 / READY
source = Product Authority transparent PNG 500x500
/favicon.ico = HTTP 200 / image/x-icon
ICO frames = 48x48 / 96x96 / 192x192
apple-touch-icon = 180x180
cache = must-revalidate
```

The previous wordmark/blank-square favicon packages are superseded.

Site-side favicon state is complete. Google Search visual refresh remains external and must not be claimed until observed.


## Browser-tab favicon remediation — PR #246

Production feedback showed that the Search-oriented favicon package did not reliably appear in the browser tab.

Final site-side remediation:

```text
runtime = c80a8e1d773d85af563d9630f6e460e7ad85ea02
deployment = dpl_4F8SF29FyNj7EcpyqM9zT57oYAoi / READY
/favicon-16x16.png = HTTP 200
/favicon-32x32.png = HTTP 200
/favicon-48x48.png = HTTP 200
/favicon.ico = HTTP 200

HTML rel=icon = 48x48 PNG + 32x32 PNG + 16x16 PNG
ICO fallback frames = 16 / 32 / 48 / 96 / 192
apple-touch-icon = 180x180
cache-control = public, max-age=0, must-revalidate
workflow gates = 11 / 11 SUCCESS
```

The site-side browser-tab gap is remediated. A fresh browser/tab confirmation remains user-observed evidence; Google SERP refresh remains external.


## MNT-PERF-01 — Favicon load / LCP regression validation

Product Authority confirmed the current browser favicon is visually working and reported that it appears to take time to load.

Classification:

```text
favicon visual = WORKING / USER_CONFIRMED
perceived favicon delay = USER_REPORTED
LCP impact = NOT_MEASURED / NOT_PROVEN
task = AUTHORIZED / MEASUREMENT_ONLY
counted in RESF hours = NO
```

Current effective Production:

```text
runtime = c80a8e1d773d85af563d9630f6e460e7ad85ea02
deployment = dpl_4F8SF29FyNj7EcpyqM9zT57oYAoi
state = READY
```

Current deterministic favicon payload:

```text
favicon.ico = 5,428 B
favicon-16x16.png = 408 B
favicon-32x32.png = 587 B
favicon-48x48.png = 696 B
```

The payload sizes do not establish whether the favicon affected LCP.

MNT-PERF-01 must run a fresh production performance battery before any new favicon/cache/hero/GTM remediation.

Detailed session handoff:

`handoffs/HANDOFF-2026-09-23-FAVICON-LCP-RECHECK-NEXT.md`

After adjudication, resume `MNT-CDP-01`.


## Current-state reconciliation — 2026-09-25

Canonical audit:

`docs/governance/MNT_TRACEABILITY_AUDIT_2026-09-25.md`

Mandatory traceability standard:

`docs/governance/MNT_CHANGE_TRACEABILITY_STANDARD_V1.md`

Live state:

```text
main = 95567db0d16e15d2c6971d8047ab7327d3171578
Production deployment = dpl_4r1JK6YPLsQC99dPumd8i7SCuwJW
Production state = READY
runtime errors last 24h = NONE OBSERVED

Home = HTTP 200
DSG Itaim = HTTP 200
CAPIITOLO = HTTP 200
Elo Duo = HTTP 200
Ária Higienópolis = HTTP 200
favicon.ico = HTTP 200
```

Recent integrated runtime chain:

```text
#249-#253 = brand/performance/cache remediation
#254-#260 = DSG Itaim publication and iterative correction
#250 = CLOSED_UNMERGED / SUPERSEDED_BY_249
```

Four direct-to-main Sep-24 source-data commits are recorded as process exceptions in the traceability audit.

### Performance follow-up

Old current-state pointer:

`MNT-PERF-01 = ACTIVE / MEASUREMENT_ONLY`

is stale.

Current truthful disposition:

```text
MNT-PERF-01 = EXECUTED / REMEDIATION_CHAIN_MERGED
FINAL_POST_REMEDIATION_CURRENT_RUNTIME_MEASUREMENT_PACKET = NOT_CANONICALIZED
MNT-PERF-02 = NEXT / MEASUREMENT_ONLY
```

No final current-runtime LCP number is inferred.

### DSG current integrated state

Published route:

`https://www.moretegra.com.br/empreendimentos/dsg-itaim/`

Integrated through PR #260 with:

- CAPIITOLO-derived composition baseline;
- JSON-LD/canonical preservation;
- Home link + structured discovery integration;
- RealEstateAgent image/geo;
- gallery/typology visual corrections.

### Remaining backlog

```text
MNT-PERF-02 = NEXT
MNT-CDP-01 = PENDING
MNT-CDP-03 = PENDING / spreadsheet-CSV value update path
MNT-M6-07 = DEFERRED / PAID_MEDIA_FROZEN
MNT-M6-08 = DEFERRED / DEPENDS_ON_M6_07
field CWV / INP = NOT_PROVEN
Google SERP favicon visual refresh = NOT_OBSERVED / external
```

Earlier sections in this file remain historical execution evidence. When they conflict with this reconciliation, this section plus live provider resolution governs current state.


## GA4 Audience Readiness — 2026-09-25

Product Authority authorized a bounded audience-readiness correction after RESF provider/consumer reconciliation.

Observed live GA4 state:

```text
MNT | All project visitors | 180d = CREATED / SCREENSHOT_OBSERVED
MNT | All project visitors | 540d = CREATED / SCREENSHOT_OBSERVED
initial predicate = page_view AND page_location contains /empreendimentos/
```

Exact-head review reopened semantic validation because `page_location` is the complete URL and a query string can contain `/empreendimentos/` on a non-project page.

Therefore:

```text
2C 180d creation = COMPLETE
2C-540 540d creation = COMPLETE
2D classifier semantic validation = COMPLETE_FOR_PATH_SAFE_RULE
path-safe 180d = CREATED / SCREENSHOT_OBSERVED
path-safe 540d = CREATED / SCREENSHOT_OBSERVED
builder estimate for path-safe rule = 128 users / 64.6% (NOT membership proof)
accumulation proof = PENDING
legacy dependency/export check = PENDING
canonical window policy = PENDING
legacy / unsafe-candidate archival = NOT_AUTHORIZED
paid media = FROZEN
```

Validated path-safe live-builder rule: `Page path and screen class begins with /empreendimentos/`. Both 180d and 540d path-safe variants were created and observed in the GA4 audience table.


## MNT-PERF-02 current-runtime verification — CLOSED 2026-09-25

Canonical evidence:

`docs/performance/MNT_PERF_02_CURRENT_RUNTIME_VERIFICATION_2026-09-25.md`

```text
MNT-PERF-02 = COMPLETE / EVIDENCE_CANONICALIZED / NO_RUNTIME_MUTATION
Home LCP median = 10.4 s / FAIL
DSG Itaim LCP median = 5.1 s / FAIL
CAPIITOLO LCP median = 5.1 s / FAIL
Elo Duo LCP median = 5.1 s / FAIL
Ária Higienópolis LCP median = 2.0 s / PASS
all route CLS medians <= 0.1 = PASS
field CWV / field INP = NOT_PROVEN
```

Deterministic findings:
- Home has repeated high-LCP runs with material YouTube third-party payload/CPU contribution.
- DSG/CAPIITOLO retain Azure media-delivery opportunities.
- Elo Duo has small payload but render-delay/runtime variance; another media rewrite is not justified without isolation.
- Ária median LCP passes, but full-size Azure gallery images create ~6.4 MiB total transfer and multi-MiB thumbnail waste.

Remediation backlog: GitHub issue #266.

Issue #266 is planning/backlog evidence only. Runtime remediation still requires a separately authorized bounded slice.


## MNT-PERF-03A — Home YouTube intent-load remediation — PRODUCTION 2026-09-25

Evidence:
`docs/performance/MNT_PERF_03A_HOME_YOUTUBE_INTENT_LOAD_2026-09-25.md`

```text
authorization = BOUNDED HOME SLICE / PRODUCT AUTHORITY
PR = #268
initial failed head = 896d13710134e40a42f0b54f7d428bba3bf62d11
final validated head = 22fc140823870f557bcbc8edcb779a916a8cca89
merge/runtime SHA = 02feb3804a4a87c6d07bc12a5b9c7b983816b6ed
Production deployment = dpl_3HqSohk1Sq32vWm8cUMFpgqY8GfW / READY
production Home = HTTP 200
runtime behavior = YouTube player loads only after explicit user intent
post-change Lighthouse 5-run median = PENDING
```

All final-head workflows passed and both review findings were resolved before merge. No GTM/GA4, Form46, commercial-data, project-page or paid-media mutation occurred.

Do not claim Home LCP improvement until the post-change five-run Mobile battery is complete.


## MNT-PERF-03A post-change measurement — COMPLETE 2026-09-25

```text
Home baseline LCP median = 10.4 s
Home post-change LCP median = 4.2 s
LCP reduction = 6.2 s / 59.6%
FCP median = 1.0 s
TBT median = 110 ms
CLS median = 0
Performance median = 84
target LCP <= 2.5 s = NOT MET
retain runtime = YES
```

Canonical evidence:
`docs/performance/MNT_PERF_03A_POST_CHANGE_VALIDATION_2026-09-25.md`.

Residual recurring PageSpeed signals include ~131–133 KiB unused JavaScript and ~370–500 ms render-blocking opportunity. Read-only source inspection identified the accepted Elo late-GTM bootstrap pattern as the next bounded Home candidate.

## PR #289 / #290 publication — 2026-09-28

Traceability:

`docs/governance/MNT_PR289_PR290_PRODUCTION_RELEASE_2026-09-28.md`

```text
Château Jardin PR #289 = MERGED / LIVE
Higienópolis regional PR #290 = MERGED / LIVE
runtime source = 89de7ae56b91d91d969e2b14101c33492cdf2402
Production deployment = dpl_DaqZM8bm1RhyKU7snS5GjFHTryjZ
Production state = READY
/regioes/higienopolis/ = HTTP 200
/empreendimentos/chateau-jardin/ = HTTP 200
```

The recorded GitHub Actions failures for the release heads had `runner_id=0`, empty runner name and zero executed steps. They remain missing executed-test evidence, not PASS results and not code-test failure evidence.

## Higienópolis regional editorial v2 — 2026-09-28

```text
PR #294 = MERGED
runtime source = c8f9de723f20f3bdbc84646aeb11144052aca5b7
Production deployment = dpl_8Po99EaQDHvFbievvzx9QvPcyTC4
Production state = READY
/regioes/higienopolis/ = HTTP 200
```

Traceability:
`docs/governance/MNT_HIGIENOPOLIS_REGION_V2_PRODUCTION_RELEASE_2026-09-28.md`



## 2026-09-30 — PR #306 production reconciliation

```text
CANONICAL_MAIN_RUNTIME = 6c36cdc765d1bd6781ce099ff799bfa4db755f66
PRODUCTION_DEPLOYMENT = dpl_GC3V5BCPPWgo2cEK2VaiTWKKJkJf
PRODUCTION_STATE = READY
PR_306 = MERGED
PUBLIC_SMOKE = USER_CONFIRMED
POST_RELEASE_RUNTIME_ERRORS = NONE_OBSERVED_IN_CHECKED_1H_WINDOW
```

Release scope:
- RESF responsive media correction;
- consultation-led sales copy retained for Chez Vous, Key, Ayla and Viso;
- Moema regional copy corrected to avoid dead/archive framing;
- favicon package retained in its validator-compliant multi-frame state.

Known non-blocking debt preserved:
- the current M5-06 CTA/Form journey workflow remains red because of pre-existing validator debt also present on main before PR #306; it is not recorded as a PR #306 regression.

Performance:
- no post-release LCP gain is claimed yet;
- a fresh performance battery is required before any LCP conclusion.


## 2026-09-30 — Caminhos da Lapa Search Intelligence dataset

Canonical study candidate:

`docs/search/MNT_CAMINHOS_SEARCH_INTELLIGENCE_STUDY_2026-09-30.md`

Reusable machine-readable dataset:

- `docs/search/data/search-intelligence/caminhos-lapa/search_intelligence_2026-09-30.json`
- `docs/search/data/search-intelligence/caminhos-lapa/search_intelligence_2026-09-30.csv`
- raw 2026-09-29 Keyword Planner exports preserved under `docs/search/data/search-intelligence/raw/google-keyword-planner/2026-09-29/`.

Evidence consolidated:

- existing canonical M3 Keyword Planner corpus;
- six user-supplied Keyword Planner exports from 2026-09-29;
- live Search Console observations for `sc-domain:caminhosdalapategra.com.br`;
- current official Caminhos/Tegra surfaces;
- current portal/marketplace competition;
- query/entity ownership guidance.

Material finding:

```text
CAMINHOS_MASTER_DOMAIN_OWNERSHIP = GOVERNANCE_RECONCILIATION_REQUIRED
historical Search-equity surface = caminhosdalapategra.com.br
current official master surface = caminhosdalapaoficial.com.br
```

No redirect, DNS, canonical, sitemap, runtime, title/H1 or paid-media mutation is authorized by this study.


## 2026-09-30 — Caminhos competitive SERP snapshot

The reusable Search Intelligence layer was extended with a dated competitive surface snapshot:

- `docs/search/data/search-intelligence/caminhos-lapa/serp_competitive_snapshot_2026-09-30.json`
- `docs/search/data/search-intelligence/caminhos-lapa/serp_competitive_snapshot_2026-09-30.csv`

Observed competitor classes now include:

```text
CURRENT_OFFICIAL_MASTER
HISTORICAL_SEARCH_EQUITY_SPECIALIST
OFFICIAL_DEVELOPER_PORTFOLIO
INDEPENDENT_MASTER_SPECIALIST
INDEPENDENT_PROJECT_SPECIALIST
MARKETPLACE_PORTAL
SECONDARY_MARKET_PORTAL
PROJECT_PORTAL
```

New material finding:

the Caminhos master-development SERP is not a two-domain contest. Multiple specialist properties compete alongside the official master surface and historical-equity domain.

Methodological boundary:

`SEARCH_ENGINE_RESULT_ORDER != VERIFIED_GOOGLE_POSITION`.

No runtime or SEO mutation is authorized by this evidence extension.


## 2026-09-30 — Caminhos exact-project SEO gap analysis

Read-only analysis completed for:

- Garden Design;
- Nova Vivere;
- Elo Duo;
- Reserva Caminhos da Lapa.

Canonical study:

`docs/search/MNT_CAMINHOS_EXACT_PROJECT_SEO_GAP_ANALYSIS_2026-09-30.md`

Machine-readable evidence:

- `docs/search/data/search-intelligence/caminhos-lapa/exact_project_seo_gap_matrix_2026-09-30.json`
- `docs/search/data/search-intelligence/caminhos-lapa/exact_project_seo_gap_matrix_2026-09-30.csv`

Current priority findings:

```text
P1 = Reserva commercial/entity lifecycle copy gap
P2 = Elo Duo FAQ/answerability gap
P3 = Garden Design commercial-truth revalidation
P4 = Nova Vivere commercial-truth revalidation
P5 = Garden/Nova local entity + amenity enrichment
```

No exact-project runtime/content mutation is authorized by this study alone.


## 2026-09-30 — PR #315 Garden Design + Nova Vivere semantic enrichment — CLOSED

```text
PR = #315 / MERGED
validated head = 7aa2e6db6d191ccea0e8943ed57f35170de37872
merge/runtime SHA = 759a4bcf6d0b7220993c4d87918f85e1d4d5f5f1
Production deployment = dpl_5LLtx8L1XJys9JSrkpqbRUG9stWD
Production state = READY
canonical host = https://www.moretegra.com.br/
local visual validation = USER_APPROVED
```

Scope delivered:
- Garden Design and Nova Vivere second-layer semantic enrichment;
- Garden Design visible copy measured at approximately 1,083 words;
- Nova Vivere visible copy measured at approximately 1,130 words;
- stronger Caminhos da Lapa, Lapa/Zona Oeste, plant, leisure, mobility and decision semantics;
- visible FAQ expanded to seven questions on each page;
- FAQ visible content kept in parity with FAQPage JSON-LD;
- title, H1, canonical, Form 46 and GTM preserved;
- no unsupported Vila Anastácio claim introduced.

Checks on approved head:
- Favicon standard validation = PASS;
- Commercial page standard validation = PASS;
- Social sharing metadata validation = PASS;
- M5-06 CTA/Form journey = RED / PRE-EXISTING VALIDATOR DEBT, also red before this delta.

Search-gap reconciliation:
- Reserva commercial/entity lifecycle remediation = EXECUTED before #315;
- Elo Duo FAQ/answerability = EXECUTED / PR #314;
- Garden Design + Nova Vivere local entity/amenity semantic enrichment = EXECUTED / PR #315;
- Garden Design commercial-truth revalidation = separate factual-data gate if price/reference changes are contemplated;
- Nova Vivere commercial-truth revalidation = separate factual-data gate if price/reference changes are contemplated.

Next safe action is governed by `docs/NEXT_SAFE_ACTION.md`.


## 2026-09-30 — Caminhos/Lapa ownership reconciliation

Search architecture decision accepted:

```text
REGION = future /regioes/lapa/
MASTER DEVELOPMENT = dedicated Caminhos property
EXACT PROJECT = MoreNumTegra /empreendimentos/*
/caminhos-da-lapa/ = RESERVED / DO NOT CREATE
```

Lifecycle rule retained:
- permanent entity ownership and active commercial ownership are separate;
- SOLD_OUT / DELIVERED do not automatically trigger redirect, canonical transfer, noindex or deletion.

Residual:
- dedicated Caminhos hostname/equity consolidation remains a separate governance/GSC/DNS gate.

Next bounded candidate:
`MNT-REGION-LAPA-01`.


## 2026-09-30 — PR #318 Lapa regional discovery page — CLOSED

```text
PR = #318 / MERGED
validated head = 3108b8de3103f181dcd9f59e355850353086bc59
merge/runtime SHA = d6dbc451554ca579d80ff7f16fee8c39e5a41da3
Production deployment = dpl_9KTywaqRc5TL7PPsP8u5aq28hAiL
Production state = READY
local visual validation = USER_APPROVED
route = https://www.moretegra.com.br/regioes/lapa/
```

Delivered:
- regional owner page for Lapa / Zona Oeste;
- approximately 1,431 visible words;
- editorial balance measured at ~72% region / ~28% projects + decision;
- projects linked: Elo Duo, Garden Design, Nova Vivere and Reserva;
- JSON-LD valid with WebPage, BreadcrumbList, ItemList and FAQPage;
- visible FAQ 6 / JSON-LD FAQ 6 / parity PASS;
- Form 46 and GTM preserved;
- Home discovery link, Vercel rewrite and sitemap entry added;
- MoreNumTegra `/caminhos-da-lapa/` remains reserved / not created.

Validation residuals:
- M5-06 CTA/Form journey = RED / pre-existing validator debt;
- M4-05R metadata validation = RED because the validator still expects legacy guarded MutationObserver logic in `src-greenn/portal-links.js`; current canonical file is intentionally a compatibility shim and PR #318 did not modify it.


## 2026-10-01 — PR #323 Higienópolis cluster production reconciliation

```text
CANONICAL_MAIN_RUNTIME = b954992039895f238a72dd917beebd7cafe919d6
PRODUCTION_DEPLOYMENT = dpl_CGZjq9iaznc7CYLJk8Ggq8NcgDeb
PRODUCTION_STATE = READY
PR_323 = MERGED
ARIA_ROUTE = HTTP_200
MOZAE_ROUTE = HTTP_200
HIGIENOPOLIS_REGION_ROUTE = HTTP_200
POST_RELEASE_RUNTIME_ERRORS_CHECKED_ROUTES = NONE_OBSERVED_IN_1H_WINDOW
```

Release scope:
- Higienópolis regional + Ária + Mozae semantic cluster standardization;
- exact-project/regional JSON-LD alignment by page ownership;
- internal cluster linking;
- factual apartment/dormitory/suite/stage query coverage;
- Form 46 / GTM preserved.

Known validator debt remains separate from this release:
- M4-05R legacy `portal-links.js` expectation;
- M5-06 and historical Ária workflows contain global legacy assertions outside the bounded PR #323 delta.

Release evidence:
`docs/governance/MNT_PR323_HIGIENOPOLIS_CLUSTER_PRODUCTION_RELEASE_2026-10-01.md`.


## 2026-10-01 — PR #325 Mozae Rich Results production reconciliation

```text
CANONICAL_RUNTIME_SHA = c96b5e0118414e579a4d89d4cf4e05b2468ea4e0
PRODUCTION_DEPLOYMENT = dpl_BRDUZmji53c86zET1DpZQKvvts5Q
PRODUCTION_STATE = READY
MOZAE_ROUTE = HTTP_200
PRODUCT_IMAGE = PRESENT
POSTAL_CODE = 01232-010
POST_RELEASE_RUNTIME_ERRORS = NONE_OBSERVED_IN_CHECKED_1H_WINDOW
```

Canonical release evidence:
`docs/governance/MNT_PR325_MOZAE_RICH_RESULTS_PRODUCTION_RELEASE_2026-10-01.md`.


## 2026-10-01 — Higienópolis regional entity-profile pilot

Published profile:

`docs/search/MNT_HIGIENOPOLIS_REGIONAL_SEARCH_AI_PROFILE_V1_2026-10-01.md`

```text
PR #328 = MERGED
runtime SHA = fb7304cc79717ea5e53a74c0aa536fa5287544fa
Production deployment = dpl_BXWj3PBkP1AKDa3BjDc7wQdar4Gj
Production state = READY
/regioes/higienopolis/ = HTTP 200
Product/Offer = ABSENT_BY_DESIGN
post-release runtime errors = NONE_OBSERVED_IN_CHECKED_WINDOW
```

This is a Higienópolis-specific pilot profile, not a general regional-page baseline.


## 2026-10-01 — Higienópolis cluster final state

```text
HIGIENOPOLIS_CLUSTER = CLOSED
ARIA = INDEXED / PRODUCT + MERCHANT LISTING VALID
MOZAE = INDEXED / PRODUCT + MERCHANT LISTING VALID
HIGIENOPOLIS_REGION = INDEXED / LOCATION + ORGANIZATION VALID
REGIONAL_PRODUCT_OFFER = ABSENT_BY_DESIGN
HIGIENOPOLIS_PROFILE_V1 = VALIDATED_IN_GOOGLE
REGIONAL_STANDARD_GENERAL = NOT_YET_APPROVED
```

Evidence:
`docs/search/MNT_HIGIENOPOLIS_CLUSTER_FINAL_CLOSURE_2026-10-01.md`.


## 2026-10-05 — Regional structured-data standard promoted

`MNT_REGIONAL_PAGE_JSONLD_STANDARD_V1_2026-10-05.md` is now `CANONICAL_FOR_REGIONAL_PAGES`.

Pilot production evidence:
- Higienópolis: 6 valid Google Rich Results items / no observed errors;
- Lapa: 10 valid Google Rich Results items / no observed errors;
- both regional URLs user-observed as indexed in Search Console with valid HTTPS and current-location indicator.

Canonical model:
`Place + ItemList + ApartmentComplex[] + project-scoped RealEstateAgent[] + Service[] + shared site entities + FAQPage when visible`.

Regional owners must not add Product/Offer merely to increase rich-result count.
