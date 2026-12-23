# Retorno de visita e venda ao Google Ads — MoreTegra SP, 23/12/2026

Handoff da frente. Horários em BRT. Leads de teste citados só pelo código. Sem códigos de clique, sem dados pessoais e sem endereço do webhook ou da planilha.

`CONFIGURADO != IMPORTADO != ATRIBUIDO` · `ETAPA GANHO != VENDA COMPROVADA` · `POLITICA PUBLICADA != AUTORIZACAO POR LEAD`

## Fluxo configurado

Formulário (Form 46 ou modal do WhatsApp) → Greenn → Make → planilha → Google Ads.

1. **Entrada:** a tag 189 (moretegra) leva a origem à planilha. O atraso `00:01` é configuração informada pelo Wagner, não tempo garantido: foram observados 3min28s (3081) e 3min55s (3079).
2. **Etapas:** a coluna do quadro aplica a tag e a automação avisa o Make. Catálogo: 192 Inicio, 193 Contato, 194 Interesse, 195 Visita Agendada, 196 Visita Realizada, 197 Proposta, 198 Não Responde, 199 Arquivar, 200 Ganho, 201 Perdido. O catálogo não é a lista do que foi testado.
3. **Fila:** a primeira aba da planilha recebe só as tags 195 e 200, de leads com GCLID ou GBRAID, com cadastro a partir da data inicial e fora da lista de testes. Uma linha nunca leva os dois códigos.
4. **Google Ads**, segundo capturas e relato do Wagner ([7994996428](https://github.com/wagnerjfjunior/MoreNumTegra/issues/733#issuecomment-7994996428)): `MoreTegra - Visita agendada` e `MoreTegra - Venda`, secundárias, sem valor, contagem "Uma", clique de 90 dias. Uma conexão para cada, com leitura diária: visita 19h–20h, venda 2h–3h. **Só o GCLID está mapeado.** GBRAID não habilitado; WBRAID fora.

## Matriz de evidência até a planilha

| Tag | Situação | Recibo |
|---|---|---|
| 189, entrada | Ao vivo, lead 3081 vindo de anúncio: 18 de 18 campos esperados nesse cenário chegaram ao Make | [7996902562](https://github.com/wagnerjfjunior/MoreNumTegra/issues/733#issuecomment-7996902562) |
| 189 com cookies recusados | Chegou ao Make ao vivo; na planilha, só por reprocessamento (3080) | [7990784062](https://github.com/wagnerjfjunior/MoreNumTegra/issues/733#issuecomment-7990784062) |
| 192, junto com a 189 | Ao vivo (3081) | [7996902562](https://github.com/wagnerjfjunior/MoreNumTegra/issues/733#issuecomment-7996902562) |
| 193 e 194 | Ao vivo até o Make; na planilha, só por reprocessamento (3076) | [7990784062](https://github.com/wagnerjfjunior/MoreNumTegra/issues/733#issuecomment-7990784062) |
| 195 | Ao vivo (3076) | [7991014859](https://github.com/wagnerjfjunior/MoreNumTegra/issues/733#issuecomment-7991014859) |
| 196 e 197 | Avisos antigos chegaram ao Make; sem prova na planilha | [7990059481](https://github.com/wagnerjfjunior/MoreNumTegra/issues/733#issuecomment-7990059481) |
| 198, 199 e 201 | Não comprovadas | — |
| 200 | Ao vivo: pela coluna (3078) e pela tag à mão (3079) | [7999950707](https://github.com/wagnerjfjunior/MoreNumTegra/issues/733#issuecomment-7999950707) |
| Retirada de tag | Evento `desassoc` barrado pelo filtro; conferido só na 189 | [7999950707](https://github.com/wagnerjfjunior/MoreNumTegra/issues/733#issuecomment-7999950707) |

A planilha não grava todos os campos que chegam ao Make: ficam de fora nome, contato, texto livre, `fbp` e `ga_*` ([7990059481](https://github.com/wagnerjfjunior/MoreNumTegra/issues/733#issuecomment-7990059481)).

## Não provado

- **Importação no Google Ads: zero observadas.** O lead 3076 está na fila, não no Google. Primeira leitura prevista para a noite de 23/12.
- Deduplicação no Google. `lead-etapa` é a política do piloto para o identificador, não prova.
- GBRAID. A necessidade de contagem "Todas" vem da documentação da API; não foi testada nesta conexão, e a mudança não está feita.
- Entrada orgânica ou direta depois do atraso, lead recorrente, reentrada em etapa, reversão e visita desmarcada.
- `utm_term` e número do anúncio em lead real. O sufixo foi salvo segundo o Wagner, sem captura final ([7998834472](https://github.com/wagnerjfjunior/MoreNumTegra/issues/733#issuecomment-7998834472)).

## Privacidade e autoridade

- **Exceção temporária do lead 3076.** A data inicial era 24/12 e passou a 23/12 só para testar esse lead, cadastro de teste do Wagner ([7996902562](https://github.com/wagnerjfjunior/MoreNumTegra/issues/733#issuecomment-7996902562)). Ele é anterior à publicação da política, às 08:45 ([7991316003](https://github.com/wagnerjfjunior/MoreNumTegra/issues/733#issuecomment-7991316003); [7989240269](https://github.com/wagnerjfjunior/MoreNumTegra/issues/733#issuecomment-7989240269)). A exceção não torna elegíveis os cadastros comerciais do dia.
- **A data filtra pelo dia, não pela hora.** Sozinha, não separa cadastros feitos antes das 08:45. Segundo leitura do Claude às 14h20 de 23/12, a planilha só tinha os cinco leads de teste e a fila, uma linha.
- **Lacunas:** o consentimento padrão concedido é configuração da conta, não prova por lead. O banner não mudou, a revogação não se propaga, a exclusão é manual e não houve revisão jurídica. Não se afirma conformidade.
- **Encerrar a prova não é habilitar o uso comercial.** O envio foi ligado por ordem do Wagner às 10:47, e a fila aceita hoje qualquer lead que passe no filtro, inclusive comercial. A data de corte não prova autorização, sobretudo se houver revogação depois do cadastro. Ao fim da prova, o Wagner decide, para o MoreTegra SP e sabendo dessas lacunas: manter o envio comercial ou deixar a data em branco até haver critério de elegibilidade por lead. O plano anterior de voltar a data para 24/12 não é autorização automática.
- **Expansão** para outros sites exige esse critério e ordem própria.
- **Conflito contratual pendente:** a seção 17 e a decisão D17 do M6-03 ainda dizem que a importação offline não está implementada nem autorizada. A ordem do Wagner de 23/12, 10:47, vale como exceção delimitada a este piloto. O contrato não é alterado aqui.

## Achados

- **Botão Ganho não avisa o Make.** Muda só o status do negócio. Regra da operação: arrastar o cartão para a coluna Ganho.
- **iPhone, Safari, janela privada:** o 3081 chegou sem GCLID, referência e IDs do GA4, com cookies aceitos. GBRAID e UTMs chegaram.
- **GBRAID não serve para deduplicar:** veio igual em dois cliques distintos.

## Campanha do Ária (`mnt-cmp-000001`)

Ativa, com término em 26/12 segundo as configurações enviadas pelo Wagner em 23/12. Sufixo e títulos alterados por ele no mesmo dia. Modelo do sufixo: contrato M6-02, PR #738.

## Decisões do Wagner em 23/12

- Ligar o envio no MoreTegra SP (10:47), padronizar e depois expandir.
- Usar a política da PR #737 sem alterar o banner.
- GBRAID na planilha e liberação do 3076 (11:46), confirmado por ele como cadastro próprio (11:49).
- Merge da PR #738 (13:33).

## Próximos passos

1. Conferir a leitura do Google Ads com o lead 3076.
2. Ao fim da prova, com ou sem sucesso: 3076 na lista de testes. Separadamente, decisão do Wagner sobre o envio comercial (ver Privacidade e autoridade).
3. Depois, cada um com ordem própria: GBRAID e teste com o 3081; coluna Perdido; expansão. Ordem proposta pelo Claude: JDP, Rio, Caminhos da Lapa, Cyrela. O estado desses sites não foi verificado aqui.
4. Padrão candidato: PR #28 do `Blogs-sites-portais-seo`, Draft.

## Reversão

- **Parar a fila:** apagar a data inicial. Testado com linhas fictícias ([7991104878](https://github.com/wagnerjfjunior/MoreNumTegra/issues/733#issuecomment-7991104878)). Não cancela conversão já importada.
- **Parar a leitura:** pausar as duas conexões na Central de dados. Também não cancela o que já entrou.
- **Make, preferida:** remover os módulos 9 e 10 (origem) ou 11 e 12 (etapas). Restaurar o cenário inteiro só depois de conferir mudanças posteriores a 21/12.
- **Falha da planilha:** fica no histórico do Make, sem nova tentativa automática ([7990784062](https://github.com/wagnerjfjunior/MoreNumTegra/issues/733#issuecomment-7990784062)).
