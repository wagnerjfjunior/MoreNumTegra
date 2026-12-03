# Consent V3 — reparo de mensuração em quatro rotas

Base observada: cfead0173d61f5f55bad6316491493397a1470e8. Autorização do proprietário: corrigir em branch isolada, preservar GTM em Preview; sem merge/publicação.

## Evidências
Tag Assistant USER_REPORTED: aceite total; ausência de eventos em DSG Itaim e CAPIITOLO; dois mnt_page_view no Ária e Elo Duo. A origem duplicada foi confirmada no código: dois emissores locais coexistiam com measurement-core/form. Os shells DSG/CAPIITOLO usavam document.open/write/close e sobrescreviam a versão do manager na atualização de URLs. A substituição do Document é hipótese causal para a perda de conexão; não se declara causa de ausência de rede comprovada antes dos testes.

## Delta
- Ária/Elo: somente remover emissores legados; preservar fallback de imagens e interesse. Core/form compartilhados controlam consentimento e eventos. Preservar placement dos CTAs anteriormente mensurados.
- DSG/CAPIITOLO: manter Document, montar head/body editorial e ativar scripts em ordem; não reescrever URL do manager. Preservar a transformação comercial/SEO, formulário, conteúdo e URLs.
- Snapshots G01/G02: aplicar transformação exata aos baselines históricos e manter comparação byte a byte, com negativos. Não afrouxar outras rotas.
- Teste Chromium: cinco escolhas por quatro rotas, interceptação local de rede, sem enviar analytics reais. Não substitui validação Tag Assistant/GTM real.
- Sem alterar JSON GTM, endpoint Greenn, preços, sitemap ou campanhas.

## Gates
CI, Preview visual/funcional, auditoria Claude, nova autorização de merge, validação pública com Tag Assistant, Clarity em Network, Form46/47 e generate_lead. Não declarar produção homologada antes das evidências.
