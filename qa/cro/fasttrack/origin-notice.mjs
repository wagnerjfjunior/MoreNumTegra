// D2 da #735: aceite anterior ao aviso de origem, em Chromium real. Greenn e toda a rede interceptadas; nenhum lead real.
import {chromium} from 'playwright';
import {scenario, reporter, ORIGIN} from './lib.mjs';
const R = reporter(), QUERY = '?utm_source=google&utm_medium=cpc&utm_campaign=campanha-a&gclid=GCLID_A';
// 28/12/2026: a página do envio (conversion_page) vai sempre; o resto continua dependendo do aceite.
const OPTIONAL = ['utm_source', 'utm_campaign', 'gclid', 'landing_page', 'original_referrer', 'event_id', 'mnt-event-id', 'fbp', 'ga_client_id'];
const fields = body => Object.fromEntries([...String(body).matchAll(/name="([^"]+)"\r?\n\r?\n([\s\S]*?)\r?\n------/g)].map(m => [m[1], m[2]]));
const browser = await chromium.launch({headless: true, args: ['--proxy-server=127.0.0.1:9']});
const seed = (s, record) => s.ctx.addInitScript(r => { try { if (!sessionStorage.getItem('ft.seeded')) { const now = Date.now() - 1000;
  localStorage.setItem('mnt.consent.v3', JSON.stringify({version: 3, ...r, savedAt: now, expiresAt: now + 365 * 86400000})); sessionStorage.setItem('ft.seeded', '1'); } } catch {} }, record);
const banner = p => p.evaluate(() => { const b = document.querySelector('[data-mnt-v3]'), n = document.querySelector('[data-mnt-origin-news]');
  // Antes de qualquer clique, o texto visível já precisa citar a origem e a Green Sales.
  const seen = b && !b.hidden ? b.innerText : '';
  return {open: !!b && !b.hidden, green: /origem da visita[^.]*Green Sales/.test(seen), news: !!n && n.getClientRects().length > 0, fits: !b || b.hidden || (b.getBoundingClientRect().top >= 0 && b.scrollWidth <= b.clientWidth + 1)}; });
const send = async s => { await s.fillForm(); await s.page.click('[data-moretegra-lead-form] button[type="submit"]'); await s.page.waitForURL(ORIGIN + '/obrigado/', {waitUntil: 'commit'}); return fields(s.ledger.greenBodies.at(-1)); };
const OLD = {analytics: true, marketing: true};
for (const [pg, route] of [['resf', '/'], ['base', '/regioes/lapa/']]) for (const [name, record, view, run] of [
  ['antigo-sem-nova-escolha', OLD, {open: true, news: true}, async s => { const p = await send(s); return OPTIONAL.every(k => !(k in p)) && p.conversion_page === route && !!p.nome; }],
  ['antigo-aceita-de-novo', OLD, {open: true, news: true}, async s => { await s.page.click('[data-mnt-v3-accept]'); const b = await banner(s.page); const p = await send(s); return !b.open && p.gclid === 'GCLID_A' && p.utm_campaign === 'campanha-a' && 'event_id' in p; }],
  ['antigo-so-analise-escolhe-igual', {analytics: true, marketing: false}, {open: true, news: true}, async s => { await s.page.click('[data-mnt-v3-custom]'); await s.page.click('[data-mnt-v3-save]'); const p = await send(s); return p.utm_campaign === 'campanha-a' && !('gclid' in p); }],
  ['recusou-antes', {analytics: false, marketing: false}, {open: false, news: false}, async s => { const p = await send(s); return OPTIONAL.every(k => !(k in p)) && p.conversion_page === route && !!p.nome; }],
  ['aviso-atual', {...OLD, originNotice: 1}, {open: false, news: false}, async s => (await send(s)).gclid === 'GCLID_A'],
  ['primeira-visita-aceita', null, {open: true, news: false}, async s => { await s.page.click('[data-mnt-v3-accept]'); const p = await send(s); return p.gclid === 'GCLID_A' && p.utm_campaign === 'campanha-a' && 'event_id' in p; }],
  ['primeira-visita', null, {open: true, news: false}, async s => { const p = await send(s); return OPTIONAL.every(k => !(k in p)) && p.conversion_page === route; }]
]) {
  const T = `AVISO.${pg}.${name}`, s = await scenario(browser, {consent: null});
  try {
    if (record) await seed(s, record);
    await s.open(route + QUERY); await s.page.waitForSelector('[data-mnt-v3]', {state: 'attached'});
    const b = await banner(s.page);
    R.must(T + '.banner', b.open === view.open && b.news === view.news && b.green === view.open && b.fits, JSON.stringify(b));
    R.must(T + '.envio', await run(s) && s.ledger.green.length === 1 && s.ledger.leaks.length === 0, 'um cadastro, com origem só quando autorizada');
  } catch (e) { R.fail(T, 'erro: ' + String(e.message).slice(0, 200)); } finally { await s.close(); }
}
await browser.close();
process.exit(R.summary() ? 0 : 1);
