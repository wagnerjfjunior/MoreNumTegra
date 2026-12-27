// CRO coverage audit (MoreNumTegra): for every page, find the clickable components of each CRO class, click them in the
// REAL page (hermetic harness, Green mocked, vendors stubbed) and record whether the funnel emitted a mnt_* event.
// Output: matrix per class + list of uncovered components. Read-only for the site; no lead is ever sent.
// Usage: node qa/cro/coverage/audit.mjs [--out report.json] [--only regex]
import fs from 'node:fs';
import path from 'node:path';
import {launch, scenario} from '../fasttrack/lib.mjs';

const args = process.argv.slice(2);
const OUT = args.includes('--out') ? args[args.indexOf('--out') + 1] : null;
const ONLY = args.includes('--only') ? new RegExp(args[args.indexOf('--only') + 1]) : null;
const CAP = 8; // max components clicked per class per page
const routes = ['/', '/rio-de-janeiro/', ...fs.readdirSync('src-greenn/empreendimentos').filter(d => fs.existsSync(`src-greenn/empreendimentos/${d}/index.html`)).map(d => `/empreendimentos/${d}/`)].filter(r => !ONLY || ONLY.test(r));

// Classification runs inside the page. Order matters: first match wins.
const CLASSIFY = () => {
  const vis = e => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 2 && r.height > 2 && s.visibility !== 'hidden' && s.display !== 'none'; };
  const label = e => (e.getAttribute('aria-label') || e.textContent || e.getAttribute('title') || '').replace(/\s+/g, ' ').trim().slice(0, 60);
  const ctxText = e => { let n = e, acc = ''; for (let i = 0; n && i < 6; i++, n = n.parentElement) acc += ' ' + (n.id || '') + ' ' + (typeof n.className === 'string' ? n.className : ''); return acc.toLowerCase(); };
  const out = [];
  const seen = new Set();
  document.querySelectorAll('a[href],button,summary,[role="tab"],[data-form-intent],[data-interest],[data-plant-select],[data-filter-status],[data-quick-zone],[data-set-status]').forEach((e, i) => {
    if (seen.has(e) || !vis(e)) return; seen.add(e);
    if (e.closest('#mnt-consent-v3,[data-mnt-consent],.mnt-consent')) return; // consent UI is not funnel
    const href = e.getAttribute('href') || '', ctx = ctxText(e), txt = label(e).toLowerCase();
    let cls = null;
    if (e.matches('summary') && e.closest('details')) cls = 'faq';
    else if (/^https:\/\/wa\.me\//.test(href)) cls = 'whatsapp';
    else if (e.closest('form')) return;
    else if (e.matches('[data-filter-status],[data-quick-zone],[data-set-status],[data-zone-filter],[data-price-filter],[data-status-mobile]')) cls = 'filter';
    else if (e.matches('[data-interest]')) cls = 'project_interest';
    else if (e.matches('[data-form-intent]') || href === '#formulario' || href === '#contato') cls = 'form_cta';
    else if (/a[eé]re|drone|vista a[eé]rea/.test(txt) || /aerea|aerial|drone/.test(ctx)) cls = 'aerial';
    else if (/implanta|siteplan|masterplan/.test(txt + ctx)) cls = 'siteplan';
    else if (e.matches('[data-plant-select]') || /planta|floorplan|tipolog|metrag|residencias|\bm²\b|\d+\s?m2/.test(txt + ctx)) cls = 'floorplan_area';
    else if (/galeria|gallery|fotos|slider|carousel|swiper|scene/.test(ctx) || e.matches('[data-scene-nav] *,[data-scene-nav]')) cls = 'gallery';
    else if (e.closest('.map-card,.mnt-map-card,.mt-map-card')) cls = 'map';
    else if (e.matches('a[href]') && /^(\/|https:\/\/www\.moretegra\.com\.br)/.test(href) && !href.startsWith('/#') && !href.startsWith('#')) cls = 'nav_internal';
    else return;
    e.setAttribute('data-cov-i', String(i));
    out.push({i, cls, tag: e.tagName.toLowerCase(), text: label(e), href: href.slice(0, 80), place: ctx.trim().slice(0, 50)});
  });
  return out;
};

// State signature of the control's section (attributes that carry selection + image sources + markup length).
const SIG = e => { const r = e.closest('section') || document.body; return r.innerHTML.length + ':' + [...r.querySelectorAll('[aria-selected],[aria-pressed],[aria-current],[open],.is-active,.active')].map(n => [n.getAttribute('aria-selected'), n.getAttribute('aria-pressed'), n.getAttribute('aria-current'), n.hasAttribute('open'), n.className].join(',')).join('|') + ':' + [...r.querySelectorAll('img')].map(i => i.currentSrc || i.src).join('|') + ':' + location.hash; };

