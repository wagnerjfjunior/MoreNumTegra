# Validação pós-merge do badge de WhatsApp (07/12/2026)

Contexto: o PR #691 (MoreNumTegra) e o PR #18 (Caminhos) foram mesclados em 06/12 pelo Wagner. Entre o fim do trabalho do Claude e o merge, três commits foram feitos por outra IA (377976a7 lastmod, e49db6f3 allowlist, 18a0f6d3 gate Tièl). Este documento registra a validação independente deles.

## Resultado por item
- Lastmod: 22 URLs atualizadas; check "Sitemap lastmod" verde no head 18a0f6d3. Caminhos: 6 URLs, verde no head 493c56d.
- Allowlist: `REGION_PATHS` lista exatamente 13 regiões; `src-greenn/regioes/index.html` e `/rio/` ficam fora (coberto por `test-commercial-badges-v1.mjs`). Somados aos 9 empreendimentos = 22.
- Gate Tièl: comparação exata contra a base pinada (25a3e554 = main antes do PR) + delta do badge; testes negativos mantidos (Form 46→47 e width 32→31 devem falhar). Não houve afrouxamento genérico.
- CI do head exato 18a0f6d3: 20 workflows em success. Caminhos 493c56d: 3 em success.
- Produção: HTML do badge (bem-moema, regioes/moema, tiel), measurement-core.js idêntico à main, `data-placement="map"` no Caminhos e lastmod 2026-12-06 conferidos ao vivo.
- Os 2 validadores locais RESF falhavam por falta do snapshot f1324ef2 no clone raso; após `git fetch` passam (ambiente, não regressão).

## Validador permanente
`scripts/test-commercial-badges-v1.mjs` (+ workflow e fixture): Playwright 360/390/430, click e tap, ícone interno, navegação interceptada, teclado, foco, imagem real, sem emissão sem consentimento. Resultado contra a main: PASS, 31 rotas, 279 interações.

## Avisos conhecidos (não bloqueantes)
chateau-jardin sem aria-label; faixa de consentimento cobre o badge até a escolha (3 rotas amostradas; `--mt-consent-offset` não definido com Consent V3).
