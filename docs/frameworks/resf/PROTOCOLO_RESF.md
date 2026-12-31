# RESF: roteiro prático para criar páginas e portais

**Este é o passo a passo de execução. A fonte oficial do RESF é outro repositório:** [`Blogs-sites-portais-seo`](https://github.com/wagnerjfjunior/Blogs-sites-portais-seo/blob/main/docs/frameworks/resf/README.md) (privado), pasta `docs/frameworks/resf/`. Ali ficam os contratos, os 26 passos (0 a 25) e os guias. O RESF v1 ainda é `CANDIDATE`: em uso, sem promoção a definitivo.

**Se houver divergência, vale esta ordem:** contratos C01 a C17 → guias do repositório oficial → este roteiro. A divergência é corrigida aqui. O que cada site adotou está no manifesto dele; aqui, em [`ADOPTION.yaml`](ADOPTION.yaml).

Versão de 27/12/2026. Validado no MoreVibra; o que ainda falta provar está na parte 7.
**W** = Wagner faz. **C** = Claude ou outra IA faz.

| O que você quer | Vá para |
|---|---|
| Página de um empreendimento em um portal que já existe | Parte 2 |
| Portal novo, com domínio próprio | Partes 3 e 4 |
| Ligar GA4, Google Ads, Pixel da Meta e gateway | Parte 4 |
| Conferir se está medindo | Parte 5 |
| Algo deu errado | Parte 6 |

**De onde vem cada etapa**

| Etapa | Passos oficiais | Contratos | Guia oficial a abrir junto |
|---|---|---|---|
| Decidir se o site ou a página deve existir; fatos | 0 e 1 | C01 | `CONSUMPTION_GUIDE.md` |
| Buscas, dona de cada intenção e mapa de páginas | 2 a 4 | C02 a C04 | `GUIA_SEO_NOVO_SITE_CANDIDATO_V1_2026-12-26.md` |
| Página, JSON-LD, texto, links, celular e conversão | 5 a 10 | C05 a C10 | `EXACT_PROJECT_PAGE_BUILD_STANDARD_V1_2026-10-11.md` e adendos de 26/12 |
| Medição, formulário, CRM e consentimento | 11 a 13 | C11, C12 e C14 | `KIT_NOVO_SITE_ORIGEM_E_ADS_CANDIDATO_V1_2026-12-26.md` e `WA_GATE_WHATSAPP_OBRIGATORIO_V1_2026-12-21.md` |
| Anúncio | 14 | C13 | O mesmo kit, seções 4 e 8 |
| Construção, testes e publicação | 15 a 22 | C15 e C17 | `templates/EXACT_PROJECT_PAGE_READINESS.template.yaml` |
| Acompanhamento e registro | 23 a 25 | C16 | `templates/POST_RELEASE_MEASUREMENT.template.yaml` |

---

## 1. Regras que valem sempre

1. **Nada inventado.** Preço, metragem, vaga, endereço, prazo e estágio só com fonte e data. Sem fonte, o dado fica fora da página.
2. **Mudança por branch e PR.** Merge, publicação no GTM e gasto com anúncio só com ordem do W. A ordem dada a um site não vale para outro.
3. **Consentimento primeiro.** Nada sai para Google ou Meta antes do aceite. E-mail e telefone só em hash e só com a autorização específica. Nome, nunca.
4. **Cada site com a sua medição.** Contêiner GTM, propriedade GA4, conjunto de dados da Meta e segredos próprios. Nunca aproveitar os de outro site.
5. **Segredo fora do Git e do chat.** Token, HMAC e ID do conjunto de dados só no painel da Cloudflare. O ID do Pixel também vai na constante do GTM. Estes repositórios são públicos.
6. **Formulário antes do WhatsApp.** Todo botão de WhatsApp abre o formulário. A conversa só abre depois que a Greenn confirma o cadastro.
7. **O cliente não sai do funil.** Sem link para portais, concorrentes ou site da incorporadora. Regras completas: `v1/RESF_CONVERSION_GUARDRAILS_2026-11-09.md`.
8. **Mudou o consentimento, W aprova o diff.** Vale para qualquer alteração em `consent*.js`.
9. **Texto para o comprador, nunca para nós.** A página não cita fonte consultada, catálogo, "referência comercial", "página regional", "quem pesquisa", "não presume" nem nome de formulário. Diz o que o imóvel tem, quanto custa, em que fase está e o próximo passo. Ressalva é curta: "Valor sujeito a alteração e à disponibilidade". A fonte do dado fica na documentação e na PR. Pergunta do FAQ muda no texto visível e no JSON-LD, iguais.

---

## 2. Página nova em um portal que já existe

### Antes de tudo. Esta busca já tem dona?
Uma página para cada intenção de busca. Se outra página do site já responde àquela busca, melhore a que existe. O método está no guia de SEO do repositório oficial.

### Passo 1. Juntar os fatos
Preencha antes de escrever código. Cada linha leva **fonte** e **data**.

| Fato | Observação |
|---|---|
| Nome oficial, incorporadora e estágio | Breve lançamento, lançamento, em obras ou pronto |
| Bairro, endereço e CEP | Dizer se é do empreendimento ou do estande |
| Metragens, dormitórios, suítes e vagas | Por tipologia |
| Preço "a partir de" e unidade | Só com tabela vigente. Sem ela, "Consultar valor" |
| Lazer e diferenciais | Só o que estiver documentado |
| Fotos e plantas | De origem autorizada, com a área exata em cada planta |
| Endereço da página | `/empreendimentos/<nome-com-hifens>/` |
| Busca principal da página | Uma só, sem outra página dona. Na página de empreendimento é o nome dele. Ver Passo 3 |

Dois documentos com valores diferentes: não escolha. Registre a divergência e pergunte ao W.

### Passo 2. Montar a página
Ordem dos blocos:

1. Topo com navegação.
2. Capa: **um** H1 com o nome, frase de venda, botão para o formulário e imagem já no HTML inicial.
3. Faixa única com **4 fatos**, nesta ordem: área e dormitórios, vagas, diferencial e bairro, estágio. No celular, 2 por 2. Se faltar a vaga documentada, peça exceção ao W; não troque por outro dado.
4. Valor e condições.
5. Diferenciais e lazer.
6. Galeria.
7. Plantas, cada uma com imagem e botão de pedido.
8. Localização: mapa sem clique para fora. Endereço exato só no rodapé.
9. Perguntas frequentes.
10. Formulário e rodapé padrão.

Texto de venda, sem se justificar: nada de "segundo o catálogo" ou "divulgado por".

### Passo 3. Google e IA
**Uma busca, uma página dona.** Antes de escrever o título:

1. Defina a **busca principal** da página. Empreendimento usa o próprio nome; região, guia e catálogo usam a busca que o cliente digita.
2. Anote as **secundárias**: variações que a mesma página responde (bairro, "à venda", programa).
3. Confira no mapa do portal se alguma já tem dona. Se tiver, reforce a página que existe em vez de criar outra. Trocar só preposição, plural ou "SP" por "São Paulo" não faz uma busca nova.
4. A busca principal aparece no título e no H1. Exceção só registrada no mapa, com o motivo.
5. Registre volume, fonte e data. Sem medição, escreva que não há.
6. Página de região precisa de texto próprio: comparar bairros, trajetos e plantas. Só a lista de cards repete a home.

| Portal | Mapa | Trava automática |
|---|---|---|
| **MoreVibra** | `data/palavras-chave.json`; textos das zonas em `data/regioes.json` | `npm run validate` recusa busca sem dona, busca com duas donas e título ou H1 sem a busca |
| **MoreTegra** | Regra em `MNT_EXACT_PROJECT_PAGE_READINESS_V1.md` (Search / SEO); mapa único ainda não existe | Falta |
| **MoreJardimDasPerdizes** | Não conferido | Não conferido |

Página que já está no Google: mudar título, H1 ou endereço só com motivo medido no Search Console e ordem do W.

- Título, descrição e canonical próprios.
- JSON-LD só com o que aparece na página. As perguntas visíveis precisam ser **idênticas** às do `FAQPage`.
- Preço no JSON-LD só se o mesmo preço estiver visível.
- Página no `sitemap.xml` e no `llms.txt`.

### Passo 4. Ligar a página ao site

| Portal | Onde mexer |
|---|---|
| **MoreTegra** | `src-greenn/empreendimentos/<nome>/index.html` · rota em `vercel.json` · `sitemap.xml` · `llms.txt` · card e lista de interesse em `src-greenn/preview/index.html` e `src-greenn/moretegra.js` · página do bairro em `src-greenn/regioes/` |
| **MoreJardimDasPerdizes** | `data/<nome>.json` · entrada em `build.mjs` · `indexPages` em `config/site.config.json` · `docs/FACT_PACK.md` |
| **MoreVibra** | Um item em `data/empreendimentos.json` · fotos com `scripts/media.py` · preço em `data/precos.json`. Página, bairro, busca e sitemap saem sozinhos |

No MoreTegra, os scripts de medição e formulário são **os mesmos da página irmã mais recente** do mesmo canal (SP ou RJ). Copie os `<script>` dela e troque, na tag `<html>`, **os quatro** dados da página: `data-moretegra-interest`, `data-mnt-page-identity`, `data-mnt-product-identity` e `data-mnt-route`. Se a rota ficar com o valor da página copiada, os eventos e o lead saem com o empreendimento errado. Páginas do Rio usam outro formulário e outro telefone: `scripts/lib/commercial-channels.mjs`.

### Passo 5. Testar
- MoreTegra: validadores em `scripts/validate-*.mjs`, que rodam sozinhos na PR. Visual pelo Local Live Sync, **sem Preview da Vercel**.
- JDP: `node build.mjs` e os testes em `tests/`.
- Vibra: `npm run build && npm run validate`, `python3 tests/fluxo.py` e `python3 tests/meta.py`.
- **Teste nunca vira visita.** Navegador de teste abre com proxy morto (`proxy:{server:"http://127.0.0.1:9",bypass:"<-loopback>,127.0.0.1,localhost,..."}`). Só entram no `bypass` o servidor local e hosts de imagem; Google, Meta, Greenn e `t.` nunca. Interceptar com `route` não basta: envio com `keepalive` escapa. É proibido aceitar cookies no site publicado sem esse bloqueio.
- Abrir no celular e no computador: capa, 4 fatos, galeria, plantas, formulário e WhatsApp.
- Metas no celular: LCP até 2,5 s, CLS até 0,1, INP até 200 ms.

### Passo 6. Publicar
1. W lê a página e autoriza o merge.
2. No MoreTegra, **sempre merge commit, nunca squash**: os validadores comparam commits fixos.
3. Conferir no ar: página abre, título certo, está no sitemap, formulário presente.
4. Pedir a indexação no Search Console. Conferir pela **Inspeção de URL**: o relatório de páginas atrasa. "Página com redirecionamento" para `http://` e para o endereço sem `www` é normal e não se valida.

**A medição já vem pronta.** Página nova não pede mudança em GTM, gateway, Meta nem nos públicos gerais. Só crie público próprio do empreendimento se ele for ganhar anúncio.

---

## 3. Portal novo

### Passo 0. Registrar a adoção do RESF
1. Decidir se o site novo se justifica ou se cabe em um que já existe. **Projeto novo não quer dizer domínio novo.**
2. Preencher o mapa de buscas e páginas antes de escrever código.
3. Criar o manifesto no repositório do site, a partir de `templates/CONSUMER_ADOPTION_MANIFEST.template.yaml`: módulos adotados, módulos adiados e o commit exato do RESF usado. **W aprova os módulos.** Sem manifesto, o site conta como "disponível, não adotado".

### Passo 1. O que o W precisa ter em mãos
- [ ] Domínio comprado e DNS na Cloudflare.
- [ ] Repositório no GitHub e projeto na Vercel.
- [ ] Nome público, CRECI e WhatsApp do atendimento.
- [ ] Formulário criado na Greenn: número do formulário, campos e opções.
- [ ] Responsável pela política de privacidade.
- [ ] Autorização da incorporadora, se o contrato dela exigir, para anunciar e tratar dados de terceiros.

### Passo 2. Partir do MoreVibra
Copie o repositório MoreVibra: um molde gera todas as páginas a partir de um arquivo de dados. Escolha uma **sigla** curta para o site (`mnt`, `jdp`, `mv`) e troque em todo lugar:

| Troca | Exemplo no Vibra |
|---|---|
| Prefixo dos eventos | `mv_page_view`, `mv_intent`, `mv_lead_success` |
| Objetos e chaves do navegador | `MVConsent`, `mv.consent.v3` |
| Identidade das páginas | `data-mv-page-identity`, `<empreendimento>_project` |
| Domínio aceito pelos scripts | `www.morevibraresidencial.com.br` |
| Dados do site | `site.config.json` |
| Termos proibidos | `scripts/validate.mjs`: IDs da incorporadora e dos outros portais |

Ao final, procure a sigla antiga no projeto inteiro. Não pode sobrar nenhuma.

O kit oficial aponta o **MoreJardimDasPerdizes** (commit `7bfd24e`) como referência do motor de origem do lead. O MoreVibra tem o mesmo motor e, desde 27/12, o teste `tests/attribution.mjs`; o `tests/attribution-e2e.py` só existe no JDP. Leve os dois junto. O teste tem que falhar se `form_placement` ou `intent_type` não forem enviados.

### Passo 3. Subir fechado
`indexar: false`, `formulario_ativo: false` e `gateway.ativo: false`. O site publica, mas fica fora do Google e não envia nada.

### Passo 4. Domínio
Na Vercel, adicione o domínio com e sem `www`. Na Cloudflare, use **exatamente** os registros que a Vercel mostrar, com proxy desligado (DNS only). Um endereço principal, o outro redireciona.

### Passo 5. Abrir
1. Resolver as divergências de dados.
2. Ligar `formulario_ativo` e enviar um cadastro de teste **autorizado pelo W**. Conferir na Greenn.
3. Fazer a parte 4.
4. Ligar `indexar`, cadastrar no Search Console e enviar o sitemap.

---

## 4. Medição, passo a passo

**A ordem importa.** Não pule etapas.

```
GA4 → GTM → Conjunto de dados da Meta → Gateway → Pixel no GTM → Site ligado → Testes
                     └→ GA4 vinculado ao Google Ads → Públicos → Tag do Google Ads → Conversão
Greenn → Make → Planilha (origem do lead e etapas da venda)
```

Existe uma proposta de padrão oficial de medição para várias marcas, a PR 25 do repositório oficial, ainda em rascunho. Enquanto não for aprovada, serve de conferência, não de regra.

### 4.1 GA4 (W)
1. Criar a propriedade e o fluxo web do site. Anotar o código `G-…`.
2. **Administrador > Coleta e modificação de dados > Coleta de dados**:

| Bloco | Deixar |
|---|---|
| Indicadores do Google (Google Signals) | **Ligado**. Sem ele, o público de remarketing pode não encher |
| Dados fornecidos pelo usuário | Ligado, se o site envia o hash com autorização |
| **Detecção automática** desses dados | **Desligada**. Ela procura e-mail, telefone e nome no texto da página |
| Dispositivo e local granular | Ligado |
| Personalização de anúncios | Permitida |
| Confirmação de coleta | "Eu confirmo", com a política de privacidade já no ar |

3. **Fluxo de dados > Medição otimizada: desligada.** O site já envia os próprios eventos. Ligada, o Google cria outros por conta própria (`page_view` em mudança de endereço, `form_start`, `scroll`) e a contagem deixa de ser só a nossa. É o padrão do MoreTegra desde 11/09/2026.
4. Marcar `generate_lead` como evento principal e conferir o valor padrão. Preço de imóvel nunca é valor de conversão.

### 4.2 GTM base (W importa, C gera o arquivo)
1. Criar o contêiner web.
2. **Admin > Import Container**, com o arquivo base do site.
3. Conferir no Preview e publicar.

Resultado: GA4, mapa de calor (Clarity) e consentimento, com tudo negado até o aceite.

### 4.3 Conjunto de dados da Meta (W)
1. No Gerenciador de Eventos, portfólio **SWL**: **Conectar dados > Web**. Nome: `SWL - <Site> - Production`.
2. Deixar assim:

| Opção | Deixar |
|---|---|
| Eventos automáticos | Desligado |
| Configuração básica | Desligada |
| Correspondência avançada automática | Desligada |
| Detalhes da página por IA e "enviar outros parâmetros" | Desligados |
| Cookies próprios | Ligados |

3. **Não clique em Conectar na API de Conversões com a Meta.** Quem envia é o nosso gateway. No portfólio, a opção correta é **"Nunca conectar todos os conjuntos de dados de uma vez"**.
4. Gerar o token em **Configurações > API de Conversões**, na opção **"Configurar sem a Dataset Quality API"**. Copie e cole direto na Cloudflare. Ele aparece uma vez só.

### 4.4 Gateway na Cloudflare (C prepara, W digita os segredos)
Um único servidor (`swl-tracking-gateway`) atende todos os sites. Cada site é um projeto separado.

1. **C** gera a configuração do projeto, com sigla, domínio e chave pública, no repositório do gateway.
2. **W**, em **Workers & Pages > swl-tracking-gateway > Settings > Variables and Secrets**, cria três itens do tipo **Secret**:
   - `DATASET_ID_<SIGLA>`: ID do conjunto de dados.
   - `TOKEN_<SIGLA>`: token da etapa anterior.
   - `HMAC_<SIGLA>`: chave aleatória. No Mac, este comando gera e já copia:
     ```
     openssl rand -base64 32 | tr '+/' '-_' | tr -d '=\n' | pbcopy
     ```
3. Na variável `PROJECTS_CONFIG`, **acrescentar** o projeto. **Nunca apagar os que já estão lá.**
4. Em **Domains**, adicionar `t.<domínio do site>`.
5. Abrir `https://t.<domínio>/readyz`. Precisa mostrar `"ready":true,"live":true`.
6. Conferir que os outros sites continuam entregando eventos.
7. Na zona do domínio, criar a regra de limite de pedidos do gateway, igual à do MoreTegra. Os valores estão no `docs/DEPLOY.md` do gateway e na própria regra.
8. Copiar a mesma configuração para o `wrangler.jsonc` local. Sem isso, a próxima publicação por linha de comando apaga o projeto novo.

### 4.5 Pixel e remarketing no GTM
1. **C** gera o arquivo: acrescenta o site em `gtm/gera.mjs`, no gateway, e roda `node gtm/gera.mjs`.
2. **W** importa com **Merge** e **Rename conflicting tags**. Devem aparecer **16 itens "Added", 0 "Modified" e 0 "Deleted"**. Se algo vier modificado ou excluído, cancele.
3. Abrir a variável `CONST - Meta Pixel ID`, trocar `PREENCHER` pelo ID do conjunto de dados e **clicar em Save**.
4. Deixar `CONST - Google Ads ID` com `PREENCHER`. Assim o remarketing não dispara antes da hora.
5. **Submit > Publish**.

### 4.6 Ligar no site (C prepara, W autoriza)
Nos sites feitos a partir do MoreVibra, um interruptor só (`medicao.gateway.ativo: true`; no JDP, `gateway.enabled`) liga, ao mesmo tempo:
- o envio à Meta;
- o aviso de cookies citando Google **e Meta**;
- a política de privacidade com Meta, remarketing, servidor próprio e conta Google.

Quem já tinha aceitado o aviso antigo vê o banner de novo. A Meta só recebe depois da nova confirmação.

### 4.7 Google Ads (W)
1. No GA4: **Administrador > Vínculos de produtos > Google Ads > Vincular**, conta da SWL.

| Opção | Deixar |
|---|---|
| Publicidade personalizada | Ligada |
| Codificação automática | "Ativar (recomendado)". Sem ela, clique pago pode aparecer como orgânico |
| Acesso do Google Ads ao Analytics | Ligado |
| **Criar conversões** | **Desligado** por enquanto |

2. Criar os públicos da parte 4.8.
3. Com a política nova no ar, trocar `PREENCHER` em `CONST - Google Ads ID` pelo número que vem depois de `AW-`, só os dígitos. **Não é o número da conta.** Ele fica em **Google Ads > Ferramentas > Central de dados > tag do Google Ads**. Publicar o GTM.
4. **Antes da primeira campanha**, seguir a parte 4.10. Conversão com nome próprio e meta própria: a conta é a mesma de todos os sites, e uma conversão solta nas metas padrão pode mudar o lance das campanhas dos outros.

A tag do Google Ads vale para a conta inteira. Por isso a lista automática "Todos os visitantes" mistura os sites. **Use os públicos do GA4, que são separados por site.**

### 4.8 Públicos no GA4 (W)
**Administrador > Exibição de dados > Públicos-alvo > Novo público-alvo > Criar um público-alvo personalizado.** Troque `XX` e `xx` pela sigla do site.

| Nome | Regra | Dias |
|---|---|---|
| `XX \| Home visitors \| 180d` | `page_view` · `route` igual a `/` | 180 |
| `XX \| Home visitors \| 540d` | A mesma | 540 |
| `XX \| Project visitors \| 180d` | `page_view` · `page_identity` contém `_project` | 180 |
| `XX \| Project visitors \| 540d` | A mesma | 540 |
| `XX \| Commercial intent \| 90d` | `xx_intent` | 90 |
| `XX \| WhatsApp intent \| 90d` | `xx_intent` · `contact_channel` igual a `whatsapp` | 90 |
| `XX \| Form start no lead \| 30d` | `xx_form_start`, **excluindo permanentemente** `generate_lead` | 30 |
| `XX \| Lead success suppression \| 540d` | `generate_lead`. Serve para **não** anunciar a quem já é lead | 540 |
| `XX \| Google paid visitors \| 90d` | Dimensão "Origem / mídia da sessão" igual a `google / cpc` | 90 |

Página especial, como a do Minha Casa, Minha Vida, ganha um público com `route` igual ao endereço dela.

- O GA4 começa sempre com **30 dias**. Ajuste a duração em cada um.
- "Salvar" cinza quer dizer condição vazia. Apague a linha sobrando no ⊗.
- `google / cpc` não aparece na lista antes do primeiro anúncio. Digite à mão.
- "0 destino selecionado" é normal. O Google Ads recebe pelo vínculo. Não conecte o Mailchimp.
- A regra `_project` vale para os sites feitos a partir do MoreVibra. No MoreTegra, nem toda página usa esse final; lá os públicos usam o endereço `/empreendimentos/`.
- No MoreTegra, os públicos da home usam o endereço completo da página. Nos sites novos use `route`, que não quebra com os códigos de anúncio no link.
- Remarketing precisa de tamanho mínimo. A referência registrada é 100 pessoas ativas em 30 dias por lista; confira a regra do Google na hora de anunciar.

### 4.9 Públicos na Meta (W)
**Gerenciador de Anúncios > Públicos > Criar público > Público personalizado > Site.** Fonte: o conjunto de dados **deste** site. O máximo da Meta é 180 dias.

| Nome | Regra | Dias |
|---|---|---|
| `XX \| Meta \| Site visitors \| 180d` | Todos os visitantes do site. Já cobre o `PageView`, não crie outro para ele | 180 |
| `XX \| Meta \| Project visitors \| 180d` | Evento `ViewContent` | 180 |
| `XX \| Meta \| Project visitors \| 30d` | Evento `ViewContent` | 30 |
| `XX \| Meta \| WhatsApp intent \| 90d` | Evento `Contact` | 90 |
| `XX \| Meta \| Lead suppression \| 180d` | Evento `Lead`. Serve para **excluir** | 180 |

Rótulo, se quiser usar: **Públicos engajados > Outros usuários engajados**. Não use "Leads qualificados" nem "Clientes".

### 4.10 Origem do lead, CRM e anúncio
**Página do pedido (28/12/2026, ordem do W):** todo formulário, de qualquer site, atual ou futuro, envia `conversion_page` com o caminho da página, sem parâmetros e sem depender de aceite. Vai para a coluna Página de conversão da planilha. Não usamos `page_id` da Greenn. Campanha, referência e identificadores continuam só com aceite; no Rio (Form 47) vale o mesmo desde 29/12/2026, só para escolhas feitas no banner a partir dessa data (`RJ_ORIGIN_FROM` nos dois runtimes, igual à data da política).

As telas, os campos e as fórmulas estão no **kit oficial** (`KIT_NOVO_SITE_ORIGEM_E_ADS_CANDIDATO_V1_2026-12-26.md`). Não copie de memória. A ordem é:

1. **Ficha do site** (seção 2 do kit).
2. **Greenn, etiqueta:** uma por site, aplicada pelo formulário, com duas automações (Entrar e Sair) que avisam o Make com atraso de `00:01`. Sem o atraso, o lead chega sem origem.
   **Greenn, CRM:** em Formulário > Configurações, pipeline **Imoveis**, etapa **Inicio**. Em outro pipeline não existem as colunas Visita Agendada e Ganho, e a venda nunca volta ao Google.
3. **Make:** acrescentar o formulário e a etiqueta novos aos filtros. Sem isso, o lead entra na Greenn e **não chega à planilha**.
4. **Planilha:** uma linha nova na aba Sites, com etiqueta, nome e as duas conversões. A data fica **vazia** até o Google Ads estar ligado à planilha: sem data, o site está pausado e nada é enviado.
5. **UTM no nível da campanha.** Modelo de rastreamento vazio e codificação automática ligada:
   ```
   utm_id=<site>-cmp-000001&utm_source=google&utm_medium=cpc&utm_campaign=<produto>-<objetivo>-<praca>-<aaaamm>&utm_content=rsa-{creative}&utm_term={keyword}
   ```
   Cada `utm_id` é usado uma vez só. O modelo para Meta e TikTok **ainda não foi definido**.
6. **Google Ads, três conversões por site**, todas sem valor e com contagem "Uma":

   | Conversão | Categoria | Ação | Janela |
   |---|---|---|---|
   | `<Site> (web) generate_lead`, vinda do GA4 | Enviar formulário de lead | Principal | 30 dias |
   | `<Site> - Visita agendada` | Lead qualificado | Secundária | 90 dias |
   | `<Site> - Venda` | Lead convertido | Secundária | 90 dias |

   Não aceitar a sugestão de "tentativa de envio". Depois, abrir cada conversão de visita e venda, **Conectar fonte de dados** > Google Sheets. O Google pede a autorização da conta: **quem aceita é o W**, uma vez por conversão. Filtro: `Conversion_Name` igual ao nome da conversão. Campos: só data, `Order_ID` e GCLID. O Google preenche o GBRAID sozinho: trocar para "Nenhum".
7. Preencher a data do site na aba Sites.
8. Campanha criada **pausada**. Ativar depende de ordem do W.

### 4.11 Velocidade real (Web Vitals)
Página nova herda: o `consent-v3.js` carrega `resf-web-vitals.js` depois do aceite de análise. Não coloque o arquivo na página nem o edite aqui; a origem é o RESF oficial, `v1/WEB_VITALS_PADRAO_CANDIDATO_V1_2026-12-28.md`. O evento é `resf_web_vitals`. Para chegar ao GA4, o GTM precisa do acionador e da tag descritos lá. `scripts/validate-web-vitals.mjs` bloqueia a PR com página sem medição.

---

## 5. Como saber se está medindo

Teste com o site no ar, em janela anônima, com a extensão TagHound ou a aba Rede.

| Ação | Tem que acontecer |
|---|---|
| Abrir e não aceitar | Nenhum envio a Google ou Meta |
| Recusar e navegar | Nenhum envio |
| Aceitar em uma página de empreendimento | GA4: `page_view`. Meta: `PageView` e `ViewContent` |
| Clicar no WhatsApp | GA4: `xx_intent`. Meta: `Contact` |
| Digitar no formulário | GA4: `xx_form_start` |
| Enviar o cadastro de teste | Página `/obrigado/`, GA4 `generate_lead` e Meta `Lead`, **uma vez** |
| Recarregar `/obrigado/` | Nenhum `Lead` novo |
| Abrir cada página, com o Google Ads ligado | `viewthroughconversion/<número do Ads>` uma vez por página |

- **Grave desde antes de abrir o site.** Gravação começada no meio perde a origem, a home e a busca.
- **Feche as outras abas do site.** Se o aceite for refeito com outras abas abertas, cada uma passa a valer e manda o próprio `PageView`. Não é duplicação.
- **Lead na Greenn:** confira `project_name`, `form_placement`, `conversion_page`, `original_referrer` e `ga_session_id`. O `event_id` da Greenn nasce no envio e é **diferente** do ID do `Lead` na Meta, que nasce na página de obrigado. É assim de propósito.

- **Deduplicação:** o `eid` do evento da Meta é igual ao `event_id` gravado no gateway. Na Meta, a aba de desduplicação confirma no dia seguinte.
- **Gateway:** os eventos aparecem como `delivered` na tabela `events`.
- **Aviso normal:** "For dynamic ads only: content_ids missing". Só vale para anúncio com catálogo.
- **PageView sem ID ao usar o botão Voltar:** é o próprio Pixel contando a volta. Não afeta Lead nem Contact.

---

## 6. Problemas que já tivemos

| Problema | Causa | Solução |
|---|---|---|
| WhatsApp sem `form_start` | O medidor só enxergava o formulário da página | O evento precisa cobrir também o formulário do modal. **Pendente no MoreTegra** |
| Pixel contou depois da recusa | Botão Voltar traz a página da memória com o aceite antigo | Trecho `pageshow` no `consent.js` do MoreVibra. O JDP já tem. **Verificar no MoreTegra** |
| Lead entra, mas nunca vira visita ou venda no Google | Formulário ligado a um pipeline antigo da Greenn. Aconteceu no JDP até 27/12 | Parte 4.10, item 2. Lead antigo precisa ser movido à mão |
| Teste automático mandou evento real para a Meta | O bloqueio do teste não pegava envios com `keepalive` | Navegador de teste com proxy inválido, sem rede nenhuma |
| Clicou em "Receber condições" e o assunto continuou em "Agendar visita" | A página com seletor de unidade acrescenta a unidade ao assunto, e o botão procurava o texto exato | Corrigido no MoreTegra em 27/12: o botão aceita o assunto seguido de ` — ` e a unidade. Página nova com seletor usa esse formato |
| Uma oferta aparece como projeto separado no GA4 | Card com nome novo (ex.: `Garden Design \| 62 m²`) fora da lista `PROJECT_NAME_OVERRIDES` | No MoreTegra, cada card novo entra na lista dos cinco arquivos: `src-greenn/moretegra.js`, `src-greenn/modules/moretegra.measurement.js` e, em `src-greenn/preview/`, `runtime.js`, `runtime-resf-phone-v1.js` e `measurement-core.js` |
| Página de anúncio sem tag do Google Ads | Tag do Ads instalada só em outro site | Arquivo `GTM-…_remarketing.json` do gateway. **Nunca** instalar a tag de outro site, que leva junto o GA4 dele |
| Público do Google Ads zerado | GA4 sem vínculo, Signals desligado ou site sem visita | Partes 4.1 e 4.7 |
| Projeto novo sumiu do gateway | Publicação com `wrangler.jsonc` antigo | Etapa 8 da parte 4.4 |
| GA4 com uma `page_view` a mais, sem o nosso `xx_event_id` | Vista uma vez no MoreVibra em 27/12. A medição otimizada estava ligada e consegue gerar esse evento. É a hipótese principal, **não provada** | Desligar a medição otimizada (parte 4.1) e conferir se volta. Não afeta lead nem Meta |
| Import do GTM alterou item existente | Importação sem Merge | Cancelar e importar com Merge e Rename |

**Voltar atrás**
- **MoreVibra e MoreJardimDasPerdizes:** desligar o interruptor (`medicao.gateway.ativo` ou `gateway.enabled`) e publicar. Aviso e política voltam juntos.
- **MoreTegra:** não tem esse interruptor. Voltar o GTM à versão anterior ao Pixel e reverter a integração por PR, conforme `docs/measurement/GATEWAY_META_SITEWIDE_2026-12-16.md`, parte 6. O item abaixo para o envio do servidor, mas não o Pixel.
- **Servidor de todos os sites de uma vez:** `LIVE_SEND_ENABLED = "false"` no gateway. O Pixel do navegador continua até o GTM ser revertido.
- GTM: **Versions** > versão anterior > **Publish**.

---

## 7. Situação de cada site em 27/12/2026, noite

| Item | MoreTegra | MoreVibra | MoreJardimDasPerdizes |
|---|---|---|---|
| GA4 e GTM | ✅ | ✅ | ✅ |
| Pixel e gateway | ✅ | ✅ | ✅ ligado em 27/12 |
| Tag do Google Ads (remarketing) | ✅ ligada em 27/12 | ✅ | ✅ ligada em 27/12 |
| Públicos no GA4 | ✅ 15 | ✅ 10 | ✅ 10 |
| Públicos visíveis no Google Ads | ✅ enchendo | ✅ chegaram, ainda em zero | ✅ enchendo; 5 novos em 27/12 |
| Públicos na Meta | Não conferido | ✅ 5 | **Falta** (parte 4.9) |
| Medição otimizada do GA4 desligada | ✅ | ✅ | ✅ |
| Lead chega à planilha com origem | ✅ | ✅ | ✅ |
| Três conversões no Google Ads | ✅ | ✅ | ✅ |
| Visita e venda ligadas à planilha | ✅ | ✅ em 27/12 | ✅ |
| Teste do motor de origem | ✅ | ✅ 44 casos | ✅ |
| Manifesto de adoção do RESF | ✅ | **Falta** | **Falta** |

**Cyrela e AW Realty:** etiqueta, formulário, Make, linha na planilha e conversões de visita e venda prontos, com o envio pausado. Os sites ainda **não** seguem o RESF; o levantamento está no repositório oficial.

**Decisão revogada:** o contrato de públicos de 22/09/2026 proibia a tag direta de remarketing no MoreTegra. O W revogou em 27/12/2026, ao pedir o mesmo padrão em todos os sites. A tag só dispara depois do aceite.

**iPhone, MoreVibra, 27/12:** Safari e navegador do Instagram entregaram `PageView` e `Contact` pelo gateway; `ViewContent` visto no do Instagram. O lado do Pixel não aparece nesse teste.

**Não provado:** envio do Pixel no iPhone, desduplicação do MoreVibra e do JDP no painel da Meta, e uma conversão real saindo da planilha no modelo de vários sites.

---

## 8. Onde está cada detalhe

**Repositório oficial** (`Blogs-sites-portais-seo`, `docs/frameworks/resf/`)

| Assunto | Documento |
|---|---|
| Início para pessoas e para IA | `README.md`, `CONSUMPTION_GUIDE.md` e `AI_INSTRUCTIONS.md` |
| Contratos, módulos, padrões e limites | `v1/CONTRACT_REGISTRY.yaml`, `v1/MODULE_REGISTRY.yaml`, `v1/PATTERN_REGISTRY.yaml` e `v1/KNOWN_LIMITATIONS.md` |
| SEO de site novo | `v1/GUIA_SEO_NOVO_SITE_CANDIDATO_V1_2026-12-26.md` |
| Página de empreendimento, requisitos 01 a 06 | `v1/EXACT_PROJECT_PAGE_BUILD_STANDARD_V1_2026-10-11.md` |
| O que mudou depois na página | `v1/EXACT_PROJECT_ADENDOS_OUT_NOV_CANDIDATO_V1_2026-12-26.md` |
| UTM, Greenn, Make, planilha e Google Ads | `v1/KIT_NOVO_SITE_ORIGEM_E_ADS_CANDIDATO_V1_2026-12-26.md` |
| Evidências e telas do Google Ads | `v1/LEAD_ORIGEM_E_RETORNO_ADS_CANDIDATO_V1_2026-12-23.md` |
| Formulário antes do WhatsApp | `v1/WA_GATE_WHATSAPP_OBRIGATORIO_V1_2026-12-21.md` |
| Fichas para preencher | `templates/` |

**Neste repositório e no gateway** (`v1/` é a pasta ao lado deste arquivo)

| Assunto | Documento |
|---|---|
| Padrão completo da página | `v1/EXACT_PROJECT_PAGE_BUILD_STANDARD_V1_2026-10-11.md` |
| Regras de conversão e canais SP/RJ | `v1/RESF_CONVERSION_GUARDRAILS_2026-11-09.md` |
| Formulário e telefone internacional | `v1/RESF_FORM_VISUAL_INTERNATIONAL_PHONE_2026-11-26.md` |
| Fotos e desempenho | `docs/performance/RESPONSIVE_MEDIA_DELIVERY_STANDARD_V1.md` |
| Teste local sem Preview | `docs/governance/MNT_LOCAL_LIVE_SYNC_VALIDATION_STANDARD_V1.md` |
| Formulário antes do WhatsApp | `docs/measurement/WA_GATE_WHATSAPP_OBRIGATORIO_2026-12-21.md` |
| Origem do lead (UTM e cliques) | `docs/measurement/FORM46_ATTRIBUTION_ENGINE_P0_2026-12-22.md` |
| Meta e gateway no MoreTegra | `docs/measurement/GATEWAY_META_SITEWIDE_2026-12-16.md` |
| Públicos do MoreTegra | `docs/attribution/MNT_GA4_AUDIENCE_MANUAL_RUNBOOK_V1_2026-09-22.md` |
| Servidor de medição | Repositório privado SWL-Tracking-Gateway, `docs/` |

Se este roteiro divergir de um padrão específico, vale o padrão específico, e a divergência é corrigida aqui.

**Manter vivo:** toda mudança em medição, consentimento, formulário ou molde de página atualiza este arquivo na mesma PR.

## Histórico
- 26/12/2026: primeira versão. Junta o padrão de página, o gateway, o GTM e o que foi configurado no MoreVibra.
- 27/12/2026, correção: a versão anterior se apresentava como roteiro único e não citava o repositório oficial. Entraram a ordem de autoridade, os passos e contratos, o manifesto, a busca antes da página, a medição otimizada desligada e a parte 4.10.
- 27/12/2026, noite: JDP com Meta e remarketing, MoreTegra com remarketing, planilha única para todos os sites, conversões do MoreVibra e a regra do pipeline da Greenn.
- 27/12/2026: MoreVibra validado de ponta a ponta, públicos da Meta (4.9), conferência do lead na Greenn e cuidados ao gravar o teste.
- 27/12/2026: regra "uma busca, uma página dona" no Passo 3, com o mapa e a trava do MoreVibra, e como ler a indexação no Search Console.
- 28/12/2026: `conversion_page` obrigatório em todo formulário, inclusive Form 47 e sem aceite; política ajustada.
- 28/12/2026: origem da visita também no Rio (Form 47), com a política atualizada e o banner igual; vale a partir de 29/12.
- 28/12/2026: parte 4.11, velocidade real do visitante com o arquivo único do RESF. Falta a tag no GTM.
- 28/12/2026: 39 páginas (home, blog e simulador) ganharam identidade no `<html>`; Tatuapé e Sacomã deixaram de usar a de Alto do Ipiranga. `validate-page-identity.mjs` bloqueia página do sitemap sem nome ou com nome repetido.
- 30/12/2026: CAPIITOLO e DSG Itaim passam a entregar o conteúdo completo no HTML; antes o servidor mandava uma casca e o navegador montava a página. Regra para toda página nova: texto, H1, preço e perguntas já vêm no HTML servido. Trava: `scripts/lib/static-pages-snapshot-20261230.mjs`. Os arquivos em `experiments/` dessas duas páginas viram histórico.
- 30/12/2026: linguagem do comprador nas páginas de imóveis, guias de bairro, home e studios (regra 9). Trocas exatas em `scripts/lib/approved-text-deltas-20261230.json`.
- 31/12/2026: a mesma linguagem no RIIO by Piero Lissoni. A faixa de fatos ganhou legendas novas e trava nova em `riio-componentes-aprovados.json`; capa, formulário e rodapé não mudaram.
- 30/12/2026: os testes de navegador da MoreTegra passam a rodar com proxy morto. Exceção: `qa/cro/s01-browser.mjs` e `s02-browser.mjs`, já desatualizados antes desta mudança; não rodar sem atualizar e bloquear a rede.
