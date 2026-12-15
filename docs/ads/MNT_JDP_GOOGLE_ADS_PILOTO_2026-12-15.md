# Pacote Google Ads — piloto MNT e JDP — 15/12/2026

> **Ponteiro de governança:** o estado vigente é o checkpoint executivo mais recente na issue #706.
> Este documento é o pacote comercial pronto para configuração. **Nada foi criado, alterado ou publicado
> no Google Ads.** A ativação e o gasto dependem da aprovação do orçamento pelo proprietário.

## 1. Como os empreendimentos foram escolhidos

Critério objetivo, não preferência. Cruzei o corpus de Keyword Planner já existente no repositório
(`docs/search/data/search-intelligence/raw/google-keyword-planner/2026-09-29/`, 6 arquivos, **16.257
registros, 13.686 termos únicos**) com as páginas que existem e têm formulário. Nenhum estudo foi
refeito e nenhum crédito foi consumido.

Demanda mensal somada, **só termos com intenção de compra** (aluguel, portais, usados, leilão, outras
cidades e outras construtoras excluídos):

| Cluster | Termos de compra | Volume/mês | CPC topo (baixo–alto) |
|---|---:|---:|---|
| **Tatuapé** | 133 | **64.250** | R$ 0,95 – R$ 5,45 |
| **Perdizes** | 49 | **32.150** | R$ 1,39 – R$ 6,68 |
| **Moema** | 81 | **31.500** | R$ 2,15 – R$ 9,47 |
| Pinheiros | — | 17.100 | — |
| Lapa | — | 9.500 | — |
| Sacomã | — | 9.300 | — |
| **Barra da Tijuca (RJ)** | — | **8.600** | — |
| Brooklin | — | 6.650 | — |
| Vila Nova Conceição | — | 4.350 | — |

**Por que o Rio de Janeiro fica fora do piloto:** Barra da Tijuca soma **8.600** contra **64.250** do
Tatuapé — sete vezes menos demanda no mesmo corpus. A decisão é do dado, não da organização do catálogo.
O RJ entra na fase 2, com os mesmos ativos replicados para o Form47.

**Limitação declarada:** o corpus de 29/09 **não cobre** os termos "jardim das perdizes" nem
"higienópolis" — eles retornam zero porque não estavam nas sementes exportadas, **não** porque não haja
demanda. Para o JDP usei os termos de marca e dos empreendimentos, e o CPC do cluster Perdizes como proxy,
declarado como proxy. Atualizar métricas desses termos no Keyword Planner é a única coleta nova que vale
fazer, e só dos finalistas.

## 2. Estrutura de campanhas

Duas contas de objetivo segregadas, porque são propriedades GA4 e conversões diferentes.

| Campanha | Projeto | Conversão primária | Rede |
|---|---|---|---|
| `MNT | SP | Tatuapé` | MoreTegra | `7784537645` | Pesquisa, sem parceiros |
| `MNT | SP | Perdizes` | MoreTegra | `7784537645` | Pesquisa, sem parceiros |
| `MNT | SP | Moema` | MoreTegra | `7784537645` | Pesquisa, sem parceiros |
| `MNT | Marca Tegra` | MoreTegra | `7784537645` | Pesquisa, sem parceiros |
| `JDP | Jardim das Perdizes` | MoreJardimDasPerdizes | `7941732881` | Pesquisa, sem parceiros |

**Conta:** SWL `560-869-4042`. **Não criar conversões novas** — as duas ações já existem e o estado live
delas precisa ser conferido no painel antes de publicar (não consigo conferir aqui: a única ferramenta de
Ads disponível nesta sessão é o Adspirer, e o consumo está proibido pela ordem).

**Separação MNT × JDP, que é o risco real de canibalização:** os dois disputam "Perdizes". A regra é
simples e precisa estar nas duas campanhas:
- `MNT | SP | Perdizes` fica com os termos genéricos do bairro e leva para ODE e Soma Perdizes.
- `JDP | Jardim das Perdizes` fica com a marca do bairro planejado e os nomes dos empreendimentos.
- **Negativas cruzadas:** em MNT, negativar `"jardim das perdizes"`, `[sequoia]`, `[reserva flamboyant]`,
  `[recanto oliveiras]`, `[bosque cerejeiras]`. Em JDP, negativar `"ode perdizes"` e `"soma perdizes"`.

## 3. Grupos de anúncios, palavras-chave e anúncios

Todos os títulos e descrições abaixo foram **validados por código** contra os limites do Google Ads
(30 caracteres para título, 90 para descrição, 25 e 35 para sitelink): **zero violações**. O número entre
crases é a contagem real de caracteres.

### 3.1 Campanha `MNT | SP | Tatuapé`

