# MoreNumTegra — Mapa OSM estático + copy "A" + medição de WhatsApp: handoff (2026-12-04)

Status: **ESTADO + DECISÕES + ANTI-REGRESSÃO + PENDÊNCIAS + PROMPT**. Nada foi mesclado, publicado ou gasto em mídia nesta conversa.
Autoridade: Wagner. Código, PRs e auditoria: Claude.
`main` verificada ao vivo (GitHub API) às 19h de 04/12/2026: `db4d5c8ebbd43f4c27c510e22dab1f87410ad419`.
Cópia deste documento: projeto Claude `claude/handoff-mapa-osm-whatsapp-2026-12-04.md` e este arquivo no repositório (branch `docs/handoff-mapa-osm-20261204`).

---

## DIVERGÊNCIA MATERIAL (teste de defasagem do `CLAUDE.md`)

O topo de `docs/NEXT_SAFE_ACTION.md` e de `handoffs/CURRENT.md` no `main` (db4d5c8e) é de **26/11/2026**. Depois dessa data foram mesclados 14 PRs: #665, #666, #667, #668, #669, #670, #671, #672, #673, #674, #677, #679, #680 e #682 (o último em 03/12, consentimento/medição). O kit de estado está **defasado**. Este handoff **não** reescreve `NEXT_SAFE_ACTION.md` (registro autoritativo): isso exige decisão e autorização do Wagner. Nova conversa deve declarar essa divergência e pedir decisão, não escolher uma ação por conta própria.

## 0. Onde está cada coisa (para não perder nada)

