# Decisões do Wagner e sequência de integração #704 → #707 — 13/12/2026

> **Atualização 13/12/2026 (noite):** a sequência avançou — #704 foi integrado (`main` `7894a4e`, fix `ea0d764`, revisão independente aprovada, CI 12/12, deploy READY). A tabela abaixo é o plano original; os heads citados são históricos. Estado vigente: `docs/cro/MNT_TRACKING_STATE_2026-12-13.md`. #707 está em `3f2bba3` (CI 8/8) aguardando revisão independente; homologação comercial do ACK pendente (passiva).

Documento **informativo**: não concede merge, deploy, publicação GTM, campanha nem gasto. Autoridade de próxima ação: `docs/NEXT_SAFE_ACTION.md` no `main`. Fonte das decisões: mensagem do Wagner de 13/12/2026 19:45 (USER_REPORTED), registrada também no #706.

## 1. Decisões registradas
1. **G2 — opção A aprovada:** `mnt_form_submit_attempt` mantém a semântica atual (tentativa de envio antes da validação; não equivale a POST nem a lead).
2. **Alternativas B, C, D e E não serão implementadas neste momento** (novo parâmetro, novo evento no início do POST, mover após a validação, endurecer transporte/atrasar redirect).
3. **QA-01 encerrado no escopo testado; QA-08 registrado como não reproduzido pós-V19.** Escopo: HAR_OBSERVED, `gtm.js` v19, um envio válido por cenário — home SP, SP com Château Jardin, Kronos by Tegra (Form47) e home do Rio (Form47). Demais empreendimentos e JDP não foram repetidos.
4. **V18:** a investigação histórica (attempts ausentes em envios válidos, sem causa provada) fica como **risco residual**, sem reabrir o GTM.
5. **Sem novos testes de lead** repetindo os quatro cenários já executados.
6. **Integração:** preparar a sequência #704 → #707 (§2), respeitando revisão independente, CI, rollback e autorização específica de release.
7. **#705:** consolidar depois, com o estado efetivamente publicado (o texto atual descreve candidatos como candidatos).
8. **WhatsApp do mapa em `dsg-itaim`** (única falha efetiva da auditoria): responsabilidade do ChatGPT/Codex; não alterado por Claude.
9. **Suspensa** a replicação manual das explorações GA4 no JDP. O painel próprio multi-projeto será uma frente independente.
10. **Prioridade exclusiva: gates necessários ao PAID_READY.** Painel próprio, cobertura universal do catálogo e aprimoramentos não críticos **não** devem bloquear a campanha piloto (alinhado a `docs/cro/OMNICHANNEL_ARCHITECTURE.md`: "PAID_READY depende dos gates mínimos de medição/privacidade, não de painel completo").
Restrições mantidas: sem novos eventos, sem alterações no GTM, sem campanhas ou gastos não autorizados, sem merge ou deploy até ordem específica.

## 2. Sequência proposta de integração (PROPOSTA; nada executado)
Heads de referência (qualquer novo commit invalida a revisão): #704 `6e2217488934f68c10c924add8fe03a1f5428983`; #707 `b909e76da80ed97ce316f21b14968fc3c65c278b`.

| Passo | Ação | Quem | Evidência/gate |
|---|---|---|---|
| 0 | Autorização específica de release, por PR | Wagner | ordem explícita registrada na issue/PR |
| 1 | Revisão **independente** do head do #704 (não o autor) | ChatGPT/Codex | resposta aos pontos funcionais já feita; revisão do head atual pendente |
| 2 | Marcar #704 como pronto (draft hoje; Claude não consegue pela API disponível) e CI verde no head | Wagner | CI observado 12/12 |
| 3 | Merge do #704 e deploy Vercel | Wagner | verificar SHA do deploy e `readAck` no `runtime.js` em produção |
| 4 | Homologação do ACK em produção | Wagner decide | exige um envio de teste real: **autorização específica**; não faz parte do pedido de "sem novos testes dos 4 cenários" |
| 5 | Atualizar #707 sobre o novo `main`, CI verde e revisão independente | Claude/ChatGPT | merge local #704+#707 já testado sem conflito (funnel 630 PASS/0 FAIL, selectors 20/0, form-diagnostic 29/0) |
| 6 | Merge do #707 e deploy | Wagner | 8/8 CI no head atual a reconfirmar |
| 7 | Consolidar #705 com o estado publicado | Claude | após 3–6 |
Rollback: #704 e #707, `git revert` do commit de merge efetivo no `main` (re-deploy); Vercel permite voltar ao deployment anterior. Nenhum passo altera GTM; GTM MNT V19→V18 e JDP V9→V8 seguem como rollback administrativo, só do Wagner.
Observação de risco: o #704 muda o critério de sucesso do cadastro (só confirma com ACK completo da Green); o formato de **falha** da Green nunca foi observado (`NOT_VERIFIED`).

## 3. Gates mínimos para PAID_READY — o que se sabe e o que falta definir
O repositório **não** enumera uma lista fechada; `TASK_GRAPH` N5-02 depende de N5-01 e N3-01, e o `MASTER_PLAN` §9 cita N2 (export, dimensões, UPD, tráfego interno, consentimento residual, CRM, WA, validadores, Ads). O quadro abaixo é **proposta** para validação do Wagner/ChatGPT; "estado" só usa evidência já registrada.

| Gate (proposto) | Estado conhecido | Classe |
|---|---|---|
| Consentimento V3 e emissão condicionada | testes locais OK; `consent-v3.js` intocado | REPRODUCED |
| GTM publicado com contrato de formulário | MNT V19, JDP V9 Live | USER_REPORTED / SCREENSHOT_OBSERVED |
| Dimensões GA4 | 7/7 nas duas propriedades | SCREENSHOT_OBSERVED |
| Eventos de formulário chegam ao GA4 com parâmetros corretos | 4 cenários MNT OK pós-V19 | HAR_OBSERVED |
| Semântica do lead confirmada pela Green (ACK, S04-B) | **aberto**: #704 não integrado, falha da Green não observada | NOT_VERIFIED |
| Dados processados no GA4/exploração de leitura | **aberto** | NOT_VERIFIED |
| Tráfego interno/teste segregado | segmentos S01/S02 criados nas explorações MNT; filtro de dados no GA4: não verificado | USER_REPORTED |
| Clarity `UCM000007605848`, ação do Google Ads, CRM/atribuição (N5-01) | **abertos** (bloqueios existentes) | NOT_VERIFIED |
| Cobertura universal do catálogo, painel próprio, explorações JDP | **fora do caminho crítico** por decisão do Wagner | decisão |
Pedido: o Wagner/ChatGPT confirmar quais linhas acima compõem o gate mínimo; sem isso, este documento não declara PAID_READY.
