# MNT — remoção do aviso redundante dos formulários (20/12/2026)

- Base canônica observada: main `295e0c5a6ca9a20ff1a51a1d5f4e76aedcff4b71` (PR #724). Handoff/NEXT_SAFE_ACTION anteriores à centralização; não reabrir as frentes de tracking.
- Decisão do Wagner: retirar os avisos redundantes e padronizar os formulários comerciais; publicação autorizada depois de revisão e CI verde.
- Escopo: 51 documentos (41 Form46/SP, 10 Form47/RJ) dos 54 documentos comerciais. Retirada de uma só nota em cada HTML; nenhum outro byte alterado. As três páginas comerciais sem a nota permanecem intactas. O aviso técnico fora do formulário não está no escopo.
- `scripts/lib/form-privacy-notice-delta-20261220.mjs`: lista finita de pares rota/nota exata, preserva snapshots G01/G02/G03 e verificações negativas, sem normalizar drift. Teste de cobertura centralizada impede reintrodução de avisos antigos nos formulários atuais e novos.
- A política de privacidade mantém identificação da Green Sales e finalidades; o link compartilhado permanece. Consentimento V3, UPD, CMS/CRM, IDs 46/47, campos, ACK, eventos, WhatsApp, GTM, GA4, gateway, campanhas e JDP não alterados.
- Validação local: comparação byte a byte dos 51 documentos com o delta, rejeição de nota ausente/duplicada no baseline, `git diff --check`, consentimento 41/41, UPD 12/12 (54 páginas), Gateway 27/27; medição por região e verificações estruturais RJ PASS. CI completo e evidência pós-deploy pendentes. Nenhum lead real.
- Revisão: conferir diff, escopo dos snapshots e CI no head exato. Não criar outro PR concorrente. Rollback: revert deste PR sem reverter #724.

## CI abrangente / revisão focal
- Primeira execução PR #725 (head `5f26f782c333f17da65f65b46498ae94e4b94f84`): Tièl exigia igualdade literal com snapshot pré-nota; corrigido por aplicação do mesmo delta exato, sem relaxar a igualdade do formulário ou a regressão negativa. Validador Tièl local PASS. Sitemap exigiu data do commit das páginas: 51 valores lastmod atualizados, nenhuma URL alterada.
- Dois blockers históricos ativados pelo CI amplo: Mercado editorial (run 50676133297) compara `runtime.js` com snapshot antigo `3389f77e`; nenhum runtime foi alterado neste PR. Órbita (run 50676133263) exige galeria antiga e Product/Offer de contrato histórico; a main anterior já não possui esse bloco nem Product/Offer. BLOCKED_ACTIONS proíbe restaurar ofertas históricas sem comprovação. Não mascarar, desabilitar ou restaurar dados comerciais para obter CI verde. Reconciliar ambos com decisão explícita e revisão de Claude.
- Validação adicional local: regressão HTML RESF PASS; contrato postal PASS (23 verificados); Tièl PASS. Aguardando CI final e parecer Claude, conforme decisão explícita de Wagner. Sem merge/deploy até ambos os gates.
