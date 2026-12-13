# Diagnóstico dos eventos de formulário (QA-01, QA-08, transporte do `mnt_form_submit_attempt`) e avaliação da decisão G2 — 2026-12-13

Base: `main` `8d803f1`. Branch/PR: #707. Nada aqui envia lead real, conversão sintética ou hit ao GA4/GTM de produção: os testes são herméticos (Green mockado, hits do GA4 interceptados localmente e respondidos com 204).
Classes de evidência: `REPRODUCED` (harness local), `HAR_OBSERVED` (HAR do Wagner de 13/12, lido localmente; HAR e container **não** são versionados), `EXPORT_OBSERVED` (export histórico no repositório), `CODE_OBSERVED`, `NOT_VERIFIED`.

## 1. Camadas distintas (não confundir)
| Camada | O que prova |
|---|---|
| dataLayer | o runtime empurrou o evento com os parâmetros |
| Mapeamento GTM | a tag GA4 copia o parâmetro do dataLayer para o hit |
| Transporte | o hit saiu do navegador (agrupamento, descarregamento da página) |
| Recebimento GA4 | o GA4 aceitou e atribuiu o hit (DebugView/BigQuery) |
| Processamento/relatório | o dado aparece nos relatórios (latência, "not set") |
Os testes deste PR cobrem apenas a camada 1 (e uma réplica local da camada 3). As camadas 4 e 5 seguem `NOT_VERIFIED`.

