# WA-GATE: formulário obrigatório antes de qualquer saída para o WhatsApp (MoreNumTegra)

Registro de mudança (changelog do EPIC) e checkpoint de estado. Escopo: somente `wagnerjfjunior/MoreNumTegra` (Forms 46 SP e 47 RJ). Ordem do Wagner em 20/12/2026; teste de produção aprovado por ele em 21/12/2026 00:39 ("FUNCIONOU, PODE DOCUMENTAR").

## O que mudou para o visitante

1. Nenhum link direto para o WhatsApp funciona antes do cadastro. Todas as saídas (home, cards, dock flutuante, mapas, rodapé, blocos dinâmicos e editoriais, o fallback do cadastro não confirmado) abrem o mesmo modal.
2. O modal pede motivo, nome, e-mail e telefone. Fechar ou ESC não cria lead. O foco volta ao gatilho. Título: "Fale com um especialista da Tegra Vendas sobre [empreendimento] direto no WhatsApp"; botão "Continuar no WhatsApp" (verde WhatsApp, letra branca).
3. Um POST por tentativa, pelo mesmo pipeline dos formulários (`runtime.js`, `runtime-resf-phone-v1.js`, Forms 46/47, ACK estrito da Green, marcador `mnt.lead.pending.v2`). Sem reenvio automático. Nenhum campo novo no CRM.
4. Após ACK válido: navegação real, na mesma aba, para `/obrigado/`. A medição existente roda (`thank-you-measurement.js`, uma conversão por lead conforme o consentimento) e o WhatsApp abre uma única vez com o texto "Olá, sou [nome]. Acessei a página [empreendimento] e gostaria de [motivo]." (o mapa acrescenta a frase de localização).
5. Se o navegador bloquear o popup na `/obrigado/` (caso comum no Chrome e no Safari reais), a mesma aba segue para o WhatsApp, mas só depois de o marcador de mensuração ser consumido (teto 4 s) e das tags esvaziarem a fila (teto 1,5 s). O botão "Abrir WhatsApp" fica como plano B. Voltar do WhatsApp mostra o botão e não reabre sozinho (contexto `mnt.wa.handoff.v1`, validade 10 min, `tried` marcado antes da tentativa; `pageshow` persistido devolve o botão).

## PRs (todos mesclados com merge commit, por ordem explícita do Wagner)

| PR | Merge | Conteúdo |
|---|---|---|
| #727 | `b901587` | Núcleo: loader nos dois runtimes, `whatsapp-gate.js`, mapas dos 4 empreendimentos de Moema para wa.me com a frase de localização, `runtime.js` em `complexo-lapa-pirituba-v2`, módulo delta das travas congeladas, testes ajustados para ler `data-mnt-wa-href` |
| #728 | `432ccfb` | Modal acima do dock flutuante (z-index 2147483500) e dock/atalhos ocultos enquanto o modal está aberto |
| #729 | `2ae4adb` | `target=_blank` só durante o despacho do clique (hipótese do GTM "aguardar tags 2 s" tratando o link sem alvo como navegação da mesma aba) |
| #730 | `9c0f679` (cabeça `3ee2323a`) | Popup bloqueado na `/obrigado/`: segue na mesma aba após a mensuração; `pageshow` persistido; revisão do Codex P1 e P2 tratada |

Arquivos principais: `src-greenn/preview/whatsapp-gate.js`, `src-greenn/preview/runtime.js` e `runtime-resf-phone-v1.js` (bloco idêntico entre `MNT_WA_GATE_LOADER_BEGIN` e `MNT_WA_GATE_LOADER_END`), `scripts/lib/wa-gate-delta-20261220.mjs`, `scripts/validate-wa-gate.mjs`, `.github/diagnostics/wa-gate-smoke.mjs`.

## Travas congeladas

`SCRIPT_SNAPSHOT['runtime.js']` em `scripts/validate-mercado-editorial-20261028.mjs` aponta para `11f1275a3c76df4fc1225955ebf9331fff858f08` (commit da #729). Os guardas comparam byte a byte com snapshots do git fixados por SHA completo: mesclar com merge commit, nunca squash, e manter histórico completo no clone do CI. Qualquer nova mudança em `runtime.js` exige commit da mudança e depois novo commit com a re-fixação do SHA.

## Evidência

- `wa-gate-smoke`: 46 verificações (modal, 1 POST com duplo clique, ACK inválido, falha de rede, popup bloqueado, fragmento lento, bfcache, armazenamento indisponível, acesso direto, formulário convencional, consentimento recusado, RJ, mapas, dock, GTM 2 s). Os cenários novos da #729 e da #730 falhavam no código anterior e passam depois. `validate-wa-gate` ok; `test-historical-gates-negative-20261220` 44/44; CI do #730 verde.
- Produção, 21/12/2026 03:33 UTC (HAR `cookie_v7`, aba emulada iPhone 16 Pro no Chrome desktop): POST `back.gdigital.com.br/form/register` 200, `/obrigado/` às 03:33:58.4, `generate_lead` (GA4 e Google Ads) às 03:33:59.2, navegação da mesma aba para `wa.me/5511960779328` com o texto pronto às 03:33:59.4.
- Pixel Helper (21/12): `generate_lead` GA4 e `Lead` Meta uma vez cada, `mnt_lead_success` e `mnt_wa_gate_flush` no GTM, consentimento concedido.
- Antes da #730 o teste real mostrou o WhatsApp não abrindo sozinho (só pelo botão, 30 s depois). Causa: `window.open` sem gesto bloqueado.

## Não provado

- Navegadores móveis reais: iPhone com Safari e navegadores dentro de apps (Instagram, Facebook). Só Chromium (local e aba emulada).
- `Lead` do Meta no HAR final (o HAR foi filtrado e não registra requisições de imagem; vale o CSV do Pixel Helper).
- Persistência no CRM além do POST 200 da Green.
- Esconder o dock na home em navegador real (corrigido na #728, não reconfirmado depois pelo Wagner).

## Pendências abertas

1. Lead de teste "QA-ERRER-ERROR" entrou na Green em produção (POST 200): arquivar ou apagar no CRM.
2. GA4: `generate_lead` sem `currency` e `value` (aviso do validador).
3. `measurement-core.js` continua disparando `mnt_intent` ao abrir o modal (com `contact_channel=form`) e eventos de clique anteriores; avaliar se o Meta `Contact` no clique deve ficar.
4. O HTML estático ainda contém `wa.me` para quem não executa JavaScript e para rastreadores.
5. Parâmetros `?v=` do loader e do gate não foram incrementados (a `whatsapp-gate.js` segue em `?v=20261220-wa1`); mudar exige editar os runtimes e refixar o SHA.
6. Blocos legados, páginas de agradecimento e experimentos fora de `runtime.js` e `runtime-resf-phone-v1.js` não foram cobertos.
7. Contraste do botão: letra branca sobre `#25d366` é baixo; ajuste só por decisão do Wagner.

## Rollback

Reverter, nesta ordem, os merge commits `9c0f679`, `2ae4adb`, `432ccfb`, `b901587` (`git revert -m 1`), cada um por PR e com ordem do Wagner. Reverter #727 devolve os links diretos do WhatsApp; refixar o SHA do `runtime.js` nas travas.