| O quê | Onde |
|---|---|
| Mapa aprovado do Key Moema (imagem final, 1600x900, 154 KB) | branch `test/key-moema-mapa-osm-20261204` (PR #684), `assets/resf/key-moema/mapa-key-moema-osm-1600.webp` |
| Página do Key Moema com o bloco completo | mesma branch, `src-greenn/empreendimentos/key-moema/index.html`, ponta `add724f3` |
| Copy A nas 24 páginas | branch `feat/copy-mapa-whatsapp-a-20261204` (PR #685), ponta `9a3f251b` |
| Print original do Key Moema (OSM tela cheia, 2560x1600) | esta branch, `docs/sfjm/map-osm-20261204/key-moema-print-osm-2560x1600.webp` |
| Bloco HTML do cartão do mapa (referência) | `docs/sfjm/map-osm-20261204/key-moema-map-block.html` |
| CSS do cartão (classes `map-*`) | `docs/sfjm/map-osm-20261204/key-moema-map-css.txt` |
| Tabela das 24 páginas (slug, nome, bairro, WhatsApp, família de classe) | `docs/sfjm/map-osm-20261204/paginas-copy-a.tsv` |
| Script que aplicou a copy A em lote | `scripts/map-osm/apply-copy-a.py` (rodar da raiz do repositório) |
| Script de captura de tela dos cartões (Playwright + Chrome headless) | `scripts/map-osm/screenshot-map-cards.py` |
| Script de recolor | `scripts/map-osm/recolor_osm.py` — **ATENÇÃO, ver seção 3: é aproximação, não o processo original** |

## 1. Estado verificado

| Item | Estado |
|---|---|
| PR #684 — Key Moema com mapa OpenStreetMap estático | **aberto, rascunho**, ponta `add724f3`. Wagner testou e disse "ficou ótimo, eu aprovo" sobre o visual. **Merge não autorizado.** |
| PR #685 — copy "A" do mapa em 24 páginas | **aberto, rascunho**, ponta `9a3f251b`. **Merge não autorizado.** |
| CI do #684 | **falhando**: bootstrap, postal, lastmod, four-route-browser, regression. Causa **não investigada**. |
| CI do #685 | **falhando**: schema-parity, postal, factual-offer, bootstrap, regression, lastmod, schema-quality, verify, four-route-browser. Causa **não investigada**. |
| Já falham na main (local) | `validate-bem-moema-ap0202-product-offer`, `validate-commercial-channels-rj-sp`. Parte do vermelho do CI pode ser herdada. |
| Branch combinada `test/combinado-mapa-copy-20261204` | **não existe**. Oferecida (#684 + #685, só teste, nunca main). Wagner não respondeu. |
| Vercel | só faz deploy da `main`; não há preview por branch. |

## 2. Decisões do Wagner

1. Mapa estático de OSM no lugar do iframe do Google (zero requisição ao Google; resolve a questão de consentimento do mapa).
2. O mapa mostra nomes de rua, mas só dá **noção** de região: balão com o nome do bairro e pino vermelho na **região**, não no prédio. Cores parecidas com o Google Maps.
3. Clicar em qualquer ponto do mapa ou no botão abre o WhatsApp.
4. **Copy A (aprovada):** título "<Empreendimento> · <Bairro>". Texto: "Quer saber exatamente onde fica? Toque no mapa ou use o botão e receba a localização pelo WhatsApp." Botão: "Receber localização exata". Mensagem do WhatsApp: "Olá! Vim pelo mapa da página do <Empreendimento> e quero receber a localização exata."
5. O bloco do mapa é uma **segunda via de contato** para quem não preenche o formulário. **Nunca** induzir a evitar o formulário (nada de "sem formulário").
6. Variante de botão para teste futuro: "Solicitar endereço".
7. Padronizar a copy A em todas as páginas. O link de crédito do OSM deve ser pequeno (9px).

## 3. O que foi feito e o que NÃO está reproduzível (leia antes de gerar mapas)

### Estrutura do bloco (família `map-*`; as páginas `mnt-map-*` têm a mesma estrutura com outro prefixo)
`div.map-card > div.map-visual > (img.map-img + span.map-pin(label + svg) + a.map-hit + a.map-credit)`, depois `div.map-actions > (span > strong + small) + a.map-whatsapp[data-map-cta="receber-localizacao-exata"]`. HTML completo em `key-moema-map-block.html`; CSS em `key-moema-map-css.txt`. O pino é HTML/SVG por cima da imagem (a imagem não contém balão nem pino). Pino SVG: preenchimento `#d7263d`, contorno e ponto `#8f1424`.

### Imagem do mapa — o que se sabe e o que se perdeu
- Processo: print de tela cheia do OSM (2560x1600) → recorte 16:9 em torno do centro escolhido → recolor → 1600x900 → WebP q80.
- Key Moema: centro do recorte **(1400, 1000)** no print, largura de recorte **~1990 px** (confirmado por busca de correlação com o arquivo aprovado).
- Paleta do mapa aprovado, deduzida por comparação (origem OSM → destino): terreno `242,238,234`→`241,239,238`; prédios (preenchimento) `216,208,202`→`241,239,238`; áreas cinza-esverdeadas `198,198,180`→`241,239,238`; vias brancas `254,254,254`→`255,255,253`; vias amarelas `246,214,170`→`252,223,155`; vias laranja `236,182,158`→`246,195,131`; parques e demais cores (texto, ícones, hospitais) **passam sem alteração**.
- **O que se perdeu:** o script original foi digitado em linha de comando e não foi salvo. O mapa aprovado também **achata a hachura densa das casas** (some o desenho das quadras e ficam só os contornos maiores). `scripts/map-osm/recolor_osm.py` reproduz as cores e o recorte, mas **mantém a hachura**: diferença média de ~15/255 contra o aprovado, visualmente mais "carregado".
- **Regra anti-regressão:** o arquivo aprovado do Key Moema é a **referência visual**. Todo mapa novo deve ser mostrado ao Wagner **lado a lado** com o do Key Moema antes de entrar em página. Se o resultado ficar mais carregado, o próximo passo é implementar o achatamento (suprimir traços finos de prédio, manter contornos longos e texto) e medir contra o Key Moema.
- Servidores de tile do OSM são bloqueados no sandbox: não contornar. Os mapas vêm dos **prints do Wagner** (tela cheia do OSM no Chrome do Mac: Control+Command+F para tela cheia, Command+Shift+3 para o print; nome do arquivo `mapa-<bairro>-osm.png`).
- A tentativa de exportar pela aba do OSM foi abandonada (campo de escala corrompe para 15500).

### As 24 páginas (copy A)
Ver `paginas-copy-a.tsv`. Regras que o script aplicou: nome vem do texto antigo do WhatsApp ("…do X."); bairro vem do parâmetro `q` do iframe do Google; **cada página mantém o seu número de WhatsApp** (SP `5511960779328`; RJ `5511951667227` para Claris Casa e Clube, Claris Rosas, Gaea, Kronos, Gran Thai, Singular). Os nomes no TSV aparecem com `&amp;` onde há "&" (é o HTML escapado; não é erro).
**Fora do escopo:** Ayla Moema, Chez Vous Moema e Viso Moema (hoje o botão leva a `/regioes/moema/`), e o bloco do CAPIITOLO (gerado por `src-greenn/preview/runtime-resf-phone-v1.js`).

## 4. Medição (WhatsApp)

- O clique no mapa hoje é `mnt_intent` (`intent_type: whatsapp_contact`) com `placement: "content"`; não dá para separar do resto. `mnt_intent` **não** é evento-chave no GA4 (chave: purchase, close_convert_lead, qualify_lead, generate_lead). "Primário/secundário" é conceito do Google Ads, não do GA4.
- GA4 `G-57M2XR0CY2`, GTM `GTM-PGCR4R47` (workspace 15 é candidato, não publicado; rollback = versão 13). Arquivos: `src-greenn/preview/measurement-core.js`, `consent-v3.js`, `measurement-form.js`.
- generate_lead (04/11–03/12): 10 eventos / 7 usuários (período anterior: 2 / 2).
- **Proposta de diff, aguardando consentimento** (`src-greenn/preview/measurement-core.js`, linha 78): trocar `?"floating":"content"` por `?"floating":t.closest(".mnt-map-card,.map-card")?"map":"content"`. Sugestão: PR de medição separado. Mexe em motor de medição: **só com consentimento explícito**, via diff.
- Criar o evento `whatsapp_click` no GA4: ação do Wagner na interface.
- Wagner relatou que leads qualificados chegam pelo WhatsApp e só o formulário é medido. **Não respondido:** como esses leads são registrados hoje (CRM, planilha, conversa) e quem atende.
- Google Ads: conversões não verificadas (o conector Adspirer Search Ads esgotou as 15 chamadas; volta em 12/12/2026). Alternativa: print de Metas → Conversões → Resumo. Contas: SWL Consultoria de imoveis `5608694042` (ativa); `1138110078` e `6806074089` (não ativadas); Bing SWL `187321744`.

## 5. Erros já cometidos (não repetir)

1. Pino no centro da imagem, longe do Key Moema → resolvido com pino de região.
2. Atalho do Windows (F11) para usuário de Mac → usar Control+Command+F.
3. Copy A esquecida depois da escolha → só valer como feito o que está commitado.
4. Copy com "sem formulário" → proibido.
5. Live sync "não mudou" → era a branch errada, não defeito do script.
6. Geocode da Vila Nova Conceição caiu no interior de SP; palpite caiu em Itaim Bibi → centro **ainda não definido**.
7. `browser_batch` bloqueado uma vez; saída do JS do Chrome truncada → usar ações simples e consultas pequenas.
8. O Wagner pediu para eu "acessar o Mac"; o chat **não está ligado a computador**. Não prometer leitura do `sfjm-menu.js`.

## 6. Mecânica

- Páginas estáticas em `src-greenn/empreendimentos/<slug>/index.html`, uma linha só (minificadas).
- Live sync do Wagner: `SFJM-LIVE.command` → `node ~/.sfjm/core/runtime/lvr/sfjm-menu.js` (LVR). Serve `/Users/WagnerFernandes/SFJM/projects/MoreNumTegra` na porta 8081 (ou a próxima livre se a 8080 estiver ocupada) e **serve a branch que estiver ativa no clone**. Para ver a mudança, a branch certa precisa estar ativa.
- GitHub só via REST (`gh api`; GraphQL bloqueado). Push: `git -c push.negotiate=true`. Rascunho → pronto: `POST /pulls/{n}/ccr/ready_for_review`. Merge: `PUT /pulls/{n}/merge`, só com ordem do Wagner.
- Chrome headless: Playwright com `executable_path=/usr/bin/google-chrome`, `--no-sandbox`, `python3 -I`. Servidor local para teste: `python3 -m http.server 8099`.
- WhatsApp SP `5511960779328`; RJ `5511951667227`. Mensagens antigas em outras páginas usavam "Por favor me envie a localização exata do X."
- Validadores: `validate-m5-06-cta-form-journey.mjs` e `validate-resf-conversion-guard.mjs` passaram localmente. `validate-resf-html-regression` e `validate-resf-v2-postal-address-contract` só rodam de verdade no CI. O M5-06 exige iframe do Google em várias páginas (Ledge, Soma, Zahle, YPY, Bem, Mozae, Bueno…): **precisa ser reescrito antes de estender o cartão OSM a elas**.
- Duas variantes de destino de clique a tratar ao estender o OSM: `map-hit` (família `map-*`) e `mnt-map-hit` (família `mnt-map-*`).

## 7. Pendências (ordem sugerida)

1. **Investigar o CI do #684 e do #685**, separando o que já falha na main do que os PRs causaram.
2. Wagner: responder se quer a branch combinada de teste (`test/combinado-mapa-copy-20261204`). Sem ela, ele troca de branch entre #684 e #685 no clone.
3. Wagner: "pode mergear" explícito de cada PR, só depois do CI verde ou das exceções explicadas.
4. Wagner: decidir Ayla, Chez Vous e Viso Moema, e o bloco CAPIITOLO.
5. **14 mapas restantes**: Moema, Lapa, Perdizes, Higienópolis, Jardins, Brooklin, Cidade Jardim, Tatuapé, Sacomã, Alto do Ipiranga, Península, Parque das Rosas, Barra da Tijuca, Vila Nova Conceição. Os links do OSM com o centro de cada bairro foram enviados numa conversa anterior e **não estão guardados aqui**: gerar de novo (e confirmar centros de Vila Nova Conceição e Barra da Tijuca; centros em estação podem precisar de ajuste). Seguir a regra anti-regressão da seção 3.
6. Wagner: consentimento do diff `placement: "map"`; criar `whatsapp_click` no GA4.
7. Plano do teste A/B do botão ("Receber localização exata" vs "Solicitar endereço"): sugestão por página, 2+ semanas, páginas comparáveis; não escrito.
8. Em aberto de antes: publicação do GTM workspace 15 pelo Wagner, teste de produção das quatro modalidades de consentimento, testes de lead com analytics negado (SP Form 46, RJ Form 47), PR A (máscara do Clarity em "só analytics"), item 4 desatualizado do documento de auditoria. Detalhes nos documentos `claude/*consent-v3*` do projeto.

---

## PROMPT PARA COLAR EM NOVA CONVERSA

Continuamos o projeto **Imobiliário — Sites Tegra e Cyrela**, repositório `wagnerjfjunior/MoreNumTegra` (moretegra.com.br), sob governança **SFJM**. Eu sou o Wagner, corretor, não desenvolvedor: linguagem simples, passos executáveis, análise detalhada e baseada em fatos, nunca superficial. Não invente preço, metragem, endereço, data ou métrica.

**Primeiro, obrigatoriamente:**
1. Resolver a `main` ao vivo e checar o estado dos PRs #684 e #685 e da branch `docs/handoff-mapa-osm-20261204`. Não afirmar estado sem consultar.
2. Ler no projeto `claude/handoff-mapa-osm-whatsapp-2026-12-04.md` **inteiro**, principalmente as seções 3 (o que não é reproduzível) e 5 (erros a não repetir).
3. Usar o mapa aprovado do Key Moema (`assets/resf/key-moema/mapa-key-moema-osm-1600.webp`, branch do #684) como referência visual de qualquer mapa novo.

**Regras fixas:** mudanças só por branch e PR, nunca na `main`. Merge, deploy, publicação e gasto em mídia só com minha aprovação explícita. Não mexer no motor de medição sem meu consentimento a um diff. Copy humanizada, sem clichês de IA e sem induzir a evitar o formulário. Sem PBN nem compra de links.

**Onde paramos:** mapa OSM estático no Key Moema (#684) e copy "A" do mapa em 24 páginas (#685), ambos em rascunho e com CI falhando por causa ainda não investigada. Eu aprovei o visual, mas não autorizei merge. A branch combinada de teste não foi criada. O script de recolor original se perdeu; existe uma aproximação documentada.

**Tarefas, nesta ordem:**
1. Investigar o CI do #684 e do #685 e separar o que já falha na main do que os PRs causaram.
2. Criar a branch combinada de teste se eu confirmar.
3. Receber meus prints dos 14 bairros e gerar os mapas, comparando cada um com o do Key Moema antes de ligar à página (e, se ficar mais carregado, implementar o achatamento da hachura dos prédios).
4. Medição: PR separado com `placement: "map"` (só com meu consentimento ao diff) e orientar o `whatsapp_click` no GA4.

Comece com um diagnóstico executivo curto do estado verificado.

## FIM DO PROMPT
