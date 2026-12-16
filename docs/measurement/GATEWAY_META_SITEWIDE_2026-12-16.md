# Gateway Meta (CAPI) em todo o moretegra.com.br — 2026-12-16

Estado: PR em branch `feat/gw-meta-sitewide`. Nada disto está em produção. Merge, deploy e publicação do GTM só com ordem explícita do Wagner.
Autoria: Claude, por ordem do Wagner em 2026-12-16 (consentimento Google+Meta, envio a Google e Meta, gateway em todas as páginas do moretegra, Pixel no GTM).

## 1. Arquitetura
- Gateway: Cloudflare Worker `swl-tracking-gateway` em `https://t.moretegra.com.br` (repo `wagnerjfjunior/SWL-Tracking-Gateway`). Dataset Meta `SWL - MoreTegra - Production`, ID `2373704030068752`. Sem Stape, sem GTM server container.
- "Eventos SERVER" = gateway, chamado pelo navegador em `/v1/browser-events` (Origin allowlist + chave pública + limite de taxa + consentimento). "Eventos WEB" = Pixel da Meta no GTM.
- Deduplicação Pixel x servidor: mesmo `event_name` e mesmo `event_id` (`eventID` do Pixel).

## 2. Cliente no site
- `src-greenn/preview/gateway-meta.js` (novo). Carregado por `consent-v3.js` somente quando `marketing` está concedido. `consent-v3.js` já está nas 156 páginas; nenhuma página HTML foi editada.
- Eventos:

| Evento | Quando | `event_id` | Pixel (GTM) |
|---|---|---|---|
| PageView | toda página, uma vez | UUID novo, publicado no dataLayer como `mnt_gw_pageview` (`mnt_gw_event_id`) | gatilho `mnt_gw_pageview` |
| ViewContent | páginas de empreendimento (`data-mnt-product-identity` diferente de `moretegra_portfolio`) | UUID novo, `mnt_gw_viewcontent` | gatilho `mnt_gw_viewcontent` |
| Contact | `mnt_intent` com `contact_channel=whatsapp` | `mnt_event_id` do próprio evento | gatilho `mnt_intent` + canal whatsapp |
| Lead | `/obrigado/`, após `mnt_lead_success` (que só existe com ACK da Green com `lead.id`) | `mnt_event_id` | gatilho `mnt_lead_success` |

- E-mail e telefone: só no Lead, só com o aceite específico (`upd`), SHA-256 normalizado uma vez no navegador (e-mail: trim + minúsculas; telefone: só dígitos com DDI, sem "+"). O hash do telefone é diferente do usado pelo Google (que inclui "+"), por isso há um hash próprio: `MNTGW.stage`, chamado em `runtime.js` logo após o ACK, guardado em `sessionStorage` por 60 s e consumido uma vez em `/obrigado/`.
- Nunca enviados: nome, CPF, query string, texto livre. `source_url` sem query. Falha de rede nunca bloqueia página ou formulário.
- Limitação conhecida: `mnt_intent` e `mnt_lead_success` hoje só são emitidos pelo site com consentimento de **analytics**. Quem concede marketing sem analytics terá PageView/ViewContent, mas não Contact/Lead. Mudar isso é decisão separada (altera `measurement-core.js` e `thank-you-measurement.js`).

## 3. Consentimento (autorizado pelo Wagner em 2026-12-16)
- Textos do banner, do checkbox de UPD e do "Como usamos cookies" agora citam Google **e Meta**.
- Versão do aviso de UPD passou de 1 para 2. **Aceites de UPD dados sob o texto antigo (só Google) deixam de valer** para Google e Meta até a pessoa salvar as preferências de novo. Analytics e marketing continuam como estavam. Efeito esperado: queda de UPD para visitantes antigos.
- Não é parecer jurídico. Recomendada revisão por advogado de LGPD da política de privacidade e dos textos antes de ligar o envio de e-mail/telefone. A frase dos formulários ("não são enviados ao Google Analytics") continua verdadeira e não foi alterada.

