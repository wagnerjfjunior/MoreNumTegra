# MNT — Estado da mensuração (GTM / GA4 / formulários) — 13/12/2026

> **Reconciliação de 14/12/2026 — estado efetivamente publicado.** Este documento descreve 13/12. O estado
> corrente é outro e está registrado aqui para que a leitura do histórico não seja confundida com o presente.
>
> **Baseline aprovado pelo proprietário:** MNT main `60b0109e47c8f86b31a7190254ab12bc0d2b8263`; JDP main
> `260ac61b01dba6b1b972b3bcdbb7bbda5b0bc4e7`. **MNT GTM V21 LIVE**; JDP com preview aprovado e publicação a
> confirmar. **UPD centralizado no Consent V3**, sem checkbox adicional nos formulários. Clarity visual
> **aprovado nos dois projetos** — não se reabre sem evidência concreta de regressão. PR #715 com cobertura
> de **137/137 rotas, 0 falhas, 56 páginas com formulário** (46 do Form 46 e 10 do Form 47) e 81 sem.
>
> **Normalização de e-mail:** a remoção de pontos para `gmail.com`/`googlemail.com` está no código LIVE e é
> contrato vigente. A ressalva que eu havia deixado em aberto fica **encerrada como decisão do proprietário**;
> não se altera sem evidência de regressão de correspondência.

## Captura de dados do formulário pelo Clarity — ENCERRADO

Item registrado aqui porque chegou a constar como verificação em aberto em comentários meus no #706, por
leitura minha a partir de HAR. **A dúvida era minha e estava errada: a questão já estava resolvida desde a
PR #689.** A prova não está em captura de rede — corpos do Clarity vão comprimidos e não provam ausência —
e sim no código.

- **Mecanismo:** `src-greenn/preview/consent-v3.js` percorre todos os `<form>` da página e aplica
  `data-clarity-mask="true"` em cada um. O atributo faz o Clarity **não capturar aquele nó nem os filhos**,
  ou seja, rótulos, `input`, `select`, `radio`, `checkbox` e o texto do botão não saem do navegador.
- **Origem:** PR #689, commit `25a3e554`, por ordem do proprietário, com CI verde e `maskForms` confirmado
  em produção (registro em `docs/PROJECT_STATUS.md`).
- **Confirmação visual (SCREENSHOT_OBSERVED, 14/12):** replay do Clarity no JDP mostra toda a área do
  formulário mascarada, inclusive rótulos e o texto do botão, enquanto o menu do topo e os botões de
  WhatsApp aparecem normalmente — assinatura de máscara **por elemento** no formulário, e não de modo
  global do painel.
- **Por que isso é mais forte que a configuração do painel:** o atributo está versionado e coberto por CI.
  Uma troca acidental do modo de masking no painel do Clarity **não** expõe o formulário.

Fora do formulário o restante da página segue o modo configurado no painel, que captura texto comum da
página (nomes de seção, rótulos de botão). Isso é conteúdo do site, não dado de visitante.

## Gates de campanha inicial (piloto) — separados dos gates de atribuição avançada

A distinção importa porque misturá-los vinha bloqueando o piloto por pendências que não são pré-requisito dele.

