# MNT — Consentimento centralizado no banner e redução de fricção no formulário

- Data: 20/12/2026.
- Estado: CANDIDATO local, não integrado. Autorização de publicação separada.
- Base live verificada: main `256788ac554e8cc73edf751ee325b6f140b94434` (#723).
- Autoridade funcional: solicitação do Wagner em 20/12 para que "Aceitar todos" selecione todas as opções, retirar o checkbox comercial, permitir personalização posterior e simplificar a comunicação mantendo transparência.
- Divergência reconciliada no escopo: a decisão de 16/12 (#717/#719/#720) deliberadamente salvava `save(true,true,false)`; o pedido de 20/12 substitui essa regra quando esta mudança for aprovada e integrada. NEXT_SAFE_ACTION de 16/12 não registra #721 e #723; não inferir a situação live de GTM/Worker/Ads nem alterar essas frentes.

## Contrato candidato

- Primeira visita: somente essenciais ativos. "Aceitar todos" concede analytics, marketing e UPD. "Recusar todos" nega as três opções.
- Personalizar permite analytics e marketing sem UPD; UPD exige ambos. Desativar um pré-requisito desmarca UPD; reativar não o concede automaticamente. Reabrir preferências restaura a escolha salva.
- Form46/47: `MNTUPD.attach` mantém somente o link à política, sem frase extra, gerenciamento duplicado ou checkbox de publicidade. Não muda contrato Greenn, ACK, captura, conversão, deduplicação, hash ou gateway.
- Registros anteriores não são elevados: `upd=false` continua falso; `updNotice:1` permanece inválido para Google+Meta; consentimentos explícitos v2 com os mesmos destinatários/finalidade continuam válidos. Nenhuma coleta de hashes antes de submissão consentida e ACK válido.
- Revogar somente UPD não recarrega nem limpa cookies de análise/publicidade. Se a gravação falhar, tenta remover registro anterior e aplicar tombstone de sessão; a revogação em memória permanece válida.
- Política de privacidade acompanha comportamento e preserva explicação de hash (não é anonimização), destinatários, finalidade, prazo e possibilidade de revogação.
- Aviso proposto: "Usamos cookies para melhorar sua navegação e apresentar anúncios de imóveis mais relevantes. Ao aceitar todos, você também autoriza o compartilhamento do seu e-mail e telefone, quando fornecidos, de forma protegida e segura com o Google e a Meta para medir os resultados dos anúncios. Recuse ou personalize a qualquer momento."
- Escala autorizada em 20/12: Form46/47 (44/10 documentos HTML comerciais, 54 total) e Form48 JDP (7 páginas comerciais, PT e ZH). JDP mantém somente Google; CYR não alterado. Novos formulários de lead devem reutilizar o componente de privacidade central e cumprir a allowlist/contrato CRM do respectivo Form ID; nenhum ID novo é habilitado por inferência. Teste de cobertura evita reintroduzir consentimento publicitário nos formulários.

## Validação

Execução local/offline a partir do clone da main, em 20/12:
- `node scripts/test-upd-form-checkbox.mjs`: 12 PASS na versão final, incluindo cobertura das 54 páginas.
- `node scripts/test-consent-v3.mjs`: PASS (41 reportados, 157 HTML completos, 4 fragmentos; asserção UPD posterior ao resumo também PASS).
- `node scripts/test-gateway-meta.mjs`: 27 PASS.
- `node --test qa/resf-upd-v1/*.test.cjs`: 41 PASS.
- `node scripts/test-vercel-thank-you-consent.mjs`: 9 PASS.
- `node scripts/test-thank-you-pageview.mjs`: 10/10 PASS.
- `node scripts/test-thank-you-lead-guard.mjs`: PASS.
- `node --check` do consent manager e `git diff --check`: PASS.
- `qa/resf-upd-v1/browser.mjs` atualizado com Forms 46/47 e preferências em 360/390/414 px. Execução local BLOCKED por ausência do binário Chromium/Playwright; CI real obrigatório antes de merge. Nenhum POST/lead real.

## Limites / gate de promoção

- Sem claim de compliance integral: LGPD art. 8 (consentimento e prova, finalidade, revogação) e art. 9 (transparência); guia ANPD de cookies recomenda escolhas reais, desativação por padrão e gerenciamento facilitado. A autorização formal Tegra, papéis de controlador, retenção, trilha de prova de consentimento e revogação de eventos pendentes no gateway permanecem temas de revisão jurídica/operacional.
- Não alterar flags, GTM, GA4, campanhas, Greenn, Worker ou páginas de outros projetos.
- Cache do JS compartilhado: manter versão atual por compatibilidade com matriz de 157 documentos; confirmar asset e versão efetivamente entregue após eventual publicação (janela anterior de até 1h, não revalidada nesta tarefa).
- Próxima ação: revisão do texto e diff, push/PR e produção após CI verde e revisão explicitamente autorizados em 20/12; CI do head exato (incluindo browser), autorização de merge/deploy, validação pós-produção sem lead real, recibo e atualização de ponteiros SFJM. Rollback: revert isolado do PR, sem desfazer #721/#723.
