# CRO — Contrato estratégico omnichannel e independência de provedor

Data: 2026-12-09. Status: DIRETRIZ DO PA / CANDIDATO DOCUMENTAL / IMPLEMENTAÇÃO NÃO AUTORIZADA POR ESTE DOCUMENTO.
Base main: d256128d23a487050987ac561615cf6194faa567. Complementa MASTER_PLAN, TASK_GRAPH e AI_HANDOFF; não aceita gates N1/N2, não altera taxonomia runtime nem promove padrão ao RESF automaticamente.

## 1. Decisões de produto
- Simplicidade, evidência, utilidade comercial, privacidade e recursos nativos primeiro. Cada componente responde a uma pergunta de negócio; não duplicar telemetria GA4/Clarity no banco comercial.
- MoreNumTegra é canal de aquisição; RESF é padrão reutilizável; FECH.AI é plataforma de operação comercial; Supabase é candidato à persistência independente de fornecedor; Greenn permanece CRM/captação atual, substituível no futuro. Não assumir persistência paralela já implementada.
- Preservar Form46 SP/Form47 RJ, tenant313, endpoint e canais atuais. Reutilizar estrutura FECH.AI existente após auditoria; não criar novo CRM, tabelas ou integrações por antecipação.
- Jornada não linear: múltiplos canais, retornos, projetos, oportunidades, origens e interações por pessoa. Não exigir visita ao site nem formulário para reconhecer um lead.
- Inbound, outbound, indicação, reativação e offline são modalidades de aquisição; canal de contato é dimensão distinta da origem. Site pode assistir uma aquisição outbound.

## 2. Jornada e critérios de contagem

| Estágio conceitual | Inbound | Outbound | Evidência mínima |
|---|---|---|---|
| Aquisição | visitante ou contato espontâneo | prospect importado | visita medida ou registro legítimo da lista |
| Interesse | imóvel/planta/condições | interesse declarado durante abordagem | interação observada ou declaração |
| Tentativa | clique WA/tel, início/envio formulário | ligação/mensagem ativa | evento de tentativa, não lead |
| Contato estabelecido | mensagem efetivamente recebida, chamada atendida | resposta ou conversa | registro verificável, não apenas abertura |
| Lead comercial | solicitação aceita ou interesse comercial real | prospect responde e demonstra interesse | demanda registrada, não mera resposta |
| Qualificado | perfil e interesse compatíveis | idem | critérios comerciais governados |
| Oportunidade | visita, proposta, negociação | idem | registro operacional |
| Venda | fechamento confirmado | idem | evidência comercial e comissão |

Estágios podem ser pulados, repetidos ou ocorrer fora de ordem. Lead recebido por formulário aceito não equivale automaticamente a qualificado. Resposta negativa, indisponível, descadastro e número inválido não são novos leads. Importação de 1000 contatos não gera 1000 leads. Um clique WhatsApp não comprova mensagem; clique tel não comprova chamada atendida. Sem integração comprovada, registrar resultado manualmente ou como desconhecido; não inventar atribuição.

## 3. Entidades lógicas (não schema físico)
Contato: pessoa identificada; prospect: contato disponível para prospecção; visitante/sessão: contexto digital anônimo; interação: ocorrência; lead: demanda comercial; oportunidade: negociação específica; venda: resultado financeiro. Deduplicar contato não elimina demandas/oportunidades distintas. Preservar histórico, origem inicial, interações assistidas, canal e empreendimento; atribuição desconhecida permanece desconhecida. Exemplo: lista -> ligação -> link Nova Vivere -> formulário -> WhatsApp -> visita -> venda: origem outbound, site assistido, um contato, múltiplas interações; não duplicar lead sem evidência de demanda distinta. IDs e regras de identidade/idempotência a definir somente após inventário FECH.AI.

## 4. Responsabilidades e fronteiras
GA4 aquisição/comportamento; Clarity fricção; GTM transporte e consentimento; Greenn captação atual; Supabase/FECH.AI dados comerciais e operação futuros conforme capacidade comprovada; CRO Control Center consolida indicadores. Não copiar PII, telefone, e-mail, texto livre ou referência interna de CRM para GA4/Ads comuns. Não coletar dados de listas sem origem lícita, finalidade, base legal, controle de acesso, retenção e respeito a oposição/descadastro; suprimir novos contatos quando aplicável. Nenhum segredo no cliente. Não habilitar UPD, CAPI ou enhanced conversions sem gate separado. Persistência independente não significa dois POSTs concorrentes do navegador nem nova infraestrutura obrigatória. Auditar contrato de ingestão, schema, RLS, idempotência e estratégia de falha/retry antes de selecionar arquitetura; definir qual confirmação autoriza conversão e como evitar divergência CRM/banco. Nenhuma migração autorizada nesta consolidação.

