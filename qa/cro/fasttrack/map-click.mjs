// CRO Fast Track — map "Receber localização exata" WhatsApp: clickable (natural click, no force) AND measured.
// Hermetic (same harness as funnel.mjs): wa.me is aborted, no lead is sent.
// Usage: node qa/cro/fasttrack/map-click.mjs
import {launch, scenario, loadRoutes, reporter} from './lib.mjs';
const R = reporter();
const root = process.cwd();
const routes = [...loadRoutes(root).keys()].filter(r => r.startsWith('/empreendimentos/') && r.endsWith('/'));
const VIEWPORTS = {mobile390: {width: 390, height: 844}, desktop1280: {width: 1280, height: 800}};

// Required targets: the test FAILS if any of these disappears (no silent shrink to "checked >= N").
const REQUIRED = {
  '/empreendimentos/dsg-itaim/': {
    page_identity: 'dsg_itaim', product_identity: 'dsg-itaim', project_name: 'DSG Itaim', offer_name: 'DSG Itaim',
    href: 'https://wa.me/5511960779328?text=Por%20favor%20me%20envie%20a%20localiza%C3%A7%C3%A3o%20exata%20do%20DSG%20Itaim.',
    label: 'Receber localização exata'
  }
};
// Pages whose map markup differs (CAPIITOLO: runtime-injected card + a static duplicate card). Investigated separately below.
const EXCLUDED_GENERIC = new Set(['/empreendimentos/capiitolo-piero-lissoni/']);

const hitTest = page => page.evaluate(() => {
  const a = document.querySelector('.mnt-map-whatsapp');
  a.scrollIntoView({block: 'center', behavior: 'instant'});
  const q = a.getBoundingClientRect();
  const t = document.elementFromPoint(q.x + q.width / 2, q.y + q.height / 2);
  return t === a || a.contains(t);
});
async function naturalClick(s, selector) {
  const before = (await s.events()).filter(e => e.event === 'mnt_intent').length;
  await s.page.locator(selector).first().scrollIntoViewIfNeeded();
  await s.page.locator(selector).first().click({timeout: 5000}); // NO force: fails if something covers the target
  await s.page.waitForTimeout(500);
  return (await s.events()).filter(e => e.event === 'mnt_intent').slice(before);
}

const browser = await launch();
const checked = new Set();

// 1) Required, fully-specified target (DSG Itaim), mobile + desktop, both the button and the map hit area.
for (const [route, exp] of Object.entries(REQUIRED)) {
  R.must(`MAP.${route}.route`, routes.includes(route), `${route} existe em vercel.json`);
  for (const [vpName, viewport] of Object.entries(VIEWPORTS)) {
    for (const sel of ['a.mnt-map-whatsapp', 'a.mnt-map-hit']) {
      const id = `MAP.${route}.${vpName}.${sel.split('.').pop()}`;
      const s = await scenario(browser, {root, viewport});
      try {
        await s.open(route);
        await s.page.waitForTimeout(1200);
        const n = await s.page.locator(sel).count();
        R.must(`${id}.present`, n === 1, `${sel}: exatamente 1 elemento (got ${n})`);
        if (n !== 1) { await s.close(); continue; }
        if (sel === 'a.mnt-map-whatsapp') {
          const txt = (await s.page.locator(sel).first().innerText()).trim();
          R.must(`${id}.label`, txt === exp.label, `texto do CTA = "${exp.label}" (got "${txt}")`);
        }
        R.must(`${id}.href`, (await s.page.locator(sel).first().getAttribute('href')) === exp.href, 'destino WhatsApp = SP (11) 96077-9328 com mensagem do DSG Itaim');
        let ev = [];
        try { ev = await naturalClick(s, sel); } catch (e) { R.fail(`${id}.click`, 'clique natural (sem force) falhou: ' + String(e.message).split('\n')[0].slice(0, 100)); await s.close(); continue; }
        R.must(`${id}.count`, ev.length === 1, `exatamente 1 mnt_intent (got ${ev.length})`);
        const e = ev[0] || {};
        R.must(`${id}.fields`,
          e.intent_type === 'whatsapp_contact' && e.contact_channel === 'whatsapp' && e.placement === 'map' && e.page_identity === exp.page_identity && e.product_identity === exp.product_identity && e.project_name === exp.project_name && e.offer_name === exp.offer_name && e.route === route,
          `intent_type=whatsapp_contact, contact_channel=whatsapp, placement=map, projeto=${exp.project_name} (got ${[e.intent_type, e.contact_channel, e.placement, e.project_name].join('/')})`);
        checked.add(route);
      } catch (e) { R.fail(id, 'erro de execução: ' + String(e.message).slice(0, 120)); }
      await s.close();
    }
  }
}

