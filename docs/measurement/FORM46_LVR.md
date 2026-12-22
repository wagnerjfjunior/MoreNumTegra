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
- Consulta da URL atual e cookies disponíveis no envio. Não preserva a primeira campanha em navegação interna.
- Sem confirmação válida da Greenn não há marcador de sucesso. A página de agradecimento mantém o
  comportamento anterior para marcadores antigos e para o formulário 47.
- Antes de promover, revisar o snapshot congelado de runtime.js em scripts/validate-mercado-editorial-20261028.mjs.
  Esta branch de teste mantém a referência original e altera o runtime, portanto a comparação estrita falhará.
- Homologação externa e publicação dependem de autorização própria.