#### Grupo: Apartamento Tatuapé

**URL final:** `https://www.moretegra.com.br/empreendimentos/universo-tatuape-orbita/`

**Palavras-chave — correspondência exata**
```
[apartamento tatuapé]
[apartamento tatuape]
[apartamento tatuapé a venda]
[apartamentos tatuape a venda]
[apartamentos a venda no tatuapé]
[apartamento a venda no tatuape]
[comprar apartamento tatuapé]
[tatuapé apartamento]
```

**Palavras-chave — correspondência de frase**
```
"apartamento a venda tatuapé"
"lançamento tatuapé"
"apartamento novo tatuapé"
"apartamento 2 dormitórios tatuapé"
```

**RSA — títulos (máx. 30 caracteres)**

1. Apartamento no Tatuapé  `22`
2. Tatuapé: Novo Apartamento  `25`
3. Universo Tatuapé Órbita  `23`
4. Morar no Tatuapé  `16`
5. Apartamento à Venda SP  `22`
6. Tegra no Tatuapé  `16`
7. Conheça as Plantas  `18`
8. Agende uma Visita  `17`
9. Fale com um Corretor  `20`
10. Lazer Completo no Prédio  `24`
11. Perto do Metrô Tatuapé  `22`
12. Consulte as Condições  `21`
13. Apartamento Pronto p/ Morar  `27`
14. Solicite Atendimento  `20`
15. Tatuapé para Viver Bem  `22`

**RSA — descrições (máx. 90 caracteres)**

1. Apartamentos no coração do Tatuapé, com lazer completo. Fale com nosso time e conheça.  `86`
2. Conheça as plantas do Universo Tatuapé Órbita e agende uma visita sem compromisso.  `82`
3. Localização, lazer e acabamento Tegra no Tatuapé. Consulte condições com um corretor.  `85`
4. Atendimento direto com corretor credenciado. Tire dúvidas e receba as plantas agora.  `84`

### 3.2 Campanha `MNT | SP | Perdizes`

#### Grupo: Apartamento Perdizes

**URL final:** `https://www.moretegra.com.br/empreendimentos/ode-perdizes/`

**Palavras-chave — correspondência exata**
```
[apartamento perdizes]
[apartamento em perdizes]
[perdizes apartamento]
[apartamento nas perdizes]
[venda apartamento perdizes]
[comprar apartamento perdizes]
[apartamento à venda em perdizes]
```

**Palavras-chave — correspondência de frase**
```
"apartamento venda perdizes"
"lançamento perdizes"
"apartamento pronto perdizes"
"apto venda perdizes"
```

**RSA — títulos (máx. 30 caracteres)**

1. Apartamento em Perdizes  `23`
2. Perdizes: Novo Apartamento  `26`
3. Morar em Perdizes  `17`
4. ODE Perdizes Tegra  `18`
5. Apartamento à Venda SP  `22`
6. Conheça as Plantas  `18`
7. Agende uma Visita  `17`
8. Fale com um Corretor  `20`
9. Pronto para Morar  `17`
10. Consulte as Condições  `21`
11. Perdizes com Lazer  `18`
12. Solicite Atendimento  `20`
13. Tegra em Perdizes  `17`
14. Perdizes para Viver Bem  `23`
15. Conheça as Metragens  `20`

**RSA — descrições (máx. 90 caracteres)**

1. Apartamentos em Perdizes com assinatura Tegra. Conheça as plantas e agende a visita.  `84`
2. Perdizes: bairro arborizado, escolas e metrô perto. Fale com um corretor hoje.  `78`
3. Unidades prontas para morar em Perdizes. Consulte condições e disponibilidade.  `78`
4. Atendimento direto com corretor credenciado. Receba as plantas sem compromisso.  `79`

### 3.3 Campanha `MNT | SP | Moema`

#### Grupo: Apartamento Moema

**URL final:** `https://www.moretegra.com.br/empreendimentos/key-moema/`

**Palavras-chave — correspondência exata**
```
[apartamento moema]
[apartamento em moema]
[moema apartamento]
[venda apartamento moema]
[comprar apartamento moema]
[apartamentos à venda em moema]
[lançamentos em moema]
```

**Palavras-chave — correspondência de frase**
```
"apartamento a venda moema"
"lançamento moema"
"studio moema"
"apartamento novo moema"
```

**RSA — títulos (máx. 30 caracteres)**

1. Apartamento em Moema  `20`
2. Moema: Lançamento Tegra  `23`
3. Morar em Moema  `14`
4. Apartamento à Venda Moema  `25`
5. Conheça as Plantas  `18`
6. Agende uma Visita  `17`
7. Fale com um Corretor  `20`
8. Moema com Lazer Completo  `24`
9. Alto Padrão em Moema  `20`
10. Consulte as Condições  `21`
11. Studios e Apartamentos  `22`
12. Solicite Atendimento  `20`
13. Viver Perto do Ibirapuera  `25`
14. Tegra em Moema  `14`
15. Moema para Chamar de Seu  `24`

