// CAPIITOLO map: exactly ONE map card (runtime-injected, canonical), clickable naturally, exactly one mnt_intent per click.
// Origin of the former duplicate: the static HTML (experiments/capiitolo-editorial-v3) carried a second .mnt-map-card as a sibling
// of .location-card, while runtime-resf-phone-v1.js (initCapiitoloExperience) rewrites .location-card and injects its own card.
// Hermetic (same harness as funnel.mjs); wa.me aborted; no lead sent.
import fs from 'node:fs';
import {launch, scenario, reporter} from './lib.mjs';
const R = reporter();
const root = process.cwd();
const ROUTE = '/empreendimentos/capiitolo-piero-lissoni/';
const HREF = 'https://wa.me/5511960779328?text=Por%20favor%20me%20envie%20a%20localiza%C3%A7%C3%A3o%20exata%20do%20Tegra%20CAPIITOLO%20by%20Piero%20Lissoni.';

// Source level: the static HTML must not carry its own map card (single source of truth = runtime card).
const src = fs.readFileSync('experiments/capiitolo-editorial-v3/index.html', 'utf8');
R.must('CAP.source.no-static-map-card', !/class="mnt-map-card"/.test(src), 'HTML-fonte do CAPIITOLO não contém card de mapa estático duplicado');
R.must('CAP.source.no-static-map-button', !/class="mnt-map-whatsapp"/.test(src) && !/class="mnt-map-hit"/.test(src), 'HTML-fonte sem .mnt-map-whatsapp/.mnt-map-hit próprios');

const browser = await launch();
for (const [vp, viewport] of Object.entries({mobile390: {width: 390, height: 844}, desktop1280: {width: 1280, height: 800}})) {
  for (const sel of ['a.mnt-map-whatsapp', 'a.mnt-map-hit']) {
    const id = `CAP.${vp}.${sel.split('.').pop()}`;
    const s = await scenario(browser, {root, viewport});
    try {
      await s.open(ROUTE);
      await s.page.waitForTimeout(2500); // runtime injection settled; a duplicate would exist by now
      const d = await s.page.evaluate(() => ({
        cards: document.querySelectorAll('.mnt-map-card').length,
        buttons: document.querySelectorAll('.mnt-map-whatsapp').length,
        hits: document.querySelectorAll('.mnt-map-hit').length,
        iframes: document.querySelectorAll('.mnt-map-card iframe').length,
        inLocationCard: !!document.querySelector('.location-card > .mnt-map-card'),
        title: document.querySelector('#location-title')?.textContent || ''
      }));
      R.must(`${id}.single`, d.cards === 1 && d.buttons === 1 && d.hits === 1 && d.iframes === 1 && d.inLocationCard, `exatamente 1 card/botão/área/iframe de mapa dentro de .location-card (got ${JSON.stringify(d)})`);
      R.must(`${id}.title`, d.title === 'Viver na Chácara Klabin faz parte do projeto.', 'título renderizado da seção preservado');
      R.must(`${id}.href`, (await s.page.locator(sel).first().getAttribute('href')) === HREF, 'destino WhatsApp SP (11) 96077-9328 + mensagem CAPIITOLO preservados');
      const before = (await s.events()).filter(e => e.event === 'mnt_intent').length;
      await s.page.locator(sel).first().scrollIntoViewIfNeeded();
      let clicked = true;
      await s.page.locator(sel).first().click({timeout: 5000}).catch(e => { clicked = false; R.fail(`${id}.click`, 'clique natural (sem force) falhou: ' + String(e.message).split('\n')[0].slice(0, 100)); });
      await s.page.waitForTimeout(500);
      const ev = (await s.events()).filter(e => e.event === 'mnt_intent').slice(before);
      if (clicked) {
        R.must(`${id}.count`, ev.length === 1, `exatamente 1 mnt_intent por clique (got ${ev.length})`);
        const e = ev[0] || {};
        R.must(`${id}.fields`, e.intent_type === 'whatsapp_contact' && e.contact_channel === 'whatsapp' && e.placement === 'map' && e.page_identity === 'capiitolo_piero_lissoni' && e.product_identity === 'capiitolo' && e.project_name === 'CAPIITOLO by Piero Lissoni' && e.route === ROUTE, 'whatsapp_contact / whatsapp / map / CAPIITOLO / rota correta');
      }
    } catch (e) { R.fail(id, 'erro de execução: ' + String(e.message).slice(0, 120)); }
    await s.close();
  }
}
await browser.close();
process.exit(R.summary() ? 0 : 1);
