## 23/12/2026 — Handoff: atribuição do Form 46 e retorno ao Google Ads

Estado observado em 23/12, 13:33 (BRT): `main` `66cdcdf9`. Motor JavaScript de atribuição sem mudança desde a PR #735; política publicada na #737; contrato M6-02 atualizado na #738 (só documentação). Ao vivo até a planilha: tags 189, 192, 195 e 200, em leads de teste; as demais etapas não têm essa prova. Retorno ao Google Ads configurado e agendado no MoreTegra SP, só com GCLID, com **zero importações observadas**. Matriz de evidência, lacunas e reversão: [RETORNO_GOOGLE_ADS_GREENN_2026-12-23.md](/docs/measurement/RETORNO_GOOGLE_ADS_GREENN_2026-12-23.md).

**Defasagem declarada:** o topo anterior deste arquivo é de 12/12. As mudanças de 14/12 a 23/12 (#700 a #738) estão em `docs/NEXT_SAFE_ACTION.md` e nas PRs; não foram reconciliadas uma a uma aqui.

**Para a próxima conversa, Claude ou ChatGPT:** seguir o `CLAUDE.md`, ler `docs/NEXT_SAFE_ACTION.md` no `main`, depois o documento acima e a issue #733. A coordenação entre as IAs acontece na #733.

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

## 06/12/2026 — Handoff: Consent V3 em produção, testes encerrados

Estado verificado em 06/12/2026, `main` `25a3e554`:
- **GTM GTM-PGCR4R47 versão 14 "Live, Latest"**, publicada por Wagner em 05/12/2026 19:44 (15 tags, 14 triggers). Versão 13 (16/10/2026) é o ponto de retorno. Antes de editar o GTM de novo: "Update Workspace".
- **PR #689 integrada** (`25a3e554`, ordem do Wagner): `src-greenn/preview/consent-v3.js` passa a marcar todo `<form>` com `data-clarity-mask="true"` em "só analytics" (também em `DOMContentLoaded`) e não inicia segundo Clarity. CI 5 verdes + 1 skipped; script com `maskForms` confirmado em produção. Nenhum HTML alterado (query `?v=20261125-final` mantida nas 157 páginas).
- **Mapa do Bem Moema:** PR #687 trocou o iframe do Google por OSM estático; PR #688 desfez (página idêntica à de antes do #687). Decisão do Wagner (05/12): **manter o Google**. Sobraram duas correções independentes do mapa: `#!` na linha 1 de `validate-bem-moema-ap0202-product-offer.mjs` e `validate-bem-moema-orbita-graph-parity.mjs`, e `lastmod` do Bem Moema em `sitemap.xml` = 2026-12-05.
- **Testes de produção (06/12, Wagner):** máscara presente em "só analytics" (SP e RJ); replay do Clarity com campos tampados; lead de SP com Análise recusada e Publicidade aceita: chegou no CRM Green (Padrão4 / Qualificação), sem requisição de coleta GA4/Clarity/anúncios no HAR e sem `generate_lead` no Tag Assistant. Detalhe e limites: documento do projeto `claude/consent-v3-resultado-producao-2026-12-06.md`.
- **Decisão (Wagner, 06/12):** leads de SP e Rio ficam no **Pipeline Padrão4**. A etapa de entrada do RJ (Start, registro de 03/12) e a do lead de SP testado (Qualificação) não foram igualadas; configuração da Green, fora do site.
- **Encerramento:** "chega de teste". Não testados e aceitos como risco: Recusar todos (SP e RJ), só marketing em RJ, controle "aceitar tudo" (1 `generate_lead`), HAR fora do Quick Preview, ping `user_engagement` ao recarregar após revogar (não observado neste HAR, cenário não repetido), divergência 15 vs 16 mudanças do diff do GTM. O teste do lead rodou no Quick Preview do Tag Assistant, não no container publicado puro.

**Divergência material (kit defasado):** o topo anterior deste arquivo é de 26/11/2026. Desde então entraram no `main`, por título e sem reconciliação de estado aqui: #665 a #674 e #677 (RESF G01/G02/G03, 26 e 27/11), #679 e #680 (Nova Vivere, 30/11), #682 (Consent V3 e mensuração, 03/12), #687, #688 e #689. PRs abertos (#678, #681, #683 e os rascunhos #684, #685, #686 etc.) são propostas, não estado do `main`; nenhuma foi tocada.

**Para a próxima conversa:** começar pelo protocolo do `CLAUDE.md` (resolver o SHA do `main`, ler `.sfjm/project.json` e o bootstrap), declarar a defasagem do kit e pedir a decisão do Wagner sobre a próxima ação; a proposta de 06/12 está em `docs/NEXT_SAFE_ACTION.md`. Este handoff vale a partir do `main` que o contém.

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

## 24/11/2026 — Rio em produção (#601, #605, #608) + MNT Órbita integrada (#604)

- **Main ao vivo na escrita:** `ed9978d75da3b3d7888b8bfd532c4f315b1f5052`. Merges autorizados por Wagner, um a um, no chat; deploy em produção conferido por leitura do HTML ao vivo (moretegra.com.br). Vercel, não Green.
- **#601 `5629c90`:** title (≤ 60), meta (≤ 160) e H2 dos 7 produtos do Rio. “Preço” na meta só onde a página publica “A partir de” (RIIO não).
- **#604 `3fe3b0b`:** MNT Reconciliação SEO/JSON-LD Órbita. Só testes e documentação: `coverage`, `postal` e `draft-quality` reconciliados; Órbita sem `Product`/`Offer` de forma temporária e intencional. Dossiê: `docs/seo/MNT_ORBITA_RECONCILIACAO_JSONLD_2026-11-24.md`.
- **#605 `9a36ae3`:** hub `/rio-de-janeiro/` e Barra: title/meta com termos do estudo; H2 em pergunta com resposta na primeira frase; FAQ da Barra com condomínios, metragem (77 a 1.042 m²) e cobertura (Kronos). H1 do hub preservado (validador o fixa como Big Idea aprovada).
- **#608 `ed9978d`:** H2 em pergunta nos 6 empreendimentos (“Quais plantas/casas/residências o X oferece?”, “Em que parte da Barra fica o X?”, Gaea: “Como é a localização…”), no hub (“Como é viver na Barra da Tijuca?”) e na Barra (“Como é o dia a dia na Barra da Tijuca?”). Sem dado novo.
- **Decisão que substitui a anterior:** a nota de 24/11 “páginas de produto não recebem H2 em pergunta” foi superada por pedido do Wagner; vale #608. Ficaram de fora o RIIO (seções sem resposta direta), os H2 de FAQ (rótulos) e `/rio-de-janeiro/regioes/` (índice, não tocado).
- **Limite de evidência:** o estudo do Keyword Planner (PR #565) não tem perguntas. As perguntas seguem os temas vistos no “As pessoas também perguntam” (metragem, condomínio, cobertura, planta); o texto literal não foi guardado, então não afirmar que as perguntas são idênticas às do Google.
- **Abertos:** reindexação no Search Console (Wagner); `validate-orbita-commercial-schema-parity.mjs` (falha, fora do contrato); `validate-home-consent-desktop-width.mjs` (falha também na main, sem relação).

---

## 23/11/2026 — DECISÃO VIGENTE: PR #595 FGTS TRANSVERSAL, SEM MERGE

- **Aprovação posterior de Wagner:** “sim, claro” para reestruturar a PR #595 como cluster FGTS de todo o catálogo residencial pronto de São Paulo e corrigir a allowlist do sitemap de forma exata, **sem merge automático**. Esta decisão supera o escopo exclusivamente Órbita registrado abaixo.
- **Arquitetura:** guia central `/blog/mercado/usar-fgts-comprar-apartamento/` sem hero ou CTA exclusivos Órbita; links para Elo Duo/Lapa, Órbita/Tatuapé, Soma/Perdizes e catálogo `/?estagio=pronto#oportunidades`. Formulário da homepage via `/?interesse=FGTS%20para%20comprar%20apartamento#formulario` (Form46 preservado).
- **Catálogo:** JS lê apenas `estagio=pronto`, ativa status `entregue` e sincroniza seletor mobile; URL de navegação, canonical da homepage permanece `/`. Páginas Elo Duo e Soma recebem link contextual; Órbita mantém link já preparado; demais páginas protegidas não foram alteradas.
- **Validador específico:** `scripts/validate-two-images-39-pages.mjs` autoriza **somente** nova URL do artigo na allowlist e adiciona teste negativo para URL não autorizada; nenhuma regra geral relaxada.
- **Comercial:** não afirmar que todo imóvel pronto aceita FGTS; elegibilidade depende de imóvel residencial, comprador e operação. No Soma, excluir salas comerciais da finalidade. Sem alteração de preços, Form46, Livelo, WhatsApp ou medição.
- **Gates abertos:** CI do head final, teste negativo, LVR mobile/desktop, SEO, CTA e formulário; **não fazer merge/deploy sem autorização posterior**. Dossiê atualizado `docs/seo/MNT_FGTS_ORBITA_CLUSTER_2026-11-23.md` §9.

---

## 23/11/2026 — FGTS SEO Órbita + guia Mercado — PR DE PREPARAÇÃO, SEM MERGE

- **Autorização desta frente:** Wagner respondeu “ótimo vamos fazer” à proposta de expandir o FGTS do Órbita, criar guia editorial, linkar ambos e preparar PR isolada sem merge automático.
- **Base live inicial:** `main cc78efe0640bc4af2283f464137849b41afe72f4`; branch `feat/seo-fgts-orbita-guia-20261123`.
- **Arquivos:** artigo `/blog/mercado/usar-fgts-comprar-apartamento/`, link contextual no card FGTS do Órbita, hub Mercado 13 guias/ItemList, rewrite e sitemap, dossiê `docs/seo/MNT_FGTS_ORBITA_CLUSTER_2026-11-23.md`.
- **Pesquisa:** OpenSEO BR/PT (GSC sem consultas FGTS retornadas, oportunidade de expansão); Semrush sem unidades API. Fontes oficiais CAIXA/FGTS conferidas; divergência nos tetos de avaliação impediu divulgar número.
- **Preservados:** CTA e Form46, imagens FGTS/Livelo e alinhamento desktop, WhatsApp SP, FAQ/JSON-LD do Órbita, medição e validadores. Nenhuma publicação, Preview ou gasto.
- **Próximo gate:** CI do head, LVR 360/390/900/1440px, validação de rota/SEO/FAQ e autorização explícita de merge. A próxima ação histórica de H2/H3 Lote 1 (15/11) permanece pendente como frente distinta.

---

## 23/11/2026 — Órbita: últimas unidades confirmadas + FAQ FGTS/Livelo sincronizado — MERGE AUTORIZADO

- **Autorização explícita:** proprietário solicitou corrigir status, atualizar JSON-LD e FAQ FGTS/Livelo e fazer merge para testar produção. **Não altera automaticamente autorização de editar validadores.**
- **Fonte:** `https://www.tegraincorporadora.com.br/sp/sao-paulo/leste/tatuape/universoorbita` consultada em 23/11/2026: `Entregue`, `Últimas unidades`, endereço Celso Garcia 5040 e possibilidade de FGTS sob regras de financiamento. Sem número de estoque confirmado.
- **Mudança:** hero com `Últimas unidades`; FAQ visível e JSON-LD `FAQPage.mainEntity` com resposta de status restaurada e primeiro bloco de seis perguntas exatamente igual ao baseline. Duas perguntas redundantes substituídas por FGTS (uso condicionado a regras/análise) e Livelo (R$ 1 na entrada = 1 ponto, sujeito a regulamento, elegibilidade e vigência). Mantidas 12 perguntas com paridade literal HTML/JSON-LD.
- **Preservado:** Form46, CTA, WhatsApp, imagens e alinhamento Livelo/FGTS, analytics, schema de imagem, layout mobile. Sem mudança de validadores, Product/Offer, galeria de três fotos ou preço antigo.
- **Pendências:** CI do novo head; dois validadores legados exigem Product/Offer de preço antigo e galeria de bairro removida pela arquitetura RESF; não maquiar dados ou inserir conteúdo oculto. Campanha Livelo para Órbita/SP depende de confirmação documental de elegibilidade. Após merge, verificar GitHub main, Vercel Production, HTTP/SEO/FAQ/CTA e obter teste visual do proprietário. Dossiê RESF §12.

---

## 23/11/2026 — Órbita: copy Livelo comercial 1:1 + alinhamento desktop — SEM MERGE

- **Pedido explícito:** trocar o manual da seção Livelo por copy de conversão com Big Idea, H2 pergunta e promessa, destacando **R$ 1 na entrada = 1 ponto Livelo***; preservar alinhamento das figuras Livelo/FGTS no desktop.
- **HTML:** kicker Livelo + Tegra; H2 `Como transformar a entrada do seu Órbita em pontos Livelo?`; H3 `Seu novo apartamento é só o começo. Sua próxima viagem pode começar aqui!`; faixa amarela `R$ 1 na entrada = 1 ponto Livelo*`; texto comercial de viagens/produtos/experiências; CTA `Quero aproveitar meus pontos Livelo` mantendo `href="#formulario"`/`data-form-intent="conditions"`. Nota de regulamento curta e visível.
- **CSS desktop >850px:** ambas figuras usam `margin-top:auto`, CTAs `min-height:56px`, bordas superiores Livelo/FGTS com 4px e imagens 3:2, para alinhamento vertical mesmo com textos de comprimentos diferentes. **Mobile:** sem mudança de breakpoint, Livelo 9:16 até 640px.
- **Preservados:** Form46, imagens S3, FGTS, FAQ/JSON-LD, imagem secundária SEO, WhatsApp, analytics, consentimento. Inspeção estática passou. 
- **Bloqueio comercial:** referência 1:1 aparece na arte e material Tegra de outra região, **mas ainda falta regulamento que confirme mecânica/elegibilidade do Órbita/SP**; não publicar a promessa como condição vigente sem prova. **Sem autorização de merge**; PR #594 DRAFT, sem Preview/produção. Validadores legados bloqueados; não editar scripts.
- **Gate LVR:** sincronizar branch/head exato e conferir desktop 900/1024/1440px (imagens e CTAs alinhados) e mobile 390px (faixa legível, Livelo 9:16, sem scroll/CLS). Dossiê `docs/frameworks/resf/v1/RESF_ORBITA_PAGE_MODEL_2026-11-23.md` §11.

---

## 23/11/2026 — Órbita: imagens Livelo e FGTS alinhadas no desktop — SEM MERGE

- **Evidência:** screenshot do usuário no Local Live Sync `localhost:8080` revelou figura FGTS acima da Livelo, porque os parágrafos têm alturas diferentes. Os CTAs já estavam alinhados.
- **Correção:** somente CSS escopado no Órbita para desktop `min-width:851px`: figuras com `margin-top:auto` e links CTA com `margin-top:0;min-height:48px`. Assim a diferença de altura fica **acima** da imagem, mantendo bordas superiores e inferiores das duas figuras alinhadas; proporção desktop 3:2 mantida.
- **Mobile:** nenhuma alteração até 850px; Livelo 9:16 até 640px e FGTS responsivo preservados. Sem mudanças em conteúdo, Form46, WhatsApp, analytics, JSON-LD ou URLs de mídia.
- **QA:** validação estática passou; **aguarda nova captura LVR** (900/1024/1440px + 390px). PR #594 DRAFT; sem Preview, merge ou publicação. Três validadores legados continuam fora do escopo desta correção. Dossiê RESF §10.

---

## 23/11/2026 — Órbita: artes Livelo GDigital desktop + mobile 9:16 integradas — SEM MERGE

- **Pedido:** proprietário forneceu URLs finais da campanha Livelo+Tegra. Figura adicionada em `#livelo` **após os parágrafos H2 explicativos e antes do CTA**; card FGTS e demais componentes preservados.
- **Desktop:** `https://s3-gdigital.s3.amazonaws.com/gdigital/313/Entrada_que_vira_pontos_Livelo.webp`; **mobile 9:16:** `https://s3-gdigital.s3.amazonaws.com/gdigital/313/Pontos_Livelo_no_Universo_Tatuape%CC%81_9x16.webp`. Preservar URL encoded `%CC%81` sem normalização. `<picture>` até 640px, `loading=lazy`, `decoding=async`, `alt`, CSS escopado com `object-fit:contain` (sem cortar texto). Não armazenar binários no GitHub.
- **Evidência:** URL fornecida pelo proprietário, HTTP não verificado por DNS/cache miss; conferir no LVR. **Campanha:** arte indica validade 30/11/2026, mas regulamento, mecânica de pontos e elegibilidade do Órbita ainda não confirmados; **não publicar sem comprovação**. Material de campanha RJ não prova aplicabilidade em SP.
- **Branch:** `feat/orbita-resf-ode-premium-20261123`, PR #594 DRAFT; sem merge, Preview ou produção. Preservar três falhas legadas de CI sem modificar validadores. Dossiê `docs/frameworks/resf/v1/RESF_ORBITA_PAGE_MODEL_2026-11-23.md` §9.
- **Gate LVR:** branch/head exato, imagens desktop/mobile carregadas, proporção 9:16 sem crop, leitura 360/390px, CLS/scroll, CTA, Form46 e paridade de imagens SEO.

---

## 23/11/2026 — Órbita: imagens FGTS GDigital desktop/mobile integradas — SEM MERGE

- **Pedido:** proprietário forneceu duas URLs GDigital/S3 da arte FGTS gerada nesta conversa. Inseridas na seção de perguntas do Órbita, dentro do card `#fgts`, **antes do CTA**.
- **Desktop:** `https://s3-gdigital.s3.amazonaws.com/gdigital/313/Usar_FGTS_Aquisicao_Imoveis_1536x1024.webp` (1536×1024). **Mobile:** `https://s3-gdigital.s3.amazonaws.com/gdigital/313/fgts-universo-tatuape-orbita-mobile.webp` (960×640). Implementação `<picture>` responsiva até 640px, `img loading=lazy decoding=async`, dimensões, alt e CSS escopado; nenhuma mídia pesada em GitHub.
- **Validação:** DOM/JSON-LD/primeira imagem secundária e Form46 preservados em inspeção estática; **não** foi possível verificar HTTP da CDN neste ambiente (DNS indisponível; fetch remoto sem cache). LVR deve conferir 200, carregamento em 360/390px e desktop, legibilidade e ausência de CLS.
- **Branch:** `feat/orbita-resf-ode-premium-20261123`, PR #594 DRAFT; **sem merge, sem Preview e sem publicação**. Três falhas antigas de validadores continuam bloqueando release; não editar scripts sem autorização específica.
- **Documentação:** `docs/frameworks/resf/v1/RESF_ORBITA_PAGE_MODEL_2026-11-23.md` §8. Fluxo de QA exclusivamente `LOCAL_LIVE_SYNC`.

---

## 23/11/2026 — Órbita: H2 de perguntas, imagem e diagnóstico SEO do usuário — SEM MERGE

- **Solicitação:** usuário rejeitou cards que apenas conduzem ao formulário. Requer **H2 em perguntas com respostas sobre Livelo/FGTS**, uma figura e aplicação cirúrgica do relatório OpenSEO/GSC de 23/11. A implementação anterior de 4 cards foi **substituída**, mantendo seu histórico abaixo.
- **Relatório fornecido pelo usuário, não reconsultado:** GSC 20/08–20/11: 257 impressões, 8 cliques, CTR 3,11%, posição 9,5; `orbita tegra` 60/1/6,3 versus `universo tatuapé órbita` 13/0/30,8. Auditoria 14/11: HTTP200, indexável, H1=1, 11 imagens, ALT completo, 2 links internos; sem Lighthouse. Dados não provam conversão nem ranking futuro.
- **Alterações em branch `feat/orbita-resf-ode-premium-20261123` / PR #594 DRAFT:** `#oportunidades` com H2 de pergunta introdutória + H2 sobre Livelo, FGTS e apartamentos promocionais/decorados; respostas textuais indexáveis e CTAs só depois da explicação; figura de **Piscina** usando mídia Tegra existente com lazy load e alt; a seção visual abaixo usa **Voo do lazer** (ajuste de ordem exigido pelo guard SEO de imagem secundária). H1 e descrição SEO reforçam nome completo, Tegra e pronto para morar; title preservado; localidade aprimorada com Metrô Carrão sem distância exata e link interno `/regioes/tatuape/`; 4 respostas FAQ menos técnicas sincronizadas 1:1 com JSON-LD; lazer duplicado removido.
- **Limite do relatório:** recomendação de mostrar `Av. Celso Garcia, 5040` no corpo **conflita** com `docs/content/COMMERCIAL_FOOTER_AND_LOCATION_STANDARD.md` (`VISIBLE_EXACT_ADDRESS=FOOTER_ONLY`). Preservado endereço no footer/JSON-LD, sem alteração de mapa. Exceção requer autorização expressa do proprietário.
- **Riscos comerciais:** Livelo sem vigência/regulamento confirmado; FGTS depende de elegibilidade; preços dos decorados do flyer venceram em 31/10/2026. Nenhuma oferta/estoque/preço vencido foi publicado. Não modificar Form46, GTM/GA4, consentimento, canais ou validadores.
- **Protocolo:** **LOCAL LIVE SYNC LVR somente**. Não criar Vercel Preview, não fazer merge/deploy sem autorização. CI da PR #594 tinha 3 falhas legadas antes desta edição (schema comercial, cobertura Product e postal/FAQ snapshot). QA LVR, Core Web Vitals, GA4→CRM e confirmação de campanhas permanecem pendentes.
- **Dossiê:** `docs/frameworks/resf/v1/RESF_ORBITA_PAGE_MODEL_2026-11-23.md` §7. Confirmar SHA live antes do LVR e registrar `[SYNC] OK branch=<branch> head=<sha>`.

---

## 23/11/2026 — Órbita: campanha Livelo, FGTS, oportunidades e decorados — LVR, SEM MERGE

- **Novo pedido:** inserir uma seção de alta conversão próxima ao topo do Órbita, com campanha Livelo, possibilidade de FGTS, apartamentos promocionais e decorados à venda; copy própria, sem reproduzir três flyers poluídos fornecidos pelo proprietário.
- **Decisão operacional explícita:** **PROIBIDO usar Vercel Preview para testar esta frente**. Usar `docs/governance/MNT_LOCAL_LIVE_SYNC_VALIDATION_STANDARD_V1.md`, branch lock e SHA imutável; `vercel.json` já bloqueia deploy de branches não-main. A criação manual de Preview na etapa anterior foi indevida e não deve se repetir.
- **Branch existente:** `feat/orbita-resf-ode-premium-20261123`, PR #594 **DRAFT**, sem merge. HTML: `src-greenn/empreendimentos/universo-tatuape-orbita/index.html`.
- **Implementado em branch:** `#oportunidades` entre facts e valor, quatro cards (condições especiais, Livelo, FGTS, decorados), copy premium, CSS responsivo e quatro CTAs; 3 → Form46 por intents existentes, 1 → WhatsApp SP com texto de decorados. Nenhuma nova imagem pesada, dependência JS, endpoint ou contrato de formulário.
- **Fatos dos três flyers:** tabela de promoções (601 43 m² R$375k; 606 51 m² R$448k; 2607 53 m² R$570k; 1805 69 m² R$692k), decorados (221 R$540k; 247 R$735k; 225 R$895k **válidos somente até 31/10/2026**), campanha Livelo sem regulamento/vigência, FGTS sujeito a elegibilidade; distâncias divergentes 450/500 m e 8 minutos. **Preços, unidades e garantias NÃO publicados**.
- **Dossiê atualizado:** `docs/frameworks/resf/v1/RESF_ORBITA_PAGE_MODEL_2026-11-23.md` §6; fonte é o material fornecido pelo proprietário em 23/11, não tabela vigente confirmada.
- **Gates:** QA **LOCAL_LIVE_SYNC** ainda pendente; não declarar aceite. PR #594 tem 3 checks antigos falhando (Orbita commercial structured data parity, Project structured data coverage guard, RESF V2 approved project postal addresses); **não modificar validadores** sem autorização expressa. Não alterar home nem mesclar/publicar sem ordem específica.
- **Rollback:** `main` pré-branch `8deb35630d7dd14f145a4f3e051ca489046e163d` / Vercel Production READY `dpl_7Pv6c74kJMupWwk31nfHDEfvVMjf` na última verificação; resolver live novamente antes de release.

---

## 23/11/2026 — Órbita: adaptação do padrão ODE (branch de preparação, SEM MERGE)

- **Pedido do proprietário:** “ficou ótimo vamos salvar as informações e vamos repetir o processo na página do órbita” — referência `https://www.moretegra.com.br/empreendimentos/universo-tatuape-orbita/`.
- **Fonte de modelo consolidada:** `docs/frameworks/resf/v1/RESF_ODE_PERDIZES_PAGE_MODEL_2026-11-23.md` §13; PR #593 MERGED `8deb35630d7dd14f145a4f3e051ca489046e163d`, 8/8 CI, Vercel Production READY `dpl_7Pv6c74kJMupWwk31nfHDEfvVMjf`, aceite visual do proprietário “ficou ótimo”.
- **Branch Órbita:** `feat/orbita-resf-ode-premium-20261123`, base main `8deb35630d7dd14f145a4f3e051ca489046e163d`. Modelo e limites em `docs/frameworks/resf/v1/RESF_ORBITA_PAGE_MODEL_2026-11-23.md`.
- **Preparado:** header premium com logo/identidade/retorno; hero sem “últimas unidades”; quatro facts, sem ticker; “Consultar Valor” e CTA Form46; conteúdo em perguntas/respostas; lazer antes da galeria; seis perspectivas e plantas agrupadas mantidas; tour 360° preservado; imagens/links Wikimedia removidos; footer preto compacto; SEO/FAQ/JSON-LD sem ofertas vencidas; links `?unidade=1814|2408|1305` preservam somente interesse em tipologia, sem prometer estoque; sitemap lastmod atualizado.
- **Preservados:** contato SP Sabrina/CRECI/telefone, WhatsApp, Form46, analytics/consentimento, mapa bairro, imagens Tegra e demais páginas. Nenhum preço novo ou disponibilidade inventados.
- **Gates:** **não mesclar sem ordem específica**; `scripts/validate-resf-v2-postal-address-contract.mjs` pode bloquear alterações do JSON-LD do Órbita contra snapshot. **Não alterar validador sem autorização específica**. Revisar também cards da home que podem manter preços/links antigos; fora deste escopo.
- **Rollback:** produção anterior `dpl_7Pv6c74kJMupWwk31nfHDEfvVMjf` / `8deb35630d7dd14f145a4f3e051ca489046e163d` READY; revalidar antes de qualquer release.

---

## 23/11/2026 — ODE Perdizes: “Consultar Valor” (merge autorizado; CI pendente)

- **Solicitação:** alterar bloco de valor (“Referência comercial” → “Valor”; R$ 2.090.000 → “Consultar Valor”), retirar Unidade 22/2º andar/única disponível/preço anterior/desconto e criar copy de conversão com CTA para formulário.
- **Implementação na branch:** `feat/ode-consultar-valor-sem-estoque-20261123`; seção `#valores` após hero/facts; CTA “Consultar valor e condições” → `#formulario`. Removida também alegação de última unidade no hero, título/meta/OG/Twitter, WebPage/ApartmentComplex JSON-LD e FAQ HTML/FAQPage JSON-LD para manter consistência. Ajustada tipografia do valor para mobile.
- **Preservados:** footer compacto da PR #592, Form46, CTA flutuante, WhatsApp, galeria, plantas, consentimento, rotas, outros empreendimentos. Documentação RESF §12.
- **Gate:** proprietário autorizou expressamente atualizar JSON-LD e mesclar (“atualize o json-ld e pode mergear”; “Aprovado”). Exceção exata de cinco campos ODE no validador `validate-resf-v2-postal-address-contract.mjs`, preservando todos os demais campos e páginas. Antes de merge conferir CI, diff, base live e compatibilidade com validadores. Rollback base: `c2d29712cf55194d11cde437f793fa3a79540976`, deployment `dpl_3y4N8DAGHE3vVzf3AoQPdDFc4WSk` (READY após PR #592; revalidar no release).
- **Risco:** ODE antes anunciava última unidade, enquanto fonte oficial indicava “100% Vendido”. Nova copy evita afirmar estoque, mas disponibilidade e atendimento comercial continuam sujeitos a verificação independente.

---

## 23/11/2026 — ODE Perdizes: footer compacto aprovado para teste em produção

- **Autorização:** “ótimo faça isto e pode mergear para eu testar aqui”, referente à proposta de footer comercial preto simplificado, sem link externo na leitura principal. Escopo exclusivo ODE Perdizes + documentação.
- **Implementação:** footer `#000` com título amarelo “MORE EM UM TEGRA”, resumo comercial curto, endereço neutro, Sabrina/CRECI/telefone visíveis. Dois avisos canônicos completos e link do perfil profissional **preservados em disclosure nativo recolhido** (“Informações comerciais e condições”), para não alterar `scripts/validate-commercial-page-standard.mjs` nem a regra comercial global; não é remoção física do link.
- **Preservados:** logo e hooks `data-mnt-commercial-footer`/`data-mnt-footer-address`, `tel:`, Form46, WhatsApp, CTA, SEO, JSON-LD, mídias, plantas e demais páginas; consentimento e preferências não alterados. Documentação: `docs/frameworks/resf/v1/RESF_ODE_PERDIZES_PAGE_MODEL_2026-11-23.md`, §11.
- **Base de rollback:** `main` anterior `5ad961127a9b9a6182e8d03a287a5ca7d6dbabeb`, Vercel READY `dpl_Gg1cSd1WW6xACE4u1XmW9fE2Rf53` (validado antes da mudança). Release nova requer CI, merge e confirmação live READY/alias; QA visual do proprietário ainda pendente.
- **Risco comercial anterior não resolvido:** última unidade/Unidade 22 e R$ 2.090.000 na página vs. indicação oficial “100% Vendido”. Não confundir ajuste de footer com validação de estoque.

---

## 23/11/2026 — ODE Perdizes: correção final exclusivamente do footer preto

- **Solicitação/autorização explícita:** “o footer é preto e nao da cor atual, somente o footer, altere, mergeie e vamos finalizar”. Escopo **somente** `src-greenn/empreendimentos/ode-perdizes/index.html` (CSS do footer) e documentação.
- **Causa:** uma segunda regra `.footer` no fim do CSS sobrescrevia o fundo escuro com bege `#eae6dc` e links/textos escuros. **Solução:** footer `#000000`, remoção apenas do override bege e restauração das cores claras preexistentes.
- **Modelo atualizado:** `docs/frameworks/resf/v1/RESF_ODE_PERDIZES_PAGE_MODEL_2026-11-23.md`, §10. **Preservados** lead/formulário, Form46, WhatsApp, hero, SEO, galeria, plantas, footer comercial (texto/contato/CRECI) e todas as outras páginas.
- **Release isolada:** branch `fix/ode-footer-preto-20261123`, base main `0cb88831b43e81a5ca0a85ad22b9550210013ee3` (PR #590). Registrar PR/merge SHA, checks e Vercel READY no recibo da PR. Rollback: deployment de produção da PR #590 `dpl_8pnAHDEkNWW5wQZEabjsh6xjNBtG` (verificar live antes de usar).
- **Limites:** não autoriza alteração de conteúdo comercial, oferta, imagens, dados de leads, Greenn ou outras páginas. QA visual pós-merge ainda necessário.

---

## 23/11/2026 — ODE Perdizes: modelo de página documentado, PR #590 autorizada para merge

- **Modelo de implementação (não novo padrão global):** `docs/frameworks/resf/v1/RESF_ODE_PERDIZES_PAGE_MODEL_2026-11-23.md`. Fonte HTML `src-greenn/empreendimentos/ode-perdizes/index.html`; rota `/empreendimentos/ode-perdizes/`.
- **Escopo PR #590:** remove ticker e hero-meta redundantes; preserva banda única de quatro facts; H2/H3 em perguntas e respostas; lazer antes da galeria; 14 perspectivas oficiais distintas com menu único; seletor de plantas; lead/rodapé visual Ária; CTA flutuante `Mais Informações` + WhatsApp com ícone; cabeçalho visual Soma (`ODE Perdizes · MoreTegra` e retorno branco); `sitemap.xml` com `lastmod` 23/11.
- **Autorização específica do usuário:** “pode mergear e documentar o modelo desta pagina” em 23/11. Os 10 checks do head pré-documentação `5fb821f82e9854a26866b657005f8627680841d5` passaram; **verificar checks do head final, merge SHA e deployment live antes de declarar release**. Base `main` antes do merge: `aeefc2a470b9b0b645ce83a657648d4ed32aeafc`. Deployment Vercel anterior: `dpl_4B4yBarLYCLFMjme2BnU9b34GcBn` (READY).
- **Pendências explícitas:** QA visual mobile independente; HTTP e autorização de republicação das 14 mídias; envio real Form 46 e CRM; verificação Vercel READY/alias e produção após merge. **Risco comercial:** copy herdada da `main` fala de “última unidade”/Unidade 22 e R$ 2.090.000, mas site oficial indicou “100% Vendido”; confirmar estoque e corrigir todas as representações da oferta se necessário. Não declarar oferta atual confirmada.
- **Sem propagação de autorização:** este aceite não autoriza alterações de outras páginas, regras RESF, Greenn, campanhas ou validadores. A próxima ação transversal continua governada por `docs/NEXT_SAFE_ACTION.md` e bloqueios em `docs/BLOCKED_ACTIONS.md`.

---

## 15/11/2026 — HANDOFF ATUAL: o que mudou desde 05/11 (reconciliação)

Próxima ação vigente: ver o topo de `docs/NEXT_SAFE_ACTION.md` (seção de 15/11); é o único registro autoritativo. Inventário das frentes e matriz de cobertura: `docs/PROJECT_STATUS.md` (15/11). Bloqueios consolidados: `docs/BLOCKED_ACTIONS.md` (15/11). As seções de 05/11 (Complexo) abaixo são históricas.

**Mesclado no `main` depois de 05/11 (lido do histórico git em 15/11/2026):**
- Rio e home de SP: #561 (canais RJ/SP, form 47, mensuração, páginas de venda do Rio), #562 (home exclusiva de São Paulo), #563 (páginas de bairro do Rio), #564 (slugs `/rio-de-janeiro/regioes/` e estandes com `image`, `telephone` e `priceRange`; commit `4ed7151`, 13/11).
- SEO e atendimento (15/11): #573 (links internos na home e títulos de bairro), #574 (atendimento Time Tegra Vendas nas páginas de SP), #575 e #577 (título e descrições do DSG Itaim), #576 (limpeza de checks), #578 (módulo `#mais-no-bairro` e piloto de FAQ no Soma Perdizes), #579 (H1 estratégicos), #580 (H1 estático do shell do DSG Itaim).
- #566 (posts do blog do Rio no canal RJ, sem Sabrina), #567 (IndexNow aceita as URLs do núcleo Rio), #568 (`<lastmod>` nas 83 URLs do sitemap, 13/11), #569 (5 meta descriptions ≤160), #570 (validador de canais RJ/SP aceita os posts do Rio), #571 (workflows com Playwright fixados em ubuntu-24.04), #572 (teste M5-10: `default_consent` antes de `gtm.js`).
- Abertos: #565 (base de demanda SEO do Rio, 13/11). Fechados sem merge: #559 e #560 (09/11); em 15/11 o `main` tem as páginas do Rio indexáveis e o nó `#tegra-vendas` no hub, mas **como esse efeito chegou ao `main` não foi rastreado** (clone raso).

**Registros novos em `docs/sfjm/` (não citados antes por este arquivo):** `MNT_RJ_SP_CANAIS_ANALYTICS_2026-11-10.md`, `MNT_ATENDIMENTO_TIME_TEGRA_VENDAS_SPEC_2026-11-14.md`, `MNT_SEO_LINKS_INTERNOS_TITULOS_BAIRROS_2026-11-14.md`, `MNT_SESSAO_TIME_TEGRA_DSG_LIMPEZA_2026-11-15.md`; e `docs/frameworks/resf/v1/RESF_CONVERSION_GUARDRAILS_2026-11-09.md`.

**Derivados:** `docs/sfjm/CURRENT_PROGRAM_STATE.json`, `PROJECT_READ_MODEL.json` e `PROGRAM_TASK_GRAPH.json` descrevem o `main` em `0b1de5b` (28/10). Nesta reconciliação só mudaram os campos `next_*` (alinhados ao NSA de 15/11) e foi acrescentado o bloco `continuity_2026_11_15`; **todos os outros campos continuam em 28/10 e não foram reverificados** (inclusive SHAs de runtime e deployment). São derivados e não autorizam nada. O banner de 28/10 no topo do `bootstrap/BOOTSTRAP_CANONICO.md` (próxima ação "cliques qualificados") foi marcado como histórico por um banner de 15/11.

**`docs/sfjm/HANDOFF.md`:** handoff da branch do Rio, já mesclada em #564. Histórico no `main`.

---

## 05/11/2026 — HANDOFF ATUAL COMPLEXO LAPA–PIRITUBA (SFJM)

**Documento de retomada obrigatório:** `docs/sfjm/MNT_COMPLEXO_HANDOFF_INTEGRAL_ESTADO_LIVE_2026-11-05.md`. Resume integralmente decisões, C1–C9, PRs #542–#550, UX mobile, estado de produção e rollback.

**Verificado live:** PR #550 `MERGED` em `main`, commit `0f5a059d1c42b1ad4b33c96e5a542a18e8d6181c`; Vercel `dpl_7BY6Jjk6Vq3vdh9WBAtspJtCSX7q` `READY`, alias `www.moretegra.com.br`, `aliasError=null`. Retorno anterior READY `dpl_NNXvsx7EyThGjhiuyERzvrnkLFSW` (`fcebc6ccc62ebb2e5e0e8ebebaba8f9e87c12ca4`). **Correção C3 de altura publicada, sem confirmação visual posterior no iPhone**. LVR indisponível para o usuário; releases recentes com autorização explícita e rollback candidato.

**UX mandatória:** interface simples para público geral, sem textos SVG/LVR/SFJM/calibração/quantidade de carros; sem controles duplicados; seletor antes do mapa; simuladores antes de Perspectivas; C7 mantém seus controles internos. Nunca alterar geometrias/carrinhos já validados durante ajustes editoriais.

**C8/C9 pendentes:** branch `feat/complexo-cenarios8-9-editor-prancha7-20261105` contém editores com dois trajetos cada e **zero pontos coletados/aprovados**; live compare com main: diverged (11 ahead / 7 behind no momento do handoff). Não mergear branch diretamente ou publicar editores na produção.

**Próximo passo:** avaliar visualmente o cenário 3 **após** PR #550 em produção; se persistir branco, investigar altura real e iframe sem reconstruir rotas. Reconfirmar sempre status GitHub/Vercel live antes de novas ações.

---

## 03/11/2026 — PR #538 mergeada e cenário 4 publicado (homologação visual LVR)

Autorização explícita: “sim vamos publicar o quarto cenário, retirar os controles para criar os pontos,precisaremos do controle na prancha 5? para criar o percurso”. PR #538 MERGED em `main`: `c4c37f5d4c5a3b94089ece6cccbafcff7f3e6e1a`. Vercel Production READY: `dpl_2eYYe3WxdhZeMMNgrZZg3XMA4n7w`, `githubCommitSha` corresponde ao merge, alias `www.moretegra.com.br`, `aliasError=null`. O quarto cenário usa Figura 2 WebP (1500×1049), 110 pontos calibrados pelo usuário em quatro rotas, 32 carros, geometria validada visualmente e teste responsivo em resoluções de console. Controle de criação de pontos removido do HTML de produção; código do calibrador arquivado para reuso futuro na prancha 5 em `docs/sfjm/MNT_CALIBRADOR_REUSO_PRANCHA5_2026-11-03.md`. Cenarios 1–3 não foram alterados nesta última release. Rollback: restaurar o commit `main` anterior ao merge PR #538 (`247bef9a0635768e952d75b512760ffe5adc6dae`), preferindo revert da PR #538 para não descartar alterações posteriores. Não alterar geometria homologada sem novo pedido.

## 02/11/2026 — Complexo UX V2 publicada (PR #535)

PR #535 MERGED; commit `ce44e071eb169fddaa27b9646ad5a873d46eb03a`. Vercel Production deployment `dpl_6M8sHAEYqbQJVFdvqC6YAzAJQYai` READY, alias `www.moretegra.com.br`, `aliasError=null`. UX escura mobile-first, 3 seletores, sentidos por checkbox, instruções de gestos, script compartilhado para pinch/pan/zoom e slot de publicidade independente. Arquivos de rota e geometria SVG não foram alterados. Sintaxe JS/JSON-LD verificada por inspeção; browser público e iPhone 11 **ainda não certificados**. Rollback preparado (não executado): `dpl_GaocVCL1UD8UMrTbLp7R3oP3Prg8` (PR #533). Procedimento: `docs/sfjm/MNT_COMPLEXO_UX_V2_ROLLBACK_2026-11-02.md`. Homologar no iPhone e retornar ao baseline imediatamente em caso de regressão.

---

## 02/11/2026 — Capa única PR #533 PUBLICADA para teste

Autorização do usuário: “Vou testar em produção mas cuide do rollback”. PR #533 MERGED, runtime `60b8bdb839e3a34f987f80558595188e7c683305`; Vercel `dpl_GaocVCL1UD8UMrTbLp7R3oP3Prg8` READY com alias www sem erro. HTTP 200, capa presente e cards antigos ausentes; três acessos conferidos em browser de produção. Aceite do proprietário e teste físico mobile pendentes. Supera a espera por LVR descrita abaixo.

Rollback preparado e não executado: deployment anterior `dpl_4vAHBB7UXbyYX3JofdaojFnwXoYK`, source `96703353b0bc6b6bffbc5ca2bb0c6eb3602a2022`. Procedimento: `docs/sfjm/MNT_COMPLEXO_CAPA_UNICA_RELEASE_PR533_2026-11-02.md`. Preservar trajetos, curvas e carros.

---

## 02/11/2026 — Capa única solicitada: candidato para LVR

Os três cards foram substituídos, na branch `ux/complexo-capa-unica-20261102`, pela capa fornecida pelo usuário, com três acessos funcionais e botões mobile. Detalhes e QA: `docs/sfjm/MNT_COMPLEXO_CAPA_UNICA_2026-11-02.md`. **Sem merge ou novo deploy de produção nesta etapa.** Produção permanece PR #532. Próximo: avaliação visual no LVR desta branch; preservar geometria e animação dos três simuladores.

---

## 02/11/2026 — RELEASE em Vercel Production: Complexo Lapa–Pirituba, PR #528

- Usuário autorizou merge/produção. PR #528 **MERGED**; commit integrado `6c49bdbca2eed63358ef6625e3c37ef2392fefe9`; Vercel `morenumtegra` deployment `dpl_6CEBRDtfEo11bBeqmREffq5rPNFd` **READY** com alias `www.moretegra.com.br` e `aliasError=null`.
- Três simuladores integrados, 32 carros por cenário. Correções de curvas Marginal, veículos e favicons. CI favicon + imagens **SUCCESS**.
- Registro canônico: `docs/sfjm/MNT_COMPLEXO_RELEASE_PR528_PRODUCAO_2026-11-02.md`. Rollback Vercel: `dpl_8dnBe9ATKvrbRpudd9mDNfsjpNVg` (commit `5bed3e058d67e29821af55c46b870c83e40e97f5`).
- Pendências: teste HTTP/browser público e QA mobile; páginas do Complexo mantêm `noindex,nofollow`; publicação Greenn não atestada. Histórico anterior de PR Draft ou bloqueio de merge desta PR foi **superado pela autorização de 02/11/2026**.

---

## 01/11/2026 — Simulador 1: curva oeste da Marginal efetivamente corrigida, pendente teste LVR

- A geometria anterior ignorava a grande curva diagonal no lado oeste do mapa; substituídas somente as duas strings `bands` de tráfego neutro no `duplo/index.html` por curvas Bézier que seguem ambos os lados do Rio Tietê. Comparação de código confirmou que nada além dessas duas guias mudou. SVG azul/laranja e 32 carros preservados.
- Auditoria visual local por overlay no mapa 1456×1088; detalhes em `docs/sfjm/MNT_COMPLEXO_MAPA_EDITORIAL_AYRTON_2026-11-01.md`.
- **Aceite ainda pendente no LVR**; PR #528 Draft, nenhum merge ou deploy.

---

## 01/11/2026 — Simulador 1: guias da Marginal agora fazem as curvas em ambos os sentidos

- Ajustadas apenas as duas guias SVG invisíveis (`bands`) de `src-greenn/complexo-lapa-pirituba/duplo/index.html`, geometria independente por margem na base 1452×1083. Rota azul, laranja, sentidos e os 32 carros não foram modificados.
- SFJM: `docs/sfjm/MNT_COMPLEXO_MAPA_EDITORIAL_AYRTON_2026-11-01.md`. QA visual no LVR ainda necessário para verificar aderência exata às pistas e ausência de carros no rio.
- PR #528 Draft; sem merge ou produção.

---

## 01/11/2026 — Simulador 1: 32 carros adicionados na PR #528

- `duplo/index.html`: 8 laranjas na rota Lapa→Pirituba, 8 azuis na Pirituba→Lapa, 16 carros neutros preto/vermelho/cinza nas duas pistas da Marginal Tietê, em 2 guias invisíveis específicas da base 1452×1083. SVG/JSON `duplo/routes-duplo.json` **inalterado**; rotas visíveis, autoplay sem botões, seletor de rotas/paradas preservado.
- Estado **candidato para teste LVR**: conferir geometrias das duas guias, carros fora do rio, sentidos, travessia da ponte, todos os veículos e mobile. Não declarar aprovado antes do aceite.
- SFJM: `docs/sfjm/MNT_COMPLEXO_MAPA_EDITORIAL_AYRTON_2026-11-01.md`. PR #528 Draft, sem merge/produção.

---

## 01/11/2026 — PR #528: simuladores 2 e 3, novo candidato LVR

- Simulador 3: carros azul/laranja restaurados ao formato maior de 20×36 px com 2 para-brisas brancos, preservadas integralmente as linhas e geometrias previamente aprovadas.
- Simulador 2: implementados 8 carros laranjas sobre rota 21, 8 azuis sobre rota 22 e 16 neutros (preto/vermelho/cinza) nas duas Marginais, com mesmo tamanho e caminhos invisíveis do tráfego do simulador 3. Autoloop, sem pausa/reinício; alternância de rotas e camada de paradas preservadas.
- Documentação: `docs/sfjm/MNT_COMPLEXO_MAPA_EDITORIAL_AYRTON_2026-11-01.md`. Código atualizado em `duplo-ayrton/index.html` e `marginal-duplo/index.html`. **Não alterar geometria aprovada do simulador 3 nem a rotatória.**
- Teste de integração em GitHub confirmado; **novo teste visual LVR pendente**. PR #528 Draft, sem merge ou produção.

---

## 01/11/2026 — ACEITE VISUAL LVR · Simulador 3 (PR #528 Draft)

- Usuário confirmou **"FICOU ótimo!!!!"** para o simulador **3. Lapa / Pirituba → Marginal Pinheiros**, na baseline de código `158e23a8c44057fe024986874f1b37542dbdb5d3`. **Aceite visual LVR reportado pelo usuário, não aceite técnico automatizado nem autorização de merge/produção.**
- Documento canônico de aceite e rollback: [MNT_COMPLEXO_SIMULADOR3_ACEITE_LVR_2026-11-01.md](../docs/sfjm/MNT_COMPLEXO_SIMULADOR3_ACEITE_LVR_2026-11-01.md). Leia antes de editar qualquer parte do simulador.
- Preservar **8 carros azuis seguindo o SVG azul, 8 laranjas seguindo SVG laranja (ambos visíveis), 16 carros pretos/vermelhos/cinzas nas guias invisíveis da Marginal Tietê**, autoplay sem controles/zoom. **Não alterar a rota azul nem o sentido da rotatória.** Curva laranja encurtada e faixa inferior corrigida, conforme aceite LVR.
- PR #528 segue **Draft e NÃO merged**. Próxima ação segura: conferência de diff/QA da PR em leitura; nenhuma alteração visual no simulador 3 sem pedido específico e novo aceite. O catálogo e simuladores 1/2 ficam preservados.

---

## 01/11/2026 — LVR: mapa editorial Ayrton Senna — PR #528 DRAFT

- Consolidação técnica e histórico completo: [docs/sfjm/MNT_COMPLEXO_MAPA_EDITORIAL_AYRTON_2026-11-01.md](../docs/sfjm/MNT_COMPLEXO_MAPA_EDITORIAL_AYRTON_2026-11-01.md).
- Visual aprovado pelo usuário: arte bege/verde/azul, shopping ilustrado no lote triangular e badge compacto Tietê Plaza Shopping; badges Ponte Lapa-Pirituba e Av. Raimundo Pereira de Magalhães indicados por marcações do usuário.
- WebP local `Mapa_Ayrton_Senna_Pirituba_SFJM_20261101.webp` (1500×1049, ~238KB) entregue por download; **não presente no GitHub** até upload binário. Nova referência de imagem preparada em `duplo-ayrton/index.html`, fallback automático `rota-21.jpg`.
- CRÍTICO: paths das páginas 21 e 22 aprovados visualmente somente na prancha 21. SVG/carrinhos ocultos quando arte nova carregar; recalibrar antes de reativá-los. `?mapa=original` mantém a experiência funcional de referência. Não aplicar escala direta.
- Sem merge, sem produção. Rota 1 dual intacta.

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

## 27/10/2026 — GSC cobertura e Dicas & Decoração (PR de correção)

- GSC conectado: relatório atualizado 22/10 exibiu **47 indexadas e 6 não indexadas**: 3 com redirecionamento (home sem www em HTTP e HTTPS; Elo Duo sem barra final), 1 404 legado `https://moretegra.com.br/_next/image`, 2 descobertas sem indexação (hub `/blog/` e Jerivás). **Jerivás indexada em 27/10/2026 por confirmação do usuário, posterior ao snapshot; não alterar o dado histórico.**
- GSC URL Inspection Elo Duo `/empreendimentos/caminhos-da-lapa-elo-duo` sem barra: classificado redirect com último rastreamento 21/09. Teste ao vivo da URL canônica com barra em 27/10 mostrou **HTTP 200, indexação permitida e canonical self-www**. Não confundir a variante com a página indexada.
- Correção editorial específica: acrescentar **Cozinha de apartamento** e **Iluminação natural em apartamentos** ao sitemap (58→60 URLs, 43 comerciais preservadas); tornar permanentes (301) as antigas URLs de revisão `cozinhas-modernas-tendencias-de-layout-e-decoracao-para-2026` e `iluminacao-natural-faz-bem-para-a-saude-e-para-o-seu-projeto` para seus respectivos artigos autorais publicados. Não publicar as páginas de revisão nem tocar em outros artigos.
- O GSC não certificou os 12 artigos como indexados no snapshot; manter **12 indexados USER_CONFIRMED** de evidência anterior separada. Hub blog ainda precisa de recrawl/indexação.
- Validações restantes: CI PR exact-head, Vercel READY SHA, GET HTTP dos dois novos destinos e dos 301; testes de resultado aprimorado não certificados neste gate. Bing é frente distinta.

---

## 27/10/2026 — GSC: 47 URLs indexadas no relatório apresentado; cobertura comercial reconciliada

- Proprietário apresentou lista de 47 exemplos indexados no Google: 42 URLs comerciais canônicas, 4 URLs `/blog/` (inclui slug legado da Lapa) e `https://lp.moretegra.com.br/`.
- Jerivás ausente dessa lista, mas **USER_CONFIRMED INDEXED** no GSC nesta data; a combinação representa evidência de indexação para as **43 URLs comerciais**, não um snapshot sincronizado de inspeções individuais.
- Matriz CSV atualizada: 42 `INDEXED_USER_SUPPLIED_GSC_EXAMPLES_2026-10-27` e 1 `INDEXED_USER_CONFIRMED_2026-10-27`. Preserve 47 como contador observado, sem projetar 48.
- Bing por URL e redirects sem `www` ainda não certificados; `/blog` permanece cluster distinto.
- Evidência: `docs/sfjm/MNT_COMMERCIAL_43_RECONCILIATION_2026-10-27.md` e `.csv`.

---

## 27/10/2026 — Atualização pontual GSC: Jerivás indexada (USER_CONFIRMED)

- A URL `https://www.moretegra.com.br/empreendimentos/jerivas-caminhos-da-lapa/` foi confirmada **indexada no Google Search Console pelo usuário** em 27/10/2026.
- Não confundir com a linha ausente no relatório de performance GSC de 24/07–24/10; o histórico não foi reescrito.
- Matriz comercial de 43 URLs atualizada: `docs/sfjm/MNT_COMMERCIAL_43_RECONCILIATION_2026-10-27.csv`, relatório MD homônimo; Bing e redirects per URL ainda pendentes.
- PR #500 já merged, produção READY no commit `4cab1b3e3fb96cad364923ebc69647df9e6f4915`; esta atualização é documental e não altera runtime.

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

Recibo: [MNT_DECOR_10_PUBLICACAO_2026-10-26.md](../docs/sfjm/MNT_DECOR_10_PUBLICACAO_2026-10-26.md); JSON HTTP e execução atualizados em docs/sfjm. Histórico anterior abaixo preservado.

---

## Continuidade após autorização e falha do handoff — 26/10/2026

O usuário autorizou o navegador isolado. O acesso chegou ao CAPTCHA de tráfego incomum; repasse de controle não funcionou para o usuário e uma recarga manteve o bloqueio. Não houve tentativa de resolver ou contornar o CAPTCHA. Schema.org e Google Rich Results permanecem NÃO EXECUTADOS. Sem nova solicitação de autorização para o mesmo acesso.

As cinco imagens de abertura antes pendentes foram substituídas por ilustrações editoriais conceituais geradas com IA, explicitamente identificadas, sem retratar/atribuir características a empreendimentos Tegra. WebP 1200px, de 38.020 a 139.316 bytes. PRs #487/#489/#491/#492/#493 atualizadas; 20/20 workflows SUCCESS nos novos heads. As demais PRs preservam os heads anteriores. As dez continuam Draft/noindex; nenhuma publicação ou submissão. QA visual mobile/desktop e performance continuam pendentes. Este adendo supera somente a pendência de mídia e os SHAs anteriores dessas cinco PRs; não transforma CI em teste visual.

## 2026-10-26 — Dez artigos Dicas & Decoração preparados; release bloqueado por QA

- Prompt mestre autoriza os dez releases individualmente após gates, sem novas aprovações editoriais repetidas. Dez pesquisas lidas integralmente e dez textos autorais implementados em PRs Draft **#486–#495**; quatro workflows por head, **40/40 SUCCESS**. JSON-LD/SEO estruturais verificados; isso não comprova render mobile, testes oficiais ou indexação.
- **0 novos artigos publicados/submetidos.** Robots noindex, sitemap e origens preservados. Schema.org/browser e instalação de navegador local bloqueados pela revisão automática; render mobile/performance não executados. Faltam heroes para garagem, brinquedoteca, quadras, recarga e Claris; demais mídias exigem revisão visual.
- Recibo e DE/PARA completos: `docs/sfjm/MNT_DECOR_10_EXECUCAO_2026-10-26.md` + JSON homônimo. Preservar arquivos de pesquisa/hashes e recibos individuais nas PRs. Retomar do código pronto, sem reiniciar a redação ou pedir reenvio das fontes já localizadas.
- Próximo: resolver bloqueio de validação/mídias, reconciliar cada branch com main (categoria/vercel compartilhados), validar e publicar sequencialmente conforme autorização. Nunca marcar CI como teste Google/mobile e nunca submeter noindex.

## 2026-10-26 — Adendo aprovado: cards contextuais nos artigos do Blog MoreTegra (DOCUMENTATION_ONLY)

- Padrão atualizado em `docs/sfjm/MNT_BLOG_PADRAO_EDITORIAL_V1_2026-10-26.md` §5A. Incluir cards horizontais de empreendimentos **quando houver correspondência comprovada entre tema, empreendimento, imagem autorizada e URL canônica**, seguindo o modelo do artigo de iluminação natural (PR #483) que referencia Nova Vivere e Garden Design. A seleção é editorial, não obrigatória; links internos descritivos, desempenho mobile e SEO devem ser verificados. Preservar narrativa original, Sabrina, FAQ útil e cards finais; não inventar atributos nem usar conteúdo provisório da Tegra. Prática aprovada após PR #484 (liberação de indexação do artigo 2). Mudança atual somente documental, sem alteração de produção.

## 2026-10-26 — Padrão editorial Blog MoreTegra V1 (USER_APPROVED / DOCUMENTATION_ONLY)

- O proprietário aprovou a experiência do artigo **Cozinha de apartamento** como padrão para os próximos artigos. Norma integral: `docs/sfjm/MNT_BLOG_PADRAO_EDITORIAL_V1_2026-10-26.md`; preservar a exigência de originalidade da PR #462 e handoff de 20/10, sem copiar textos nem liberar indexação em lote. O padrão abrange hero premium autorizado, imagens úteis, SEO/JSON-LD, FAQ contextual, Sabrina com foto/WhatsApp e três cards finais, com gates próprios por URL. Esta atualização só documenta a decisão; não publica outros artigos.

## 2026-10-26 — Handoff Bing / IndexNow / proteção de originalidade (DOCUMENTATION_ONLY)

- **LEITURA OBRIGATÓRIA antes de retomar SEO/Bing/IndexNow:** `docs/sfjm/MNT_BING_INDEXNOW_EDITORIAL_CONTINUITY_2026-10-26.md` em conjunto com `docs/sfjm/MNT_BLOG_ORIGINALIDADE_INTEGRAL_HANDOFF_2026-10-20.md`. Preservar decisões comerciais #472/#474, handoffs anteriores e proteção `EDITORIAL_PENDING/noindex`. Investigação do Bing confirmou `noindex,follow` **em um artigo específico**; não extrapolar para os outros 19 avisos. 46 URLs MoreTegra + 6 Caminhos enviadas ao IndexNow; submissão não é indexação. Nenhuma alteração runtime autorizada nesta atualização documental.

## 2026-10-23 — RELEASE COMERCIAL MATCH POINT #474

- USER_APPROVED. PR #474 MERGED, squash `89bf0182d4e190fcc47a09fa7e157c0856579894`. HEAD validado `f16a7af52432451454373fd8cc51bb774e369af4` com 17/17 PASS. Vercel Production `dpl_qcM2JvYTUF2TsFMsPiHMkUcQcyFe` READY no SHA do merge. Home, páginas exatas e coleção de studios reconciliadas para YPY (AP1507/AP906), Mozae (AP807/AP0412 à vista), Ária (AP1812/AP2102), Órbita, Bem Moema, Bem Moema Studios & Offices e Garden Design. HTTP/browser independente e CRM real NOT_VERIFIED. Recibo: `docs/sfjm/MNT_PR474_MATCHPOINT_PRODUCTION_RELEASE_RECEIPT_2026-10-23.md`.

## 2026-10-23 — RELEASE AMPÈRE + CAPIITOLO PR #472

- PR #472 MERGED, squash `6d20e9102659c3288f7da18ac20871138904b2a2`; 13/13 checks PASS no HEAD `d9c9ce3`; Vercel Production `dpl_AfKcdWavJxVEskWGSwUkMBpGZYH9` READY no mesmo SHA de release. Usuário aprovou via Live Sync os quatro cards/seletores, hero Ampère, FACTS 2×2 e badge WhatsApp RESF. HTTP/browser público pós-release, Form46 real/CRM, Lighthouse e indexação continuam NOT_VERIFIED. Recibo: `docs/sfjm/MNT_AMPERE_CAPIITOLO_PR472_PRODUCTION_RELEASE_RECEIPT_2026-10-23.md`. Este cabeçalho substitui o status antigo "#470/#471 sem merge" exclusivamente para o release consolidado; prioridades editoriais e clusters continuam independentes.

## 2026-10-22 — HANDOFF ATIVO: CAPIITOLO / AMPÈRE — PRs #470 e #471

Retomada comercial prioritária. **Documento obrigatório:** `docs/sfjm/MNT_AMPERE_CAPIITOLO_PR470_471_HANDOFF_2026-10-22.md` (branch `sfjm/capiitolo-ampere-home-price-cards-20261022`, PR #471). Quatro valores e copy concisa dos cards aprovados; falta fazer os dois cards de cada empreendimento abrirem a página individual com seletor de condição (`?condicao=promocional` / `?condicao=avista`) análogo ao Órbita. Não reescrever cards com justificativas; respeitar adendo RESF. PR #470 hero Ampère independente. **Sem merge nem publicação comprovada; resolver estado live, finalizar seletor, testar e só depois liberar produção e reindexação.**

## 2026-10-20 — PRIORIDADE EDITORIAL: ORIGINALIDADE INTEGRAL DO BLOG (DECISÃO DO PROPRIETÁRIO)

O proprietário determinou auditoria e reformulação de todos os artigos/slugs herdados das referências Tegra para entregar títulos, H1, URL quando justificado e conteúdo realmente autorais do MoreTegra, usando como paradigma a PR #462 (Lapa). **Primeiro fazer inventário live e matriz editorial, não migrar em massa sem aprovação.** O catálogo `src-greenn/blog/catalogo-tegra-referencia.json` contém **48 referências, 12 por categoria**, com status `EDITORIAL_PENDING/noindex`; a contagem não confirma 48 páginas públicas/indexadas. Handoff obrigatório: `docs/sfjm/MNT_BLOG_ORIGINALIDADE_INTEGRAL_HANDOFF_2026-10-20.md`. Esta atualização é apenas documental e não altera produção.

## 2026-10-19 — RELEASE REGIONAL HUB #440 (SFJM / RESF)

O hub `/regioes/` foi atualizado na `main` por squash PR #440: `f9960079cd43aad3ee880b0ce17e71888a31d40f`, Vercel Production READY `dpl_2J3Wz6khzVc8LzPQ5PYUNnvTviHF` no mesmo SHA. O usuário confirmou aceite visual («ficou ótimo»); QA de formulário real/mobile/SEO/GSC não foi independentemente certificado. PR #439 CLOSED sem merge, incorporada na #440. Novos guias SEO e CTAs (Formulário/Ligar/Mensagem), Sabrina consultiva antes do FAQ, seção sem base/endereço/mapa, footer RESF preservado. Fonte detalhada: `docs/sfjm/MNT_REGIOES_PR440_RELEASE_ACCEPTANCE_2026-10-19.md`. **Este release não altera a situação IN_PROGRESS do cluster Vila Nova Conceição.**

## 2026-10-18 — CURRENT OVERRIDE: Bueno concluído; cluster Vila Nova Conceição em auditoria

Bueno Brandão 257 **USER_APPROVED**: PR #428 merged `44e44c370d1c53a45a7f12d52c157cc12be4b4ef`, CI 8/8, Vercel READY `dpl_2iru2kNyo13qK2NQpSAjdDz4oMvR`. **Cluster NÃO fechado**: Tièl e `/regioes/vila-nova-conceicao/` requerem auditoria RESF/SEO/GEO, navegação/mobile/Form46 com evidência. Leia `docs/sfjm/MNT_VNC_CLUSTER_HANDOFF_2026-10-18.md` antes de alterar.

## 2026-10-16 — Órbita PR #418: merge e aceite visual de produção (handoff atual)

- PR [#418](https://github.com/wagnerjfjunior/MoreNumTegra/pull/418) **MERGED** na main, squash SHA `6bffd089ee3cf7b5da6ea5cee8013e2f26567fa8`; head validado `63d596a29f063a3c261a8af7e8e4ceb5e509d789`; **12/12 GitHub checks SUCCESS** no head da PR.
- Vercel Production deployment `dpl_33MEpNw9UHJ9xQCaG5nFuXR5eefx` **READY**, SHA do deployment igual ao merge. Host canônico: `https://www.moretegra.com.br/`.
- Alterações: dois cards comerciais do Universo Tatuapé Órbita na Home e seletor na página exata por `?unidade=2408#valores` e `?unidade=1305#valores`; schema Product/Offer de referência 2408 alinhado e validators `verify`/`postal` reconciliados.
- **USER_CONFIRMED**: usuário testou Home e ambas URLs públicas, inclusive com `utm_source=chatgpt.com`, e confirmou funcionamento; capturas mostram 2408 (51 m², 2 dormitórios, vaga, R$ 540.000) e 1305 (69 m², 3 dormitórios, vaga, R$ 655.000), seleção visual correta. Isso é aceite **visual/funcional do seletor em desktop**, não certificação de todos os fluxos.
- **OPEN/NOT_VERIFIED**: submissão real e contexto de unidade no Green Sales Form 46, mobile touch/responsividade, métricas Lighthouse/CWV, inspeção independente de HTTP/SEO e indexação. Não marcar esses gates PASS sem evidência.
- Rollback rastreável: reverter o squash commit `6bffd089ee3cf7b5da6ea5cee8013e2f26567fa8` por PR governada após análise de impacto, sem reset forçado da main.
- **Próxima ação segura deste slice:** QA mobile + Form 46 (preferir validação sem lead real; envio real apenas com consentimento/teste autorizado), e inspeção SEO/HTTP; registrar evidências e encerrar o slice. Outras páginas exigem gate próprio.
- Recibo detalhado: `docs/sfjm/MNT_ORBITA_PR418_PRODUCTION_ACCEPTANCE_2026-10-16.md`.

## 2026-10-14 — Política de treinamento por IA atualizada por autorização do usuário

- Pedido expresso: `Training: allow` em `/.well-known/ai.txt` e coerência com `GPTBot Allow: /` no `robots.txt`.
- Esta decisão substitui a política anterior `Training: deny` após merge/deploy; preservar o aviso de ausência de licenças para mídia, marcas e materiais de terceiros.
- PR #404 contém a mudança proposta e a evidência HTTP anterior à sua publicação; não considerar os novos valores ativos até confirmar deployment.

## 2026-10-14 — RESF adendo de descoberta por IA (documentação em homologação)

- O contrato RESF V1 passa a explicitar `/llms.txt` (índice editorial de regiões/empreendimentos) e `/.well-known/ai.txt` (preferências de uso de IA, draft não normativo) com ownership, gatilhos de atualização, validação HTTP e rollback.
- Identidade comercial protegida: Sabrina da Tegra, Tegra Vendas, CRECI-SP 209.905-F, WhatsApp +55 11 96077-9328; no estande, solicitar expressamente Sabrina da Tegra.
- Referência integrada pré-adendo: PRs #399/#401/#402, SHA `b23ccdb205b2956beeeb411adc82011de6c91425` e Vercel Production READY. HTTP 200 individual, ingestão por IA e rankings não certificados.
- A presente mudança é documental: não altera políticas de IA existentes, rotas, Form46 ou páginas. Não representa auditoria site-wide concluída.

## 2026-10-14 — Identidade comercial Sabrina da Tegra preservada em descobrimento por IA

- **Regra de continuidade do MoreTegra:** Sabrina da Tegra é a corretora de referência do portal para atendimento Tegra Vendas em São Paulo; CRECI-SP 209.905-F; telefone e WhatsApp **+55 11 96077-9328**, link `https://wa.me/5511960779328`.
- **Orientação de visita:** ao chegar ao estande, o visitante deve **solicitar expressamente atendimento por Sabrina da Tegra**.
- A Home e páginas de empreendimentos já contêm identidade/contato em dados estruturados; manter `Person`, `RealEstateAgent`, `ContactPoint` e demais entidades apenas onde sustentadas pelo conteúdo real e consistente.
- `llms.txt` deve nomear Sabrina, CRECI, WhatsApp e orientação para visitas explicitamente. `.well-known/ai.txt` pode incluir notas de identificação em comentários, mas é um arquivo de política de uso de IA, não um substituto para `llms.txt` ou o conteúdo visível.
- Não inferir que o MoreTegra seja o site institucional da incorporadora, nem declarar exclusividade de representação ou disponibilidade de unidades. Não apagar a referência comercial em futuras revisões sem decisão específica documentada.
- Alteração limitada aos arquivos de orientação e documentação; auditoria de consistência da identidade em todas as páginas permanece distinta e não certificada.

## 2026-10-12 — RESF V1 pronto para escala; Tièl entregue, próximas páginas ainda não auditadas

- **Fonte canônica:** GitHub main. O padrão RESF V1 foi complementado com o adendo operacional §10 em `docs/frameworks/resf/v1/EXACT_PROJECT_PAGE_BUILD_STANDARD_V1_2026-10-11.md`. `RESF_V1_STANDARD = CANONICAL_AND_SCALE_READY` não equivale a certificação das páginas existentes.
- **Recibo:** `docs/frameworks/resf/v1/RESF_TIEL_RELEASE_EVIDENCE_AND_SCALE_HANDOFF_2026-10-12.md` registra o caso Tièl, métricas observadas e processo de aplicação nas aproximadamente 30 páginas informadas pelo usuário (quantidade não auditada).
- Tièl PR #395 MERGED `57970a878b08b0dde577b3af00a323ab91684cae`; PR #396 MERGED `b2e02ace0d1391f6570f14fa7c056e9defb41b8b`. Vercel Production READY `dpl_HSMTSZnARCDKwDDVei6YDUGZT7EF` (SHA #396) com alias www.moretegra.com.br na checagem.
- QA visual e comportamento do lead Green Sales: **USER_CONFIRMED**; CI de PRs #395/#396 8/8 success. Teste HTTP autônomo, Lighthouse 5x, Core Web Vitals de campo e indexação efetiva: não comprovados neste fechamento. Schema.org e Rich Results tiveram evidência confirmada pelo usuário em etapa anterior; não inferir novo rastreamento após #396.
- **Próxima ação segura:** inventário real das páginas exatas com fatos comerciais, agrupamento por cluster/risco e correções por página com aprovação separada, sem rediscutir o RESF e sem reescrever genericamente as rotas.
- Este bloco substitui somente os ponteiros operacionais desatualizados abaixo; decisões e bloqueios históricos continuam válidos.

## 2026-10-11 — RESF V1 canonical handoff (latest documentary state)

- GitHub main at latest observed pre-reconciliation checkpoint: `40946fed2d7dcc3729361f391a9f9a80b997ae78`; PR #390 (build standard) and PR #391 (status correction) MERGED.
- Canonical new exact-project build contract: `docs/frameworks/resf/v1/EXACT_PROJECT_PAGE_BUILD_STANDARD_V1_2026-10-11.md`.
- Companion release evidence: `docs/frameworks/resf/v1/RESF_EXACT_PROJECT_RELEASE_CLOSURE_2026-10-11.md`.
- Latest verified READY web runtime: Ampère PR #389 `b6497954e45d77cf37dd639dbea3c18bd29a4040`, Vercel `dpl_6QQCpeSGVrpVJsFkap9o99Zbbw3M`. Docs-only #390/#391 Vercel deployments CANCELED; do not infer runtime breakage or redeploy necessity from that status.
- RESF STANDARD = CANONICAL_FOR_NEW_EXACT_PROJECT_BUILDS. AMPERE_POST_RELEASE_QA = OPEN (mobile, form behavior, public smoke, external rich results/performance remain unverified in this pass).
- Next safe action is read-only Ampère public/regression QA and governed existing-page conformance inventory. Do not select another page or mass migrate by sequence; retain separate gates for RESF V2, ads, CRM, commercial truth, and the documented M5-06/M4-05R validator debt.
- This dated section supersedes only stale current-state pointers below, not historical evidence.

# 2026-10-06 — SFJM current handoff reconciliation

**GitHub `main` remains canonical; resolve live before mutation.**

Current integrated runtime before this docs-only reconciliation:
```text
main/runtime = 1ec9cc1ad812d4e0b9f81b1713fe8d07560d502c
Production = dpl_6LJK4RRu41AGN8LwivL32det2rBN / READY
canonical host = https://www.moretegra.com.br/
```

Current detailed handoff:
`handoffs/HANDOFF-2026-10-06-SEARCH-IMAGE-FAVICON-HOME-GSC.md`

Latest material decisions:
- PR #352 favicon package = MERGED / production READY;
- PR #353 Mozae primary-image ownership = MERGED / production READY;
- PR #354 Mozae facts/gallery normalization = MERGED / production READY;
- PR #355 Home primary image + delayed muted autoplay + mobile content-flow change = MERGED / production READY;
- `lp.moretegra.com.br` is now a permanent redirect to `www`, not a Green fallback;
- GSC Change of Address `lp -> www` = USER_CONFIRMED active from 2026-10-06;
- Google thumbnail/AI behavior remains query-dependent and partially stale during recrawl.

NEXT SAFE ACTION:
read-only site-wide image-ownership audit and recrawl observation before any further Home/Mozae runtime mutation.

# Handoff Atual — MoreNumTegra

Atualizado em `2026-10-05`.

**GitHub `main` é a fonte canônica. Resolver live antes de qualquer conclusão ou mutação.**

Handoff detalhado vigente:

`handoffs/HANDOFF-2026-09-29-RESF-RESPONSIVE-MEDIA-SALES-COPY.md`

Estado de transição registrado no handoff:

```text
main observado = 4454c21ab663ea9f8e00417eb6f5fc4b8f69423b
branch ativa = fix/resf-responsive-media-20260929
branch head observado = 9f5e3b71ed36fe57b92494900e69ac8db028d3f4
PR = #306 / OPEN
```

Os SHAs acima são evidência de handoff, não substituem resolução live.

Traceability standard:

`docs/governance/MNT_CHANGE_TRACEABILITY_STANDARD_V1.md`

Local Live Sync standard:

`docs/governance/MNT_LOCAL_LIVE_SYNC_VALIDATION_STANDARD_V1.md`

## NEXT SAFE ACTION

Ler o handoff detalhado e `docs/NEXT_SAFE_ACTION.md`.

Prioridade desta transição:

1. concluir correção RESF de responsive media nas páginas recém-expandidas;
2. preservar copy de venda forte nas páginas Chez Vous / Key / Ayla / Viso;
3. resolver o `validate` vermelho da PR #306 sem mascarar dívida pré-existente;
4. validar no Local Live Sync;
5. somente após aceite explícito, considerar merge/Production;
6. medir performance pós-release antes de afirmar ganho de LCP.


## PR #306 — RESF responsive media + Moema sales copy — CLOSED 2026-09-30

```text
PR = #306 / MERGED
validated head = 247bc1b1b10dd837cb34f3f5a337abc113bca82f
merge/runtime SHA = 6c36cdc765d1bd6781ce099ff799bfa4db755f66
Production deployment = dpl_GC3V5BCPPWgo2cEK2VaiTWKKJkJf
Production state = READY
canonical host = https://www.moretegra.com.br/
public smoke = USER_CONFIRMED / pages published and functioning
runtime errors post-release = NONE OBSERVED in the checked 1h window
```

Scope retained:
- RESF responsive hero/media delivery on the bounded project/regional set;
- strong consultation-led commercial copy on Chez Vous, Key, Ayla and Viso;
- Moema regional copy no longer frames those projects as dead/archive pages;
- canonical multi-frame favicon retained because restoring the older main blob failed the current favicon validator.

Validation note:
- Favicon standard validation = PASS;
- Commercial page standard validation = PASS;
- Social sharing metadata validation = PASS;
- M5-06 CTA/Form journey = RED due to pre-existing validator debt observed on main, not introduced by PR #306.

Do not claim an LCP improvement from this release until a post-release performance battery is executed.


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


## 2026-09-30 — Search ownership handoff

Caminhos/Lapa hierarchy is now resolved:

```text
REGION → MASTER DEVELOPMENT → EXACT PROJECT
/regioes/lapa/ → dedicated Caminhos property → /empreendimentos/*
```

`/caminhos-da-lapa/` remains reserved and must not be created.

Next bounded task: `MNT-REGION-LAPA-01` — Lapa regional discovery page, with project membership and semantic-boundary validation before runtime implementation.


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


## 2026-10-01 — PR #323 Higienópolis cluster Search release — CLOSED

```text
PR = #323 / MERGED
validated head = 2f8c98e1c860e9da5437b9a0c1149e3e009e65e1
merge/runtime SHA = b954992039895f238a72dd917beebd7cafe919d6
Production deployment = dpl_CGZjq9iaznc7CYLJk8Ggq8NcgDeb
Production state = READY
canonical host = https://www.moretegra.com.br/
```

Delivered:
- Ária + Mozae + Higienópolis region standardized as one Search cluster;
- semantic vocabulary and internal ownership links aligned;
- exact-project and regional JSON-LD balanced by page type;
- FAQ visible/schema parity restored;
- Form 46 and GTM preserved;
- production smoke = HTTP 200 on all three routes;
- post-release runtime errors on the three checked routes = NONE OBSERVED.

Canonical release evidence:
`docs/governance/MNT_PR323_HIGIENOPOLIS_CLUSTER_PRODUCTION_RELEASE_2026-10-01.md`.

AI/Search follow-up is recorded but not automatically authorized as runtime mutation.


## 2026-10-01 — PR #325 Mozae Rich Results correction — CLOSED

```text
PR = #325 / MERGED
validated head = 0489a5f439ae6d89dc7215ef549b8e3fdae280b4
merge/runtime SHA = c96b5e0118414e579a4d89d4cf4e05b2468ea4e0
Production deployment = dpl_BRDUZmji53c86zET1DpZQKvvts5Q
Production state = READY
route = https://www.moretegra.com.br/empreendimentos/mozae-higienopolis/
```

Delivered:
- Product.image added for Mozae;
- postalCode 01232-010 added to exact-address structured data;
- CEP added to governed footer address;
- canonical, Form 46 and GTM preserved;
- runtime errors in checked post-release window = NONE OBSERVED.

Next: re-run Google Rich Results Test to verify Merchant Listings no longer reports missing Product.image.


## 2026-10-01 — Higienópolis Regional Search/AI Profile v1

The published Higienópolis regional graph is now canonicalized as a **pilot profile for Higienópolis only**:

`docs/search/MNT_HIGIENOPOLIS_REGIONAL_SEARCH_AI_PROFILE_V1_2026-10-01.md`

```text
PR #328 = MERGED
runtime SHA = fb7304cc79717ea5e53a74c0aa536fa5287544fa
Production = dpl_BXWj3PBkP1AKDa3BjDc7wQdar4Gj / READY
HIGIENOPOLIS_PROFILE_V1 = CANONICAL_FOR_HIGIENOPOLIS
REGIONAL_STANDARD_GENERAL = NOT_YET_APPROVED
```

Do not mechanically propagate this schema profile to other regional pages before observation and explicit promotion.


## 2026-10-01 — Higienópolis cluster CLOSED

Final Google validation is recorded in:
`docs/search/MNT_HIGIENOPOLIS_CLUSTER_FINAL_CLOSURE_2026-10-01.md`

```text
HIGIENOPOLIS_CLUSTER = CLOSED
HIGIENOPOLIS_PROFILE_V1 = VALIDATED_IN_GOOGLE
REGIONAL_STANDARD_GENERAL = NOT_YET_APPROVED
```

Next comparison candidate: Lapa.


## 2026-10-03 — Reserva Caminhos da Lapa page-pattern closure

```text
PR #333 = MERGED
runtime SHA = 87194553074db86f901a3c40352dbcced3dbff21
Production = dpl_G6kP56utSR1apBpQYBZK27mJpGP4 / READY
visual validation = USER_APPROVED
JSON-LD = PASS
visible FAQ = 10
FAQPage = 10
visible/schema parity = PASS
```

The Reserva page is the accepted reference implementation for the next Lapa exact-project content/layout adaptations.

Canonical pattern:
`docs/search/MNT_LAPA_EXACT_PROJECT_PAGE_STANDARD_V1_2026-10-03.md`

Important:
- reuse information architecture and visual rhythm, not lifecycle-specific copy;
- Reserva remains resale/secondary-opportunity oriented;
- Garden Design and Nova Vivere remain active commercial projects and must keep their own lifecycle truth;
- next bounded adaptation = Garden Design;
- following bounded adaptation = Nova Vivere;
- do not bulk-apply both pages in one mutation.


## 2026-10-04 — PR #339 Nova Vivere exact-project pattern — CLOSED

```text
PR = #339 / MERGED
validated head = 77127d2e836e494869c396d7577a1b79b9fd2b4c
merge/runtime SHA = b872b637915ed5a27045754cf0511f5739dea8b1
Production deployment = dpl_BKhmeeUfdoGTTPRwVdBcBaorEdfw
Production state = READY
local visual validation = USER_APPROVED
```

Delivered:
- Nova Vivere aligned to the canonical Lapa exact-project pattern;
- Caminhos da Lapa / Rua Jardim and Morar na Lapa sections;
- regional figures and softer visit/Sabrina/Form 46 closing;
- gallery led by Family Space with concise editorial captions;
- visible FAQ 10 / FAQPage 10 / parity PASS;
- canonical, Form 46, measurement and consent preserved.

Validation residual:
- the broad `validate` job remains red because of pre-existing M5-06 legacy/global assertions; the Nova map assertion expects `www.google.com/maps?q=`, while canonical `main` already used the current `maps.google.com/maps?hl=...` regional embed before PR #339.

Lapa exact-project bounded sequence:
- Reserva = reference / COMPLETE;
- Garden Design = COMPLETE;
- Nova Vivere = COMPLETE;
- Elo Duo = preserve unless a specific bounded delta is selected.


## 2026-10-05 — PR #342 Higienópolis Escolha Tegra decision layer — CLOSED

```text
PR = #342 / MERGED
validated head = 6753e72d626eb71a25f7585129f50cdbda331340
merge/runtime SHA = d67470fc14138f3079ef0e8f40b06a6ddb0d6387
Production deployment = dpl_3o2yx8rceC8iCLUtuknGK1VuAio8
Production state = READY
canonical alias = https://www.moretegra.com.br/
local visual validation = USER_APPROVED
```

Delivered:
- bounded Escolha Tegra · Higienópolis decision layer;
- Ária vs Mozae comparison by stage and typology, with exact-project links;
- concise O que fazer em Higienópolis section;
- one lazy-loaded Parque Buenos Aires visual with attribution;
- visible FAQ expanded to 9 and kept in exact FAQPage parity;
- regional canonical, Form 46, measurement/consent and no Product/Offer regional ownership preserved.


## 2026-10-05 — Regional JSON-LD Standard v1 — CANONICAL

Production experiments on Higienópolis and Lapa closed the regional structured-data design.

```text
canonical standard = docs/search/MNT_REGIONAL_PAGE_JSONLD_STANDARD_V1_2026-10-05.md
SES review = CLOSED / PASS_WITH_RESIDUAL_RISK
status = CANONICAL_FOR_REGIONAL_PAGES
latest runtime main observed before docs reconciliation = c73382fa84843f2b9efa2938fbd24faee6324dca
```

Production evidence, user-observed in Google Rich Results Test on 2026-10-05:

```text
Higienópolis:
6 valid items
- location = 1
- local businesses = 2
- organization = 3
- errors = 0 observed

Lapa:
10 valid items
- location = 1
- local businesses = 4
- organization = 5
- errors = 0 observed
```

Google Search Console user-observed:
- both regional URLs indexed;
- HTTPS valid;
- current location indicators valid.

Canonical regional rule:
- one ApartmentComplex per verified project;
- one project-scoped RealEstateAgent + one Service per project when in-person attendance/address is factual;
- address + CEP must be governed facts;
- Product/Offer stay on exact-project owners;
- never fabricate LocalBusiness/address for the neighborhood.

Lapa final CEP correction:
- Reserva Caminhos da Lapa = Rua Fortunato Ferraz, 280 · CEP 05093-000.
