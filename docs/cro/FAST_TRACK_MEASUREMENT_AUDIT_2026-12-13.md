# CRO Fast Track — auditoria de measurement e QA (MNT)
Data: 2026-12-13. Base: `main` 037094c3f402609c1f48352b91267576e4bac1a0 (PR #699). Escopo: somente leitura do runtime + harness de QA novo. **Nenhum arquivo de runtime, HTML, CSS, SEO, mobile MNT ou JDP foi alterado.** Nenhum lead real, serviço externo, tag, GTM, GA4 ou CRM foi tocado.

## 1. Método e limites
- Harness `qa/cro/fasttrack/` roda os arquivos reais da working tree sob `www.moretegra.com.br` em Chromium (Playwright). O endpoint Green (`back.gdigital.com.br/form/register`) é **mockado** (ok, HTTP 500, abort, atraso, corpo de falha); GTM/Clarity respondem script vazio; wa.me é suprimido; qualquer POST a host desconhecido falha o teste (`hermetic`). Dados sintéticos `@example.invalid`.
- Validação do harness por mutação: 5 regressões injetadas (remover guarda de envio em curso; marcador não consumível; marcador gravado antes de `response.ok`; emissão ignorando consentimento; e-mail vazando em evento de formulário) — as 5 foram detectadas e a working tree restaurada.
- Resultado em `main` 037094c: **140 PASS, 9 KNOWN_GAP, 0 FAIL** (`node qa/cro/fasttrack/funnel.mjs`; `--strict` converte lacunas em falha).
- NÃO verificado: transporte real GA4/Clarity, recebimento no CRM Green, GTM **live V16** (conector GTM do Adspirer não está conectado; o único export versionado é o workspace14 de 10/11/2026, histórico), cache HTTP de produção, comportamento em dispositivo real, resposta real da Green (S04-B aberto).

## 2. Cinco estados distintos (contrato `docs/cro/MNT_FUNNEL_EVENT_CONTRACT_V1.json`)
| Estado | Evento | Prova no teste |
|---|---|---|
| Visitante | `mnt_page_view` (discovery) | FT-01: exatamente 1, nada mais, nada ao CRM |
| Interesse por empreendimento | `mnt_intent` `project_interest` (cartão) | FT-02, FT-20: não é lead; contexto projeto/oferta continua até o lead |
| Clique WhatsApp | `mnt_intent` `whatsapp_contact`, `contact_channel=whatsapp` | FT-03: não é lead, nada ao CRM |
| Tentativa Form46/47 | `mnt_form_start`, `mnt_form_submit_attempt` | FT-04/10/11: nunca viram lead |
| Sucesso confirmado | `mnt_lead_success` só em `/obrigado/` | FT-05..07: 1 por envio aceito; refresh/voltar/acesso direto/marcador expirado/futuro/inválido = 0 |

## 3. O que está correto (comprovado, não presumido)
1. Falha HTTP 500, rede abortada e timeout de 15 s: sem marcador, sem redirect, erro visível, botão reabilitado, dados digitados preservados; abrir `/obrigado/` à mão não cria lead (FT-08/09/23).
2. Retry (500→ok): 2 POSTs, 1 lead (FT-10). Duplo clique, 3 `requestSubmit` no mesmo tick e Enter duplo: 1 POST, 1 lead (FT-11/12).
3. Recusa de consentimento: zero `mnt_*`, zero requisição a fornecedores, `ga-disable` ativo, o lead ainda chega ao CRM (mock), marcador consumido sem emitir; concessão tardia em `/obrigado/` não faz backfill (FT-13). Sem escolha: banner e zero eventos. Só marketing: zero eventos. Só analytics: GTM + Clarity parcial.
4. Revogação (inclusive em segunda aba): zero eventos novos, GA4 desabilitado, cookies `_ga*`/`_clck` removidos, nenhuma requisição nova a fornecedor, reconceder não preenche retroativamente (FT-14/15).
5. PII: nenhuma chave proibida, valor sintético, e-mail/telefone ou `l_`/`p_id` em qualquer item do dataLayer nem em URLs de terceiros (FT-19). URL de agradecimento limpa (FT-05.e).
6. Deduplicação: `mnt_event_id` único em todos os eventos de negócio (FT-18); `form_start` 1 por formulário; Rio usa form 47 de ponta a ponta (FT-16).
7. Greenn preservada: payload e endpoint inalterados; o harness só observa.

## 4. Lacunas encontradas (cada uma reproduzida; ordem de prioridade)
| ID | Lacuna | Evidência | Arquivo/linha | Onde corrigir |
|---|---|---|---|---|
| G1 | **S04-B**: qualquer HTTP 2xx vira "sucesso confirmado"; corpo de falha com status 200 também (FT-22). Contrato real da Green desconhecido — não inventar. | `runtime-resf-phone-v1.js:629-630` | engine do formulário; exige evidência da resposta real |
| G2 | `mnt_form_submit_attempt` dispara por clique, mesmo quando a validação bloqueia o envio, e a cada retry (FT-04.c, FT-10.d). Funil "tentativa" superconta; não é erro de lead. | `measurement-form.js` (linha única; **PR #700 do Codex a altera**) | coordenar com #700 |
| G3 | `contact_channel` ausente em `form_start`, `form_submit_attempt` e `lead_success`; relatórios por canal (P0) não incluem formulário. | FT-17 | `measurement-form.js`, `thank-you-measurement.js` |
| G4 | `mnt_lead_success` sem projeto/oferta quando o formulário é enviado sem empreendimento: omite as chaves em vez de `not_applicable` (T12 pede explícito). Com empreendimento selecionado, a continuidade funciona (FT-20/21). | `thank-you-measurement.js:75-80`, `runtime-resf-phone-v1.js:122-130` | thank-you |
| G5 | No export histórico (workspace14, 10/11), a tag 50 (`mnt_form_submit_attempt`) não mapeia `project_name`/`offer_name`, que o runtime envia: perdidos no GA4. **Live V16 não verificado.** | FT-24 | GTM — somente o Wagner publica |
| G6 | Marcador V1 legado ainda aceito (`mnt.lead.pending.v1`); qualquer script na sessão pode forjar sucesso no cliente. Inerente à prova client-side; mitigação real é confirmação no servidor (fora do escopo). | `thank-you-measurement.js:64-73` | inventário antes de remover |
| G7 | O mapa do Google (GET de `maps.google.com`) carrega na página do projeto independentemente do consentimento — decisão do Wagner (05/12) é manter; registrado, não reaberto. | FT-03 (ledger) | — |

## 5. Decisão sobre runtime
Não alterei runtime nesta PR: (a) `measurement-form.js` está em revisão no #700 (Codex) e é uma linha única — qualquer edição conflita; (b) G3/G4 só têm efeito no GA4 depois que a tag 51/49/50 mapear as chaves (Wagner/GTM) — o export histórico mostra que a tag 51 não mapeia `contact_channel`; (c) G1 depende de evidência da Green. O patch aditivo mínimo para G3/G4 (em `thank-you-measurement.js`: `contact_channel` e `not_applicable` para projeto/oferta) **não foi criado nesta entrega**: fica como próxima ação segura, em PR própria, após decisão sobre o mapeamento da tag 51 no GTM (somente Wagner publica) e sem tocar `measurement-form.js` enquanto o #700 estiver aberto.

## 6. Rollback
Esta PR só adiciona `qa/cro/fasttrack/**`, `docs/cro/MNT_FUNNEL_EVENT_CONTRACT_V1.json`, este documento e um workflow de CI. Reverter a PR remove tudo sem efeito em produção (docs e QA ignoram o build, ADR-004).

## Atualização G1 (13/12/2026, PR #704 — ACK semântico)

Evidência: 4 respostas reais da Green (HARs do Wagner; Form46, Form47 e Form48) com o **mesmo** ACK: HTTP 200, `lead.id` inteiro, `lead.register_form` igual ao `form_id` enviado, `lead.status:"active"`, `lead.origin:"Cadastro formulario"` e eco de nome/e-mail/telefone (+E.164). Formato de **falha**: nunca observado.
Regra (`runtime.js` e `runtime-resf-phone-v1.js`, Form46/47): só esse conjunto confirma. Qualquer outra coisa (inclusive 200 sem `lead.id`, `id` não inteiro, 201, corpo ilegível, divergência de form/identidade) é "não confirmado": sem redirect, sem "Solicitação recebida", sem marcador/`generate_lead`, dados mantidos, formulário travado no documento (sem reenvio automático), link de WhatsApp sem PII e evento `mnt_lead_unconfirmed` com `mnt_event_id`, contexto comum e `reason` de enum fechado. Contrato em `MNT_FUNNEL_EVENT_CONTRACT_V1.json` (`green_ack`, `diagnostic_events`). Harness: FT-22 virou matriz de 24 casos negativos × (SP/Form46 em phone-v1, RJ/Form47 em runtime.js) + positivos; mutação (afrouxar o ACK) quebra os casos.
Limitações: (a) status/origin estritos podem classificar como "não confirmado" um lead que a Green aceitou com outro status (subcontagem, nunca superconta); (b) timeout/rede continuam permitindo novo envio manual (risco de duplicidade preexistente, fora deste PR); (c) não há tag/gatilho GTM para `mnt_lead_unconfirmed`.
