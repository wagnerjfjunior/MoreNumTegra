// CRO Fast Track — map "Receber localização exata" WhatsApp: clickable AND measured, on every project page.
// Hermetic (same harness as funnel.mjs): wa.me is aborted, no lead is sent.
// Usage: node qa/cro/fasttrack/map-click.mjs
import {launch, scenario, loadRoutes, reporter} from './lib.mjs';
const R = reporter();
const root = process.cwd();
const routes = [...loadRoutes(root).keys()].filter(r => r.startsWith('/empreendimentos/') && r.endsWith('/'));
// Pages whose map is injected by runtime-resf-phone-v1 with a different structure (HTML owned by ChatGPT/Codex).
const EXCLUDED = new Set(['/empreendimentos/capiitolo-piero-lissoni/']);
const browser = await launch();
let checked = 0;
for (const route of routes) {
  if (EXCLUDED.has(route)) continue;
  const s = await scenario(browser, {root});
  try {
    await s.open(route);
    await s.page.waitForFunction(() => document.querySelector('.mnt-map-whatsapp'), null, {timeout: 4000}).catch(() => {});
    const n = await s.page.locator('.mnt-map-whatsapp').count();
    if (!n) { await s.close(); continue; }
    checked++;
    await s.page.waitForTimeout(1200);
    const hit = await s.page.evaluate(() => {
      const a = document.querySelector('.mnt-map-whatsapp');
      a.scrollIntoView({block: 'center', behavior: 'instant'});
      const q = a.getBoundingClientRect();
      const t = document.elementFromPoint(q.x + q.width / 2, q.y + q.height / 2);
      return t === a || a.contains(t);
    });
    R.must(`MAP.${route}.hittable`, hit, `${route}: "Receber localização exata" recebe o clique (nada o cobre)`);
    if (hit) {
      const before = (await s.events()).filter(e => e.event === 'mnt_intent').length;
      await s.page.locator('.mnt-map-whatsapp').first().click({timeout: 5000}).catch(() => {});
      await s.page.waitForTimeout(500);
      const ev = (await s.events()).filter(e => e.event === 'mnt_intent').slice(before);
      R.must(`MAP.${route}.emitted`, ev.length === 1 && ev[0].contact_channel === 'whatsapp', `${route}: clique emite exatamente 1 mnt_intent com contact_channel=whatsapp (got ${ev.length})`);
    }
  } catch (e) { R.fail(`MAP.${route}`, 'erro de execução: ' + String(e.message).slice(0, 120)); }
  await s.close();
}
R.must('MAP.coverage', checked >= 10, `${checked} páginas com mapa verificadas (>=10)`);
await browser.close();
process.exit(R.summary() ? 0 : 1);
