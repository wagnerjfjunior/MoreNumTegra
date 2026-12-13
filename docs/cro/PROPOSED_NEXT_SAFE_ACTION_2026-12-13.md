# PROPOSTA de atualização de `docs/NEXT_SAFE_ACTION.md` — 13/12/2026

**Status: PROPOSTA.** Não altera `docs/NEXT_SAFE_ACTION.md` (único registro autoritativo). Só passa a valer se o Wagner/ChatGPT aprovarem e a seção for colada no topo daquele arquivo em PR própria. Não concede merge, deploy, lead real, alteração GTM/GA4/CRM nem encerra S04-B/PAID_READY. Preservar o histórico e os bloqueios existentes.

Correção de ponteiro: o topo atual cita MNT GTM **V16** / JDP V7. Estado observado em 13/12/2026: MNT **V19** (SCREENSHOT_OBSERVED, 12:32), JDP **V8** Live e **V9** exportada (Live não provado), paridade 8/8 e 90/90 (EXPORT_OBSERVED, relato ChatGPT). `main` = `8d803f1`, produção = mesmo SHA, runtime ainda com `response.ok`.

## Texto proposto (seção a colar no topo)

> ## 13/12/2026 — MNT GTM V19 / JDP V8-V9; gates #704 e JDP #28
> Estado observado (ver `docs/cro/MNT_TRACKING_STATE_2026-12-13.md`, que separa produção de candidato): main `8d803f1`, produção no mesmo SHA com `response.ok`; GTM MNT V19, JDP V8 Live e V9 exportada (Live não provado); transporte GA4 NOT_VERIFIED. Rollback: MNT V18, JDP V8 (V9→V8).
> Próxima ação proposta (somente leitura/QA, sem POST real): (1) confirmar no painel a versão Live atual do JDP e a tag 49 do MNT (NOT_VERIFIED); (2) QA de Preview/dataLayer/rede sem lead real após cada deploy; (3) revisão independente do head atual do #704 (`6e22174`) e decisão sobre a regra de status/origin do ACK; (4) integrar JDP #28 após gate (já APPROVED por revisão independente) e verificar `contact_channel=form` ponta a ponta; (5) CRO-06 com dados processados.
> Bloqueios mantidos: sem lead real, campanha, gasto, alteração de CRM/Maps/Supabase, PAID_READY/RESF; S04-B (ACK semântico) segue aberto até #704 integrado e homologado; Clarity UCM000007605848, ação Ads, dados processados e falhas preexistentes seguem abertos. Merge/deploy/publicação GTM só com ordem explícita do Wagner.