## 5. S04: proteção mínima do formulário
Evidência código main: home/Nova Vivere/Kronos carregam runtime-resf-phone-v1.js (blob 98e394baa55c5142c3a3f3ffca9c345920ab39d2); /obrigado/ carrega thank-you-measurement.js (blob 12c59e3f6bb52c202d46f369521edda68c9fed19). V2 escrito após response.ok; JSON inválido ainda aceito. Risco de HTTP 2xx com falha de negócio é hipótese a verificar, não ocorrência comprovada. Thank-you consome V2/V1, TTL 10 min, host/rota, singleton, analytics consent V3; não depende de l_/p_id. Histórico Green nativo M2-10 exigia l_/p_id + marcador V1 armado em tentativa; Vercel M5-05/M5-08 supersede. Referências l_/p_id não são identidade própria. V1 legado ainda referenciado em módulos/testes/validadores; não retirar antes de inventário e autorização. Preservar URL funcional e guard; sanitizar page_location/referrer e auditar link_url, UPD, Clarity e tags, sem perder atribuição legítima. GTM browser permission denied; export atualizado necessário se acesso não restabelecido. S04-A testar formulário atual, erro HTTP, acesso direto com/sem query, expirado, refresh/back, Form46/47, consentimento; S04-B confirmar semântica real da resposta Greenn, sem impor contrato inventado; S04-C preparar delta mínimo de transporte e testar antes de publicar. Não criar segundo mecanismo de dedup ou alterar validadores protegidos. Guard browser não comprova persistência autenticada.

## 6. Perguntas e métricas
| Pergunta | Medida / denominador |
|---|---|
| De onde chegam visitantes? | sessões por origem/mídia/campanha; GA4 |
| Qual imóvel e CTA despertam interesse? | visualizações, intenções por projeto/oferta/placement; GA4 |
| Onde existe fricção? | abandono, scroll, dead clicks, erros; GA4/Clarity nativos primeiro |
| Quantos contatos reais recebemos? | leads distintos aceitos por canal e modalidade, não cliques |
| Qual lista funciona? | contatos elegíveis abordados únicos / elegíveis; respostas / abordados; leads / respondentes; por lote |
| Qual canal qualifica? | leads qualificados / leads recebidos, mesma coorte e janela |
| Qual canal vende? | vendas / leads ou oportunidades, mesma coorte; explicitar atribuição |
| Onde investir? | custo / leads (CPL), custo / qualificados (CPQL), custo / clientes adquiridos (CAC), comissão líquida e ROI = (retorno líquido antes do custo de aquisição - custo de aquisição) / custo de aquisição; definir custos e janela |

Não dividir pessoas únicas por cliques repetidos como taxa de conversão de pessoas. Separar volumes de tentativas e contatos únicos. Comparar inbound/outbound considerando custos de mídia, listas, operação e tempo quando disponíveis; ausência de custo não significa zero. Não prometer atribuição determinística sem correlação autorizada. Metas e fórmulas finais sujeitas a dados disponíveis.

## 7. Sequência e gates
1. S01/S02 revisão independente exact-head e N1/N2; S02 head 4b25b447ffca1d84fd8d8ccb4484ba359a3e0002, CI 8/8, job 148400491917 25/25 VM, 148400492538 20/20 Chromium, run 48331373272. Evidência em #695 comentário 7555411450. Tráfego interceptado, não GA4/CRM live; WA map/floating combinado ainda não coberto integralmente.
2. S04-A/B/C conforme acima, preservar proteção e realizar delta mínimo; auditoria administrativa somente leitura até autorização específica.
3. S03 comportamento: usar métricas nativas antes de novos eventos; não esperar implementação completa FECH.AI para evoluir site.
4. S05 inventário read-only FECH.AI/Supabase com repo/schema/contrato autorizados; conferir tabela existente, origem de listas, contato/prospect/lead/oportunidade, importação, WhatsApp/telefonia, identidade, acesso e estado operacional. Escolher integração mínima e fases de migração após evidência. Não criar estruturas agora.
5. CRO privado por camadas: aquisição, comportamento, captação omnichannel, prospecção, comercial e receita. Entregar incrementos por valor; PAID_READY depende dos gates mínimos de medição/privacidade, não de painel completo.
6. Claude revisar contrato e reconciliar com FECH.AI/RESF e PRs #683/#690/#692/#694/#695; registrar achados no GitHub. Main canônica permanece inalterada. Sem merge/deploy/admin/spend, chamadas reais, envio de leads reais ou mudanças Supabase/Make/CRM nesta atividade.

