# MNT-CONSENT-GLOBAL — procedimento de atualização transversal

Base observada: cfead0173d61f5f55bad6316491493397a1470e8. Escopo: consentimento, cobertura e governança; sem alteração de conteúdo comercial, CRM, SEO ou tags administrativas.

## Contrato
- V3 ativo: src-greenn/preview/consent-v3.js?v=20261125-final.
- Preferências por origem HTTPS www.moretegra.com.br, chave mnt.consent.v3, 365 dias.
- Não pedir novamente a escolha na navegação, inclusive /obrigado/. Form46 SP/Form47 RJ e tenant 313 independentes do consentimento analítico.
- 92 URLs de sitemap, 39 rotas editoriais reservadas, 5 rotas do Complexo Lapa–Pirituba em desenvolvimento, /obrigado/ fora do sitemap. Não alterar sitemap, redirects ou canonicals nesta frente.
- 157 documentos completos e 4 fragmentos na base; inventário novo é dinâmico. CAPIIITOLO e DSG têm adaptadores de documento dinâmico, não duplicar manager.
- Preservar defer na home e demais otimizações aprovadas.

## Operação
A partir de checkout limpo em branch:
1. node scripts/consent-global.mjs audit — leitura, JSON de divergências; saída não zero se houver lacunas.
2. node scripts/consent-global.mjs sync — aplica apenas inclusão de referência ausente ou substituição de referência única; bloqueia escrita em caso de ambiguidade/legado. Preserva atributos existentes. Revisar diff.
3. node scripts/consent-global.mjs validate — exigir zero divergências.
4. node scripts/test-consent-v3.mjs e node scripts/validate-consent-v3-migration.mjs — preservar evidência e guardas anteriores.
5. PR, CI, auditoria Claude e aprovação específica de merge conforme regra da missão; confirmar SHA, Vercel READY e alias antes de declarar publicação. Não enviar lead real sem autorização específica.

## Próxima versão
Criar manager candidato e testes específicos; atualizar active e storageVersion em scripts/consent-global.json somente após aprovação do contrato. Não migrar consentimento automaticamente para novas finalidades. Decidir compatibilidade de escolhas, TTL e revogação. Executar audit, sync, validate e revisar cada diff. Reconciliar snapshots históricos e testes hardcoded somente por mudanças exatas autorizadas, nunca desativar guardas. A rotina de sincronização não substitui essa aprovação. Validar navegador real (primeira visita, aceitar, recusar, análise, marketing, persistência entre rotas, revogação, gerenciar cookies, obrigado sem conversão falsa), desktop/mobile, HTTP/headers e ausência de PII. GTM/GA4/Ads exigem auditoria administrativa separada. Rollback por release anterior validada.

## Evidência
Este documento descreve procedimento e não certifica CI, produção ou navegador. O manager atual só habilita execução no host canônico; preview isolado não comprova comportamento live.