// 2) Generic sweep on every other page that has the map card: natural click + 1 whatsapp intent with placement=map.
for (const route of routes) {
  if (REQUIRED[route] || EXCLUDED_GENERIC.has(route)) continue;
  const s = await scenario(browser, {root});
  try {
    await s.open(route);
    await s.page.waitForFunction(() => document.querySelector('.mnt-map-whatsapp'), null, {timeout: 4000}).catch(() => {});
    if (!(await s.page.locator('.mnt-map-whatsapp').count())) { await s.close(); continue; }
    checked.add(route);
    await s.page.waitForTimeout(1200);
    const hit = await hitTest(s.page);
    R.must(`MAP.${route}.hittable`, hit, `${route}: "Receber localização exata" recebe o clique (nada o cobre)`);
    if (hit) {
      let ev = [];
      try { ev = await naturalClick(s, '.mnt-map-whatsapp'); } catch (e) { R.fail(`MAP.${route}.click`, 'clique natural falhou'); }
      R.must(`MAP.${route}.emitted`, ev.length === 1 && ev[0].contact_channel === 'whatsapp' && ev[0].intent_type === 'whatsapp_contact' && ev[0].placement === 'map', `${route}: 1 mnt_intent whatsapp_contact/whatsapp/map (got ${ev.length})`);
    }
  } catch (e) { R.fail(`MAP.${route}`, 'erro de execução: ' + String(e.message).slice(0, 120)); }
  await s.close();
}
R.must('MAP.coverage', checked.size >= 10 && Object.keys(REQUIRED).every(r => checked.has(r)), `${checked.size} páginas verificadas (>=10) e todas as obrigatórias presentes`);

// 3) CAPIITOLO (investigation, no element removed): two map cards exist. Record the facts as they are.
{
  const route = '/empreendimentos/capiitolo-piero-lissoni/';
  const s = await scenario(browser, {root});
  try {
    await s.open(route);
    await s.page.waitForTimeout(2000);
    const info = await s.page.evaluate(() => [...document.querySelectorAll('.mnt-map-whatsapp')].map(a => {
      a.scrollIntoView({block: 'center', behavior: 'instant'});
      const q = a.getBoundingClientRect(); const t = document.elementFromPoint(q.x + q.width / 2, q.y + q.height / 2);
      return {inLocationCard: !!a.closest('.location-card'), text: a.textContent.trim(), clickable: t === a || a.contains(t)};
    }));
    R.must('MAP.capiitolo.cards', info.length === 2, `CAPIITOLO tem 2 cards de mapa (got ${info.length}): 1 injetado pelo runtime dentro de .location-card + 1 estático do HTML (duplicado)`);
    const injected = info.find(i => i.inLocationCard), stat = info.find(i => !i.inLocationCard);
    R.must('MAP.capiitolo.injected-clickable', !!injected && injected.clickable, `card injetado ("${injected?.text}") recebe clique`);
    R.gap('MAP.capiitolo.static-clickable', !!stat && stat.clickable, `card estático ("${stat?.text}") coberto por .location:after — mesma causa do DSG; HTML do CAPIITOLO é do Codex/ChatGPT, não alterado aqui`);
  } catch (e) { R.fail('MAP.capiitolo', 'erro de execução: ' + String(e.message).slice(0, 120)); }
  await s.close();
}
await browser.close();
process.exit(R.summary() ? 0 : 1);
