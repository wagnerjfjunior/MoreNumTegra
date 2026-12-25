# Retorno de visita e venda ao Google Ads — MoreTegra SP e JDP

Aberto em 23/12/2026, atualizado em 25/12/2026, 07:50.

Handoff da frente. Horários em BRT. Leads de teste citados só pelo código; leads comerciais, sem código nem nome. Sem códigos de clique, sem dados pessoais e sem endereço do webhook ou da planilha.

`CONFIGURADO != IMPORTADO != ATRIBUIDO` · `ETAPA GANHO != VENDA COMPROVADA` · `POLITICA PUBLICADA != AUTORIZACAO POR LEAD`

## Fluxo configurado

Formulário (Form 46 ou modal do WhatsApp) → Greenn → Make → planilha → Google Ads.

1. **Entrada:** a tag 189 (moretegra) leva a origem à planilha. O atraso `00:01` é configuração informada pelo Wagner, não tempo garantido: foram observados 3min28s (3081) e 3min55s (3079).
2. **Etapas:** a coluna do quadro aplica a tag e a automação avisa o Make. Catálogo: 192 Inicio, 193 Contato, 194 Interesse, 195 Visita Agendada, 196 Visita Realizada, 197 Proposta, 198 Não Responde, 199 Arquivar, 200 Ganho, 201 Perdido. O catálogo não é a lista do que foi testado.
3. **Fila:** a primeira aba da planilha recebe só as tags 195 e 200, de leads com GCLID ou GBRAID, com cadastro a partir da data inicial e fora da lista de testes. Uma linha nunca leva os dois códigos.
4. **Google Ads**, segundo capturas e relato do Wagner ([7994996428](https://github.com/wagnerjfjunior/MoreNumTegra/issues/733#issuecomment-7994996428)): `MoreTegra - Visita agendada` e `MoreTegra - Venda`, secundárias, sem valor, contagem "Uma", clique de 90 dias. Uma conexão para cada, com leitura diária. As execuções de 23/12 foram às 17h50 (visita) e 18h15 (venda) ([8016818629](https://github.com/wagnerjfjunior/MoreNumTegra/issues/733#issuecomment-8016818629)). Em 24/12 o Wagner criou o par `MoreJDP - Visita agendada` e `MoreJDP - Venda`, com uma conexão cada. GCLID mapeado. GBRAID informado por ele como mapeado em 24/12, sem captura, e com contagem ainda "Uma": uso não provado. WBRAID fora.
5. **JDP:** Form 48 com a tag de entrada 191 usa o mesmo cenário e a mesma planilha, que ganhou a coluna Site ([8016818629](https://github.com/wagnerjfjunior/MoreNumTegra/issues/733#issuecomment-8016818629)).

## Matriz de evidência até a planilha

| Tag | Situação | Recibo |
|---|---|---|
| 189, entrada | Ao vivo, lead 3081 vindo de anúncio: 18 de 18 campos esperados nesse cenário chegaram ao Make | [7996902562](https://github.com/wagnerjfjunior/MoreNumTegra/issues/733#issuecomment-7996902562) |
| 189 com cookies recusados | Chegou ao Make ao vivo; na planilha, só por reprocessamento (3080) | [7990784062](https://github.com/wagnerjfjunior/MoreNumTegra/issues/733#issuecomment-7990784062) |
| 192, junto com a 189 | Ao vivo (3081) | [7996902562](https://github.com/wagnerjfjunior/MoreNumTegra/issues/733#issuecomment-7996902562) |
| 193 e 194 | Ao vivo até o Make; na planilha, só por reprocessamento (3076) | [7990784062](https://github.com/wagnerjfjunior/MoreNumTegra/issues/733#issuecomment-7990784062) |
| 195 | Ao vivo (3076) | [7991014859](https://github.com/wagnerjfjunior/MoreNumTegra/issues/733#issuecomment-7991014859) |
| 196 | Ao vivo em 25/12, 07:41:08, com lead comercial. Não vai ao Google: só 195 e 200 vão | Leitura do Claude no Make e na planilha |
| 197 | Avisos antigos chegaram ao Make; sem prova na planilha | [7990059481](https://github.com/wagnerjfjunior/MoreNumTegra/issues/733#issuecomment-7990059481) |
| 198, 199 e 201 | Não comprovadas | — |
| 200 | Ao vivo: pela coluna (3078) e pela tag à mão (3079) | [7999950707](https://github.com/wagnerjfjunior/MoreNumTegra/issues/733#issuecomment-7999950707) |
| 191 e 192, JDP | Cadastro real até o Make; na planilha, por reprocessamento (3083) | [8017886209](https://github.com/wagnerjfjunior/MoreNumTegra/issues/733#issuecomment-8017886209) |
| Retirada de tag | Evento `desassoc` barrado pelo filtro; conferido só na 189 | [7999950707](https://github.com/wagnerjfjunior/MoreNumTegra/issues/733#issuecomment-7999950707) |

A planilha não grava todos os campos que chegam ao Make: ficam de fora nome, contato, texto livre, `fbp` e `ga_*` ([7990059481](https://github.com/wagnerjfjunior/MoreNumTegra/issues/733#issuecomment-7990059481)).

## Não provado

- Importação de **venda** e qualquer importação do **JDP**. A de visita do MoreTegra foi provada com um lead de teste: 3076, 1 linha, 0 erros, 1,00 conversão em "Todas as conv." ([8016818629](https://github.com/wagnerjfjunior/MoreNumTegra/issues/733#issuecomment-8016818629)). Não há importação de lead comercial.
- Leitura do JDP programada para 24/12, 13h49: resultado não registrado.
- Deduplicação no Google. `lead-etapa` é a política do piloto para o identificador, não prova.
- GBRAID. A documentação da API recusa GBRAID com contagem "Uma"; não foi testado nestas conexões.
- Entrada orgânica ou direta depois do atraso, lead recorrente, reentrada em etapa, reversão e visita desmarcada.
- `utm_term` e número do anúncio em lead real. O sufixo foi salvo segundo o Wagner, sem captura final ([7998834472](https://github.com/wagnerjfjunior/MoreNumTegra/issues/733#issuecomment-7998834472)).

## Privacidade e autoridade

- **Exceção temporária do lead 3076.** A data inicial era 24/12 e passou a 23/12 só para testar esse lead, cadastro de teste do Wagner ([7996902562](https://github.com/wagnerjfjunior/MoreNumTegra/issues/733#issuecomment-7996902562)). Ele é anterior à publicação da política, às 08:45 ([7991316003](https://github.com/wagnerjfjunior/MoreNumTegra/issues/733#issuecomment-7991316003); [7989240269](https://github.com/wagnerjfjunior/MoreNumTegra/issues/733#issuecomment-7989240269)). A exceção não torna elegíveis os cadastros comerciais do dia.
- **A data filtra pelo dia, não pela hora.** Sozinha, não separa cadastros feitos antes das 08:45. Segundo leitura do Claude às 14h20 de 23/12, a planilha só tinha os cinco leads de teste e a fila, uma linha.
- **Lacunas:** o consentimento padrão concedido é configuração da conta, não prova por lead. O banner não mudou, a revogação não se propaga, a exclusão é manual e não houve revisão jurídica. Não se afirma conformidade.
- **Encerrar a prova não é habilitar o uso comercial.** O envio foi ligado por ordem do Wagner às 10:47 de 23/12. A prova da visita terminou e o 3076 está na lista de testes. Em 25/12 a data inicial continua 23/12 e a fila, vazia, aceita qualquer lead do MoreTegra ou do JDP que passe no filtro, inclusive comercial. A data de corte não prova autorização, sobretudo se houver revogação depois do cadastro. **Decisão pendente do Wagner**, para os dois sites e sabendo dessas lacunas: manter o envio comercial ou deixar a data em branco até haver critério de elegibilidade por lead. O plano anterior de voltar a data para 24/12 não é autorização automática.
- **Expansão** além do JDP exige esse critério e ordem própria.
- **Conflito contratual pendente:** a seção 17 e a decisão D17 do M6-03 ainda dizem que a importação offline não está implementada nem autorizada. A ordem do Wagner de 23/12, 10:47, vale como exceção delimitada a este piloto. O contrato não é alterado aqui.

## Achados

- **Botão Ganho não avisa o Make.** Muda só o status do negócio. Regra da operação: arrastar o cartão para a coluna Ganho.
- **iPhone, Safari, janela privada:** o 3081 chegou sem GCLID, referência e IDs do GA4, com cookies aceitos. GBRAID e UTMs chegaram.
- **Etapa pulada não é recuperada.** Um lead comercial foi direto para Visita Realizada, sem passar por Visita Agendada. Mesmo com código de clique, essa visita não iria ao Google. Regra da operação: mover para Visita Agendada quando a visita for marcada.
- **Leads anteriores a 23/12 não aparecem na aba Leads,** porque ela depende do evento de entrada. As etapas deles ficam em Eventos.
- **GBRAID não serve para deduplicar:** veio igual em dois cliques distintos.

## Campanha do Ária (`mnt-cmp-000001`)

Ativa, com término em 26/12 segundo as configurações enviadas pelo Wagner em 23/12. Sufixo e títulos alterados por ele no mesmo dia. Modelo do sufixo: contrato M6-02, PR #738.

## Decisões do Wagner em 23/12

- Ligar o envio no MoreTegra SP (10:47), padronizar e depois expandir.
- Usar a política da PR #737 sem alterar o banner.
- GBRAID na planilha e liberação do 3076 (11:46), confirmado por ele como cadastro próprio (11:49).
- Merge da PR #738 (13:33).

## Próximos passos

1. Decisão do Wagner: manter ou pausar o envio comercial (ver Privacidade e autoridade).
2. Conferir o resultado das leituras do JDP e as duas conexões de venda.
3. Relatório final da campanha do Ária, que termina em 26/12.
4. Depois, cada um com ordem própria: GBRAID com contagem "Todas" e teste com o 3081; coluna Perdido; Rio, Caminhos da Lapa e Cyrela, cujo estado não foi verificado aqui.
5. Padrão candidato: PR #28 do `Blogs-sites-portais-seo`, Draft.

## Reversão

- **Parar a fila:** apagar a data inicial. Testado com linhas fictícias ([7991104878](https://github.com/wagnerjfjunior/MoreNumTegra/issues/733#issuecomment-7991104878)). Não cancela conversão já importada.
- **Parar a leitura:** pausar as quatro conexões na Central de dados. Também não cancela o que já entrou.
- **Make, preferida:** remover os módulos 9 e 10 (origem) ou 11 e 12 (etapas). Restaurar o cenário inteiro só depois de conferir mudanças posteriores a 21/12.
- **Falha da planilha:** fica no histórico do Make, sem nova tentativa automática ([7990784062](https://github.com/wagnerjfjunior/MoreNumTegra/issues/733#issuecomment-7990784062)).
