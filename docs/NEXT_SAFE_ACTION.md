## 23/12/2026 — P0 #733: motor de atribuição do Form 46 em produção

Estado observado: PR #735 (inclui a #734) mesclada por merge commit em 23/12/2026, 00:03 (BRT). `main` `362d8317`, árvore idêntica ao head aprovado `fa9fa857`. Vercel Production READY `dpl_AKi6CCAZ1JdeXDP7KHxEyv5GqDPN`, mesmo commit, com `www.moretegra.com.br`. QA nas páginas publicadas, com a Green simulada e sem lead real: aviso e aceite 28/28, retorno do cache 42/42, funil 657 aprovações, 0 falhas e 9 lacunas já existentes. Recibo na [PR #735](https://github.com/wagnerjfjunior/MoreNumTegra/pull/735).

Decisão do Wagner (23/12, 00:01): usar o texto de privacidade como está, sem revisão jurídica adicional. Risco residual aceito por ele: base legal, papel da Green e papel Wagner/Tegra não verificados. Isto substitui a exigência de revisão jurídica da seção de 22/12.

Próxima ação: auditoria pós-publicação do ChatGPT. Depois, homologação comercial do Wagner com o ChatGPT, que inclui conferir a origem na Green e no webhook com um lead autorizado; isso ainda não foi testado.

Reversão: `git revert -m 1 362d8317` por PR, ou voltar na Vercel para `dpl_ArguonDB3eQd3onheYtJBYdP2CLt` (`e99d36d`). A reversão também desfaz o texto novo do banner e da política.

Abertas: divergência Greenn/Make do lead 3073; 43 rotas sem o motor; duas falhas sem causa no Firefox (M5-06); testes S01/S02 desatualizados; pendências de 21/12 (WA-GATE). GTM, Make, Greenn, Ads e envio à Meta não foram alterados.

---

## 22/12/2026 — P0 #733: motor de atribuição do Form 46, candidato em PR Draft