## 2. QA-01 — `contact_channel` ausente em `mnt_form_start` (0/3 em 13/12)
- `CODE_OBSERVED`/`REPRODUCED`: no `main`, `measurement-form.js` (#700) inclui `contact_channel:"form"` em **todo** evento que emite; `form-diagnostic.mjs` FD-01 confirma `contact_channel=form` em `mnt_form_start` e `mnt_form_submit_attempt` nos cinco contextos testados (home SP/Form46, Rio/Form47, Nova Vivere/46, Kronos/47, Ampère/46).
- `HAR_OBSERVED`: o `gtm.js` servido nos HARs de 13/12 (13:21–13:34 UTC) é o container **versão 18**. Nele a tag GA4 do `mnt_form_start` (tag 49) mapeia 12 parâmetros e **não** inclui `contact_channel`; a tag do `mnt_form_submit_attempt` (tag 50) e a do `generate_lead` (tag 51) incluem. Os três hits `mnt_form_start` dos HARs não trazem `ep.contact_channel`; os hits de attempt e `generate_lead` trazem. Em um dos HARs o `measurement-form.js` servido já era a versão com `contact_channel` (1838 bytes) e o hit do início ainda saiu sem o parâmetro.
- Conclusão: a ausência observada é do **mapeamento GTM da V18**, não do dataLayer. A V19 (publicada 13/12 12:32) adiciona `contact_channel` à tag de início. **`HAR_OBSERVED` pós-V19 (HAR do Wagner, 13/12 22:24–22:26 UTC, `gtm.js` versão 19, home SP/Form46, sessão com Tag Assistant):** o hit `mnt_form_start` saiu com `ep.contact_channel=form`, `ep.project_name=not_applicable`, `ep.offer_name=not_applicable`, `ep.form_provider=green`, `ep.placement=form_46` (HTTP 204). QA-01 **fechado** nos 4 cenários testados pós-V19 (home SP, SP com Château Jardin, Kronos/Form47, home do Rio/Form47; ver §4 para os HARs seguintes): o `mnt_form_start` sempre saiu com `ep.contact_channel=form`. Demais projetos e JDP não foram repetidos. Dados anteriores à V19 não terão o parâmetro e não são recuperáveis.

## 3. QA-08 — `project_name` ausente em parte dos `mnt_form_submit_attempt`
- `REPRODUCED`: no dataLayer o attempt **sempre** leva `project_name` e `offer_name` (nome do empreendimento quando a página/seleção o define; `not_applicable` na home e na Rio sem seleção). Nunca ausente.
- `EXPORT_OBSERVED`: o export histórico `GTM-PGCR4R47_workspace14_export_2026-11-10.json` mostra a tag 50 com 10 parâmetros, **sem** `project_name`, `offer_name` nem `contact_channel`. `HAR_OBSERVED`: a V18 live traz a tag 50 com os três.
- Conclusão: attempts anteriores ao mapeamento completo da tag 50 não podem ter `project_name` no GA4, mesmo com o dataLayer correto. A data exata em que a tag 50 ganhou `project_name` **não** está provada (`NOT_VERIFIED`); a V18 live em 13/12 já o tinha (hits do HAR do YPY trazem `ep.project_name` e `ep.offer_name`). **Pós-V19, QA-08 não se reproduz** nos 4 cenários: attempts e `generate_lead` saíram com `project_name=offer_name=` nome do empreendimento (Château Jardin, Kronos by Tegra) ou `not_applicable` (home SP e home do Rio).
- Observação: "(not set)" no GA4 ≠ `not_applicable` (valor explícito): attempts em home/Rio sem seleção devem aparecer como `not_applicable`, não "not set".

## 4. Ausência de `mnt_form_submit_attempt` nos HARs das homes SP/RJ
`HAR_OBSERVED` (hits `mnt_form_*`/`generate_lead` por HAR):
- Home SP e RJ/Kronos: `mnt_form_start` → POST Green 200 → `generate_lead`; **nenhum** attempt.
- YPY (Form46): `mnt_form_start`; attempts em ~:10, :19 e :37 (dois no mesmo hit); POST 200; `generate_lead`; **nenhum** attempt para o clique que enviou com sucesso.
Padrão (n pequeno, 3 envios válidos × 4 cliques inválidos): **todo clique válido (que navegou para `/obrigado/`) ficou sem attempt; todo clique que não navegou teve o attempt entregue**. É um padrão, não uma prova.

O que o harness estabelece:
- `REPRODUCED` (dataLayer): clique e Enter em SP e RJ emitem exatamente 1 attempt (FD-02); inválidos emitem 1 attempt sem POST (FD-03); consentimento negado/revogado não emite (FD-05).
- `REPRODUCED` (réplica local do container V18 capturado, hits interceptados, `ga4-transport-replay.mjs`): a tag 50 dispara em qualquer `mnt_form_submit_attempt` (regra: host + nome do evento, sem filtro de form/consentimento além de `analytics_storage`). O GA4 do container **agrupa** hits: um clique inválido só gera o hit ~5 s depois (5028 ms medidos); em um clique válido o hit (junto com o `mnt_form_start` pendente) só sai **no momento da navegação** (342 ms com ACK de 300 ms; 1256 ms com ACK de 1200 ms). Ou seja, o attempt de um envio válido depende do envio forçado no descarregamento da página.
- Não reproduzido: a perda desse envio. Em Chromium headless a réplica **entregou** o hit no descarregamento nos quatro casos válidos. Logo a perda observada nos HARs reais não é explicada pelo código nem pelo container; permanece `NOT_VERIFIED`.
**Contra-evidência pós-V19 (mesmo HAR, 13/12 22:26 UTC):** em um envio **válido** da home SP o hit `mnt_form_submit_attempt` (com `contact_channel=form`) saiu **13 ms antes** do POST à Green (22:26:14.397 × 22:26:14.410), seguido de `generate_lead` na página de obrigado (22:26:17.141). Nessa sessão o GTM estava em modo de depuração (`gtm_debug`, Tag Assistant), o que pode alterar o momento do envio dos hits; **não** se pode concluir que o problema dos HARs anteriores (V18, sem Tag Assistant) esteja resolvido. **Segundo HAR pós-V19 (mesma sessão, home SP com seleção de empreendimento, Château Jardin, ~22:29–22:30 UTC):** `mnt_intent` `project_interest` (card) → `mnt_intent` `request_project_conditions` → `mnt_form_start` → `mnt_form_submit_attempt` → `generate_lead`, todos com `ep.project_name=ep.offer_name=Château Jardin`, `ep.contact_channel=form`, `ep.placement=form_46` e HTTP 204; o attempt saiu ~1 s antes da navegação para `/obrigado/`. Observação: nesse envio o HAR **não registra** o POST à Green (só o do primeiro envio, 22:26:14), embora tenha havido redirecionamento e `generate_lead`; causa da omissão no HAR: `NOT_VERIFIED`. **Terceiro e quarto HARs pós-V19, sem Tag Assistant (13/12 ~22:36–22:40 UTC, `gtm.js` v19, todos HTTP 204):** (a) página de projeto Kronos by Tegra (Form47): `mnt_intent` `request_project_conditions` (placement `hero`) → `mnt_form_start` → `mnt_form_submit_attempt` → `generate_lead`, todos com `project_name=offer_name=Kronos by Tegra`, `contact_channel=form`, `placement=form_47` (attempt ~1 s antes da navegação); (b) home do Rio (`/rio-de-janeiro/`, Form47, sem projeto): `mnt_form_start` → `mnt_form_submit_attempt` (22:40:01.030) → `generate_lead` (22:40:01.981), todos com `project_name=offer_name=not_applicable`, `contact_channel=form`. Em ambos o attempt de **envio válido** foi entregue antes da navegação. Total pós-V19: 4 envios válidos observados (SP home, SP+Château, Kronos, Rio home), 4 attempts entregues; sem Tag Assistant: 2 (Kronos e Rio home). Esses HARs não registram o POST à Green (3 de 4 envios), mesmo com redirecionamento e `generate_lead`; causa da omissão no HAR: `NOT_VERIFIED`. A ausência anterior segue sem causa provada; recomenda-se repetir sem Tag Assistant com Preserve log.
Hipótese de trabalho (não afirmada como causa): o hit do attempt de um envio válido fica pendente no lote e depende do flush no descarregamento; em navegador real ele pode não sair. O mesmo padrão aparece no recibo JDP (Form48) citado nas issues; é a mesma estrutura de GA4.

## 5. G2 — avaliação técnica da proposta do ChatGPT
Proposta: manter `mnt_form_submit_attempt` como **tentativa de envio anterior à validação** (clique/Enter), sem equipará-la a POST nem a lead.
- Compatibilidade com o código: `CODE_OBSERVED` — o listener de clique já existia antes do #700 e o #700 só acrescentou `contact_channel`; o JDP (Form48) também emite antes de validar. A proposta **preserva** a semântica histórica; nenhuma mudança de código ou evento é necessária.
- Impactos de manter:
  1. attempt ≥ POST ≥ lead por construção, mas **não** é uma etapa de funil confiável: conta cliques inválidos (FD-03) e, no GA4, os attempts de envios **válidos** são justamente os que parecem sofrer o problema de transporte do §4. O viés é invertido (sobrevivem os inválidos).
  2. Não é possível medir taxa de erro de validação nem "envios efetivos" pelo attempt.
  3. Duplo clique válido gera 1 attempt no harness (FD-04), 1 POST e 1 lead: não duplica lead.
- Alternativas (todas exigem aprovação do Wagner; nenhuma foi implementada):
  - A. Manter como está e documentar a limitação (recomendada como decisão de semântica). Usar `mnt_form_start` → `generate_lead` como extremos confiáveis e o attempt apenas como diagnóstico.
  - B. Novo parâmetro (ex.: resultado da validação) no attempt: precisa de novo parâmetro, mapeamento GTM e dimensão GA4.
  - C. Novo evento no início do POST (ex.: envio iniciado): resolve "envio efetivo", mas nasce com o mesmo risco de transporte e exige tag GTM/dimensões.
  - D. Mover o attempt para depois da validação: altera a semântica histórica e quebra a série.
  - E. Endurecer o transporte (configuração da tag GA4 no GTM ou atraso controlado do redirecionamento): não autorizado nesta frente (`não atrasar redirect/introduzir retry sem prova e aprovação`); só deve ser considerado após o §6 provar a causa.
- Compatibilidade histórica: attempts anteriores ao mapeamento completo da tag 50 não têm `project_name`/`offer_name`/`contact_channel` no GA4 (§3); qualquer série deve ser lida por janela de versão do GTM (V16–V19).
- **Decisão do Wagner (13/12/2026 19:45, registrada):** **opção A aprovada**, preservando a semântica atual do `mnt_form_submit_attempt` (tentativa de envio antes da validação, não equivale a POST nem a lead). Alternativas **B, C, D e E não serão implementadas neste momento**. A investigação histórica da V18 (ausência de attempts de envios válidos) fica como **risco residual** sem reabrir o GTM; não serão pedidos novos testes de lead repetindo os quatro cenários pós-V19. QA-01 encerrado no escopo testado; QA-08 registrado como não reproduzido pós-V19.

## 6. Procedimento mínimo de homologação (para ChatGPT/Wagner, sem lead real e sem tocar a produção de dados)
Pré-requisito: container **V19** Live (ou o preview do workspace) e `main` com o `measurement-form.js` atual.
1. Abrir DevTools → Network com **Preserve log** e **Disable cache** ligados; filtro `collect`. Abrir o GTM Preview/Tag Assistant (modo de depuração, não conta como produção de dados).
2. Home SP: focar o campo nome (aguardar ~6 s) → clique **inválido** (campos vazios) → aguardar ~6 s → anotar os hits (`en=mnt_form_start`, `en=mnt_form_submit_attempt`) e os `ep.contact_channel`/`ep.project_name`/`ep.offer_name`. Critério: `mnt_form_start` com `ep.contact_channel=form` (fecha QA-01) e attempt entregue.
3. Repetir na Rio (Form47) e em uma página de empreendimento.
4. Para o clique **válido**, usar apenas um cadastro de teste já descartável autorizado pelo Wagner; registrar se o hit do attempt aparece (a) no Network antes de `/obrigado/`, (b) como cancelado/ausente, ou (c) apenas no DebugView. Repetir com e sem **Preserve log**. Se (a) → o HAR anterior perdia o hit; se (b)/(c) → causa de transporte confirmada e a opção E do §5 pode ser avaliada.
5. Comparar GA4 DebugView × Network para o mesmo `mnt_event_id` (não copiar PII).
Resultado esperado a registrar: tabela hit × camada (dataLayer, tag disparada no Preview, requisição de rede, DebugView).

## 7. Testes e artefatos neste PR
- `qa/cro/fasttrack/form-diagnostic.mjs`: 27 verificações (FD-01 a FD-06) — payload por form/contexto, clique × Enter, 4 tipos de entrada inválida, duplo clique, consentimento concedido/negado/revogado, ausência de PII, `mnt_event_id` único. Roda no CI.
- `qa/cro/fasttrack/ga4-transport-replay.mjs`: réplica opcional (não roda no CI; exige `GTM_REPLAY_FILE` com o `gtm.js` salvo localmente; o container não é versionado).
- ACK válido/inválido: `FT-22` (#704) e `FD-07` deste PR. `FD-07` só roda quando o mock `green-ack.mjs` do #704 existe na árvore (na árvore do #707 isolado imprime SKIP). Na integração local combinada #704 (`6e22174`) + #707: ACK válido → 1 POST, `mnt_lead_success` na página de obrigado; ACK inválido (`{"mock":true}`) → 1 POST, 1 attempt, sem redirect e sem `mnt_lead_success`.
