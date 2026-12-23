# Retorno de visita e venda ao Google Ads — MoreTegra SP, 23/12/2026

Handoff da frente. Horários em BRT. Leads de teste citados só pelo código. Sem códigos de clique, sem dados pessoais e sem endereço do webhook ou da planilha.

## Fluxo em uso

Formulário (Form 46 ou modal do WhatsApp) → Greenn → Make → planilha → Google Ads.

1. **Entrada:** a tag 189 (moretegra) leva a origem do lead à planilha. A automação da Greenn tem atraso de 1 minuto.
2. **Etapas:** a coluna do quadro aplica a tag da etapa e avisa o Make na hora. Tags 192 Inicio, 193 Contato, 194 Interesse, 195 Visita Agendada, 196 Visita Realizada, 197 Proposta, 198 Não Responde, 199 Arquivar, 200 Ganho, 201 Perdido.
3. **Envio:** a primeira aba da planilha é lida pelo Google Ads uma vez por dia. Só entram as tags 195 e 200, de leads com GCLID ou GBRAID, com etapa e cadastro a partir da data inicial e fora da lista de testes. Uma linha nunca leva os dois códigos.
4. **Google Ads:** `MoreTegra - Visita agendada` e `MoreTegra - Venda`, ações secundárias, sem valor, contagem "Uma", janela de 90 dias. Não influenciam lances.

## Provado ao vivo em 23/12

| Item | Evidência |
|---|---|
| Entrada pela tag 189, sem reprocessamento | Lead 3081: 18 de 18 campos, 3min28s após o cadastro |
| Visita Agendada → planilha → fila de envio | Lead 3076, 08:34:25 |
| Coluna Ganho → planilha | Lead 3078, 13:17:38 |
| Tag Ganho à mão → planilha | Lead 3079, 13:09:00 |
| Lista de testes bloqueia o envio | 3078 e 3079 em Ganho; a fila continuou só com 3076 |
| Retirada de tag é ignorada | Evento `desassoc` barrado pelo filtro do Make (tag 189) |

## Não provado

- Importação no Google Ads. Primeira leitura prevista para a noite de 23/12, com o lead 3076.
- Deduplicação entre leituras diárias.
- GBRAID: a coluna existe na planilha, mas não está mapeada no Google Ads.
- Coluna Perdido. Não envia nada ao Google.
- `utm_term` e número do anúncio em lead real, depois da troca do sufixo (~12:44).
- Lead recorrente e revogação do consentimento depois do cadastro. Hoje não há retirada automática da fila.

## Achados

- **Botão Ganho não avisa o Make.** Ele muda só o status do negócio. As automações da Greenn têm apenas os gatilhos entrar e sair de tag. Regra: arrastar o cartão para a coluna Ganho ou Perdido.
- **iPhone, Safari, janela privada:** o lead 3081 chegou sem GCLID, referência e IDs do GA4, com cookies aceitos. GBRAID e UTMs chegaram.
- **GBRAID não identifica pessoa nem clique único:** veio igual em dois cliques distintos. Não usar para deduplicar.
- **GBRAID exige contagem "Todas":** a API do Google Ads recusa GBRAID em conversão com contagem "Uma".

## Campanha do Ária (`mnt-cmp-000001`)

Ativa até 26/12. Alterações do Wagner em 23/12, informadas por ele e sem print final do sufixo: `utm_content=rsa-{creative}`, `utm_term={keyword}` e troca de títulos. Modelo do sufixo: contrato M6-02, PR #738.

## Decisões do Wagner em 23/12

- Ligar o envio no MoreTegra SP (10:47), padronizar e depois expandir.
- Usar a política de privacidade publicada na PR #737, sem alterar o banner. Lacunas aceitas: prova de autorização por lead e revisão jurídica.
- GBRAID na planilha e liberação do lead 3076, cadastro de teste dele (11:46 e 11:49).
- Merge da PR #738 (13:33).

## Próximos passos

1. Conferir a leitura do Google Ads com o lead 3076.
2. Incluir o 3076 na lista de testes, com ou sem sucesso, quando a prova terminar.
3. Se passar: mapear GBRAID nas duas conexões, contagem "Todas", e testar com o lead 3081.
4. Expansão, proposta do Claude ainda sem ordem de execução: JDP, Rio, Caminhos da Lapa, Cyrela. Uma planilha com coluna "Site" (não existe ainda) e as mesmas duas conversões.
5. Padrão candidato: PR #28 do `Blogs-sites-portais-seo`, Draft. O texto dela ainda diz que a entrada só passou por reprocessamento; o lead 3081 já provou ao vivo.

## Reversão

- **Parar o envio:** apagar a data inicial na aba de ajustes. A fila esvazia na hora.
- **Parar o Google Ads:** pausar as duas conexões na Central de dados.
- **Make:** retirar os módulos 9 a 12 do cenário, ou restaurar a versão de 21/12.