## 8. Fontes
docs/measurement/MNT_M2_10_FINDING_LEAD_GUARD_2026-09-12.md; docs/conversion/MNT_M5_05_CONVERSION_ARCHITECTURE_2026-09-20.md; docs/conversion/MNT_M5_08_GREEN_FORM46_CRM_HANDOFF_CONTRACT_2026-09-21.md; AI_HANDOFF.md; conversas PA 09/12 sobre simplicidade, substituição Greenn, Supabase, WhatsApp e listas FECH.AI. Existência e capacidades live do schema FECH.AI não auditadas neste documento.


## 9. Captação nativa e relacionamento em redes sociais — ampliação PA 09/12/2026
Facebook/Fanpage, Instagram e TikTok são simultaneamente fontes de aquisição, superfícies de descoberta e possíveis canais diretos de relacionamento; não são apenas geradores de tráfego para os sites RESF. Uma jornada pode iniciar e converter inteiramente na rede social sem sessão GA4. Exemplos de caminhos candidatos, sujeitos à disponibilidade por conta, região, produto e permissão:
| Plataforma | Aquisição/descoberta | Canal de interação/captação |
|---|---|---|
| Facebook/Fanpage | publicação, vídeo, alcance orgânico, anúncio | Messenger, comentários, formulário nativo, click-to-WhatsApp |
| Instagram | feed, Reels, Stories, orgânico e anúncios | Direct, comentários, formulário nativo quando disponível, WhatsApp |
| TikTok | vídeo, perfil, orgânico e anúncios | mensagens/comentários, formulário nativo quando disponível, destino externo |
| WhatsApp | contato espontâneo, indicação, anúncio ou abordagem autorizada | conversa recebida/estabelecida, qualificação |
Separar plataforma/origem, mídia (orgânico/pago/outbound/referral/desconhecido), campanha/conteúdo quando comprovado, canal efetivo de contato, empreendimento, etapa comercial e sistema de registro. Não inferir origem a partir do canal: Facebook Ads -> WhatsApp tem origem Facebook e canal WhatsApp; Instagram orgânico -> Direct tem origem Instagram e canal Direct; TikTok -> site -> formulário tem origem TikTok se comprovada, site assistido, canal formulário. Contato via comentário pode constituir lead apenas quando houver demanda comercial verificável; curtida, visualização, seguidor, clique, comentário genérico e resposta negativa não contam como lead. Formulário nativo aceito ou mensagem com intenção comercial podem gerar lead sem visita ao site. Distinguir lead recebido de lead qualificado. Não exigir GA4 client_id nem fabricar sessões para conversões nativas.
FECH.AI deve ser candidato à operação unificada, Supabase à persistência comercial, com Greenn preservada enquanto necessária. Não copiar todos os comentários/mensagens ou métricas de engajamento ao banco comercial; armazenar somente contexto necessário, permissões, histórico pertinente e referência de origem autorizada. Usar métricas nativas agregadas para alcance, impressões, engajamento, cliques e custo; relacionar aos leads e vendas somente quando evidência e privacidade permitirem. Evitar dupla contagem entre plataforma, webhook, importação, formulário e CRM; auditar IDs de origem e regras existentes antes de definir idempotência. Respeitar opt-out, consentimento/base legal, termos de plataformas e acesso mínimo. Sem scraping, automação de mensagens não autorizada, disparos, campanhas, gastos ou novos conectores nesta consolidação.
S05-A passa a incluir inventário de Facebook Pages/Messenger, Instagram profissional, TikTok orgânico/Ads, WhatsApp, formulários nativos, permissões/API/webhooks, contas e integrações existentes no FECH.AI/Make/Greenn. Não presumir acesso, disponibilidade de API ou capacidade de leitura/escrita. Fallback inicial: registro manual governado de leads sociais e origem quando verificável, antes de adicionar automações. Priorizar canais com volume e impacto comprovados; não bloquear S03/S04 nem PAID_READY pelo conjunto completo de integrações sociais. Medidas candidatas: leads distintos por plataforma/mídia/canal, tempo de primeira resposta, taxa de qualificação e venda por coorte, CPL/CPQL/CAC onde custo e atribuição conhecidos; alcance e engajamento permanecem indicadores de descoberta, não conversões. Nenhuma nova dimensão GA4, evento, tabela ou integração autorizada por esta ampliação documental.