**RSA — descrições (máx. 90 caracteres)**

1. Apartamentos em Moema com assinatura Tegra. Conheça as plantas e agende sua visita.  `83`
2. Moema, Ibirapuera e a cidade a pé. Fale com um corretor e consulte as condições.  `80`
3. Studios, apartamentos e coberturas em Moema. Atendimento direto, sem compromisso.  `81`
4. Receba plantas, lazer e disponibilidade atualizada. Solicite atendimento agora.  `79`

### 3.4 Campanha `MNT | Marca Tegra`

#### Grupo: Marca Tegra

**URL final:** `https://www.moretegra.com.br/`

**Palavras-chave — correspondência exata**
```
[tegra incorporadora]
[tegra apartamentos]
[empreendimentos tegra]
[tegra são paulo]
```

**Palavras-chave — correspondência de frase**
```
"tegra lançamento"
"apartamento tegra"
"tegra incorporadora sp"
```

**RSA — títulos (máx. 30 caracteres)**

1. Tegra Incorporadora  `19`
2. Empreendimentos Tegra SP  `24`
3. Apartamentos Tegra  `18`
4. Conheça os Lançamentos  `22`
5. Fale com um Corretor  `20`
6. Agende uma Visita  `17`
7. Consulte as Condições  `21`
8. Tegra em São Paulo  `18`
9. Conheça as Plantas  `18`
10. Solicite Atendimento  `20`
11. Tegra: Morar Bem em SP  `22`

**RSA — descrições (máx. 90 caracteres)**

1. Conheça os empreendimentos Tegra em São Paulo. Plantas, lazer e atendimento direto.  `83`
2. Fale com um corretor credenciado Tegra e consulte condições sem compromisso.  `76`
3. Lançamentos e unidades prontas em São Paulo. Agende sua visita quando quiser.  `77`
4. Receba plantas e disponibilidade atualizada dos empreendimentos Tegra.  `70`

### 3.5 Campanha `JDP | Jardim das Perdizes`

#### Grupo: Jardim das Perdizes

**URL final:** `https://www.morejardimdasperdizes.com.br/`

**Palavras-chave — correspondência exata**
```
[jardim das perdizes]
[apartamento jardim das perdizes]
[sequoia jardim das perdizes]
[reserva flamboyant]
[recanto oliveiras]
[bosque cerejeiras]
```

**Palavras-chave — correspondência de frase**
```
"jardim das perdizes apartamento"
"morar jardim das perdizes"
"jardim das perdizes tegra"
```

**RSA — títulos (máx. 30 caracteres)**

1. Jardim das Perdizes  `19`
2. Morar no Jardim das Perdizes  `28`
3. Apartamento no JDP  `18`
4. Sequoia Jardim das Perdizes  `27`
5. Reserva Flamboyant  `18`
6. Recanto Oliveiras  `17`
7. Bosque Cerejeiras  `17`
8. Conheça as Plantas  `18`
9. Agende uma Visita  `17`
10. Fale com um Corretor  `20`
11. Consulte as Condições  `21`
12. Parque de 45 mil m²  `19`
13. Solicite Atendimento  `20`
14. Bairro Planejado em SP  `22`

**RSA — descrições (máx. 90 caracteres)**

1. Viva no Jardim das Perdizes: bairro planejado, parque e vida a pé. Conheça as plantas.  `86`
2. Sequoia, Reserva Flamboyant, Recanto Oliveiras e Bosque Cerejeiras. Fale conosco.  `81`
3. Apartamentos no Jardim das Perdizes. Consulte condições com um corretor credenciado.  `84`
4. Agende uma visita ao Jardim das Perdizes e conheça o bairro por dentro.  `71`

## 4. Listas de negativas

Mapeadas a partir do próprio corpus: **7.518 termos** caem em famílias que não devem receber clique.

