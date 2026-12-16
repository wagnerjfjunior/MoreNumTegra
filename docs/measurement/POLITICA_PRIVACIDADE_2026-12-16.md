# Política de Privacidade — publicação em /politicadeprivacidade/ (16/12/2026)

Ordem do Wagner em 16/12/2026: publicar a política em `moretegra.com.br/politicadeprivacidade`.

## O que entra
- `politicadeprivacidade/index.html` (página estática servida direto pela raiz do deploy, com `trailingSlash`; carrega o `consent-v3.js` singleton; o botão "Gerenciar cookies" do rodapé vem do gerenciador).
- Sem alteração em `vercel.json` (a pasta na raiz já resolve `/politicadeprivacidade/`; tocar o `vercel.json` aciona o workflow `mercado-editorial`, cujo validador compara `runtime.js` a um snapshot antigo e falha por motivo alheio a esta PR).
- Fica fora de `src-greenn/`, então as contagens fixas de 157 páginas dos validadores não mudam.

## Decisões de redação (origem: minuta v0.1 revisada, Doc privado)
- Controlador identificado por nome, cidade e e-mail de contato. **CPF, CRECI e endereço residencial ficaram fora do texto público**: o CRECI está sem confirmação (297.586F informado; 209.905-F é o da Sabrina no rodapé do site) e o CEP não foi informado. A LGPD (art. 9º, III) exige identificação e contato do controlador; avaliar com o advogado se CPF/endereço devem constar.
- Prazo de retenção do formulário redigido de forma genérica (tempo necessário ao atendimento e a obrigações legais). Prazo numérico: decisão pendente.
- Transferência internacional (art. 33): o texto não afirma mecanismo (cláusulas-padrão não verificadas); oferece o e-mail para informação. Pendente de revisão jurídica.
- Papéis de Tegra/Cyrela/Green Sales (controlador, operador, conjunto): não definidos; o texto cita a incorporadora de forma genérica.
- Links das políticas de Google, Microsoft, Vercel e Cloudflare conferidos em 16/12/2026; o da Meta não pôde ser aberto pela ferramenta (robots) e está sem conferência.
- O texto descreve o checkbox opcional e o "Aceitar todos" que NÃO marca o aceite: vale a partir do deploy da PR #717. Publicar esta página antes da #717 deixa a descrição adiantada em relação ao banner.

## Não coberto
- Link para a política no banner/checkbox (vai na PR #717).
- Link no rodapé das páginas estáticas (157 HTMLs): fora desta PR.
- morejardimdasperdizes.com.br e jordanacyrela.com.br: política própria pendente.
- Revisão por advogado de LGPD: **não realizada**.