const browser = await launch();
const rows = [];
for (const route of routes) {
  const s = await scenario(browser, {viewport: {width: 1280, height: 900}});
  try {
    await s.open(route);
    await s.page.evaluate(() => document.addEventListener('click', e => { if (e.target.closest && e.target.closest('a')) e.preventDefault(); }, false));
    const comps = await s.page.evaluate(CLASSIFY);
    const perCls = {};
    for (const c of comps) {
      perCls[c.cls] = (perCls[c.cls] || 0) + 1;
      if (perCls[c.cls] > CAP) { rows.push({route, ...c, clicked: false, emitted: null}); continue; }
      const before = (await s.events()).length;
      let clicked = true, wasActive = false, clickErr = null, covered = null, sig0 = null, sig1 = null;
      try {
        const loc = s.page.locator(`[data-cov-i="${c.i}"]`).first();
        // Already-selected controls intentionally emit nothing (selection did not change): record that instead of calling it a gap.
        wasActive = await loc.evaluate(e => e.getAttribute('aria-selected') === 'true' || e.getAttribute('aria-pressed') === 'true' || e.getAttribute('aria-current') === 'true' || /\b(is-)?active\b/.test(typeof e.className === 'string' ? e.className : ''));
        await loc.scrollIntoViewIfNeeded({timeout: 1500});
        // Two extra facts, separate from "emitted": would a NATURAL click reach the element (hit-test), and did the DOM state really change?
        // The click itself stays forced (exploratory audit, historical numbers preserved); force can hide a covered control, `covered` exposes it.
        covered = await loc.evaluate(e => { const q = e.getBoundingClientRect(), t = document.elementFromPoint(q.x + q.width / 2, q.y + q.height / 2); return !(t === e || e.contains(t)); });
        sig0 = await loc.evaluate(SIG);
        await loc.click({timeout: 2500, force: true, noWaitAfter: true});
        await s.page.waitForTimeout(120);
        sig1 = await loc.evaluate(SIG).catch(() => null);
      } catch (e) { clicked = false; clickErr = String(e).split('\n')[0].slice(0, 90); }
      const ev = (await s.events()).slice(before);
      rows.push({route, ...c, clicked, clickErr, wasActive, covered, stateChanged: sig0 !== null && sig1 !== null ? sig0 !== sig1 : null, emitted: clicked ? ev.map(e => e.event + (e.intent_type ? ':' + e.intent_type : '') + (e.section_target ? ':' + e.section_target : '') + (e.component_type && e.component_type !== 'not_applicable' ? ':' + e.component_type : '')) : null});
    }
  } catch (e) { rows.push({route, cls: 'PAGE_ERROR', text: String(e).split('\n')[0]}); }
  await s.close();
}
// Pass 2: an "uncovered" component is re-tested on a FRESH page load (sequential clicks can change page state and hide a
// real emission). Gallery-like classes are re-tested once per (route, class): their mechanism is the same for all items.
const GALLERY_LIKE = new Set(['gallery', 'floorplan_area', 'siteplan', 'aerial']);
const done = new Set();
for (const r of rows) {
  if (!r.clicked || r.wasActive || (r.emitted && r.emitted.length)) continue;
  const key = GALLERY_LIKE.has(r.cls) ? r.route + '|' + r.cls + '|' + r.tag : r.route + '|' + r.cls + '|' + r.text + '|' + r.href;
  if (done.has(key)) { r.recheck = 'same-as-first'; continue; }
  done.add(key);
  const s = await scenario(browser, {viewport: {width: 1280, height: 900}});
  try {
    await s.open(r.route);
    await s.page.evaluate(() => document.addEventListener('click', e => { if (e.target.closest && e.target.closest('a')) e.preventDefault(); }, false));
    await s.page.evaluate(CLASSIFY);
    const loc = s.page.locator(`[data-cov-i="${r.i}"]`).first();
    const before = (await s.events()).length;
    await loc.scrollIntoViewIfNeeded({timeout: 1500});
    await loc.click({timeout: 2500, force: true, noWaitAfter: true});
    await s.page.waitForTimeout(300);
    const ev = (await s.events()).slice(before);
    r.recheck = ev.length ? 'EMITS_ON_FRESH_PAGE' : 'confirmed_uncovered';
    if (ev.length) r.emitted = ev.map(e => e.event);
  } catch (e) { r.recheck = 'recheck_error'; }
  await s.close();
}
for (const r of rows) if (r.recheck === 'same-as-first') { const k = GALLERY_LIKE.has(r.cls); const first = k && rows.find(x => x.route === r.route && x.cls === r.cls && x.tag === r.tag && x.recheck && x.recheck !== 'same-as-first'); if (first && first.recheck === 'EMITS_ON_FRESH_PAGE') r.emitted = first.emitted; }
await browser.close();