| Gate | Escopo | Estado |
|---|---|---|
| Consentimento e privacidade (Consent V3, UPD centralizado, Clarity) | **campanha inicial** | aprovado pelo proprietário |
| Evento de conversão no GA4 (`generate_lead`, transporte comprovado em produção) | **campanha inicial** | transporte observado; processamento no GA4 não presumido |
| ACK comercial estrito do #704, escopo piloto Form 46 | **campanha inicial** | homologado contra lead real |
| Cobertura de rotas e formulários (#715) | **campanha inicial** | 137/137, 0 falhas |
| GTM publicado (MNT V21 LIVE; JDP a confirmar) | **campanha inicial** | MNT concluído; JDP pendente de confirmação |
| Persistência das 11 chaves de campanha pela API da Green | **atribuição avançada** | **não comprovada** — depende de lead de teste controlado após deploy |
| Importação de conversões offline (qualificação e venda) no Google Ads | **atribuição avançada** | pendente; depende da captura de click ID em produção |
| Reconciliação CRM por campanha, anúncio e palavra-chave | **atribuição avançada** | pendente |
| Separação S01/S02 por origem | **atribuição avançada** | limitação conhecida |

**Consequência explícita:** as pendências de atribuição no CRM **não são pré-requisito técnico** da conversão
GA4 usada no piloto. Elas bloqueiam a promoção do #711 e a reconciliação avançada, não o início de uma
campanha específica já homologada. **PAID_READY global permanece HOLD até decisão explícita do proprietário.**


Documento de **estado e parâmetros** para qualquer IA ou pessoa que assuma a frente sem ter visto as conversas. O estado autoritativo é o `main` e `docs/NEXT_SAFE_ACTION.md`; este arquivo **não** define próxima ação, não concede autorização e não encerra S04-B/PAID_READY. Cada fato traz sua **classe de evidência**; o que não foi provado está como `NOT_VERIFIED`.

Classes: `MAIN_OBSERVED` (lido no GitHub), `PROD_OBSERVED` (lido do site em produção), `CI_OBSERVED`, `REPRODUCED` (rodado por Claude), `SCREENSHOT_OBSERVED` (captura enviada pelo Wagner nesta sessão; **não** anexada ao repo público), `EXPORT_OBSERVED` (JSON do GTM lido por programa; **não** anexado), `HAR_OBSERVED` (HAR do Wagner; só estrutura, sem PII), `USER_REPORTED`, `NOT_VERIFIED`.

## 1. Estado ATUAL (snapshot de 13/12/2026, noite) — produção × candidatos

Esta seção descreve **somente o estado atual**. O estado anterior (manhã de 13/12), superado, está isolado em §1-B e não deve ser lido como atual.

| Item | Estado atual | Classe |
|---|---|---|
| `main` MNT | **`60b0109e47c8f86b31a7190254ab12bc0d2b8263`** em 14/12 (baseline aprovado pelo proprietário; inclui UPD centralizado no Consent V3). O SHA `7894a4e` citado adiante neste documento é o de 13/12 e vale como registro datado, não como estado corrente | MAIN_OBSERVED |
| Produção Vercel | deployment `dpl_4tQ9TKX2XTsHSb8MCjFMeC2yEGZe` READY no SHA `7894a4e`; rollback `dpl_19Z6jjZhb3NwSoqKHhm8jJGFUMRw`; CI pós-merge 5/5 (registro do ChatGPT, #706) | PROD_OBSERVED / USER_REPORTED (deploy/CI via #706) |
| Runtimes em produção | `runtime.js`, `runtime-resf-phone-v1.js`, `measurement-form.js`, `measurement-core.js`, `consent-v3.js` **byte-idênticos** ao `main` (curl, 13/12 noite); `readAck`/`ack_no_lead` e `regionalWhatsapp` presentes; número RJ ausente dos runtimes compartilhados; URLs versionadas referenciadas por home SP, /rio-de-janeiro/, Kronos e Nova Vivere servem o runtime novo | PROD_OBSERVED |
| #704 | **integrado e em produção**; fix `ea0d764` (CI 12/12), revisão independente aprovada (#704 comentário 7683495585). **Homologação comercial pós-deploy: pendente** (§6) | MAIN_OBSERVED / CI_OBSERVED |
| #707 (cobertura CRO, rascunho) | candidato **não integrado**; atualizado sobre `60b0109` em 14/12, head `612841e`, CI 9/9; regressão reexecutada sobre a main nova: `selectors` 33 PASS/1 known gap, `form-diagnostic` 29 PASS | CI_OBSERVED |
| #708 (DSG Itaim) | **incorporada à branch do #709**; não é mais candidata separada e não deve ser integrada em duplicidade | MAIN_OBSERVED (branch) |
| #709 (CAPIITOLO + #708, rascunho) | candidato **não integrado**; atualizado sobre `60b0109`, head `3ae28a8`, CI 10/10; `map-click` 54 PASS/0 gap/0 FAIL, `capiitolo-map` 22 PASS, UPD 41 PASS | CI_OBSERVED |
| #711 (atribuição CRM, rascunho) | candidato **não integrado**; head `b9c42e3`, CI 14/14; 51 PASS; persistência das 11 chaves pela Green **não comprovada** (gate operacional pós-deploy) | CI_OBSERVED |
| #712 (guarda de PII, rascunho) | candidato **não integrado**; head `10a5b09`, CI 2/2; autoteste 28 PASS; artefato sanitizado publicado também em falha | CI_OBSERVED |
| #705 (este documento, docs-only) | candidato não integrado; revisão documental preliminar pediu esta consolidação | CI_OBSERVED |
| JDP #28 (MoreJardimDasPerdizes, privado) | **integrado/publicado pelo Wagner** (13/12); JDP `main` `e7701d9620890a07f4216cadd619fbcc39d2e28d`; QA ponta a ponta de `contact_channel=form` pós-deploy no JDP: `NOT_VERIFIED` | USER_REPORTED (handoff #706) |
| GTM MNT `GTM-PGCR4R47` | **V21 LIVE** em 14/12 (baseline aprovado); V19 publicada 13/12 12:32 fica como registro datado | USER_REPORTED (checkpoint #706) |
| GTM JDP `GTM-PZF2JG2P` | **V9 Live**; rollback V8 | USER_REPORTED (handoff #706) |
| Paridade MNT V19 × JDP V9 | 8/8 eventos GA4, 90/90 mapeamentos equivalentes após normalizar namespaces; 24 DLV (equivalência de mapeamento ≠ equivalência semântica dos emissores) | EXPORT_OBSERVED (relato do ChatGPT; Claude não leu os JSON) |
| Dimensões personalizadas GA4 (escopo de evento) | **7/7 nas duas propriedades**: MNT `G-57M2XR0CY2`, JDP `G-1LRQ3740HB` (`placement`, `intent_type`, `contact_channel`, `project_name`, `offer_name`, `funnel_stage`, `component_type`) | SCREENSHOT_OBSERVED / USER_REPORTED |
| Explorações CRO-06 (MNT) | 6 explorações / 24 abas; 3 segmentos: todos os usuários; S01 (fontes de teste, regex `^(tagassistant\.google\.com / referral|localhost:8081 / referral|qa / test)$`); S02 (complemento) | USER_REPORTED (handoff #706) |
| **Dados efetivamente processados no GA4 (CRO-06.05, 13/12)** | **4 eventos `generate_lead` processados**, em leitura **agregada**. Isto **não** é conciliação individual com o CRM e **não** é prova de comportamento pós-#704 (os 4 cadastros são de antes do deploy das 21h23) | USER_REPORTED (registro do ChatGPT, #706) |
| **WhatsApp no recorte observado (10–13/12)** | 9 eventos / 3 usuários: 6 no S02 e 3 no S01; **zero em 13/12** neste recorte. Limitação: o S02 é só o complemento do regex de S01 e **não exclui todos os testes** (testes por outras fontes/URLs ficam no S02); logo, S02 ≠ "tráfego real" | USER_REPORTED (registro do ChatGPT, #706) |
| Capturas HAR pós-V19 (4 cenários, 13/12 19h24–19h40) | **4 `generate_lead` distintos, todos com HTTP 204** do endpoint do GA4 (home SP, Château Jardin, Kronos, home RJ), cada um com `form_start` e `submit_attempt`; **1 ACK histórico distinto** da Greenn observado em dois HARs do mesmo cadastro (não são dois registros). Leitura por HAR/Tag Assistant: transporte observado no navegador, **não** processamento no GA4 | HAR_OBSERVED (análise do ChatGPT, #706 comentário 7683732550) |
| Transporte/recebimento GA4 pós-#704 | **NOT_VERIFIED** (nenhum envio pós-deploy; homologação passiva pendente) | NOT_VERIFIED |

**Riscos residuais (vigentes):** (1) homologação comercial do ACK pós-deploy pendente; (2) causa de os HARs V18 não mostrarem `submit_attempt` em envios válidos segue `NOT_VERIFIED` (risco residual, GTM não reaberto); (3) Consent V3 recarrega a página ao revogar durante envio pendente, cancelando a continuação do fetch (igual à main anterior; `R.gap` no funil); (4) formato de **falha** da Greenn nunca observado; (5) botão "Receber localização exata" do DSG Itaim em produção segue inclicável até o #708 ser integrado; mapa estático duplicado do CAPIITOLO, mesma causa (HTML do Codex); (6) vídeo da home (`div[role=button]`) não medido; (7) 305 componentes `NOT_CLICKED` da auditoria #707 **sem veredito** (não são cobertura); (8) Firefox/WebKit não rodados localmente; (9) S01/S02 não separam todos os testes de tráfego legítimo.

**Google Ads (planejado, NÃO executado; frente do ChatGPT + Adspirer):** as conversões já existentes na conta SWL — MNT `generate_lead` (id `7784537645`) e JDP `generate_lead` (id `7941732881`) — estão `HIDDEN`. Meta registrada: tornar `generate_lead` a conversão-alvo **primária** do projeto **depois** da configuração validada (inicialmente secundária, uma por clique, janela 30 dias, atribuição baseada em dados; promoção a primária só após homologação) e WhatsApp como **secundária**; campanhas permanecem **pausadas**. A prévia de habilitação foi **bloqueada por alerta de live delivery**; **nenhuma escrita** foi feita. Nada aqui ativa campanha ou gasto.

> **Correção de 14/12/2026 — divergência ADS-03 reconciliada.** O parágrafo acima descreve o estado de 13/12 e
> ficou defasado. O recibo ADS-03 no [#706](https://github.com/wagnerjfjunior/MoreNumTegra/issues/706) registra
> que o owner autorizou e que `primary_for_goal=true` **foi executado** nos dois ids de conversão (MNT e JDP),
> com readback confirmando `primary=true`. O checkpoint do [#713](https://github.com/wagnerjfjunior/MoreNumTegra/pull/713)
> confirma o estado atual pela interface: somente duas conversões principais visíveis, as demais secundárias.
> Portanto: **classificação primária executada historicamente; importação e contagem operacionais seguem
> pendentes.** O texto original fica preservado acima como registro do que se sabia em 13/12, não como estado
> corrente. Nenhuma alteração foi feita por Claude em GA4 ou Google Ads.

Exports (apenas identificação, arquivos não anexados): MNT `GTM-PGCR4R47_v8.json` (versão interna 19) SHA256 `1ce12312…6648`; JDP V8 SHA256 `f670132f…92cf`; JDP V9 SHA256 `d2b2b4ca…5ce`. Equivalência de **mapeamentos** não é equivalência **semântica** dos emissores.

### Histórico de versões do GTM MNT
| Versão | Data | Mudança | Classe |
|---|---|---|---|
| V16 | 12/12/2026 | base Consent V3 | MAIN_OBSERVED (`handoffs/CURRENT.md`) |
| V17 | 13/12/2026 ~10:02 | tag 51 (`generate_lead`): + `contact_channel` | SCREENSHOT_OBSERVED por Claude + USER_REPORTED |
| V18 | 13/12/2026 ~10:18 | tag 50 (`mnt_form_submit_attempt`): + `contact_channel` | SCREENSHOT_OBSERVED por Claude + USER_REPORTED |
| V19 | 13/12/2026 12:32 | `mnt_form_start`: + `contact_channel` | SCREENSHOT_OBSERVED (ChatGPT) |

Rollback: versão imediatamente anterior no painel (V19→V18→V17→V16). JDP: V9→V8. Antes de editar o GTM de novo: "Update Workspace". Tag 49: `NOT_VERIFIED`. Publicação de GTM é sempre do Wagner.

## 1-B. Estado HISTÓRICO (manhã de 13/12/2026) — superado, mantido só para rastreabilidade

Não use estas linhas como estado atual. Foram o estado do `main` `8d803f1` antes da integração do #704.
- `main` `8d803f1` (#703); produção no mesmo SHA; `runtime.js` com `if (!response.ok) throw` (qualquer 2xx virava "lead"; sem `readAck`); #704 era **candidato** (head `6e22174`).
- GTM JDP V9 só **exportada** (depois publicada); dimensões GA4 e explorações ainda sem estado confirmado; QA-01 aberto (só SP verificado depois).
- `mnt_form_submit_attempt` descrito como "só por clique" — **corrigido**: FD-02 (#707) mostra 1 attempt por clique **e** por Enter (implicit submission) no dataLayer; a ausência de hits em envios válidos nos HARs V18 segue sem causa provada.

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
| `mnt_form_submit_attempt` | tentativa de envio **antes da validação**, por clique no botão de envio (`[data-moretegra-form-submit]`) **e** por Enter (FD-02, #707); decisão G2 = opção A (não equivale a POST/lead) | measurement-form (#700, Codex) |
| `mnt_lead_success` → GA4 `generate_lead` | só em `/obrigado/` com marcador `mnt.lead.pending.v2` (uso único, TTL 10 min) | thank-you-measurement (#702) |
| `mnt_lead_unconfirmed` | ACK inválido (#704, em produção); sem tag GTM | runtime |

`page_view` é nome de **destino GA4**; o evento de origem é `mnt_page_view`. **Nomenclatura:** o evento de destino no GA4 é `generate_lead` (não "gerar_lead"); o evento de origem no dataLayer é `mnt_lead_success`. `contact_channel:"form"` é emitido em início/tentativa por #700 e no sucesso por #702.

## 5. Dimensões e parâmetros GA4

**Sete** dimensões de escopo de evento: seis P0 cadastradas em 09/12/2026 (`placement`, `intent_type`, `contact_channel`, `project_name`, `offer_name`, `funnel_stage`; ver `RESF_GA4_P0_DIMENSIONS.json`) + `component_type` (10/12/2026, para `mnt_section_click`). Parâmetros como `section_target` e `selected_area_m2` **não** são essas dimensões. `reason` (do candidato) não é dimensão. Valor "não se aplica": `not_applicable`.

## 6. Green: ACK (produção desde #704) e histórico

- **Histórico (antes do #704, superado):** qualquer HTTP 2xx (`response.ok`) gravava o marcador e redirecionava para `/obrigado/`. Compatibilidade com o marcador V1 (`mnt.lead.pending.v1`) mantida.
- **#704 (em produção desde 13/12/2026):** só confirma com o ACK completo observado em HAR real (4 respostas: Form46, Form47 ×2, Form48 — mesmo formato): HTTP 200, `lead.id` inteiro seguro > 0, `register_form` igual ao form enviado, `status:"active"`, `origin:"Cadastro formulario"`, eco de nome/e-mail/telefone. Sem ACK válido: sem redirect, sem "Solicitação recebida", sem marcador/`generate_lead`, dados mantidos, sem reenvio, WhatsApp sem PII, evento `mnt_lead_unconfirmed` (enum fechado, sem PII). Formato de **falha** da Green: `NOT_VERIFIED` (nunca observado).
- **Rollback do #704:** `git revert` do commit do #704 no `main` (`7894a4e`) ou promover o deployment de rollback `dpl_19Z6jjZhb3NwSoqKHhm8jJGFUMRw`; ordem do Wagner necessária.
- **Homologação comercial pós-deploy: PENDENTE (reconciliação passiva do próximo lead legítimo).** O ACK real da Greenn (Form46, status active, origem "Cadastro formulario", correspondência integral de nome/e-mail/telefone; identificadores do CRM **não** são publicados aqui) foi observado em HAR de 19h24–19h40, **antes** do deploy das 21h23 (análise do ChatGPT, #706 comentário 7683732550): valida o contrato com a lógica do `readAck()` por comparação, **não** a execução do novo runtime. Wagner decidiu não repetir cadastros manuais.
- **Lacuna conhecida do #704 (igual à main anterior):** Consent V3 recarrega a página ao revogar durante um envio pendente, cancelando a continuação do fetch; documentada como `R.gap` em `qa/cro/fasttrack/funnel.mjs`. Consent V3 não foi alterado.
- **Referência Form48 (JDP):** ACK documentado e validado no repositório privado do JDP — issue #5, comentários `7653197429` (HAR pós-publicação: HTTP 200, `lead.id` positivo, `register_form` 48, status/origin, identidade normalizada) e `7653273117` (CRM e GA4 realtime PASS); implementação em `src/runtime/lead-form48-adapter.js:51-64`. Usado como **referência**, não como prova para 46/47: o contrato de 46/47 foi verificado separadamente nos HARs.

## 7. Lacunas conhecidas

- **`mnt_form_submit_attempt` é tentativa, não submissão válida** (G2 opção A): conta tentativas que a validação bloqueia (YPY: 4 attempts, 1 POST). **Dispara por clique e por Enter** (FD-02 do #707 e FT-23.h: exatamente 1 no dataLayer em ambos); a hipótese anterior de que Enter não dispara está **refutada**.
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
| QA-01 | `contact_channel` ausente no `mnt_form_start` | **fechado no escopo testado** (V19; HAR_OBSERVED em SP home, SP+projeto, Form47 projeto e Form47 home); causa na V18 era o mapeamento da tag 49; demais projetos/JDP não repetidos |
| QA-02 | landing page "(not set)" | aberto |
| QA-03 | ACK/CRM (confirmação do cadastro) | #704 em produção; homologação comercial pendente (reconciliação passiva do próximo lead legítimo) |
| QA-04 | agregação dos relatórios | aberto |
| QA-05 | repetição de eventos | aberto; harness não observa duplicação (FD-04 e funil) |
| QA-06 | resíduo técnico | aberto |
| QA-07 | cobertura universal de eventos de intenção | em andamento no #707 (ver §15) |
| QA-08 | `project_name` ausente em attempt/contrato | **não reproduzido pós-V19** nos mesmos 4 cenários (**não** é encerramento universal); causa histórica = mapeamento antigo da tag 50 (§7); contrato mantém `not_applicable` |
Fonte: handoff #706 (comentário `7680628933`); estados acima são os do handoff, não verificados novamente nos painéis do GA4.

## 14. Produção × candidatos (resumo)
**Produção:** `main` `7894a4e` (inclui #704), GTM MNT V19, GTM JDP V9, JDP `main` `e7701d9`. **Candidatos (nada integrado):** #705 (este documento), #707 (cobertura CRO), #708 (DSG Itaim, mapa). Os heads vigentes constam nos próprios PRs (qualquer novo commit invalida a revisão anterior). Qualquer item dos candidatos só vale em produção após merge/deploy ordenados pelo Wagner.

## 15. Cobertura CRO (#707)
Matriz: `docs/cro/CRO_COVERAGE_MATRIX_2026-12-13.md`; diagnóstico dos formulários e avaliação do G2: `docs/cro/FORM_EVENT_DIAGNOSIS_2026-12-13.md`. Gates do #707: `selectors.mjs`, `funnel.mjs`, `form-diagnostic.mjs` e validadores globais de mensuração. A integração local combinada #704+#707 (sem merge remoto) está registrada nos comentários do #706/#707.

## 16. Evidência, limitações e rollback
- Classes de evidência preservadas por linha; nada neste documento promove `NOT_VERIFIED` a fato.
- Limitações: HARs e containers do GTM **não** são versionados (contêm dados de navegação); transporte GA4, DebugView e dados processados não foram verificados por IA.
- Rollback: GTM MNT V19→V18; GTM JDP V9→V8; runtime por promoção do deployment de rollback ou `git revert` do commit do #704 (`7894a4e`). Este documento é só informativo e não requer rollback.
- Gates não concedidos: PAID_READY/RESF, merge/deploy/publicação GTM, alteração administrativa GA4, CRM, Supabase, FECH.AI, campanhas e gasto.

## Histórico deste documento
- 13/12/2026 (manhã): estado inicial (V19/V9 exportada, #704 candidato).
- 13/12/2026 (18h+): incorporado o handoff #706 — JDP #28 integrado, JDP V9 Live, 7/7 dimensões nas duas propriedades, CRO-06 (6 explorações/24 abas/3 segmentos), backlog QA-01..08, diagnóstico QA-01/QA-08 e nomenclatura `generate_lead`. As linhas anteriores foram corrigidas no lugar, não apagadas do histórico do git.
- 13/12/2026 (noite): consolidação com o estado efetivamente publicado — #704 integrado (`7894a4e`) e em produção, runtimes verificados por curl, homologação do ACK pendente (passiva), #707 atualizada sobre a nova main, #708 aberto (DSG Itaim). Google Ads/ADS-02 fora do escopo do Claude (ChatGPT + Adspirer). Nada neste registro autoriza merge, deploy, campanha ou gasto.
- 13/12/2026 (revisão documental): reestruturado após a revisão independente — estado atual (§1) separado do histórico superado (§1-B); Enter corrigido (FD-02); QA-01 "fechado no escopo testado" e QA-08 "não reproduzido" (não universal); 4 HARs com 4 `generate_lead` HTTP 204 e 1 ACK histórico distinto; GA4 CRO-06.05 (4 `generate_lead` agregados) e WhatsApp S01/S02 com limitações; identificadores de CRM removidos (nenhum ID de lead é publicado); Google Ads planejado registrado como não executado.
