// Atribuição comercial → Green (G07). Prova: chaves com a grafia do catálogo da Green; identificadores
// publicitários só sob consentimento de marketing e nunca persistidos antes dele; limpeza na revogação;
// first-touch como conjunto coerente (nunca mistura campanhas); nada no dataLayer; e o ACK estrito do
// #704 intacto. Hermético: Green mockada, nenhum lead real, nenhum identificador real.
import {launch, scenario, reporter} from './lib.mjs';
const R = reporter();
const root = process.cwd();
const SUBMIT = '[data-moretegra-lead-form] button[type="submit"]';
const UTM = ['utm_source','utm_medium','utm_campaign','utm_content'];
const AD = ['gclid','gbraid','wbraid','gad_source','gad_campaignid','fbclid'];
const ALL = [...UTM, ...AD];
const qs = (keys, tag = 'a') => keys.map(k => `${k}=${tag}_${k}`).join('&');
const fields = body => Object.fromEntries([...String(body).matchAll(/name="([^"]+)"\r?\n\r?\n([\s\S]*?)\r?\n------/g)].map(m => [m[1], m[2]]));
const stored = page => page.evaluate(() => window.sessionStorage.getItem('mnt.campaign.v1'));

async function submit(s) {
  await s.fillForm();
  await s.page.click(SUBMIT);
  await s.page.waitForTimeout(1200);
  return fields(s.ledger.greenBodies[0] || '');
}

const browser = await launch();

// 1) Consentimento completo: as 10 chaves de URL chegam com grafia e valor exatos, nos Forms 46 e 47.
for (const [pg, route, fid] of [['sp', '/', '46'], ['rj', '/rio-de-janeiro/', '47']]) {
  const s = await scenario(browser, {root});
  try {
    await s.open(`${route}?${qs(ALL)}`);
    const f = await submit(s);
    const faltando = ALL.filter(k => f[k] !== `a_${k}`);
    R.must(`CAMP.${pg}.chaves`, faltando.length === 0, `Form ${fid}: 10 chaves com grafia e valor exatos (faltando: ${faltando.join(',') || 'nenhuma'})`);
    R.must(`CAMP.${pg}.form-id`, f.form_id === fid, `Form ${fid} continua sendo o canal declarado da página`);
    R.must(`CAMP.${pg}.contrato`, ['tenant_id','title','nome','email','telefone'].every(k => k in f), 'campos originais do contrato preservados');
    const ev = await s.events();
    R.must(`CAMP.${pg}.ack`, ev.some(e => e.event === 'mnt_lead_success') && !ev.some(e => e.event === 'mnt_lead_unconfirmed'), 'ACK estrito continua válido');
    const dl = JSON.stringify(ev);
    R.must(`CAMP.${pg}.sem-dataLayer`, !ALL.some(k => dl.includes(`a_${k}`)) && !ALL.some(k => k in (ev[0] || {})), 'nenhum dado de campanha no dataLayer comum');
  } catch (e) { R.fail(`CAMP.${pg}`, 'erro: ' + String(e.message).slice(0, 140)); }
  await s.close();
}

// 2) Sem consentimento de marketing: UTMs seguem, click IDs NÃO saem e NÃO ficam persistidos.
{
  const s = await scenario(browser, {root, consent: [true, false]});
  try {
    await s.open(`/?${qs(ALL)}`);
    const guardado = await stored(s.page);
    R.must('CAMP.sem-marketing.nao-persiste', !AD.some(k => String(guardado || '').includes(`a_${k}`)), `nenhum identificador publicitário persistido antes da autorização, em valor NEM em metadado (storage: ${String(guardado || 'vazio').slice(0, 110)})`);
    const f = await submit(s);
    R.must('CAMP.sem-marketing.utm-vai', UTM.every(k => f[k] === `a_${k}`), 'UTMs seguem (atribuição da própria solicitação)');
    R.must('CAMP.sem-marketing.ad-nao-vai', !AD.some(k => k in f) && !('fbp' in f), `nenhum click ID no POST (presentes: ${AD.filter(k => k in f).join(',') || 'nenhum'})`);
  } catch (e) { R.fail('CAMP.sem-marketing', 'erro: ' + String(e.message).slice(0, 140)); }
  await s.close();
}

// 3) Rejeição total: nada de campanha é enviado nem guardado, e o cadastro continua funcionando.
{
  const s = await scenario(browser, {root, consent: [false, false]});
  try {
    await s.open(`/?${qs(ALL)}`);
    const f = await submit(s);
    R.must('CAMP.rejeicao.ad', !AD.some(k => k in f) && !('fbp' in f), 'nenhum identificador publicitário enviado');
    R.must('CAMP.rejeicao.cadastro', s.ledger.green.length === 1, 'o cadastro comercial continua acontecendo mesmo sem consentimento');
  } catch (e) { R.fail('CAMP.rejeicao', 'erro: ' + String(e.message).slice(0, 140)); }
  await s.close();
}

// 4) Consentimento concedido DEPOIS, no mesmo toque: completa os click IDs daquela mesma URL.
{
  const s = await scenario(browser, {root, consent: [true, false]});
  try {
    await s.open(`/?${qs(ALL)}`);
    await s.page.evaluate(() => window.MNTConsent.save(true, true));
    await s.page.waitForTimeout(300);
    const f = await submit(s);
    R.must('CAMP.consent-depois', AD.every(k => f[k] === `a_${k}`) && UTM.every(k => f[k] === `a_${k}`), 'click IDs do mesmo toque são completados após a autorização');
  } catch (e) { R.fail('CAMP.consent-depois', 'erro: ' + String(e.message).slice(0, 140)); }
  await s.close();
}

// 5) Revogação durante a jornada: os identificadores publicitários somem do storage e do envio.
{
  const s = await scenario(browser, {root});
  try {
    await s.open(`/?${qs(ALL)}`);
    R.must('CAMP.revogacao.antes', String(await stored(s.page)).includes('a_gclid'), 'click ID guardado enquanto havia consentimento');
    await s.page.evaluate(() => window.MNTConsent.save(true, false));
    await s.page.waitForTimeout(300);
    const f = await submit(s);
    const guardado = String(await stored(s.page) || '');
    R.must('CAMP.revogacao.limpeza', !AD.some(k => guardado.includes(`a_${k}`)), `revogação apaga os identificadores publicitários guardados, em valor e em metadado (storage: ${guardado.slice(0, 110) || 'vazio'})`);
    R.must('CAMP.revogacao.envio', !AD.some(k => k in f) && UTM.every(k => f[k] === `a_${k}`), 'após revogar, nenhum click ID é enviado; as UTMs permanecem');
  } catch (e) { R.fail('CAMP.revogacao', 'erro: ' + String(e.message).slice(0, 140)); }
  await s.close();
}

// 6) First touch coerente: segunda campanha na mesma sessão NÃO se mistura com a primeira.
{
  const s = await scenario(browser, {root});
  try {
    await s.open(`/?${qs(ALL, 'a')}`);
    await s.open(`/?${qs(ALL, 'b')}`);
    const f = await submit(s);
    const daPrimeira = ALL.every(k => f[k] === `a_${k}`);
    const misturado = ALL.some(k => f[k] === `b_${k}`);
    R.must('CAMP.first-touch.coerente', daPrimeira && !misturado, 'conjunto do primeiro toque, inteiro; nenhuma chave da segunda campanha');
  } catch (e) { R.fail('CAMP.first-touch', 'erro: ' + String(e.message).slice(0, 140)); }
  await s.close();
}

// 7) Navegação interna sem parâmetros preserva a origem.
{
  const s = await scenario(browser, {root});
  try {
    await s.open('/?utm_source=google&gclid=ABC123');
    await s.open('/empreendimentos/capiitolo-piero-lissoni/');
    const f = await submit(s);
    R.must('CAMP.navegacao', f.utm_source === 'google' && f.gclid === 'ABC123', `origem preservada na navegação interna (utm_source=${f.utm_source}, gclid=${f.gclid})`);
  } catch (e) { R.fail('CAMP.navegacao', 'erro: ' + String(e.message).slice(0, 140)); }
  await s.close();
}

// 8) Sem parâmetro: nenhuma chave vazia polui o CRM.
{
  const s = await scenario(browser, {root});
  try {
    await s.open('/');
    const f = await submit(s);
    const intrusos = [...ALL, 'fbp'].filter(k => k in f);
    R.must('CAMP.sem-chave-vazia', intrusos.length === 0, `nenhuma chave de campanha sem valor (intrusos: ${intrusos.join(',') || 'nenhum'})`);
  } catch (e) { R.fail('CAMP.sem-parametros', 'erro: ' + String(e.message).slice(0, 140)); }
  await s.close();
}

// 9) Sanitização: valor com caractere de controle/aspas é recusado inteiro; o resto do conjunto segue.
{
  const s = await scenario(browser, {root});
  try {
    await s.open(`/?utm_source=${encodeURIComponent('quebra\nlinha')}&utm_medium=${encodeURIComponent('as"pas')}&utm_campaign=${encodeURIComponent('google ads br')}&gclid=${'x'.repeat(400)}`);
    const f = await submit(s);
    R.must('CAMP.sanitiza.recusa', !('utm_source' in f) && !('utm_medium' in f), 'valor com quebra de linha ou aspas é recusado, não enviado parcialmente');
    R.must('CAMP.sanitiza.aceita', f.utm_campaign === 'google ads br', 'valor legítimo com espaço é preservado');
    R.must('CAMP.sanitiza.limite', (f.gclid || '').length === 300, `valor longo é cortado no limite (got ${(f.gclid || '').length})`);
  } catch (e) { R.fail('CAMP.sanitiza', 'erro: ' + String(e.message).slice(0, 140)); }
  await s.close();
}

// 10) Falha de storage não impede o cadastro nem o envio do toque corrente.
{
  const s = await scenario(browser, {root});
  try {
    await s.page.addInitScript(() => {
      const bloquear = () => { throw new Error('storage indisponível'); };
      try { Object.defineProperty(window.sessionStorage, 'setItem', {value: bloquear}); } catch {}
      try { Object.defineProperty(window.sessionStorage, 'getItem', {value: bloquear}); } catch {}
    });
    await s.open(`/?${qs(ALL)}`);
    const f = await submit(s);
    R.must('CAMP.storage-falha.cadastro', s.ledger.green.length === 1 && (await s.events()).some(e => e.event === 'mnt_lead_success'), 'cadastro comercial acontece mesmo com sessionStorage quebrado');
    R.must('CAMP.storage-falha.toque', f.utm_source === 'a_utm_source', 'o toque corrente ainda é enviado sem depender do storage');
  } catch (e) { R.fail('CAMP.storage-falha', 'erro: ' + String(e.message).slice(0, 140)); }
  await s.close();
}

// 11) ACK inválido continua recusado com os campos novos presentes (o #704 não foi afrouxado).
{
  const s = await scenario(browser, {root, green: [{status: 200, body: JSON.stringify({lead: {id: 0}})}]});
  try {
    await s.open(`/?${qs(ALL)}`);
    const f = await submit(s);
    const ev = await s.events();
    R.must('CAMP.ack-negativo', ev.some(e => e.event === 'mnt_lead_unconfirmed') && !ev.some(e => e.event === 'mnt_lead_success') && f.gclid === 'a_gclid', 'ACK inválido segue recusado mesmo com os campos de campanha no POST');
  } catch (e) { R.fail('CAMP.ack-negativo', 'erro: ' + String(e.message).slice(0, 140)); }
  await s.close();
}

// 12-14) Purga imediata, regrant e impressão digital — nas DUAS rotas, porque `/` carrega
// runtime-resf-phone-v1.js e `/rio-de-janeiro/` carrega runtime.js. Testar só uma deixaria o outro runtime
// sem cobertura destas regras (verificado por mutação).
for (const [pg, route] of [['sp', '/'], ['rj', '/rio-de-janeiro/']]) {
{
  const s = await scenario(browser, {root});
  try {
    await s.open(`${route}?${qs(ALL)}`);
    R.must(`CAMP.${pg}.purge-imediato.antes`, String(await stored(s.page)).includes('a_gclid'), 'identificador guardado enquanto havia consentimento');
    // Revogação pela UI: o Consent V3 recarrega quando `restrictReload` permite, e o purge ocorre na carga.
    await s.page.evaluate(() => window.MNTConsent.save(true, false));
    await s.page.waitForTimeout(400);
    const aposUi = String(await stored(s.page) || '');
    R.must(`CAMP.${pg}.purge-revogacao-ui`, !AD.some(k => aposUi.includes(`a_${k}`)), `revogação pela UI deixa o storage sem identificador publicitário (restou: ${aposUi.slice(0, 80) || 'vazio'})`);
    // Isolamento do mecanismo de evento: estado remanescente (p.ex. vindo de outra aba) + mnt:consent-changed,
    // SEM recarga. Sem o listener, nada limparia este estado até o próximo envio.
    await s.page.evaluate(() => window.sessionStorage.setItem('mnt.campaign.v1', JSON.stringify(
      {sig: 'deadbeef', blocked: false, v: {utm_source: 'a_utm_source', gclid: 'a_gclid', fbclid: 'a_fbclid'}})));
    await s.page.evaluate(() => document.dispatchEvent(new Event('mnt:consent-changed')));
    await s.page.waitForTimeout(200);
    const guardado = String(await stored(s.page) || '');
    const sujo = AD.filter(k => guardado.includes(`a_${k}`));
    R.must(`CAMP.${pg}.purge-imediato`, sujo.length === 0, `evento mnt:consent-changed purga na hora, sem recarga e sem esperar o envio (restaram: ${sujo.join(',') || 'nenhum'})`);
  } catch (e) { R.fail(`CAMP.${pg}.purge-imediato`, 'erro: ' + String(e.message).slice(0, 140)); }
  await s.close();
}

// 13) Regrant NÃO restaura: reconceder marketing depois de revogar não traz os identificadores de volta.
{
  const s = await scenario(browser, {root});
  try {
    await s.open(`${route}?${qs(ALL)}`);
    await s.page.evaluate(() => window.MNTConsent.save(true, false));
    await s.page.waitForTimeout(250);
    await s.page.evaluate(() => window.MNTConsent.save(true, true));
    await s.page.waitForTimeout(250);
    const guardado = String(await stored(s.page) || '');
    const f = await submit(s);
    const voltaram = AD.filter(k => k in f);
    R.must(`CAMP.${pg}.regrant.storage`, !AD.some(k => guardado.includes(`a_${k}`)), 'reconceder não restaura o que foi revogado no storage');
    R.must(`CAMP.${pg}.regrant.envio`, voltaram.length === 0 && UTM.every(k => f[k] === `a_${k}`), `nenhum identificador revogado volta ao envio (voltaram: ${voltaram.join(',') || 'nenhum'})`);
  } catch (e) { R.fail(`CAMP.${pg}.regrant`, 'erro: ' + String(e.message).slice(0, 140)); }
  await s.close();
}

// 14) Impressão digital de query com click ID negado não é persistida.
{
  const s = await scenario(browser, {root, consent: [true, false]});
  try {
    await s.open(`${route}?${qs(ALL)}`);
    const guardado = JSON.parse(await stored(s.page) || '{}');
    R.must(`CAMP.${pg}.sem-fingerprint`, guardado.sig === '' && guardado.blocked !== true, `sem consentimento, a query com click ID não deixa impressão digital persistida, e sem marcar revogação que não houve (sig=${JSON.stringify(guardado.sig)}, blocked=${guardado.blocked})`);
    R.must(`CAMP.${pg}.sem-fingerprint.utm`, guardado.v && guardado.v.utm_source === 'a_utm_source', 'as UTMs do mesmo toque continuam guardadas');
  } catch (e) { R.fail(`CAMP.${pg}.sem-fingerprint`, 'erro: ' + String(e.message).slice(0, 140)); }
  await s.close();
}
}

// 15) Toque SÓ com click ID (sem UTM): revogar, recarregar a MESMA URL e reconceder não restaura o ID.
// É o caso que a lápide perdia quando o conjunto de valores ficava vazio.
for (const [pg, route] of [['sp', '/'], ['rj', '/rio-de-janeiro/']]) {
  const s = await scenario(browser, {root});
  try {
    const url = `${route}?gclid=SO_CLICKID_123&fbclid=FB_456`;
    await s.open(url);
    R.must(`CAMP.${pg}.so-clickid.antes`, String(await stored(s.page)).includes('SO_CLICKID_123'), 'click ID guardado enquanto havia consentimento');
    await s.page.evaluate(() => window.MNTConsent.save(true, false));
    await s.page.waitForTimeout(400);
    const aposRevogar = String(await stored(s.page) || '');
    R.must(`CAMP.${pg}.so-clickid.lapide`, !aposRevogar.includes('SO_CLICKID_123') && aposRevogar.includes('"blocked":true'), `revogação apaga o ID e PRESERVA a lápide mesmo sem UTM nenhuma (storage: ${aposRevogar.slice(0, 90) || 'vazio'})`);
    await s.open(url); // reload na MESMA URL, com o click ID de volta na query
    await s.page.evaluate(() => window.MNTConsent.save(true, true));
    await s.page.waitForTimeout(400);
    await s.open(url);
    const f = await submit(s);
    const voltou = [...AD].filter((k) => k in f);
    R.must(`CAMP.${pg}.so-clickid.regrant`, voltou.length === 0, `após revogar, nem reload na mesma URL com regrant restaura o identificador (voltaram: ${voltou.join(',') || 'nenhum'})`);
  } catch (e) { R.fail(`CAMP.${pg}.so-clickid`, 'erro: ' + String(e.message).slice(0, 140)); }
  await s.close();
}

// 16) PII evidente não vira parâmetro de campanha; id numérico de campanha continua passando.
{
  const s = await scenario(browser, {root});
  try {
    await s.open(`/?utm_source=${encodeURIComponent('alguem@dominio.com.br')}&utm_medium=${encodeURIComponent('(11) 98765-4321')}&utm_campaign=11987654321&utm_content=black_friday&gad_campaignid=21234567890&gclid=ABC`);
    const f = await submit(s);
    R.must('CAMP.pii.email', !('utm_source' in f), 'UTM com formato de e-mail é recusada');
    R.must('CAMP.pii.telefone', !('utm_medium' in f) && !('utm_campaign' in f), 'UTM com formato de telefone é recusada, mascarada ou só dígitos');
    R.must('CAMP.pii.legitimo', f.utm_content === 'black_friday' && f.gad_campaignid === '21234567890' && f.gclid === 'ABC', `id numérico de campanha e click ID continuam passando (gad_campaignid=${f.gad_campaignid})`);
  } catch (e) { R.fail('CAMP.pii', 'erro: ' + String(e.message).slice(0, 140)); }
  await s.close();
}

await browser.close();
process.exit(R.summary() ? 0 : 1);