// Outcome classification (TASK 05-C). Every clicked component lands in exactly one bucket:
//  EMITTED        the funnel pushed a mnt_* event
//  ACTIVE_NOOP    control was already selected: no event by design (selection did not change)
//  AUXILIARY      auxiliary anchor/link that is NOT a content selection: in-page section nav ("Plantas" in the topbar), "Ampliar"/asset
//                 lightbox links, external links, credits/legal disclosure. No event by design (decision recorded in the coverage matrix).
//  FAILURE        interaction that SHOULD emit and did not (effective emission failure)
//  NOT_CLICKED    auditor could not click it (reason in clickErr) or it exceeded the per-class cap
function outcome(r) {
  if (!r.clicked) return 'NOT_CLICKED';
  if (r.emitted && r.emitted.length) return 'EMITTED';
  if (r.wasActive) return 'ACTIVE_NOOP';
  const href = r.href || '', place = r.place || '';
  const asset = /\.(webp|jpe?g|png|svg|pdf|mp4)(\?|$)/i.test(href) || /^ampliar/i.test((r.text || '').trim());
  const external = /^https?:\/\//i.test(href) && !/^https?:\/\/(www\.)?(moretegra|caminhosdalapategra)\.com\.br/i.test(href) && !/^https:\/\/wa\.me\//.test(href);
  const sectionNav = r.tag === 'a' && href.startsWith('#') && /topbar|top-inner|actions/.test(place) && ['floorplan_area', 'gallery', 'siteplan', 'aerial', 'faq'].includes(r.cls);
  const credits = /neighborhood-credits|footer-legal|footer-standard/.test(place);
  const sameTab = r.tag === 'a' && /\/\/(www\.)?caminhosdalapategra\.com\.br/.test(href) && ['floorplan_area', 'gallery'].includes(r.cls);
  if (asset || external || sectionNav || credits || sameTab) return 'AUXILIARY';
  return 'FAILURE';
}
for (const r of rows) if (r.cls !== 'PAGE_ERROR') r.outcome = outcome(r);
const classes = [...new Set(rows.map(r => r.cls))].sort();
console.log('class | components | EMITTED | ACTIVE_NOOP | AUXILIARY | FAILURE | NOT_CLICKED');
const tot = {};
for (const k of classes) {
  const r = rows.filter(x => x.cls === k), c = o => r.filter(x => x.outcome === o).length;
  for (const o of ['EMITTED', 'ACTIVE_NOOP', 'AUXILIARY', 'FAILURE', 'NOT_CLICKED']) tot[o] = (tot[o] || 0) + c(o);
  console.log(`${k} | ${r.length} | ${c('EMITTED')} | ${c('ACTIVE_NOOP')} | ${c('AUXILIARY')} | ${c('FAILURE')} | ${c('NOT_CLICKED')}`);
}
console.log('TOTAL', JSON.stringify(tot));
// Second dimension (does not change the buckets above): a classified/emitted click is NOT proof of a state change, and force:true can click through a covered control.
const em = rows.filter(r => r.outcome === 'EMITTED');
const dim = {emitted: em.length, emitted_state_changed: em.filter(r => r.stateChanged === true).length, emitted_no_state_change: em.filter(r => r.stateChanged === false).length, emitted_covered_by_other_element: em.filter(r => r.covered === true).length,
  all_clicked_covered_by_other_element: rows.filter(r => r.clicked && r.covered === true).length, failure_covered: rows.filter(r => r.outcome === 'FAILURE' && r.covered === true).length};
console.log('SECOND_DIMENSION', JSON.stringify(dim));
for (const r of rows.filter(x => x.clicked && x.covered === true)) console.log('  COVERED', r.route, r.cls, JSON.stringify((r.text || '').slice(0, 40)), '|', r.outcome);
console.log('\nFAILURES (should emit, did not):');
for (const r of rows.filter(x => x.outcome === 'FAILURE')) console.log(' ', r.route, r.cls, r.tag, JSON.stringify((r.text || '').slice(0, 40)), r.href || '', '|', (r.place || '').slice(0, 50));
if (OUT) fs.writeFileSync(OUT, JSON.stringify(rows, null, 1));