Estado observado: `main` `e99d36d` (PR #732 mesclada em 22/12; o topo anterior, de 21/12, não a registrava). Candidato na branch `claude/p0-attribution-engine-20261222`, sem merge nem deploy. Regras, inventário dos 33 campos, testes, divergências e reversão: [FORM46_ATTRIBUTION_ENGINE_P0_2026-12-22.md](/docs/measurement/FORM46_ATTRIBUTION_ENGINE_P0_2026-12-22.md).

Próxima ação: revisão independente do ChatGPT na PR Draft. Decisões do Wagner em 22/12/2026, 23:18: aceita a atualização dos contratos M6-01/M6-02, o último toque não direto como origem no CRM e o workflow `form46-attribution-engine.yml`. Falta a revisão jurídica dos textos de privacidade e da base legal, antes da ordem de Ready. Merge, deploy e teste com lead são autorizações separadas. Forms 47/48 e Cyrela ficam fora até reconciliação própria.

As pendências da seção de 21/12 (WA-GATE) continuam abertas.

---

## 21/12/2026 — WA-GATE: formulário obrigatório antes do WhatsApp, em produção e aprovado pelo Wagner

Estado observado: `main` `9c0f679` (PRs #727 `b901587`, #728 `432ccfb`, #729 `2ae4adb`, #730 `9c0f679`, todos mesclados com merge commit por ordem explícita do Wagner; CI do #730 verde). Teste de produção do Wagner em 21/12/2026 00:39: "FUNCIONOU, PODE DOCUMENTAR". Detalhe, evidência, rollback e pendências: [WA_GATE_WHATSAPP_OBRIGATORIO_2026-12-21.md](/docs/measurement/WA_GATE_WHATSAPP_OBRIGATORIO_2026-12-21.md).

Efeito: toda saída para o WhatsApp do MoreNumTegra abre um modal com motivo, nome, e-mail e telefone. Só o ACK válido da Green leva à `/obrigado/`, onde a medição roda e o WhatsApp abre uma vez com a mensagem pronta; popup bloqueado segue na mesma aba depois da mensuração. Forms 46/47, ACK, `mnt.lead.pending.v2` e `thank-you-measurement.js` preservados. Travas congeladas: `SCRIPT_SNAPSHOT['runtime.js']` = `11f1275a3c76df4fc1225955ebf9331fff858f08`; mesclar sempre com merge commit.

Não verificado: iPhone real (Safari e navegadores dentro de apps), `Lead` Meta no HAR final (HAR filtrado; vale o CSV do Pixel Helper), persistência no CRM além do POST 200, dock na home em navegador real.

Pendências abertas: (a) arquivar ou apagar no CRM o lead de teste "QA-ERRER-ERROR"; (b) GA4 `generate_lead` sem `currency` e `value`; (c) `mnt_intent` e eventos de clique ainda saem do `measurement-core.js` ao abrir o modal; (d) HTML estático mantém `wa.me` para quem não executa JavaScript; (e) `?v=` do gate não incrementado; (f) blocos legados e páginas fora dos dois runtimes não cobertos; (g) contraste do botão verde com letra branca.

Próxima ação: Wagner testa em iPhone real (Safari e app do Instagram) sem lead real além do necessário e arquiva o lead de teste; depois decide (b) e (c). Nenhum merge, deploy, publicação de GTM, campanha ou gasto autorizado por este registro.

---

## 16/12/2026 (tarde) — Política publicada, aceite opcional no formulário (Form 46/47) e réplica no JDP (Form 48): PR proposta

Estado observado: `main` `0dfa732` (PRs #717 `1c2c2fd`, #718 `5f1e4f6`, #719 `0dfa732` mesclados por ordem explícita do Wagner e publicados; Vercel Production success). Fonte das decisões: ordens do Wagner em 16/12/2026 (13:57 a 14:40), registradas aqui.

Decisões do Wagner: (1) política de privacidade em `/politicadeprivacidade/` (página na raiz do repositório, fora de `src-greenn`); controlador e canal do encarregado na seção 14, ao final; (2) caixa opcional no formulário para o compartilhamento de e-mail e telefone (hash) com Google e Meta, desmarcada por padrão; o texto "Recusar não impede o atendimento" foi mantido; (3) "Aceitar todos" não concede mais o compartilhamento; (4) texto, política e formulário aprovados e replicáveis a todas as páginas dos Forms 46 e 47 (a caixa é criada no runtime, então cobre `runtime.js` e `runtime-resf-phone-v1.js`); (5) o JDP recebe política própria e a caixa no Form 48 (MoreJardimDasPerdizes PR #33, só Google).

Isto reverte em parte a decisão do PR #714 (14/12), que eliminava caixas comerciais e centralizava o aceite no banner.

Mudança no núcleo de consentimento, isolada no commit `0c25787` e sem pré-aprovação explícita: desmarcar só o UPD não recarrega a página nem apaga cookies (antes apagava o formulário preenchido). O Wagner aprovou o resultado em 16/12 ("vamos deixar do jeito que está").

Não verificado: teste da caixa em navegador real na página de Vila Nova Conceição; envio real à Meta (flags do gateway `browser_lead_enabled`/`browser_upd_enabled` seguem desligadas e `LIVE_SEND_ENABLED="false"`); nenhum Lead de teste foi enviado.

Pendências abertas (não resolvidas): (a) Diretiva de Privacidade da Tegra (item 3.3) exige autorização escrita para terceiros tratarem dados pessoais: confirmar com a Tegra antes de ativar o envio à Meta; (b) papel de controlador (Wagner x Tegra) e revisão por advogado de LGPD; (c) canal de privacidade em Gmail pessoal (sugestão: e-mail de domínio); (d) CRECI e CEP não confirmados e por isso fora do texto público; (e) link da política da Meta não verificado (bloqueado por robots); (f) revogação no navegador não alcança o gateway por até 24 h e a versão do consentimento deveria incluir o aviso (F3/F4, sem decisão).

Próxima ação: Wagner liga as flags do Worker para `mnt` no wrangler local, faz o deploy do gateway e autoriza (ou não) um Lead de teste em Vila Nova Conceição com o código de Test Events; só depois GTM (importar as 4 tags do Pixel, rollback V16) e `LIVE_SEND_ENABLED="true"`.

Cyrela e JDP seguem congelados para o gateway até terem dataset, token, HMAC e `allowed_hosts` próprios.

---

## 16/12/2026 — Gateway Meta (CAPI) em todo o site: PR proposta, sem merge/deploy

Estado observado: `main` `60b0109` (PR #714, 14/12). Este kit estava defasado: a seção anterior (12/12) não cita #700-#704 (ACK semântico da Green com `lead.id`), #710 e #714 (UPD consentido e centralizado). Declarado como divergência material ao Wagner em 16/12; o Wagner ordenou seguir.

Ordens do Wagner em 16/12/2026: (1) autorizada a mudança de consentimento; (2) enviar dados a Google e Meta; (3) liberar o gateway para todas as páginas do moretegra, depois morejardimdasperdizes e jordanacyrela; (4) Pixel no GTM (web) e gateway (servidor). Merge, deploy, publicação do GTM, envio real à Meta, Lead de teste e JDP/Cyrela continuam dependendo de ordem específica.

Entrega na branch `feat/gw-meta-sitewide`: `src-greenn/preview/gateway-meta.js` (cliente), `consent-v3.js` (texto Google+Meta, aviso de UPD v2, carregador), `runtime.js` (uma chamada `MNTGW.stage` após o ACK), testes `scripts/test-gateway-meta.mjs` e ajustes em `scripts/test-consent-v3.mjs`/`qa/cro/fasttrack/lib.mjs`, workflow `gateway-meta.yml`. Detalhes, especificação do Pixel no GTM, liberação e rollback: [GATEWAY_META_SITEWIDE_2026-12-16.md](/docs/measurement/GATEWAY_META_SITEWIDE_2026-12-16.md).

Próxima ação: revisão da PR e CI; depois, com ordem do Wagner, merge/deploy, importar as 4 tags do Pixel em workspace atualizado do GTM-PGCR4R47 (rollback V16), teste em Test Events antes de remover o código de teste do gateway. Efeito a aceitar: aceites de UPD sob o texto antigo (só Google) deixam de valer até nova escolha. Revisão jurídica LGPD recomendada antes de ligar e-mail/telefone. Decisão posterior do Wagner em 16/12 (reverte em parte a #714, que removera os checkboxes comerciais e centralizara o UPD no banner): o aceite de e-mail e telefone volta como **checkbox opcional, desmarcado, no formulário** (Form 46/47), gravado no mesmo registro `upd` do banner; "Aceitar todos" deixa de conceder UPD. Motivo: consentimento específico (LGPD art. 8 §4) e auditoria LGPD de 16/12. Texto do checkbox: e-mail e telefone em hash, Google e Meta; o nome nunca é enviado. O gancho `MNTGW.stage` agora existe nos dois runtimes (`runtime.js`, 62 páginas, e `runtime-resf-phone-v1.js`, 30 páginas). Testes: `scripts/test-upd-form-checkbox.mjs` (9 casos). `qa/resf-upd-v1/browser.mjs` foi ajustado (esperava ausência do checkbox) e NÃO foi executado (sem playwright no ambiente): rodar no CI antes do merge.

Não alterado: ACK da Green, `measurement-core.js`, `thank-you-measurement.js`, GTM live, Cyrela, núcleo RESF-UPD (hash e marcador).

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

## 06/12/2026 — Consent V3 em produção (GTM v14 + PR #689); kit defasado desde 26/11

Estado verificado em 06/12/2026, `main` `25a3e554`:
- **GTM GTM-PGCR4R47 versão 14 "Live, Latest"**, publicada por Wagner em 05/12/2026 19:44 (15 tags, 14 triggers). Versão 13 (16/10/2026) é o ponto de retorno. Antes de editar o GTM de novo: "Update Workspace".
- **PR #689 integrada** (`25a3e554`, ordem do Wagner): `src-greenn/preview/consent-v3.js` passa a marcar todo `<form>` com `data-clarity-mask="true"` em "só analytics" (também em `DOMContentLoaded`) e não inicia segundo Clarity. CI 5 verdes + 1 skipped; script com `maskForms` confirmado em produção. Nenhum HTML alterado (query `?v=20261125-final` mantida nas 157 páginas).
- **Mapa do Bem Moema:** PR #687 trocou o iframe do Google por OSM estático; PR #688 desfez (página idêntica à de antes do #687). Decisão do Wagner (05/12): **manter o Google**. Sobraram duas correções independentes do mapa: `#!` na linha 1 de `validate-bem-moema-ap0202-product-offer.mjs` e `validate-bem-moema-orbita-graph-parity.mjs`, e `lastmod` do Bem Moema em `sitemap.xml` = 2026-12-05.
- **Testes de produção (06/12, Wagner):** máscara presente em "só analytics" (SP e RJ); replay do Clarity com campos tampados; lead de SP com Análise recusada e Publicidade aceita: chegou no CRM Green (Padrão4 / Qualificação), sem requisição de coleta GA4/Clarity/anúncios no HAR e sem `generate_lead` no Tag Assistant. Detalhe e limites: documento do projeto `claude/consent-v3-resultado-producao-2026-12-06.md`.
- **Decisão (Wagner, 06/12):** leads de SP e Rio ficam no **Pipeline Padrão4**. A etapa de entrada do RJ (Start, registro de 03/12) e a do lead de SP testado (Qualificação) não foram igualadas; configuração da Green, fora do site.
- **Encerramento:** "chega de teste". Não testados e aceitos como risco: Recusar todos (SP e RJ), só marketing em RJ, controle "aceitar tudo" (1 `generate_lead`), HAR fora do Quick Preview, ping `user_engagement` ao recarregar após revogar (não observado neste HAR, cenário não repetido), divergência 15 vs 16 mudanças do diff do GTM. O teste do lead rodou no Quick Preview do Tag Assistant, não no container publicado puro.

**Divergência material (kit defasado):** o topo anterior deste arquivo é de 26/11/2026. Desde então entraram no `main`, por título e sem reconciliação de estado aqui: #665 a #674 e #677 (RESF G01/G02/G03, 26 e 27/11), #679 e #680 (Nova Vivere, 30/11), #682 (Consent V3 e mensuração, 03/12), #687, #688 e #689. PRs abertos (#678, #681, #683 e os rascunhos #684, #685, #686 etc.) são propostas, não estado do `main`; nenhuma foi tocada.

**Única próxima ação segura (proposta do Claude em 06/12/2026, a confirmar com Wagner):** auditoria somente leitura que reconcilie o estado de G02, G03 e Nova Vivere (#665 a #680) com este arquivo, `docs/PROJECT_STATUS.md` e `docs/BLOCKED_ACTIONS.md`, sem alterar site. Só depois, e só com decisão do Wagner, reabrir as conversões do Google Ads (M6-07 e M6-08): exige decidir o teto (R$ 1.000 no registro x R$ 840 na decisão de 27/11), preflight da conta 560-869-4042, vínculo Ads↔GA4 e conversões primárias da conta SWL. Nenhum gasto autorizado.

**Pendência do Wagner (fora do repositório):** apagar na Green o lead de teste "teste Analytcs…" (lead 3014) e qualquer outro lead de teste.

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

Owner approved consolidation of homepage V7 and documentation for scale. Runtime PR #646 MERGED, SHA `14c5b2536eff26ed3a2aaa7d998ded7dd8326e58`, Vercel READY `dpl_AauxUVtEYxmzx8gS3VBNFuU8WHAd`, www alias verified, CI 13/13 applicable. Three USER_REPORTED mobile PSI runs 98/100/100, median LCP 1.4 s, CLS 0, SI 2.3 s (0.8–4.0), SEO/accessibility/best practices 100 and agentic 6/6 each. OWNER_APPROVED_REFERENCE / LAB_BATTERY_INCOMPLETE (3/5); no CrUX or functional QA certification. Evidence: `docs/sfjm/MNT_PERF_V7_RESPONSIVE_MEDIA_2026-11-26.md`. Consumer RESF procedure: `docs/performance/MNT_RESF_PERFORMANCE_SCALE_RUNBOOK_2026-11-26.md`; addendum to existing responsive-media standard and exact-project standard. Other fronts unchanged. Next safe action for performance only: finish two comparable home runs, functional/visual smoke, then read-only inventory and propose bounded pilot scope; no runtime edits without specific authorization.

---

## 25/11/2026 — Ação segura da frente Consent Mode V3

Executar os gates da própria frente com autorização explícita: validar diff em branch, testes V3/CI (inclusive negativos e regressão), criar PR, merge somente sem falhas conhecidas de privacidade ou CRM, confirmar Deployment READY e alias no Vercel, registrar recibo SFJM. No GTM/GA4, conciliar administrativamente triggers, templates, Consent Initialization, GA4 `send_page_view:false` e Clarity antes de liberar objetivo publicitário. O gate operacional de Tag Assistant continua **BLOCKED** sem permissão administrativa e acesso ao navegador do proprietário; documentar fato, não inferir aprovação. Demais frentes SEO históricas não alteradas.

---

## 25/11/2026 — A06-L02C YPY e backlog SEO

PR #627 publicada em `531043561e32c9e6d93e0b7f059a78e3f4fe26c6`, Vercel READY `dpl_3RNRPceJfip42bBuiUhHumxXZ8Wt`, CI 14/14, HTTP 200 YPY e Mozae. A06-L02C autorizada para reconciliação comercial YPY, catálogo e hub; ver `docs/seo/auditorias/2026-11-23/MNT_A06_L02C_YPY_STATUS_2026-11-25.md`. Gates desta release ainda pendentes até evidência live. SEO Control Center permanece BACKLOG, sem implementação. Próxima ação após release: QA/reindexação e estudo Elo Duo. Não substituir pendências históricas de outras frentes.

---

## 24/11/2026 — Próxima ação segura (após #601, #604, #605 e #608)

1. Wagner: pedir reindexação no Search Console das 9 URLs do Rio alteradas (hub, Barra e 7 empreendimentos). Nada a fazer no código.
2. Rio PR 4 (opcional, em PR própria): RIIO (uma frase de resposta por seção antes de virar pergunta) e `/rio-de-janeiro/regioes/` como índice dos bairros. Só com dado já publicado nas páginas.
3. Antes de qualquer PR que toque o Órbita: decidir o destino de `validate-orbita-commercial-schema-parity.mjs`. `validate-home-consent-desktop-width.mjs` falha também na main e precisa de dono próprio.
4. Atualizar o documento “Rio de Janeiro — Keyword mapping e plano de SEO on-page” (ainda descreve H2 em pergunta só no hub/Barra e não registra #608).

---

## 23/11/2026 — PR #595: próxima ação segura FGTS TRANSVERSAL (sem merge)

Wagner aprovou (“sim, claro”) a **revisão da PR #595** para que FGTS seja um cluster de todo o catálogo residencial pronto em São Paulo, não uma campanha exclusiva do Órbita. Também aprovou a correção **exata** da allowlist de sitemap com teste negativo, sem alterar outros validadores.

**Próxima ação:** validar o head da PR #595 (CI + QA estático), executar **LOCAL_LIVE_SYNC** em 360/390/430/900/1440, testar `/?estagio=pronto#oportunidades` e `/?interesse=FGTS%20para%20comprar%20apartamento#formulario`, conferir links e layouts dos projetos Elo Duo, Órbita e Soma. **Não criar Preview; não mesclar/deployar até autorização específica.**

A frente F02 H2/H3 Lote 1 permanece distinta e não foi cancelada. Fonte: `docs/seo/MNT_FGTS_ORBITA_CLUSTER_2026-11-23.md` §9.

---

## 23/11/2026 — AÇÃO SEGURA DESTA FRENTE: QA da PR SEO FGTS/Órbita, sem merge

**Autorização específica do Wagner:** preparar a expansão FGTS proposta na conversa, em PR separada, sem merge automático. A frente H2/H3 Lote 1 (seção de 15/11 abaixo) não foi cancelada; esta autorização pontual adiciona a frente FGTS sem autorizar ações em outras páginas.

**Única próxima ação para FGTS:** conferir diff/CI do head exato da branch `feat/seo-fgts-orbita-guia-20261123`, executar **LOCAL LIVE SYNC** e obter aceite visual/editorial do artigo e do card FGTS do Órbita. **Não usar Vercel Preview.** Não mesclar/publicar até ordem explícita.

Dossiê: `docs/seo/MNT_FGTS_ORBITA_CLUSTER_2026-11-23.md`. GSC não demonstrou tráfego FGTS; Semrush sem unidades API. Não alterar validadores nem reivindicar melhora de ranking antes de medição. O topo histórico de 15/11 é anterior a PRs integrados depois daquela data; a reconciliação desta frente não é auditoria global de todas as frentes.

---

## 15/11/2026 — PRÓXIMA AÇÃO SEGURA: SEO MoreTegra SP — reescrever os títulos H2/H3 do Lote 1

Reconciliação de estado pedida pelo Wagner em 15/11/2026 (decisão dele, registrada na conversa SFJM). `main` ao vivo na escrita: `0867ba67786f90116b1274b337633425ce123b18`. Esta seção passa a ser a mais nova; as seções abaixo (Complexo Lapa–Pirituba, 05/11, e anteriores) são históricas. O inventário completo das frentes, com PR, estado verificado, critério de conclusão e dependência, está em `docs/PROJECT_STATUS.md` (seção de 15/11/2026); os bloqueios consolidados, em `docs/BLOCKED_ACTIONS.md` (mesma data). **Este arquivo guarda só a próxima ação; o inventário não a substitui nem a amplia.**

**Única próxima ação segura:** reescrever, **copy-first**, os H2/H3 das páginas livres do Lote 1, lendo o conteúdo real de cada página, mantendo paridade HTML ↔ JSON-LD e rodando os validadores contra o baseline. Abrir PR em rascunho mostrando antes e depois.

**Pré-condições (a confirmar antes de executar):**
1. Padrão de títulos: **confirmado pelo Wagner em 15/11/2026** na conversa SFJM (resposta "ótimo!!!!" à pergunta "Esse estilo serve?", com a adição de que a estrutura traga a pergunta e a resposta, para servir de referência a IA). O texto do padrão está na seção 3 do handoff do PR #582, que **ainda não está no `main`**: a execução lê dele na branch `docs/sfjm-handoff-h1h2h3-fontes-20261115` ou o #582 é mesclado antes (merge só com ordem do Wagner).
2. A lista do Lote 1 vem da planilha "Mestre de títulos H1/H2/H3 — MoreTegra SP" (no Projeto Claude). Não foi lida nesta reconciliação. A coluna "Título proposto" dessa planilha está RETIRADA.

**Fontes do padrão (propostas em PR aberto, não estão no `main`):** `docs/sfjm/MNT_SEO_H1_H2H3_FONTES_HANDOFF_2026-11-15.md`, na branch `docs/sfjm-handoff-h1h2h3-fontes-20261115` (PR #582). Também: `docs/frameworks/resf/v1/RESF_CONVERSION_GUARDRAILS_2026-11-09.md` (no `main`).

**Limites (sem autorização explícita do Wagner, não):**
- mesclar o PR #581 (rascunho, aguarda "pode mergear"), o #582 ou qualquer outro; fazer deploy ou publicar;
- alterar páginas travadas por validador sem a exceção exata já usada no #581;
- inventar preço, metragem, endereço, data ou métrica;
- iniciar a frente "Fontes e créditos" (depende da posição da Tegra Vendas sobre as imagens).

**PRs abertos, reverificados ao vivo em 15/11/2026 (todos rascunho, `mergeable_state: clean`, nenhum mesclado):** #581 (módulo de links em Aria, Mozae, Ledge, Ampère, Ypy + H1 do Ampère), #582 (handoff H1/H2/H3 e diagnóstico do ponto de entrada), #583 (`CLAUDE.md`/`AGENTS.md`), #584 (esta reconciliação) e #565 (base de demanda SEO do Rio, de 13/11). Entre #581, #582, #583 e #584 não há arquivo em comum.

**Conflito conhecido, a decidir pelo Wagner:** o #565 e o #584 alteram o topo de `docs/NEXT_SAFE_ACTION.md` e o início de `docs/sfjm/HANDOFF.md`. Simulado em 15/11 aplicando o #565 sobre o `main` e depois o #584: conflito nos dois arquivos (`CURRENT.md` aplica limpo). Recomendação: mesclar o #584 primeiro; o #565 é então reaplicado com o bloco de 13/11 abaixo da seção de 15/11 e **sem** reescrever o `HANDOFF.md` (o `CLAUDE.md` do #583 define o `HANDOFF.md` como histórico no `main`; o conteúdo da base de demanda já fica em `docs/seo/rio-2026-11-13/`). Alterar o #565 exige autorização própria; não foi tocado.

**A próxima ação anterior (13/11), do #565, permanece como frente aberta e não foi descartada:** plano SEO do Rio por especialista independente, sobre as 10 páginas do Rio, a partir de `docs/seo/rio-2026-11-13/README.md`. Foi superada como "única próxima ação" pela decisão do Wagner de 15/11, e volta a ser elegível quando o Wagner decidir.

**Pendência anterior que permanece aberta e NÃO é a próxima ação:** QA visual de iPhone do cenário 3 do Complexo (seção de 05/11 abaixo). Estado não reverificado.

---

## 13/11/2026 — FRENTE ABERTA (HISTÓRICO como próxima ação): plano SEO do Rio (especialista)

> **15/11/2026:** esta seção era a "próxima ação segura" de 13/11 e foi superada como ação **única** pela decisão do Wagner de 15/11 (seção acima). A frente continua aberta e elegível quando o Wagner decidir; ela está no inventário de `docs/PROJECT_STATUS.md` (F12).

Estado em produção (`main` `4ed7151`, Vercel READY):
- Rio separado de SP por causa do CRECI: central de atendimento RJ (`5511951667227`), formulário 47, sem Sabrina. A home `/` é só de SP.
- PRs mergeadas: #561 (canais, form 47, mensuração), #562 (home SP), #563 (bairros e foto oficial da Tegra) e #564 (slugs `/rio-de-janeiro/regioes/...` sem 301; estandes com `image`, `telephone` e `priceRange`).
- Histórico e decisões: `docs/sfjm/MNT_RJ_SP_CANAIS_ANALYTICS_2026-11-10.md`, seções 1–13.

Próxima ação: abrir conversa nova e rodar o especialista em SEO (auditoria independente e plano) sobre as 10 páginas do Rio. Base de dados: `docs/seo/rio-2026-11-13/README.md`. "Em construção" e "na planta": a sugestão do Wagner é mesclar; o especialista decide.

Pendências que continuam abertas:
- Gates de produção da #561: P3, P6b, P8, P9; e P4 (2 defeitos no GTM).
- P7: IndexNow / Search Console das URLs do Rio.
- B3: menu do hub do Rio com "Home nacional" e "São Paulo".
- S4: preço visível no RIIO, que libera o `priceRange` na página dele.
- CI: runner ubuntu26.04 sem Playwright.

---

## 05/11/2026 — PRÓXIMA AÇÃO SEGURA: COMPLEXO LAPA–PIRITUBA

1. Ler o handoff integral `docs/sfjm/MNT_COMPLEXO_HANDOFF_INTEGRAL_ESTADO_LIVE_2026-11-05.md` e resolver live `main` + Vercel.
2. Checar em produção o cenário 3 no iPhone após PR #550, especialmente área vazia abaixo do mapa; último deploy funcional conhecido `dpl_7BY6Jjk6Vq3vdh9WBAtspJtCSX7q` READY, SHA `0f5a059d1c42b1ad4b33c96e5a542a18e8d6181c`. **Sem aceite visual ainda**.
3. Caso regresse, comparar CSS do iframe, `ResizeObserver`, `postMessage` e altura efetiva; corrigir somente escopo comprovado. Rollback candidato `dpl_NNXvsx7EyThGjhiuyERzvrnkLFSW` (PR #549), revalidar antes de restaurar.
4. C8/C9 só após coordenadas reais e aprovação; não mergear branch divergente. Preservar rota/geometria/carrinhos C1–C7; evitar textos técnicos na UI.
5. Releases com PR isolada, confirmação exata de SHA e deployment READY; LVR indisponível não dispensa QA visual posterior em produção.

---

## 02/11/2026 — Capa única PR #533 PUBLICADA para teste

Autorização do usuário: “Vou testar em produção mas cuide do rollback”. PR #533 MERGED, runtime `60b8bdb839e3a34f987f80558595188e7c683305`; Vercel `dpl_GaocVCL1UD8UMrTbLp7R3oP3Prg8` READY com alias www sem erro. HTTP 200, capa presente e cards antigos ausentes; três acessos conferidos em browser de produção. Aceite do proprietário e teste físico mobile pendentes. Supera a espera por LVR descrita abaixo.

Rollback preparado e não executado: deployment anterior `dpl_4vAHBB7UXbyYX3JofdaojFnwXoYK`, source `96703353b0bc6b6bffbc5ca2bb0c6eb3602a2022`. Procedimento: `docs/sfjm/MNT_COMPLEXO_CAPA_UNICA_RELEASE_PR533_2026-11-02.md`. Preservar trajetos, curvas e carros.

---

## 02/11/2026 — Capa única solicitada: candidato para LVR

Os três cards foram substituídos, na branch `ux/complexo-capa-unica-20261102`, pela capa fornecida pelo usuário, com três acessos funcionais e botões mobile. Detalhes e QA: `docs/sfjm/MNT_COMPLEXO_CAPA_UNICA_2026-11-02.md`. **Sem merge ou novo deploy de produção nesta etapa.** Produção permanece PR #532. Próximo: avaliação visual no LVR desta branch; preservar geometria e animação dos três simuladores.

---

## 02/11/2026 — Pós-release Complexo: PR #528 integrada

- Merge autorizado e confirmado: `6c49bdbca2eed63358ef6625e3c37ef2392fefe9`. Vercel produção READY `dpl_6CEBRDtfEo11bBeqmREffq5rPNFd` com aliases atribuídos.
- Próxima ação segura: QA em leitura de `/complexo-lapa-pirituba/` e três simuladores na produção, checar assets/rotas SVG/posicionamento dos veículos e mobile. Confirmar noindex desejado antes de planejar indexação. Documentação: `docs/sfjm/MNT_COMPLEXO_RELEASE_PR528_PRODUCAO_2026-11-02.md`.
- Rollback anterior: `dpl_8dnBe9ATKvrbRpudd9mDNfsjpNVg`. Não alterar geometria do simulador 3 sem novo aceite visual.

---

## 01/11/2026 — Próxima ação segura · Simulador 3 aprovado visualmente no LVR

O usuário aprovou visualmente a versão do simulador 3 no commit `158e23a8c44057fe024986874f1b37542dbdb5d3`. Consultar `docs/sfjm/MNT_COMPLEXO_SIMULADOR3_ACEITE_LVR_2026-11-01.md`. Não redesenhar a curva azul, alterar sentido da rotatória ou reabrir os ajustes aceitos. A ação segura seguinte é auditoria em leitura do diff da PR #528 e QA desktop/mobile sem mudança de geometria. Merge/produção não autorizados. A PR permanece Draft.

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

## 2026-10-26 — Próxima pauta Dicas & Decoração: aplicar cards somente se pertinentes

- A partir do padrão `docs/sfjm/MNT_BLOG_PADRAO_EDITORIAL_V1_2026-10-26.md` §5A, ler o arquivo completo de pesquisa do tema, escrever artigo autoral, checar canibalização e fatos; levantar **candidatos de empreendimentos** pelo catálogo canônico com imagem, URL, atributo e contexto comprovados. Se um projeto atender aos critérios, produzir cards horizontais rastreáveis, acessíveis e mobile-first; se não, omitir. Manter Sabrina e cards finais, validar SEO/JSON-LD. Seguir PR e aceite de release por artigo; esta ação não altera runtime.

## 2026-10-26 — Próxima ação editorial segura (padrão Blog V1)

- Aplicar `docs/sfjm/MNT_BLOG_PADRAO_EDITORIAL_V1_2026-10-26.md` ao próximo artigo da fila: resolver inventário/slug/SEO live, produzir brief original e imagens autorizadas, manter Sabrina/WhatsApp e cards quando pertinentes, validar JSON-LD e mobile, obter aprovação de release individual; liberar `noindex` somente para a URL aprovada. Não executar republicação em lote. Nenhuma mudança de código autorizada por esta nota documental.

## 2026-10-26 — Handoff Bing / IndexNow / proteção de originalidade (DOCUMENTATION_ONLY)

- **LEITURA OBRIGATÓRIA antes de retomar SEO/Bing/IndexNow:** `docs/sfjm/MNT_BING_INDEXNOW_EDITORIAL_CONTINUITY_2026-10-26.md` em conjunto com `docs/sfjm/MNT_BLOG_ORIGINALIDADE_INTEGRAL_HANDOFF_2026-10-20.md`. Preservar decisões comerciais #472/#474, handoffs anteriores e proteção `EDITORIAL_PENDING/noindex`. Investigação do Bing confirmou `noindex,follow` **em um artigo específico**; não extrapolar para os outros 19 avisos. 46 URLs MoreTegra + 6 Caminhos enviadas ao IndexNow; submissão não é indexação. Nenhuma alteração runtime autorizada nesta atualização documental.

## 2026-10-23 — Pós-release PR #474 Match Point

- Em READ_ONLY, conferir Home e páginas/deep links comerciais de YPY (1507/906), Mozae (807/412), Ária (1812/2102), Órbita (1814/1305), Bem Moema e Garden Design. Confirmar seleção mobile/desktop, tabela versus promoção, 2 cards Mozae, JSON-LD e Form46 sem envio real.
- Release já publicado: `89bf0182d4e190fcc47a09fa7e157c0856579894` e Vercel `dpl_qcM2JvYTUF2TsFMsPiHMkUcQcyFe` READY. Não reabrir preço, unidade ou layout aprovado sem evidência de regressão.
- Recibo: `docs/sfjm/MNT_PR474_MATCHPOINT_PRODUCTION_RELEASE_RECEIPT_2026-10-23.md`.

## 2026-10-23 — Pós-release controlado Ampère/CAPIITOLO (#472)

- Em READ_ONLY, executar smoke HTTP/browser da Home e das quatro URLs com `?condicao=` em `www.moretegra.com.br`, confirmando preços, seleção, botão WhatsApp, canonical/JSON-LD, mídia e consentimento. Se ferramenta não conseguir acessar, registrar UNKNOWN e solicitar apenas evidência observável, sem repetir alteração aprovada.
- Não enviar lead de teste real nem acionar CRM sem autorização específica. Não alterar preços, hero, FACTS ou badge WhatsApp sem regressão demonstrada.
- Release canônico já merged `6d20e910...`, Vercel READY `dpl_AfKcdWavJxVEskWGSwUkMBpGZYH9`. O saneamento histórico de CI está fechado para a PR #472 (13/13 PASS); demais prioridades seguem seus próprios handoffs.
- Recibo: `docs/sfjm/MNT_AMPERE_CAPIITOLO_PR472_PRODUCTION_RELEASE_RECEIPT_2026-10-23.md`.

## 2026-10-20 — Próxima ação editorial do blog: inventário e matriz de originalidade

1. Reconciliar live `main`, Vercel, URLs públicas, `sitemap.xml`, `vercel.json` e `src-greenn/blog/catalogo-tegra-referencia.json`, além de governança e baselines.
2. Listar integralmente rotas/blog pages e distinguir `EXISTENTE_INDEXAVEL`, `EDITORIAL_PENDING_NOINDEX`, `INEXISTENTE`, `REDIRECT`. O snapshot de 48 cartões de referência não comprova 48 artigos duplicados.
3. Auditar comparação factual com referências Tegra e produzir matriz de título/H1/slug/intenção/conteúdo autorais, priorizando páginas indexáveis já publicadas.
4. Apresentar plano de PRs por lote para aprovação do usuário; só então implementar 301 para migrações de URLs efetivamente públicas, com SEO/schema/sitemap/CI/rollback.
5. Manter fora de escopo páginas comerciais e clusters RESF aprovados. Documento: `docs/sfjm/MNT_BLOG_ORIGINALIDADE_INTEGRAL_HANDOFF_2026-10-20.md`.

## 2026-10-19 — Verificação pós-release do hub de bairros (#440)

1. Reconciliar live `main` + Vercel + HTTP servido em `/regioes/` e comparar com release `f9960079cd43aad3ee880b0ce17e71888a31d40f`, deployment `dpl_2J3Wz6khzVc8LzPQ5PYUNnvTviHF`.
2. QA mobile/desktop dos cinco conjuntos de CTAs, âncoras de formulário, `tel:` e WhatsApp; preservar Form46 sem envios reais não autorizados.
3. Validar rastreamento de cliques com consentimento e estabelecer linha de base GSC por URL; avaliações SEO em 30/60/90 dias, sem atribuir resultados antes da medição.
4. **Não substitui** a próxima ação existente do cluster Vila Nova Conceição, ainda IN_PROGRESS; consultar `docs/sfjm/MNT_REGIOES_PR440_RELEASE_ACCEPTANCE_2026-10-19.md`.

## 2026-10-18 — NEXT SAFE: auditar e finalizar cluster Vila Nova Conceição

1. Resolver GitHub/Vercel live e ler `docs/sfjm/MNT_VNC_CLUSTER_HANDOFF_2026-10-18.md` e baselines.
2. Auditar `/empreendimentos/tiel-vila-nova-conceicao/`, `/regioes/vila-nova-conceicao/` e navegação com Bueno homologado: mobile, formulário, SEO/GEO, JSON-LD, links, mídia e critérios RESF. Só corrigir diferenças comprovadas.
3. Reconciliar GSC/citações com evidências próprias; registrar testes pendentes, manter rollback; aprovação antes de publicar. Não fechar cluster enquanto Tièl/região pendentes.

## 2026-10-16 — Órbita PR #418: merge e aceite visual de produção (handoff atual)

- PR [#418](https://github.com/wagnerjfjunior/MoreNumTegra/pull/418) **MERGED** na main, squash SHA `6bffd089ee3cf7b5da6ea5cee8013e2f26567fa8`; head validado `63d596a29f063a3c261a8af7e8e4ceb5e509d789`; **12/12 GitHub checks SUCCESS** no head da PR.
- Vercel Production deployment `dpl_33MEpNw9UHJ9xQCaG5nFuXR5eefx` **READY**, SHA do deployment igual ao merge. Host canônico: `https://www.moretegra.com.br/`.
- Alterações: dois cards comerciais do Universo Tatuapé Órbita na Home e seletor na página exata por `?unidade=2408#valores` e `?unidade=1305#valores`; schema Product/Offer de referência 2408 alinhado e validators `verify`/`postal` reconciliados.
- **USER_CONFIRMED**: usuário testou Home e ambas URLs públicas, inclusive com `utm_source=chatgpt.com`, e confirmou funcionamento; capturas mostram 2408 (51 m², 2 dormitórios, vaga, R$ 540.000) e 1305 (69 m², 3 dormitórios, vaga, R$ 655.000), seleção visual correta. Isso é aceite **visual/funcional do seletor em desktop**, não certificação de todos os fluxos.
- **OPEN/NOT_VERIFIED**: submissão real e contexto de unidade no Green Sales Form 46, mobile touch/responsividade, métricas Lighthouse/CWV, inspeção independente de HTTP/SEO e indexação. Não marcar esses gates PASS sem evidência.
- Rollback rastreável: reverter o squash commit `6bffd089ee3cf7b5da6ea5cee8013e2f26567fa8` por PR governada após análise de impacto, sem reset forçado da main.
- **NEXT SAFE ACTION (Órbita):** QA mobile + Form 46 (preferir validação sem lead real; envio real apenas com consentimento/teste autorizado), e inspeção SEO/HTTP; registrar evidências e encerrar o slice. Outras páginas exigem gate próprio.
- Recibo detalhado: `docs/sfjm/MNT_ORBITA_PR418_PRODUCTION_ACCEPTANCE_2026-10-16.md`.

## 2026-10-14 — PR #405 Mozae — pós-reconciliação do teste postal

- A frase de atendimento no estande e o WhatsApp de Sabrina foram adicionados de forma delimitada; o teste `postal` agora aceita somente esse fragmento mantendo comparação integral do restante do HTML congelado.
- O check `postal` passou no commit `93d9e13a21702f1227aaa286670481a1cd52359f`. As 16 falhas do check geral `validate` são idênticas às do job de `main` de 2026-10-11, caracterizadas como débito técnico preexistente, não como PASS.
- Evidência: `docs/sfjm/MNT_RESF_MOZAE_CI_RECONCILIATION_2026-10-14.md`.
- Próxima ação segura: confirmar checks do último head e QA visual mobile/desktop + link WhatsApp + Form46; obter aprovação explícita de merge, publicar e certificar SHA/HTTP/funcionamento em produção. Não alterar controles globais para encobrir falhas.

## 2026-10-14 — Próximo gate RESF para arquivos de IA

Após incorporar o adendo §11 ao padrão RESF V1, executar em READ_ONLY o smoke HTTP de `/llms.txt` e `/.well-known/ai.txt` no domínio canônico (status, content-type, body, codificação), verificar que o SHA de production corresponde ao merge dos arquivos e conferir consistência da identidade Sabrina em um inventário de páginas. Registrar NÃO VERIFICADO quando não houver evidência. Corrigir eventuais divergências em PRs delimitadas; não autorizar migração em massa de páginas. A validação de Page/Form46/SEO permanece independente.

## 2026-10-12 — Próxima ação segura após fechamento RESF V1

**O desenho do padrão está fechado:** `docs/frameworks/resf/v1/EXACT_PROJECT_PAGE_BUILD_STANDARD_V1_2026-10-11.md` §10; recibo `docs/frameworks/resf/v1/RESF_TIEL_RELEASE_EVIDENCE_AND_SCALE_HANDOFF_2026-10-12.md`. PRs Tièl #395/#396 concluídas e publicadas. Não reiniciar discussão de copy, facts, WhatsApp, galeria, bairro ou tipografia do padrão a cada página, salvo conflito com fontes/produto/UX comprovado.

**Próxima execução (READ_ONLY):** descobrir e listar URLs reais das páginas de empreendimento na main; quantificar precisamente o escopo estimado de aproximadamente 30 rotas; por rota levantar fact pack/estágio, title/H1/H2, bairros, fotos internas/entorno, facts, plantas, WhatsApp, formulário 46, FAQ/JSON-LD, mídia/performance, tracking, status de QA e pendências. Priorizar por cluster e severidade comercial, sem tocar no runtime. Depois selecionar lotes pequenos ou páginas e solicitar autorização específica de implementação e publicação, com testes e aprovação visual próprios. Documento canônico de execução é o recibo indicado acima.

**Não confundir:** Tièl user-confirmed lead/galeria e Vercel READY não certificam Lighthouse, smoke HTTP externo completo ou indexação. Não bloquear o inventário esperando eventos do GSC. Entrada 2026-10-11 abaixo permanece registro histórico.

## 2026-10-11 — NEXT SAFE ACTION after RESF V1 documentary closure

RESF V1 is canonical for **new exact-project builds** via PRs #390/#391. This does not certify all published pages and does not authorize a bulk rewrite.

**Next bounded action (READ_ONLY):** validate Ampère Brooklin post-release on canonical production host against the actual PR #389 runtime and the new standard: public HTTP/canonical/robots, rendered mobile and desktop hierarchy, neighborhood assets and Brooklin link, visible FAQ vs JSON-LD, CTA/WhatsApp and non-submitting Form 46 validation, consent/measurement wiring, plus separate external Google Rich Results evidence. Record observed methods/results; unavailable test channels are UNKNOWN, not PASS. Run comparable mobile Lighthouse battery before making an LCP claim. Make no real lead and no runtime edit without a separate authorization.

Then perform a **read-only conformance inventory** of existing exact-project pages and rank bounded deltas. Product Authority separately selects the next page/slice; do not transfer approval from Ampère or standard documentation to another runtime change. M5-06/M4-05R validator debt remains separated. RESF V2 pending PRs and paid media remain independently gated.

Reference: `docs/frameworks/resf/v1/EXACT_PROJECT_PAGE_BUILD_STANDARD_V1_2026-10-11.md` and `docs/frameworks/resf/v1/RESF_EXACT_PROJECT_RELEASE_CLOSURE_2026-10-11.md`.

# 2026-10-06 — Search image ownership observation gate

PR #355 is merged and the exact production deployment is READY.

```text
runtime SHA = 1ec9cc1ad812d4e0b9f81b1713fe8d07560d502c
Production = dpl_6LJK4RRu41AGN8LwivL32det2rBN / READY
Home primary image contract = IMPLEMENTED
Mozae primary image contract = IMPLEMENTED
favicon package = IMPLEMENTED
lp -> www migration redirect = ACTIVE
GSC Change of Address lp -> www = USER_CONFIRMED ACTIVE
```

## NEXT SAFE ACTION

`MNT-SEARCH-IMAGE-AUDIT-01 = READ_ONLY`

Audit all public pages for search-image ownership before another runtime change.

Required output:
1. inventory public routes;
2. identify each page's OG/Twitter/JSON-LD/visible primary image;
3. identify pages where Sabrina still competes as a thumbnail candidate;
4. classify: project/region image dominant / Sabrina competing / inadequate or missing primary image;
5. propose bounded page-specific remediations only after evidence.

Do not:
- change Home again merely because Google has not refreshed;
- globally block Sabrina's image;
- remove factual Person/RealEstateAgent/Service entities;
- bulk-rewrite all pages without route-specific evidence.

# Próxima Ação Segura — MoreNumTegra

Atualizado em `2026-09-28`.

## Estado atual

```text
repository main = RESOLVE_LIVE
latest integrated runtime source = 43ca5ba30b738b32ef482a4b9864d4bce4d97474
Production = dpl_JLfW5GLsE4xwTu1fVr88Pc1Ms2iU / READY
runtime errors last 24h = NONE OBSERVED

MNT-RESF = CLOSED / COMPLETE_WITH_DEFERRED_PAID_MEDIA_SCOPE
accepted = 1200 / 1240h = 96.77%
deferred = 40h
```

Traceability authority:

`docs/governance/MNT_CHANGE_TRACEABILITY_STANDARD_V1.md`

Current reconciliation:

`docs/governance/MNT_TRACEABILITY_AUDIT_2026-09-25.md`

## Explicitly authorized bounded exception — GA4 Audience Readiness

Product Authority authorized the current GA4 audience-readiness correction after RESF Audience Readiness adoption.

State:

```text
180d full-URL candidate = CREATED
540d full-URL candidate = CREATED
180d path-safe = CREATED
540d path-safe = CREATED
path-safe rule = Page path and screen class begins with /empreendimentos/
path-safe classifier validation = COMPLETE
accumulation observation = NEXT
legacy/export dependency check = PENDING
canonical window policy = PENDING
archival = NOT_AUTHORIZED
paid media = FROZEN
```

Next bounded action:

Observe initial accumulation for the path-safe audiences and check downstream dependency/export state before any archival. Do not archive any existing audience and do not activate Google Ads.

## MNT-PERF-02 closure

`MNT-PERF-02 = COMPLETE / EVIDENCE_CANONICALIZED / NO_RUNTIME_MUTATION`

Canonical evidence:

`docs/performance/MNT_PERF_02_CURRENT_RUNTIME_VERIFICATION_2026-09-25.md`

Remediation backlog:

`GitHub issue #266 — MNT-PERF-03 — current-runtime performance remediation planning`

Issue #266 does not authorize a runtime slice.

## Default backlog next action after the bounded GA4 exception

Unless Product Authority explicitly selects and authorizes one bounded MNT-PERF-03 remediation slice, resume:

```text
MNT-CDP-01 = provider/publication-owner selection
MNT-CDP-03 = spreadsheet/CSV value-update path
```

If Product Authority selects performance remediation, only the selected route/cause slice becomes authorized; do not batch Home, DSG, CAPIITOLO, Elo and Ária into one runtime change.



Resume documented backlog unless Product Authority selects another task:

```text
MNT-CDP-01 = provider/publication-owner selection
MNT-CDP-03 = spreadsheet/CSV value-update path
```

Paid media remains frozen:

```text
MNT-M6-07 = DEFERRED / PAID_MEDIA_FROZEN
MNT-M6-08 = DEFERRED / DEPENDS_ON_M6_07
```


## Active bounded performance follow-up — MNT-PERF-03A

The authorized Home remediation is merged and live.

```text
runtime SHA = 02feb3804a4a87c6d07bc12a5b9c7b983816b6ed
Production = dpl_3HqSohk1Sq32vWm8cUMFpgqY8GfW / READY
implementation = COMPLETE
post-change performance measurement = NEXT
```

Next safe action for this slice:

1. run five PageSpeed/Lighthouse Mobile samples on `https://www.moretegra.com.br/`;
2. use the same MNT-PERF-02 method (Moto G Power emulation / slow 4G / initial load);
3. record FCP/LCP/TBT/CLS/transfer and median;
4. verify that initial-load YouTube embed transfer is absent;
5. compare to MNT-PERF-02 Home median without treating TBT as INP;
6. adjudicate retain/rollback/further bounded Home remediation from evidence.

Do not start DSG, CAPIITOLO, Elo or Ária remediation from the MNT-PERF-03A authorization.


## MNT-PERF-03A measurement closure / next Home candidate

The five-run post-change Home battery is complete.

```text
MNT-PERF-03A = RETAIN
Home LCP median = 4.2 s
target <= 2.5 s = NOT MET
```

Product Authority said "Vamos seguir" after the completed battery. Treat the next bounded action as:

```text
MNT-PERF-03B = Home late GTM network bootstrap only
```

Boundary:

- reuse the accepted Elo Duo late-GTM pattern;
- preserve `GTM-PGCR4R47`;
- preserve the initial `gtm.js` dataLayer marker;
- preserve queued MNT events and Consent events;
- no event-name/parameter changes;
- no GA4 audience/configuration mutation;
- no Form46/commercial/SEO/project-page mutation;
- load GTM network on window load or first user interaction, whichever comes first;
- exact-head validation + browser smoke;
- Production resolution;
- five-run Home Mobile battery before performance conclusion.

Do not combine CSS, catalog DOM, project-page or other performance changes into MNT-PERF-03B.


## Active bounded performance follow-up — MNT-PERF-03B

The Home late-GTM runtime is merged and live.

```text
runtime SHA = 43ca5ba30b738b32ef482a4b9864d4bce4d97474
Production = dpl_JLfW5GLsE4xwTu1fVr88Pc1Ms2iU / READY
implementation = COMPLETE
post-change performance measurement = NEXT
```

Next safe action:

Run five Mobile PageSpeed/Lighthouse samples on the Home with the same method used for MNT-PERF-03A. Compare the new median primarily to 4.2 s. Do not start another runtime remediation before this battery is adjudicated.

## Release reconciliation — 2026-09-28

PR #289 and PR #290 are merged and Production-validated at runtime SHA `89de7ae56b91d91d969e2b14101c33492cdf2402` / deployment `dpl_DaqZM8bm1RhyKU7snS5GjFHTryjZ` / READY.

Canonical release evidence:

`docs/governance/MNT_PR289_PR290_PRODUCTION_RELEASE_2026-09-28.md`

This publication does not authorize another runtime slice. Resume the pre-existing backlog/gates below unless Product Authority explicitly selects a new bounded task.

## Higienópolis regional v2 release closure — 2026-09-28

PR #294 is merged and live at `c8f9de723f20f3bdbc84646aeb11144052aca5b7` / `dpl_8Po99EaQDHvFbievvzx9QvPcyTC4` / READY.

This release does not authorize another runtime slice. Resume the existing backlog unless Product Authority selects a new bounded task.

## Product Authority selected next task — 2026-09-28

`MNT-REGION-COVERAGE-AUDIT-01 = AUTHORIZED / READ_ONLY`

Build the complete project-to-neighborhood coverage/grouping table before implementing another regional page.

No runtime mutation is authorized by this audit alone.

Handoff:
`handoffs/HANDOFF-2026-09-28-NEIGHBORHOOD-PAGES-EXPANSION.md`



## PR #306 closure — 2026-09-30

The responsive-media / Moema sales-copy remediation is merged and live.

```text
main = 6c36cdc765d1bd6781ce099ff799bfa4db755f66
PR #306 = MERGED
Production = dpl_GC3V5BCPPWgo2cEK2VaiTWKKJkJf / READY
public smoke = USER_CONFIRMED
runtime errors in checked post-release 1h window = NONE OBSERVED
```

No further runtime mutation is authorized by this closure.

Next safe action for this slice:
1. if performance adjudication is desired, run a fresh post-release mobile battery before claiming LCP improvement;
2. keep the pre-existing M5-06 validator debt separate from PR #306;
3. otherwise resume the previously governed backlog selected by Product Authority.

Do not reopen sold-out/archive-style commercial copy for Chez Vous, Key, Ayla or Viso without a new explicit content decision.


## 2026-09-30 — Post-PR #315 next safe action

PR #315 is merged and Production is READY at:

```text
main/runtime SHA = 759a4bcf6d0b7220993c4d87918f85e1d4d5f5f1
Production = dpl_5LLtx8L1XJys9JSrkpqbRUG9stWD / READY
Garden Design semantic layer = COMPLETE
Nova Vivere semantic layer = COMPLETE
```

The bounded exact-project sequence selected on 2026-09-30 is now substantially closed:
- Reserva lifecycle/commercial-copy remediation = COMPLETE;
- Elo Duo FAQ/answerability = COMPLETE;
- Garden Design/Nova Vivere semantic enrichment = COMPLETE.

### NEXT SAFE ACTION

Return to unresolved Search architecture/data gates rather than continuing to add copy by sequence.

Priority:
1. perform Garden Design + Nova Vivere commercial-truth revalidation only if current price/unit/lifecycle facts are to be changed;
2. otherwise resume Caminhos da Lapa master/region ownership reconciliation before creating a new Lapa/master route or internal-link architecture;
3. keep MNT-CDP-01 / MNT-CDP-03 as the default non-Search backlog;
4. keep paid media frozen.

No additional exact-project SEO mutation is authorized merely because PR #315 closed.


## 2026-09-30 — Caminhos ownership reconciliation complete

Canonical decision:

`docs/search/MNT_CAMINHOS_OWNERSHIP_RECONCILIATION_2026-09-30.md`

Resolved ownership:

```text
/regioes/lapa/ = REGION owner / future implementation
dedicated Caminhos property = MASTER DEVELOPMENT owner
/empreendimentos/* = EXACT PROJECT owners
/caminhos-da-lapa/ = RESERVED / DO NOT CREATE
```

The master/property hostname consolidation remains a separate governance/GSC/DNS decision.

### NEXT SAFE ACTION

`MNT-REGION-LAPA-01` — implement the Lapa regional discovery page as a bounded region-owner slice, preserving the dedicated Caminhos master owner and the exact-project owners.

Before runtime mutation:
1. validate the exact Lapa project membership from current canonical data;
2. define region-page copy boundaries so it does not duplicate the Caminhos master;
3. preserve exact-project ownership for price, plants, availability and conversion;
4. branch/PR + Local Live Sync + checks + Product Authority approval before merge.


## 2026-09-30 — Post-PR #318 next safe action

`MNT-REGION-LAPA-01` is complete and live.

Next safe action:
1. preserve `/regioes/lapa/` as geographic discovery owner;
2. do not create `/caminhos-da-lapa/` in MoreNumTegra;
3. do not expand exact-project copy by sequence alone;
4. next bounded Search action should be selected from the governed backlog after resolving live state.

Known validator debt remains separate:
- M5-06 CTA/Form journey;
- M4-05R legacy `portal-links.js` expectation.


## 2026-10-01 — Post-PR #323 next safe action

PR #323 is merged and Production-validated.

```text
main/runtime SHA = b954992039895f238a72dd917beebd7cafe919d6
Production = dpl_CGZjq9iaznc7CYLJk8Ggq8NcgDeb / READY
Higienópolis cluster = COMPLETE / LIVE
```

Preserve:
1. `/regioes/higienopolis/` as the regional discovery owner;
2. Ária and Mozae as exact-project owners for project-specific facts and conversion;
3. visible content ↔ JSON-LD factual parity;
4. Form 46 / GTM contracts.

Next Search/AI candidate is read-only first:
- validate OAI-SearchBot runtime accessibility;
- audit answerability/entity graph of the live cluster;
- inventory factual official videos before any VideoObject implementation.

Do not add VideoObject without a visible, factual corresponding video.
Do not add schema types merely to increase object count.
No additional runtime mutation is authorized by PR #323 closure alone.


## 2026-10-01 — Post-PR #325 next safe action

PR #325 is merged and live.

Next bounded Search action:
1. re-run Google Rich Results Test on Mozae production URL;
2. verify Merchant Listings no longer has the missing `Product.image` critical error;
3. treat review, aggregateRating and availability as optional and do not populate them without governed factual evidence;
4. preserve the published CEP/address parity unless better canonical address evidence supersedes it.

No additional runtime mutation is authorized by this closure alone.


## 2026-10-01 — Higienópolis regional profile observation gate

`MNT_HIGIENOPOLIS_REGIONAL_SEARCH_AI_PROFILE_V1_2026-10-01.md` is canonical for Higienópolis only.

Next safe Search action is observation/validation before generalization:
1. run Google Rich Results / structured-data inspection for the regional URL;
2. inspect GSC indexing/query behavior after recrawl;
3. monitor regional-vs-exact-project ownership for Higienópolis/Ária/Mozae queries;
4. collect AI/answer-engine observations when available;
5. compare with at least one second regional candidate before proposing a general regional standard.

Do not copy this profile to all regional pages yet.


## 2026-10-03 — Lapa exact-project page pattern selected

Product Authority selected the user-approved Reserva page as the reference pattern for the next Lapa exact-project adaptations.

Canonical pattern:
`docs/search/MNT_LAPA_EXACT_PROJECT_PAGE_STANDARD_V1_2026-10-03.md`

Next bounded action:
`Garden Design`

After Garden validation:
`Nova Vivere`

Rules:
1. resolve live state before each page;
2. preserve lifecycle-specific commercial truth;
3. do not copy Reserva resale/non-Tegra-negotiation language into Garden or Nova;
4. preserve Form 46, measurement and consent contracts;
5. preserve visible FAQ ↔ FAQPage JSON-LD parity;
6. validate locally and visually before merge;
7. do not batch Garden + Nova into one unbounded runtime change.


## 2026-10-04 — Post-PR #339 next safe action

PR #339 is merged and the exact Git-driven production deployment is READY.

```text
main/runtime SHA = b872b637915ed5a27045754cf0511f5739dea8b1
Production = dpl_BKhmeeUfdoGTTPRwVdBcBaorEdfw / READY
Nova Vivere exact-project adaptation = COMPLETE
local visual validation = USER_APPROVED
```

The bounded Lapa exact-project adaptation sequence is complete:
- Reserva = reference implementation;
- Garden Design = adapted;
- Nova Vivere = adapted;
- Elo Duo = preserve its current stronger pattern unless Product Authority selects a specific delta.

### NEXT SAFE ACTION

Do not mutate another exact-project page by sequence alone.

Resolve live state, then Product Authority selects the next bounded cluster or Search task. Keep Nova Vivere commercial-truth revalidation, M5-06 validator debt, Caminhos master-property governance and other gated integrations as separate work.
