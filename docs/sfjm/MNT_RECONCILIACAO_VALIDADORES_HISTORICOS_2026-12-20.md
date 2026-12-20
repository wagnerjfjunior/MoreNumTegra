# SFJM — Reconciliação dos validadores históricos (Mercado, RIIO, Órbita) — 20/12/2026

Mandato: comentário 7894512878 do PR #725 (autorizado por Wagner). Este PR é corretivo e separado do #725. **A revisão focal do #725 (comentário 7894234814) não é aprovação deste PR**, e este PR não aprova nem altera os formulários do #725.

## 1. Escopo e limites
- Branch `fix/resf-reconcile-historical-gates-20261220`, criada da main live `295e0c5a6ca9a20ff1a51a1d5f4e76aedcff4b71` (#724).
- Só scripts, um teste novo, um workflow que **adiciona** gate, um JSON de aprovação e este documento. **Nada** de runtime, página comercial, sitemap, GTM/GA4/Ads/Greenn/gateway, política/consentimento, dados comerciais ou produção. Sem lead real. Sem merge e sem deploy.
- Nenhum gate apagado ou afrouxado: cada exigência revogada foi trocada por guarda de não restauração (mais restritiva) ou por igualdade exata com referência imutável.

## 2. Estado de partida (fato)
| Item | Valor |
|---|---|
| Main live | `295e0c5a6ca9a20ff1a51a1d5f4e76aedcff4b71` |
| Head do #725 | `5f624d040a905f5902a01bfe73d8fd79c7c5c5d4` |
| CI do #725 | 2 vermelhos (Mercado `draft-quality`, Órbita `verify`), idênticos na base e no head |
| Release G01 aprovado | `da69974eb1a959401cad92406eff458a1e2649fd` (#659–#661) |

Os dois workflows são path-filtrados e nunca rodaram na main; o #725 só os acionou por tocar `blog/mercado`, a página do RIIO e a do Órbita.

## 3. TASK 01 — Mercado (`validate-mercado-editorial-20261028.mjs`)
Prova de aprovação + igualdade (blob na main = blob no commit; commit é ancestral da main; último commit que tocou o arquivo):

| Script | Snapshot antigo | Novo snapshot (SHA completo) | Blob (main = commit) | Origem |
|---|---|---|---|---|
| `runtime.js` | `3389f77e` (#600) | `1c2c2fd7d4ce299bcd834009c97b609ac98ff743` | `8beefbdd3c50…` | #717 gateway Meta + checkbox opcional |
| `measurement-core.js` | `bbe59c7a` | `7c0778896abf01e96cfa068f8ad013fd8fd223f0` | `f9c0fbccd3fb…` | CRO S01, enums governados |
| `measurement-form.js` | `8fe1043a` (#561) | `091394dee22f934928cf21d14cbc7fbef1bb798f` | `775eb8a9a17d…` | #700, início do Form46/47 |

- Comparação exata mantida (`assert.equal` do conteúdo contra `git show <sha>:<arquivo>`). Todas as demais asserções intactas.
- Novo: cada referência precisa ser SHA de 40 hex; ref curta ou móvel reprova.
- Regra de manutenção: novo snapshot só por PR próprio que cite o PR aprovado que alterou o script.

## 4. TASK 02 — RIIO (`validate-riio-editorial-review-20261028.mjs`)
**Form (L7).** O hash `2de3acfa…` era o de #561 (12/11). O form mudou depois **pelo G01 aprovado** (`f7a48d8c` → `7755f574`, release `da69974e`): seletor internacional de telefone, consentimento e atributos agênticos. No head da main o form é idêntico ao do release G01 (`42a12854…`).
- Nova referência: blob imutável de `da69974e`, igualdade byte a byte. `riio-componentes-aprovados.json` agora guarda esse hash, com entrada de histórico, e o validador exige que o JSON bata com o blob.
- Compatibilidade com #725 sem dependência circular: se `scripts/lib/form-privacy-notice-delta-20261220.mjs` existe, o form deve ser o do G01 **menos** a remoção exata do aviso do RIIO (via `applyFormPrivacyNoticeDelta`); se não existe, deve ser idêntico ao G01. Nunca os dois estados.
- Contrato RJ explícito: `data-form-id="47"`, `form_id=47`, `data-resf-region="RJ"`, nunca 46, e lista de ids/names dos campos igual à referência. Nenhum ID trocado, nenhuma normalização de HTML, nenhum hash arbitrário.
- Hash de `hero` e `facts` continuam no JSON e passam.

**Rodapé (L51/L55).** Rastro no git: o contrato (#561) tinha o link `tel:+5511951667227` sem atributo. O G01 (`7755f574`, release `da69974e`) acrescentou **somente** `style="text-decoration:underline;text-underline-offset:3px"` ao link. Mesmo número, mesmo texto, mesmo canal. O rodapé da main é idêntico ao do release G01.
- Validador alinhado: `RIO_CONTACT` com o atributo + igualdade exata do rodapé com o do release G01 + paridade com o rodapé Tiel (troca só de contato e aviso) + ausência de Sabrina/CRECI, tudo mantido.
- **Decisão de confirmação para Wagner (não bloqueante):** não há documento que cite esse `style` por nome. Está num release que o proprietário aprovou e o `R6` do guardrail RESF trata de texto/endereço, não de link. Se o sublinhado não deve existir, o pedido é de PR própria de produção; este PR não toca o rodapé.

## 5. TASK 03 — Órbita (`validate-orbita-commercial-schema-parity.mjs`)
Prova de que a quebra é de uma única decisão: o validador **passa** em `cc78efe0^` e falha em `cc78efe0` (23/11/2026, "Livelo e FGTS, últimas unidades e FAQ SEO"), com o mesmo conjunto de falhas até a main. Decisão: `docs/frameworks/resf/v1/RESF_ORBITA_PAGE_MODEL_2026-11-23.md` §§3, 4, 5, 8, 11, 12. `docs/BLOCKED_ACTIONS.md` (24/11) proíbe restaurar `Product`/`Offer` com preço histórico ou disponibilidade não comprovada.

Camada nova, complementar: `assertG01ApprovedSnapshot` (igualdade exata com o G01, com testes negativos já embutidos).

| Antigo (linha original) | Por que não vale mais | Novo (mais restritivo) |
|---|---|---|
| L17, L18 galeria editorial de 3 fotos do bairro | §8: três imagens Wikimedia e créditos removidos | `neighborhood-gallery` = 0; sem `wikimedia/wikipedia` |
| L33 `<section class="facts">` exato | agora tem `aria-label` | exatamente uma banda `facts`, quatro facts com rótulos fixos |
| L34 "Vagas por tipologia · confirmar" | §3: banda única, ticker eliminado | string proibida; banda de 4 facts exigida |
| L37 Product e Offer únicos | §12 + BLOCKED_ACTIONS | `Product`, `Offer`, `AggregateOffer`, `OfferCatalog`, `PriceSpecification`, `UnitPriceSpecification` proibidos; propriedades `offers`, `price`, `priceCurrency`, `lowPrice`, `highPrice`, `availability`, `priceValidUntil`, `itemOffered` proibidas em qualquer nó; `priceRange` sem dígito |
| L53, L54 secundário = 1ª imagem de `section.full` | §§5, 11: secundário passou à figura de lazer de `#oportunidades` | secundário = exatamente uma `<img>` visível com `src` e `alt` iguais a `contentUrl` e `caption`; distinto do visual full |
| L57, L58 quatro FloorPlans | §12 removeu o AP0609 (69 m²) | três FloorPlans fixos (`1d`, `2d`, `3d`); AP0609/69 m² proibidos |
| L67–L69 plan69 | idem | guarda de não restauração |
| L70, L83 `Product.image` | Product removido | `ApartmentComplex.image[0]` = ImageObject primário |
| L75–L78, L81 ids/preço do Offer | idem | coberto pela guarda de tipos/chaves |
| L79, L82 `data-orbita-unit`, R$ 343.900, R$ 645.800 | §4 "Consultar Valor" | proibidos `data-orbita-unit`, `343.900`, `645.800`, `343900`, `645800`, "Unidade 1814/1305/2408"; "Consultar Valor" exatamente uma vez |
| L80 sem seletor 2408 | continua válida | generalizada acima |
| L87 sem `availability` | continua válida | generalizada para o grafo inteiro |
| L91 "Unidade 1814 · 1 dormitório" | revogado | proibido |

Mantido sem mudança: IDs canônicos, seis primeiras FAQ, 12 FAQ em paridade HTML/JSON-LD, Form 46, WhatsApp, endereço/CEP, CRECI, `ContactPoint`, `RealEstateAgent`, `Service`, imagem primária, 15 plantas oficiais, tour 360, OG, hero. Os links antigos `?unidade=` seguem só mapeando tipologia (§4): o script é exigido byte a byte, sem preço e sem disponibilidade.

Nenhum preço, disponibilidade, galeria ou característica foi inventado ou restaurado.

## 6. Testes (comandos e resultados)
Tudo com Node 22. `RIIO_JSDOM_MODULE` aponta para `jsdom@26.1.0` instalado fora do repo.

**Só este PR (base = main `295e0c5a`)** — todos exit 0: `validate-mercado-editorial-20261028`, `validate-riio-editorial-review-20261028`, `test-riio-gallery-20261028`, `validate-orbita-commercial-schema-parity`, `test-consent-v3` (41 casos, 157 páginas), `test-upd-form-checkbox` (12), `test-gateway-meta` (27), `validate-consent-v3-migration` (157 documentos), `validate-resf-html-regression` (7 páginas), `validate-resf-v2-postal-address-contract` (23).

**Combinação deste PR + head exato do #725 (`5f624d04`)** em worktree descartável, merge sem conflitos: os mesmos 10 comandos, todos exit 0. Os 51 HTML alterados pelo #725 são iguais à saída de `applyFormPrivacyNoticeDelta(main, path)` (51/51, 41 Form46 e 10 Form47: 4 com `form_id` no formato `name="form_id" value`, 6 com `data-form-id` no `<form>`). Ramo RIIO "delta presente" exercitado.

**Harness negativo** `scripts/test-historical-gates-negative-20261220.mjs`, 44 casos (3 controles positivos + 41 mutações), em `git worktree` descartável com scripts/docs sobrepostos; o repo real não é tocado:
- Mercado: 1 byte em cada um dos 3 scripts; ref curta; drift da página RIIO.
- RIIO: Form47→46 (hidden e atributo), byte extra no form, campo removido, estado do aviso errado para a árvore, telefone do rodapé, estilo do link, contato SP/Sabrina no rodapé RJ, hash do JSON adulterado, hero alterado.
- Órbita (cada caso roda com o validador completo **e** com a camada G01 isolada para provar a guarda específica): Product, Offer, `availability`, `priceRange` numérico, `data-orbita-unit`, `R$ 343.900`, mapper `?unidade=` com disponibilidade, Form ID, FAQ visível ≠ JSON-LD, galeria restaurada, FloorPlan AP0609, telefone, ID do ImageObject.

## 7. CI deste PR
Workflows acionados por caminho (registrar o resultado no corpo do PR): `Mercado editorial 11 draft gates` (validador Mercado e `scripts/*riio*`), `Orbita commercial structured data parity` (validador Órbita) e o novo `Historical gates negative tests 20261220` (adiciona gate; não pula nenhum). Os demais workflows são path-filtrados e não são acionados por estes arquivos; a prova local deles está na seção 6.

## 8. Integração (para ChatGPT) e rollback
1. Revisão independente deste PR. A revisão do #725 não vale para ele.
2. Com CI verde e aprovação de Wagner, mesclar **primeiro** este PR (a main fica coerente sozinha: seção 6).
3. Atualizar a branch do #725 com a nova main (merge, sem force-push). **Nenhum hash ou edição extra é necessária**: o validador do RIIO detecta o módulo de delta e passa a exigir o estado "sem o aviso". Conferir que Mercado e Órbita ficam verdes no CI do #725.
4. Não pré-aprovar nada por comparação local: a combinação foi provada localmente, mas só o CI do #725 depois da atualização comprova no repositório.
5. Rollback: `git revert` do commit deste PR devolve os validadores ao estado anterior (vermelho conhecido). Sem efeito em runtime ou produção.

## 9. Limitações
- Sem QA visual, sem pós-deploy, sem GTM/GA4/CRM, sem Vercel Preview. Validação estática e de CI.
- O validador do RIIO usa existência do módulo de delta para escolher o estado. É determinístico e fechado (um arquivo que só entra por PR), mas é uma convenção: se o módulo for renomeado, o estado "sem aviso" deixa de ser aceito (falha segura).
- Outros workflows path-filtrados podem ter divergências latentes que nunca rodaram na main; não foram varridos além dos três do mandato. Sugestão futura, fora deste PR: rodar também em `push` para a main.