| Família | Termos no corpus | Volume descartado | Negativas a aplicar |
|---|---:|---:|---|
| Aluguel e locação | 4.183 | 4.879.100 | `alugar`, `aluguel`, `locação`, `temporada`, `airbnb`, `para alugar` |
| Portais e concorrentes | 1.242 | 805.850 | `quinto andar`, `quintoandar`, `zap imóveis`, `imovelweb`, `olx`, `viva real`, `loft` |
| Outras cidades | 1.740 | 1.391.100 | `campinas`, `belo horizonte`, `curitiba`, `santos`, `guarulhos`, `osasco`, `abc` |
| Outras construtoras | 312 | 35.750 | `cyrela`, `even`, `trisul`, `eztec`, `gafisa`, `mrv`, `vitacon`, `helbor`, `lavvi`, `mitre` |
| Usado, leilão e repasse | 31 | 1.500 | `usado`, `leilão`, `repasse`, `dívida` |
| Programa habitacional | 4 | 200 | `minha casa minha vida`, `mcmv`, `cdhu`, `popular` |
| Emprego e curso | 5 | 200 | `vaga`, `emprego`, `salário`, `curso`, `estágio`, `trabalhe conosco` |
| Hospedagem | 1 | 50 | `diária`, `hostel`, `pousada`, `hotel` |

Aplicar como **lista compartilhada de negativas** nas cinco campanhas, em correspondência de frase, mais as
negativas cruzadas MNT × JDP da seção 2.

## 5. Sitelinks e demais ativos

| Texto | Descrição | Destino |
|---|---|---|
| Conheça as Plantas | Metragens, lazer e disponibilidade | página do empreendimento ou `/empreendimentos/` |
| Agende uma Visita | Visita guiada com corretor | página do empreendimento ou `/empreendimentos/` |
| Fale no WhatsApp | Atendimento direto, sem espera | página do empreendimento ou `/empreendimentos/` |
| Ver Empreendimentos | Todas as opções disponíveis | página do empreendimento ou `/empreendimentos/` |

Nenhum ativo cita preço, estoque ou unidade específica, conforme a ordem. As chamadas são
"Consulte condições", "Conheça as plantas" e "Solicite atendimento".

**Ativos adicionais recomendados:** frases de destaque (`Lazer completo`, `Atendimento direto`,
`Visita guiada`, `Corretor credenciado`) e snippet estruturado do tipo *Bairros* com os bairros atendidos.
Extensão de chamada **não** recomendada no piloto, porque o fluxo de medição homologado é o formulário e o
WhatsApp; chamada telefônica criaria um caminho sem conversão medida.

## 6. Segmentação geográfica, lances e orçamento

**Geografia.** São Paulo capital com raio de 15 km do empreendimento, mais os municípios do entorno
imediato apenas para os clusters de maior ticket. Configurar **"Presença: pessoas que estão ou visitam
regularmente"** — nunca "interesse", que traz pesquisa de outras praças. Excluir o restante do país.
Justificativa: a demanda mapeada é de bairro, e o corpus mostra 1.740 termos de outras cidades que já
entram como negativas.

**Lances.** Piloto em **Maximizar cliques com limite de CPC** nas duas primeiras semanas, para formar
histórico de conversão; migrar para **Maximizar conversões** assim que cada campanha acumular conversões
suficientes. Não iniciar em tCPA sem histórico — o sistema não tem base para otimizar.

**Orçamento proposto**, derivado dos lances reais do corpus (CPC estimado = média entre topo baixo e topo
alto do cluster):

| Campanha | CPC estimado | Cliques/dia | Diário | Mensal |
|---|---:|---:|---:|---:|
| MNT Tatuapé | R$ 3,20 | 25 | R$ 80,00 | R$ 2.400 |
| MNT Perdizes | R$ 4,03 | 15 | R$ 60,45 | R$ 1.813 |
| MNT Moema | R$ 5,81 | 10 | R$ 58,10 | R$ 1.743 |
| MNT Marca | R$ 4,81 | 5 | R$ 24,05 | R$ 722 |
| JDP Jardim das Perdizes | R$ 4,03 (proxy) | 10 | R$ 40,30 | R$ 1.209 |
| **Total** | | **65** | **R$ 262,90** | **R$ 7.887** |

A distribuição favorece o Tatuapé porque ele tem o maior volume **e** o menor CPC — é onde o real rende
mais clique qualificado. Moema tem o CPC mais alto do conjunto e entra com orçamento menor, para medir
antes de escalar. **O CPC do JDP é proxy do cluster Perdizes**, porque o corpus não cobre os termos dele.

## 7. O que falta para publicar

1. **Aprovação do orçamento** pelo proprietário — é o único gate que falta para a preparação virar operação.
2. **Conferir no painel o estado live** das duas ações de conversão (`7784537645` e `7941732881`): se estão
   ativas, recebendo e marcadas como primárias na campanha correta. Não consigo conferir daqui sem Adspirer.
3. **Atualizar métricas apenas dos termos finalistas** do JDP e de Higienópolis no Keyword Planner, se o
   proprietário quiser fechar a lacuna declarada na seção 1.

A pendência de atribuição avançada no CRM (as 11 chaves da PR #711) **não bloqueia** este piloto: ele mede
pela conversão GA4 já existente e homologada.
