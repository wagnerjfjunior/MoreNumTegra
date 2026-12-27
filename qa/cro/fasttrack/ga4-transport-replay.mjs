// CRO Fast Track — TASK 05-A: OPTIONAL local replay of a captured GTM container to observe GA4 batching/flush relative to submit navigation.
// NOT part of CI and NOT versioned with the container: gtm.js is read from GTM_REPLAY_FILE (e.g. the gtm.js response saved from a HAR).
// Hermetic: every /g/collect request is intercepted and answered 204 locally; nothing reaches Google. dataLayer-only checks live in form-diagnostic.mjs.
// Usage: GTM_REPLAY_FILE=/path/gtm.js node qa/cro/fasttrack/ga4-transport-replay.mjs
import fs from 'node:fs';
import {launch, scenario, FAKE} from './lib.mjs';
const file = process.env.GTM_REPLAY_FILE;
if (!file || !fs.existsSync(file)) { console.log('SKIP: set GTM_REPLAY_FILE to a saved gtm.js (not versioned).'); process.exit(0); }
const gtm = fs.readFileSync(file, 'utf8');
const b = await launch();
async function run(label, {wait = 4500, route, fill = true, mode = 'click', green = ['ok'], consent = [true, true]}) {
  const s = await scenario(b, {viewport: {width: 390, height: 844}, green, consent});
  const hits = [], t0 = Date.now(), stamp = () => Date.now() - t0;
  await s.ctx.route(/googletagmanager\.com\/gtm\.js/, r => r.fulfill({status: 200, contentType: 'application/javascript', body: gtm}));
  await s.ctx.route(/\/g\/collect/, async r => {
    const q = new URL(r.request().url()).searchParams, body = r.request().postData() || '';
    const names = [q.get('en'), ...body.split('\n').map(l => new URLSearchParams(l).get('en'))].filter(Boolean);
    hits.push({t: stamp(), names, ec: new URLSearchParams(r.request().url().split('?')[1]).get('ep.contact_channel')});
    r.fulfill({status: 204, body: ''});
  });
  await s.open(route);
  await s.page.waitForTimeout(1500);
  const form = s.page.locator('[data-moretegra-lead-form]').first();
  await form.scrollIntoViewIfNeeded();
  if (fill) {
    await form.locator('input[name=nome],input[autocomplete=name]').first().fill(FAKE.name);
    await form.locator('input[type=email]').first().fill(FAKE.email);
    await form.locator('input[type=tel]').first().fill(FAKE.phoneMasked);
  } else await form.locator('input').first().focus();
  await s.page.waitForTimeout(600);
  const tClick = stamp();
  if (mode === 'enter') await form.locator('input[type=tel]').first().press('Enter'); else await form.locator('[data-moretegra-form-submit]').click({noWaitAfter: true});
  await s.page.waitForTimeout(wait);
  const ev = (await s.events()).filter(e => /attempt|form_start|lead_success/.test(e.event)).map(e => e.event);
  const sent = hits.filter(h => h.names.some(n => /^(mnt_form|generate_lead)/.test(n))).map(h => `${h.t - tClick}ms:${h.names.join('+')}`);
  console.log(`${label}\n   dataLayer: ${ev.join(',')}\n   GA4 hits (rel. to click): ${sent.join(' | ') || 'none'}\n   url: ${new URL(s.page.url()).pathname} greenPOSTs=${s.ledger.green.length}`);
  await s.close();
}
await run('A SP VALID click (instant ACK)', {route: '/'});
await run('C SP INVALID click, wait 4.5s', {route: '/', fill: false});
await run('C2 SP INVALID click, wait 12s', {route: '/', fill: false, wait: 12000});
await run('E SP VALID click, Green ACK delayed 1200ms', {route: '/', green: [{status: 200, delay: 1200, body: '{"mock":true}'}], wait: 6000});
await run('F SP VALID click, Green ACK delayed 300ms', {route: '/', green: [{status: 200, delay: 300, body: '{"mock":true}'}], wait: 6000});
await b.close();
