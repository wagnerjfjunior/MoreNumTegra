// CRO Fast Track — TASK 04 regression: gallery / floorplan / siteplan / aerial selectors, FAQ outside .mt-faq, #contato CTAs.
// Hermetic (same harness as funnel.mjs). Run from the repo root: node qa/cro/fasttrack/selectors.mjs
import {launch, scenario, reporter, piiFindings, FAKE} from './lib.mjs';
const R = reporter();
const browser = await launch();
const sec = evs => evs.filter(e => e.event === 'mnt_section_click');

async function open(route, opts = {}) {
  const s = await scenario(browser, {viewport: {width: 1280, height: 900}, ...opts});
  await s.open(route);
  await s.page.evaluate(() => document.addEventListener('click', e => { if (e.target.closest && e.target.closest('a')) e.preventDefault(); }, false));
  return s;
}
async function click(s, sel, nth = 0) {
  const before = (await s.events()).length;
  const loc = s.page.locator(sel).nth(nth);
  await loc.scrollIntoViewIfNeeded({timeout: 2000}).catch(() => {});
  await loc.click({noWaitAfter: true, timeout: 3000}); // natural click (no force): fails if the control is covered or not actionable
  await s.page.waitForTimeout(250);
  return (await s.events()).slice(before);
}
const all = [];

// FT-23.a gallery arrows + scene tabs, floorplan arrows/tabs, per DOM family (one representative page each)
const cases = [
  ['ampere-brooklin gallery next', '/empreendimentos/ampere-brooklin/', '[data-gallery-next]', 'gallery', 'gallery'],
  ['ampere-brooklin plant next', '/empreendimentos/ampere-brooklin/', '[data-plant-next]', 'floorplans', 'floorplan'],
  ['aria-higienopolis gallery thumb', '/empreendimentos/aria-higienopolis/', '.mt-gallery-thumb:not([aria-current="true"])', 'gallery', 'gallery'],
  ['bueno-brandao plan option', '/empreendimentos/bueno-brandao-257/', '[data-bueno-plan][aria-pressed="false"]', 'floorplans', 'floorplan'],
  ['claris-rosas plan arrow', '/empreendimentos/claris-rosas/', '[data-plan-next]', 'floorplans', 'floorplan'],
  ['riio gallery prev', '/empreendimentos/riio-by-piero-lissoni/', 'button[aria-label="Imagem anterior"]', 'gallery', 'gallery'],
  ['riio plan prev', '/empreendimentos/riio-by-piero-lissoni/', 'button[aria-label="Planta anterior"]', 'floorplans', 'floorplan'],
  ['riio gallery filter', '/empreendimentos/riio-by-piero-lissoni/', '.riio-filters button[aria-pressed="false"]', 'gallery', 'gallery'],
  ['gaea scene tab', '/empreendimentos/gaea-home-resort/', '[data-scene-nav] [role="tab"][aria-selected="false"]', 'gallery', 'gallery'],
];
for (const [name, route, sel, target, comp] of cases) {
  const s = await open(route);
  const n = await s.page.locator(sel).count();
  if (!n) { R.fail('FT-23.a.' + name, `control not found: ${sel}`); await s.close(); continue; }
  const ev = await click(s, sel);
  const sc = sec(ev);
  all.push(...await s.events());
  R.must('FT-23.a.' + name, sc.length === 1 && sc[0].section_target === target && sc[0].component_type === comp && sc[0].placement === 'content', `${name}: exactly 1 mnt_section_click ${target}/${comp}/content (got ${sc.map(e => e.section_target + '/' + e.component_type).join(',') || 'none'})`);
  await s.close();
}

// FT-23.b selecting the already-active tab must NOT emit (parity with the Nova Vivere pilot semantics)
{
  const s = await open('/empreendimentos/gaea-home-resort/');
  const ev = await click(s, '[data-scene-nav] [role="tab"][aria-selected="true"]');
  R.must('FT-23.b', sec(ev).length === 0, 'already-selected scene tab emits no section_click');
  await s.close();
}

// FT-23.c no analytics consent -> nothing emitted
{
  const s = await open('/empreendimentos/ampere-brooklin/', {consent: [false, false]});
  const ev = await click(s, '[data-gallery-next]');
  R.must('FT-23.c', ev.filter(e => /^mnt_/.test(e.event || '')).length === 0, 'no analytics consent: gallery click emits no mnt_* event');
  await s.close();
}

// FT-23.d Nova Vivere pilot keeps exactly one event per selection (generic handler must not double-count)
{
  const s = await open('/empreendimentos/nova-vivere/');
  const sel = '#galeria [data-scene-nav] [role="tab"][aria-selected="false"]';
  if (await s.page.locator(sel).count()) {
    const ev = await click(s, sel);
    R.must('FT-23.d', sec(ev).length === 1, `Nova Vivere pilot gallery tab: exactly 1 section_click (got ${sec(ev).length})`);
  } else R.fail('FT-23.d', 'pilot gallery tab not found');
  await s.close();
}

