# Form 46 · motor de atribuição de sessão (P0, issue #733)

Estado: `CANDIDATO / PR DRAFT`. Não está em produção. Ready, merge e deploy exigem ordem separada do Wagner.

- Tarefa: P0 — Attribution Engine · autoridade: Wagner, [issue #733](https://github.com/wagnerjfjunior/MoreNumTegra/issues/733)
- Base: main `e99d36d803dee19e23a11c92cec63541b5074469` (#732) · commit do runtime: `2f0f76655946d0fc58d67199c21546fe6a8142af`
- Substitui como candidata a [#711](https://github.com/wagnerjfjunior/MoreNumTegra/pull/711), que segue aberta e intocada. Fechar é decisão do Wagner.

## O que muda

Antes, o Form 46 lia a origem só da página onde o formulário era enviado. Quem entrava pela home vindo de um anúncio e
convertia em outra página perdia a origem. Agora a chegada é guardada na sessão da aba, com consentimento, e acompanha a visita.

| Conceito | Regra |
|---|---|
| Toque | Uma chegada inteira ao site. Campos de chegadas diferentes nunca se combinam |
| Primeiro toque | Fixo enquanto a janela estiver aberta |
| Último toque | Qualquer nova chegada, inclusive direta |
| Último não direto | Muda com referência externa ou qualquer sinal de campanha na URL, mesmo parcial, inválido ou não autorizado |
| Navegação interna | Não é toque, mesmo com UTM na URL |
| Recarregar, voltar ou restaurar do cache | Não cria toque nem reabre campanha antiga. Só a recarga da própria página do último toque pode completar categoria aceita depois |
| Janela | 24 h fixas a partir do primeiro toque; não renova |
| Onde fica | `sessionStorage["mnt.attribution.session.v1"]` |
| Consentimento | A URL só é lida depois do aceite. Análise e publicidade são guardadas e apagadas separadamente |
| Aceite tardio | Completa o toque se ocorrer na página de chegada. Em página posterior, a origem fica desconhecida |
| Revogação | Apaga na hora e deixa trava sem identificadores; reconceder não restaura naquela aba. Escolha regravada em página sem o runtime também aciona a trava, na dúvida |
| Falha de storage | O cadastro segue; vale apenas a chegada da página atual |

**Envio ao CRM.** A Greenn tem um só conjunto comprovado de campos de origem. Ele recebe, inteiro, o último toque não direto
(ou o direto, se for o único). Primeiro e último toques ficam na sessão e **não são enviados**: exigiriam chaves novas, ainda
não validadas no catálogo. O modelo de envio é uma escolha desta PR e está isolado em `acquisitionForCrm()`.

**Preservado.** ACK estrito, UUID, `mnt.lead.pending.v2`, `/obrigado/`, UPD, CAPI/gateway, modal WhatsApp e payload do Form 47.
O registro da chegada roda em toda página com o runtime, inclusive as do Rio, para que uma chegada pelo Rio não herde campanha
antiga de SP. O envio é exclusivo do Form 46.

## Inventário dos 33 campos

Persistência das 33 chaves na Greenn: observada no QA 3059, conforme sfjm-workspace#69 (Draft); não repetida aqui.
Destino de todas: POST do Form 46. Evidência desta PR: testes herméticos.

| Campos | Qtd. | Origem | Camada | Consentimento |
|---|---:|---|---|---|
| `title`, `texto-livre` | 2 | formulário | conversão | não depende |
| `project_name`, `unit_id`, `intent_type`, `form_placement` | 4 | contexto da página ou modal | conversão | não depende |
| `event_id`, `mnt-event-id` | 2 | UUID criado no envio | conversão | análise |
| `conversion_page` | 1 | caminho da página de envio | conversão | não depende (desde 28/12/2026) |
| `ga_client_id`, `ga_session_id`, `ga_session_number` | 3 | cookies do GA4 no envio | conversão | análise |
| `fbp`, `fbc`, `ttp` | 3 | cookies no envio | conversão | publicidade |
| `original_referrer`, `landing_page` | 2 | toque (só domínio e caminho limpo) | aquisição | análise |
| `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `utm_id` | 6 | toque | aquisição | análise |
| `traffic_source`, `traffic_medium`, `traffic_channel` | 3 | toque (as duas primeiras repetem a UTM se ausentes) | aquisição | análise |
| `gclid`, `gbraid`, `wbraid`, `fbclid`, `ttclid`, `msclkid`, `li_fat_id` | 7 | toque | aquisição | publicidade |

Um lead real terá menos de 33 campos: ninguém chega por todas as plataformas ao mesmo tempo.
`fbc` vem de cookie e pode ser de um clique da Meta anterior ao toque; não usar como prova de origem.

## Lead 3073: seis campos ausentes no Make

Fonte: [sfjm-workspace#72](https://github.com/wagnerjfjunior/sfjm-workspace/pull/72) (Draft). O cadastro exibido depois na Greenn tinha 14 campos,
inclusive `original_referrer`, `landing_page`, `ga_client_id`, `ga_session_id`, `ga_session_number` e `fbp`. O webhook da tag 189 trazia oito.

- A diferença observada está entre a Greenn e o webhook. A tela posterior não comprova o conteúdo exato do POST original.
- Causa **inconclusiva**. Esta PR não se propõe a resolver essa diferença; ela trata a perda da origem na navegação interna.
- Make inalterado. Nenhum termo orgânico é atribuído a lead.

## Testes

| Teste | Resultado local |
|---|---|
| `node scripts/test-attribution-engine.mjs --mutations` | 47/47 casos em cada runtime; 56/56 defeitos plantados acusados |
| `node qa/cro/fasttrack/attribution-bfcache.mjs` (Chromium real, Greenn interceptada) | 42/42; a versão anterior falha em 2 |
| Os 29 casos iniciais contra a main `e99d36d` | 11/29 em cada runtime. Parte das falhas só confirma que o estado de sessão não existia |
| `test-greenn46-attribution`, `lvr-form46` (64 simulações), `validate-resf-phone-g01-payload` | aprovados |

A suíte principal usa os runtimes, o `consent-v3.js` e o `thank-you-measurement.js` reais em VM do Node. Sem rede, navegador ou lead real.
`test-greenn46-attribution` foi ajustado: antes exigia que nada de origem existisse na sessão; agora exige a chave própria e
mantém a proibição no marcador de lead.

## Revisão independente

O ChatGPT revisou o head `aa15361` e apontou dois P1, reproduzidos e corrigidos: voltar no histórico emprestava o clique de outra
chegada com UTMs iguais, e campanha parcial era tratada como acesso direto. A investigação achou mais dois do mesmo tipo:
página restaurada do cache reabria campanha antiga, e a revogação fora do runtime passava despercebida. Os quatro têm teste.

Na segunda revisão (head `12415a1`), apontou que uma página restaurada do cache usava o consentimento antigo em memória. No Chromium,
a recusa simples já era contida pela recarga do Consent V3; recusa seguida de novo aceite restaurava a origem. Agora o Form 46 confere a
escolha gravada em cada envio, e qualquer escolha feita fora daquele documento trava a origem anterior.

Na terceira revisão (head `f9ab4e3`), mostrou que a recusa se perdia com falha de leitura ou gravação do armazenamento. Agora a trava
`mnt.consent.v3.revoked` é respeitada por categoria e data, e a memória do documento não vale após voltar do cache sem confirmação.
Limite: se gravação, remoção e trava falharem juntas em outra página, não sobra prova da recusa para este documento conferir.

## Renovação do aviso (D2 da #735)

Autorizada pelo Wagner em 22/12/2026. Escolha feita sob o texto que cita a origem na Green Sales grava `originNotice: 1`. Sem esse campo, o
aceite antigo segue valendo para análise e anúncios, mas o Form 46 não guarda nem envia origem e identificadores opcionais; o cadastro não muda.
O banner volta, com a novidade em destaque, só para quem tinha aceitado alguma categoria. Teste: `qa/cro/fasttrack/origin-notice.mjs`, 28/28.
A abertura do banner cita a Green Sales antes de qualquer aceite. Sem registro válido do aviso, gravado ou em memória atual, nada opcional é enviado.
**Ordem de publicação:** motor, texto e regra juntos. A #734 sozinha enviaria origem com base no aviso antigo.

## Divergências e lacunas para decisão

1. **Contratos.** M6-01 e M6-02 ainda dizem que atribuição no CRM não é autorizada; a #732 já a colocou em produção. O M6-02 prevê
   `localStorage` por 30 dias, UTMs completas e só click IDs do Google. Esta PR segue a issue (sessão) e os campos da #732.
   Os documentos normativos não foram alterados.
2. **RESF C11–C16.** Estão como `CANDIDATE` no registro do provider (Blogs-sites-portais-seo, main `6da86e3`). As PRs #25 e #26 e a
   sfjm-workspace#69 são Draft: usadas como evidência, não como contrato. Nenhum desses repositórios foi alterado.
3. **Política de privacidade.** A seção 7 lista só nome, e-mail e telefone para a Green Sales, e a política não descreve esta guarda
   de origem na sessão. A primeira lacuna já existe desde a #732. Resolver antes de promover.
4. **Cobertura.** 43 das 137 rotas (artigos e páginas do complexo) não carregam o runtime. Quem chega por elas fica com origem desconhecida.
5. **Trava conservadora.** Regravar a escolha em página sem runtime, mesmo sem revogar, interrompe a origem naquela aba. Perde-se atribuição; não se restaura dado revogado.
6. **Consent V3.** O `consent-v3.js` continua sem reler a escolha ao restaurar do cache; as demais tags dependem do aviso do navegador.
   Corrigir na origem exige autorização, pois o arquivo está congelado.
7. **Não verificado:** Safari e Firefox no retorno pelo cache, persistência na Greenn com esta versão, chegada ao Make.
8. **Kit SFJM defasado.** O topo de `docs/NEXT_SAFE_ACTION.md` na main era de 21/12, anterior à #732 (22/12).

## Promoção e reversão

- Mesclar só com **merge commit**: `scripts/validate-mercado-editorial-20261028.mjs` fixa o `runtime.js` no commit acima.
- Reverter: `git revert -m 1 <merge>` em PR própria. A chave de sessão deixa de ser lida e some ao fechar a aba.
