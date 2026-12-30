# Fotos da Helbor fora do ar em 7 páginas (29/12/2026)

Ordem do Wagner, 29/12/2026, depois da #752/#753. Mesma causa: a Helbor mudou `/storage/development/` para `/storage/media/development/` e o endereço antigo devolve 404.

| Página | O que passou a usar |
|---|---|
| `/blog/bairros-sao-paulo/`, `/blog/bairros-sao-paulo/lapa-vila-anastacio-como-escolher/`, `/blog/mercado/valorizacao-imobiliaria-lapa-sao-paulo/`, Jerivás, `/regioes/` | A mesma vista aérea, no arquivo da Green já usado na home (`Vista_aerea_Rua_Jardim.webp`) |
| `/regioes/lapa/` | A mesma vista aérea. No card e no dado estruturado do Elo Duo, a fachada oficial do Elo Duo: antes apontavam para a vista aérea, com a legenda "Fachada do Elo Duo" |
| Nova Vivere | A vista aérea da Green e 5 perspectivas (Family Space, Rua Jardim, detalhe da fachada, piscina, fitness), hospedadas em `assets/resf/nova-vivere/` |

As trocas incluem imagem de compartilhamento e dados estruturados, onde usavam o endereço antigo. Só mudaram endereços de imagem: texto, títulos, preços, formulários, WhatsApp e medição são os mesmos. `scripts/lib/helbor-media-delta-20261229.mjs` autoriza só essas trocas, com contagem exata e teste negativo.

Reversão: `git revert -m 1` do merge.