## 3.1 Checkbox no formulário (decisão do Wagner, 16/12)
- Checkbox opcional e desmarcado em cada formulário de lead, inserido por `MNTUPD.attach` (`consent-v3.js`), id `mnt-upd-consent`. Texto: "Autorizo, opcionalmente, o compartilhamento do meu e-mail e telefone, protegidos (hash), com o Google e a Meta para medir anúncios. Recusar não impede o atendimento. Posso revogar nas preferências de privacidade e cookies."
- Marcar grava `upd` no mesmo registro do banner (`MNTConsent.save`); desmarcar revoga. Revogar o `upd` apaga os cookies de medição (`_ga`, `_fbp`, `_fbc` etc.), comportamento já existente do gerenciador. Fica desabilitado sem análise e publicidade.
- "Aceitar todos" passa a gravar `upd=false`. O banner continua oferecendo a opção em Personalizar preferências.
- O texto antigo do checkbox (#710) citava só o Google; foi removido na #714 e volta agora com Google e Meta. O nome não é enviado: o texto diz e-mail e telefone.
- Gancho `MNTGW.stage` também em `runtime-resf-phone-v1.js` (30 páginas); antes só `runtime.js` o tinha.

## 4. Pixel da Meta no GTM (GTM-PGCR4R47) — especificação
Publicar só pelo Wagner, em workspace atualizado. Versão atual live antes da mudança: V16 (rollback). ID do Pixel = ID do dataset `2373704030068752` (confirmar em Events Manager > Configurações).

Variáveis (Data Layer Variable): `DLV - mnt_gw_event_id` (`mnt_gw_event_id`), `DLV - mnt_event_id` (`mnt_event_id`). Constante `Meta Pixel ID`.

Tags (Custom HTML, todas com consentimento adicional `ad_storage` exigido):
1. `Meta Pixel - init + PageView`, gatilho evento personalizado `mnt_gw_pageview`:
```html
<script>
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('set','autoConfig',false,'2373704030068752');
fbq('init','2373704030068752');
fbq('track','PageView',{},{eventID:'{{DLV - mnt_gw_event_id}}'});
</script>
```
   `autoConfig=false` desliga a correspondência avançada automática e a coleta automática de botões/formulários do Pixel, que leriam campos do formulário fora do nosso controle de consentimento.
2. `Meta Pixel - ViewContent`, gatilho `mnt_gw_viewcontent`: `fbq('track','ViewContent',{},{eventID:'{{DLV - mnt_gw_event_id}}'});`
3. `Meta Pixel - Contact`, gatilho evento `mnt_intent` com `contact_channel` igual a `whatsapp`: `fbq('track','Contact',{},{eventID:'{{DLV - mnt_event_id}}'});`
4. `Meta Pixel - Lead`, gatilho evento `mnt_lead_success`: `fbq('track','Lead',{},{eventID:'{{DLV - mnt_event_id}}'});`

Ordem: os gatilhos 2 a 4 pressupõem que o `fbq` já foi iniciado pela tag 1 na mesma página (a tag 1 dispara primeiro em toda página com marketing concedido, e `mnt_gw_pageview` é o primeiro evento do cliente). Se o Pixel for ligado antes do envio do gateway, o PageView aparece só no navegador até as flags do gateway serem ligadas.

## 5. Liberação (cada passo exige ordem do Wagner)
1. Revisar e mesclar a PR; deploy Vercel pelo fluxo do repositório.
2. Gateway: no `wrangler.jsonc` local do Wagner, `browser_lead_enabled: true` e `browser_upd_enabled: true` para `mnt`; `LIVE_SEND_ENABLED` ligado só durante o teste, com `META_TEST_EVENT_CODE`.
3. Testar no navegador com Test Events: PageView, ViewContent, Contact (WhatsApp) e um Lead de teste explicitamente autorizado, conferindo duplicidade Pixel x servidor (aparece uma vez, "Desduplicado").
4. Só então remover `META_TEST_EVENT_CODE` e manter `LIVE_SEND_ENABLED="true"`.
5. Regra de limite de requisições (WAF) em `/v1/browser-events`, conforme `docs/DEPLOY.md` do gateway.
6. JDP e Cyrela: exigem dataset, token, segredo HMAC e `allowed_hosts` próprios no gateway. Sem fallback de token entre marcas.

## 6. Rollback
- Site: reverter a PR (volta ao texto e ao `updNotice` 1; o cliente deixa de ser carregado). Cache de JS: 1 h (`must-revalidate`).
- Imediato sem deploy do site: `LIVE_SEND_ENABLED="false"` no gateway interrompe todo envio à Meta.
- GTM: voltar à versão V16.

## 7. O que não foi verificado
- Execução em navegador real, deduplicação Pixel x servidor, recepção na Meta de eventos reais da página.
- `validate-consent-v3-migration.mjs` (exige histórico git completo; roda no CI).
- Que o ID do dataset funciona como ID do Pixel neste caso.
- Parecer jurídico.

## 9. MNT-EMQ-01 — espera limitada do `_fbp` (branch `fix/mnt-emq-01-fbp-wait`, não publicado)
- Causa: `pageEvents()` chamava `post()` antes do push no dataLayer que dispara o Pixel; o `_fbp` só é criado pelo `fbevents.js` depois disso. Visitante novo chegava ao servidor sem `fbp` (PageView e ViewContent). Contact e Lead saem mais tarde e já encontram o cookie.
- Correção (só `gateway-meta.js`): o push no dataLayer continua imediato; o POST de PageView/ViewContent espera o `_fbp` por até 1,5 s (consulta a cada 100 ms, sem bloquear a página) e segue sem `fbp` se ele não vier. `event_id` e `occurred_at` são os do momento do evento; `fbc` do clique é capturado no evento e o cookie `_fbc` prevalece se já existir no envio. O consentimento de marketing é revalidado antes do envio e a fila é descartada se for revogado (`mnt:consent-changed`). `pagehide`/aba oculta enviam na hora com o que houver (`keepalive`).
- Não alterado: consentimento, UPD, e-mail/telefone, Lead, JDP, Cyrela, correspondência automática, `disablePushState`, GTM.
- Medição: o `fbp` não é gravado no D1. Conferir pela Meta (Qualidade de correspondência / desempenho do parâmetro) só depois do deploy.