// FT-23.e FAQ summary outside .mt-faq / #faq
{
  const s = await open('/empreendimentos/riio-by-piero-lissoni/');
  const sel = '[class*="faq"] summary, [id*="faq"] summary';
  const n = await s.page.locator(sel).count();
  const ev = n ? await click(s, sel) : [];
  const sc = sec(ev);
  all.push(...await s.events());
  R.must('FT-23.e', n > 0 && sc.length === 1 && sc[0].section_target === 'faq' && sc[0].component_type === 'faq', `FAQ outside .mt-faq emits section_click faq (summaries=${n}, got ${sc.length})`);
  await s.close();
}

// FT-23.f Rio region page: #contato CTA is a form intent; hero placement recognized
{
  const s = await open('/rio-de-janeiro/');
  const ev = await click(s, '.rio-hero a[href="#contato"]');
  const it = ev.filter(e => e.event === 'mnt_intent');
  R.must('FT-23.f', it.length === 1 && it[0].contact_channel === 'form' && it[0].placement === 'hero', `Rio hero #contato CTA: 1 mnt_intent form/hero (got ${it.map(e => e.intent_type + '/' + e.placement).join(',') || 'none'})`);
  all.push(...await s.events());
  await s.close();
}

// FT-23.i Rio header link to the regions hub (exact path without trailing segment) is a region navigation
{
  const s = await open('/rio-de-janeiro/');
  const ev = await click(s, 'a[href="/rio-de-janeiro/regioes/"]');
  const sc = sec(ev);
  R.must('FT-23.i', sc.length === 1 && sc[0].section_target === 'region' && sc[0].placement === 'header_nav' && sc[0].component_type === 'navigation', `Rio header "Bairros do Rio": 1 section_click region/header_nav/navigation (got ${sc.map(e => e.section_target + '/' + e.placement).join(',') || 'none'})`);
  await s.close();
}

