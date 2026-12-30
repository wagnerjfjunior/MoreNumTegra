# Garden Design: galeria de fotos (Issue #752, 29/12/2026)

## Causa
As 6 fotos da Helbor devolviam 404. A Helbor mudou o caminho dos arquivos de `/storage/development/` para `/storage/media/development/`. As 2 fotos da Tegra (living 62 e 76 m²) seguiam com HTTP 200. O script marcava o seletor antes de a foto carregar e não tratava erro, por isso a foto anterior ficava na tela.

## O que mudou
- 24 ambientes: os 2 livings da Tegra, sem alteração, e 22 perspectivas da página oficial da Helbor, que participa da realização: https://helbor.com.br/empreendimentos/garden-design-private-park-residence (consulta em 29/12/2026).
- As 22 imagens ficam em `assets/resf/garden-design/`, em WebP de 1400 e 800 px. A página deixa de depender do endereço da Helbor. Os nomes seguem as legendas da fonte, com um ajuste: "Academia" continua como "Fitness", como já estava na página.
- Foto, legenda, contador e seletor mudam juntos, só depois de a foto carregar. Só o último pedido vale. Foto com erro: o seletor avisa e mantém a atual; a seta pula para a próxima.
- Setas, teclado (setas, Home, End) e gesto lateral no celular.
- Linha `.secondary-amenities` removida. A lista de lazer continua no FAQ e nos dados estruturados.

Não mudaram: título, descrição, H1, dados estruturados, preços, Form 46, WhatsApp, consentimento, medição e as demais páginas.

## Governança
`scripts/lib/garden-gallery-delta-20261229.mjs` autoriza só estas substituições no teste de igualdade, com teste negativo. Nenhum validador foi relaxado.

## Limites
- Gestos testados com eventos simulados no Chromium; não testado em iPhone físico nem no Safari.
- A Vercel não gera Preview de branch neste repositório (`vercel.json`); a validação antes do merge foi local.
- A navegação da galeria do Garden não gera evento de medição, como antes.

Reversão: `git revert -m 1` do merge.
