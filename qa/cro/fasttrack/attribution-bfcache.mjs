// P0 #733 / revisão da #734: volta pelo cache de navegação (BFCache) em Chromium real, com a Greenn interceptada.
// Prova que a página restaurada respeita a escolha feita em outra página. Nenhum lead real; toda a rede é interceptada.
import {chromium} from 'playwright';
import {scenario, reporter, ORIGIN} from './lib.mjs';
const R = reporter(), root = process.cwd();
const ARTICLE = '/blog/tegra/ape-perfeito-da-tegra-incorporadora/'; // tem Consent V3 e não carrega o runtime
const QUERY = '?utm_source=google&utm_medium=cpc&utm_campaign=campanha-a&gclid=GCLID_A';
const ORIGEM = ['utm_source', 'utm_medium', 'utm_campaign', 'traffic_source', 'gclid', 'landing_page', 'original_referrer'];
const fields = body => Object.fromEntries([...String(body).matchAll(/name="([^"]+)"\r?\n\r?\n([\s\S]*?)\r?\n------/g)].map(m => [m[1], m[2]]));
// Uma página SP (Form 46) para cada runtime.
const PAGES = [['resf', '/', 'runtime-resf-phone-v1.js'], ['base', '/regioes/lapa/', 'runtime.js']];
const CASES = [
  ['sem-mudanca', [], {origem: true, evento: true}],
  ['recusa', [[false, false]], {origem: false, evento: false}],
  ['recusa-e-reaceite', [[false, false], [true, true]], {origem: false, evento: true}]
];
// Proxy morto: o que escapar da interceptação falha localmente, nunca chega à Greenn.
// channel 'chromium': o headless_shell padrão não implementa BFCache.
const browser = await chromium.launch({channel: 'chromium', headless: true, ignoreDefaultArgs: ['--disable-back-forward-cache'],
  args: ['--proxy-server=127.0.0.1:9']});
for (const [pg, route, runtime] of PAGES) for (const [name, steps, want] of CASES) {
  const T = `BFC.${pg}.${name}`, s = await scenario(browser, {root});
  try {
    await s.page.addInitScript(() => addEventListener('pageshow', e => { if (e.persisted) sessionStorage.setItem('qa.restored', window.__sameDocument === true ? 'original' : 'outro'); }));
    await s.open(route + QUERY);
    R.must(T + '.runtime', s.ledger.static.some(p => p.endsWith('/' + runtime)) &&
      await s.page.getAttribute('[data-moretegra-lead-form]', 'data-form-id') === '46', `Form 46 com ${runtime}`);
    await s.page.evaluate(() => { window.__sameDocument = true; });
    await s.page.evaluate(to => { location.href = to; }, ARTICLE);
    await s.page.waitForURL(ORIGIN + ARTICLE); await s.page.waitForFunction(() => window.MNTConsent?.version === 3);
    R.must(T + '.artigo', await s.page.evaluate(() => !window.MNTLeadForm), 'artigo sem o runtime');
    for (const [a, m] of steps) {
      await s.page.waitForTimeout(50);
      await s.page.evaluate(([x, y]) => { window.MNTConsent.save(x, y); }, [a, m]);
      await s.page.waitForTimeout(500); await s.page.waitForFunction(() => window.MNTConsent?.version === 3); // revogar recarrega
    }
    // Com recusa, o Consent V3 recebe o aviso logo após a restauração e recarrega: por isso o registro fica na sessão.
    // Volta até a chegada; a recarga do artigo não cria entrada nova no histórico.
    await s.page.evaluate(() => history.back()); await s.page.waitForURL(u => u.pathname === route, {waitUntil: 'commit'}); await s.page.waitForTimeout(1500);
    const cached = await s.page.evaluate(() => sessionStorage.getItem('qa.restored') === 'original');
    if (!R.must(T + '.restaurada', cached, 'documento original restaurado do BFCache (sem isso o caso não prova nada)')) continue;
    await s.fillForm(); await s.page.click('[data-moretegra-lead-form] button[type="submit"]'); await s.page.waitForURL(ORIGIN + '/obrigado/', {waitUntil: 'commit'});
    const p = fields(s.ledger.greenBodies[0]);
    R.must(T + '.cadastro', s.ledger.green.length === 1 && p.form_id === '46' && !!p.nome, 'um cadastro, preservado');
    const present = ORIGEM.filter(k => k in p);
    R.must(T + '.origem', want.origem ? p.gclid === 'GCLID_A' && p.utm_campaign === 'campanha-a' : present.length === 0, `origem no POST: ${present.join(',') || 'nenhuma'}`);
    R.must(T + '.evento', want.evento === ('event_id' in p) && want.evento === ('mnt-event-id' in p), `event_id no POST: ${'event_id' in p}`);
    R.must(T + '.sem-vazamento', s.ledger.leaks.length === 0, 'nenhuma requisição fora do previsto');
  } catch (e) { R.fail(T, 'erro: ' + String(e.message).slice(0, 200)); }
  finally { await s.close(); }
}
await browser.close();
process.exit(R.summary() ? 0 : 1);