// FT-24 (natural interaction regressions). Everything here uses real, non-forced interaction.
// Vocabulary: "classified click" = the handler classified the event; "state change" = the DOM actually changed.
// A classified click is NOT proof of a state change; FT-24.a/.c assert both, FT-24.b/.d assert that no state change => no event.
const snap = (s, sel) => s.page.locator(sel).first().evaluate(el => { const r = el.closest('section') || document.body; return r.innerHTML.length + ':' + [...r.querySelectorAll('[aria-selected],[aria-pressed],[aria-current],[data-active],.is-active,.active')].map(n => n.getAttribute('aria-selected') + n.getAttribute('aria-pressed') + n.getAttribute('aria-current') + n.className).join('|') + ':' + [...r.querySelectorAll('img')].map(i => i.currentSrc || i.src).join('|'); });
// FT-24.a keyboard (Enter and Space) on real buttons/tabs: 1 classified click AND a real state change
for (const [name, route, sel] of [
  ['ampere gallery next', '/empreendimentos/ampere-brooklin/', '[data-gallery-next]'],
  ['gaea scene tab', '/empreendimentos/gaea-home-resort/', '[data-scene-nav] [role="tab"][aria-selected="false"]'],
]) for (const key of ['Enter', 'Space']) {
  const s = await open(route);
  const loc = s.page.locator(sel).first();
  await loc.scrollIntoViewIfNeeded({timeout: 2000}).catch(() => {});
  const b0 = await snap(s, sel);
  const before = (await s.events()).length;
  await loc.focus();
  await s.page.keyboard.press(key === 'Space' ? ' ' : 'Enter');
  await s.page.waitForTimeout(400);
  const sc = sec((await s.events()).slice(before));
  const changed = (await snap(s, sel)) !== b0;
  R.must(`FT-24.a.${name}.${key}`, sc.length === 1, `${name} via ${key}: exactly 1 section_click (got ${sc.length})`);
  R.must(`FT-24.a.${name}.${key}.state`, changed, `${name} via ${key}: the DOM state really changed (classified click != state change)`);
  await s.close();
}
// FT-24.b disabled control: a natural click cannot activate it; nothing may be emitted. No real disabled control exists on the 40+ routes scanned
// (13/12/2026), so the control is disabled at runtime: this proves the handler never classifies a click that Playwright cannot perform.
{
  const s = await open('/empreendimentos/ampere-brooklin/');
  await s.page.locator('[data-gallery-next]').first().evaluate(el => { el.disabled = true; });
  const before = (await s.events()).length;
  let blocked = false;
  await s.page.locator('[data-gallery-next]').first().click({noWaitAfter: true, timeout: 800}).catch(() => { blocked = true; });
  await s.page.waitForTimeout(250);
  R.must('FT-24.b', blocked && sec((await s.events()).slice(before)).length === 0, `disabled gallery control: natural click not actionable (blocked=${blocked}) and no section_click`);
  await s.close();
}
// FT-24.c already-active (no-op) control: no state change => no event (aria-pressed=true filter, aria-selected=true tab)
for (const [name, route, sel] of [
  ['riio active filter', '/empreendimentos/riio-by-piero-lissoni/', '.riio-filters button[aria-pressed="true"]'],
  ['gaea active tab', '/empreendimentos/gaea-home-resort/', '[data-scene-nav] [role="tab"][aria-selected="true"]'],
]) {
  const s = await open(route);
  if (!(await s.page.locator(sel).count())) { R.fail('FT-24.c.' + name, 'control not found: ' + sel); await s.close(); continue; }
  const b0 = await snap(s, sel);
  const ev = await click(s, sel);
  const changed = (await snap(s, sel)) !== b0;
  R.must('FT-24.c.' + name, !changed && sec(ev).length === 0, `${name}: no state change (${!changed}) and no section_click (got ${sec(ev).length})`);
  await s.close();
}
// FT-24.d auxiliary/inert actions: clicking plain text emits nothing
{
  const s = await open('/empreendimentos/ampere-brooklin/');
  const before = (await s.events()).length;
  await s.page.locator('h1').first().click({noWaitAfter: true, timeout: 3000});
  await s.page.waitForTimeout(250);
  const ev = (await s.events()).slice(before).filter(e => /^mnt_(section_click|intent)$/.test(e.event || ''));
  R.must('FT-24.d', ev.length === 0, `click on inert heading emits no section_click/intent (got ${ev.length})`);
  await s.close();
}
// FT-24.e KNOWN GAP (delimited, not fixed here): interactive elements that are neither <a> nor <button>. The core handler uses closest("a,button").
// Real case found by scanning all project/home/Rio routes: the home hero video frame (div[role=button], aria-label "Reproduzir filme da campanha"). No real
// role=tab outside button/a exists. Changing this needs a new event contract (video play), which is out of scope for this PR.
{
  const s = await open('/');
  const before = (await s.events()).length;
  const sel = '[data-hero-video][role="button"]';
  const n = await s.page.locator(sel).count();
  await s.page.locator(sel).first().scrollIntoViewIfNeeded().catch(() => {});
  await s.page.locator(sel).first().click({noWaitAfter: true, timeout: 3000}).catch(() => {});
  await s.page.waitForTimeout(300);
  const ev = (await s.events()).slice(before).filter(e => /^mnt_(section_click|intent)$/.test(e.event || ''));
  R.must('FT-24.e.present', n === 1, `home hero video control present (div[role=button], count=${n})`);
  R.gap('FT-24.e', ev.length === 1, `home hero video play (div[role=button]) is not measured: core selector is a,button (got ${ev.length} classified events)`);
  await s.close();
}

// FT-23.g privacy: no PII / provider ids in anything emitted by these interactions
R.must('FT-23.g', piiFindings(all).length === 0, 'no PII or provider ids in events emitted by selector interactions');
// FT-23.h submit_attempt reaches the dataLayer on SP and RJ homes for BOTH click and Enter (implicit submission). Absence of the hit in GA4 HARs is
// therefore NOT a dataLayer problem: it is downstream (transport at unload/redirect) and stays NOT_VERIFIED until GA4 DebugView/BigQuery shows it.
for (const route of ['/', '/rio-de-janeiro/']) for (const mode of ['click', 'enter']) {
  const s = await scenario(browser, {viewport: {width: 390, height: 844}});
  await s.open(route);
  const form = s.page.locator('form').filter({has: s.page.locator('[data-moretegra-form-submit]')}).first();
  await form.scrollIntoViewIfNeeded();
  await form.locator('input[name=nome],input[autocomplete=name]').first().fill(FAKE.name);
  await form.locator('input[type=email]').first().fill(FAKE.email);
  const tel = form.locator('input[type=tel]').first();
  await tel.fill(FAKE.phoneMasked);
  const before = (await s.events()).length;
  if (mode === 'enter') await tel.press('Enter'); else await form.locator('[data-moretegra-form-submit]').click({noWaitAfter: true});
  await s.page.waitForTimeout(1200);
  const n = (await s.events()).slice(before).filter(e => e.event === 'mnt_form_submit_attempt').length;
  R.must(`FT-23.h.${route}.${mode}`, n === 1, `${route} ${mode}: exactly 1 mnt_form_submit_attempt in dataLayer (got ${n})`);
  await s.close();
}
await browser.close();
process.exit(R.summary(process.env.FT_REPORT) ? 0 : 1);
