# Formulário 46 · teste local da atribuição

Na raiz do MoreNumTegra, com Node.js 22 ou 24, rode `node scripts/lvr-form46.mjs`.
Abra no navegador o endereço local impresso no terminal. O script gera um relatório HTML temporário
fora da árvore do site. Nenhuma dependência externa é necessária.

O relatório permite alternar entre os dois clientes, página e modal, quatro origens e quatro escolhas
de consentimento. O teste substitui rede, cookies, armazenamento e confirmação comercial em memória.
A opção com 33 parâmetros usa dados sintéticos de várias plataformas. Não é uma meta de preenchimento
para tráfego real. Um cadastro direto ou sem consentimento terá menos campos.

Os testes comparam o POST interceptado com o evento de sucesso no adaptador de agradecimento.
O ensaio do modal cobre o envio, sem abrir o WhatsApp. O LVR convencional mantém o bloqueio de
POST real fora do host comercial. Nenhum teste aqui comprova persistência na Greenn ou entrega ao Make.

## Escopo e limites

- Base de preparação: 907b623f31fb59b395b3993d58aaefe1327a982a. Apenas SP, formulário 46.
- Contexto comercial quando disponível, dados analíticos e publicitários segundo as respectivas permissões.
- Origem preservada na sessão da aba desde o P0 #733: [FORM46_ATTRIBUTION_ENGINE_P0_2026-12-22.md](FORM46_ATTRIBUTION_ENGINE_P0_2026-12-22.md). Cookies seguem lidos no envio.
- Sem confirmação válida da Greenn não há marcador de sucesso. A página de agradecimento mantém o
  comportamento anterior para marcadores antigos e para o formulário 47.
- A referência fixa de runtime.js é 700613a48d71156e3aa7f8e059f375783975db22. Preservar por merge commit.
- A homologação com lead em produção será conduzida pelo responsável comercial.

## Promoção e reversão do formulário 46

Base main antes da mudança: 907b623f31fb59b395b3993d58aaefe1327a982a.
Apenas documentação desde o último deploy em produção, 9c0f6792ced1889f0cb26906572ec714d8044ad1.
Projeto Vercel morenumtegra, origem www.moretegra.com.br, deploy anterior READY
`dpl_2DABhqzJYjoYgHGyHWopD4FBGhqP`. Conferir novamente os aliases antes de agir.

1. Após o merge, confrontar SHA do deployment com o commit de merge e verificar os dois runtimes,
   o adaptador de agradecimento, Ária e uma página RJ. Não gerar conversão de teste automaticamente.
2. Interromper os testes se houver falha de cadastro, perda de ACK ou do redirecionamento,
   cartão ou conversão duplicada, divergência de ID entre POST e evento, regressão RJ ou envio
   de identificadores sem autorização. Guardar horário, rota, ID de QA e nomes dos campos sem valores.
3. Com autorização do Wagner, confirmar se há mudanças posteriores. Se não houver, em incidente
   crítico restaurar o deployment anterior pelo Instant Rollback da Vercel. Se houver mudança posterior,
   não restaurar o site inteiro sem avaliar o impacto. Conferir os aliases e os arquivos servidos.
4. Para alinhar o GitHub, criar branch a partir da main atual. Usar `git revert -m 1 <SHA-do-merge>`
   apenas no merge deste PR, resolver conflitos revisando alterações posteriores, verificar se a referência
   anterior do validador foi restaurada, abrir PR e cumprir revisão, CI e autorização de merge.
   Após rollback instantâneo, confirmar se a promoção automática foi retomada antes de promover o revert.
5. Verificar novamente versões, consentimento, formulário, ACK e /obrigado/ sem duplicidade.
   A reversão não exclui registros externos nem desfaz transmissões. Reconciliar os IDs de QA
   separadamente. Não reenviar formulários. Não alterar Greenn, Make, GTM ou DNS.
