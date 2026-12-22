// CRO Fast Track — funnel / consent / failure-path QA for MoreNumTegra measurement.
// Hermetic: Green endpoint is mocked, vendors are stubbed, unknown hosts are aborted.
// Usage: node qa/cro/fasttrack/funnel.mjs [--strict]   (strict turns KNOWN_GAP into FAIL)
import fs from 'node:fs';
import {ackBody} from './green-ack.mjs';
import {launch, scenario, reporter, piiFindings, outboundUrlFindings, FAKE, GA4_ID, ORIGIN} from './lib.mjs';
import {classifyFindings, summarizeFindings, safeEventName} from './pii-diagnostics.mjs';

const contract = JSON.parse(fs.readFileSync('docs/cro/MNT_FUNNEL_EVENT_CONTRACT_V1.json', 'utf8'));
const R = reporter();
const browser = await launch();
const allEvents = []; // every captured dataLayer item, for the global PII/dedupe pass
const allUrls = [];   // every third-party URL requested during the run
const SUBMIT = '[data-moretegra-form-submit]';
const by = (evs, n) => evs.filter(e => e.event === n);
const marker = page => page.evaluate(() => ({v2: sessionStorage.getItem('mnt.lead.pending.v2'), v1: sessionStorage.getItem('mnt.lead.pending.v1')}));
const mnt = evs => evs.filter(e => /^mnt_(page_view|intent|form_|lead_|section|catalog)/.test(e.event));
const ONLY = process.env.FT_ONLY ? new RegExp(process.env.FT_ONLY) : null;
async function run(id, opts, fn) {
  if (ONLY && !ONLY.test(id)) return;
  const s = await scenario(browser, opts);
  try { await fn(s); } catch (e) { R.fail(id, 'scenario threw: ' + String(e).split('\n')[0]); }
  finally { try { allEvents.push(...await s.log().catch(() => [])); allUrls.push(...s.ledger.assets, ...s.ledger.vendor, ...s.ledger.wa); } catch {} R.must(id + '.hermetic', s.ledger.leaks.length === 0, 'no request left the harness (leaks=' + JSON.stringify(s.ledger.leaks) + ')'); R.must(id + '.pageerrors', s.errors.length === 0, 'no uncaught page errors ' + JSON.stringify(s.errors)); await s.close(); }
}
async function submitOk(s, route = '/') {
  await s.open(route);
  await s.page.click('#mt-lead-name');
  await s.fillForm();
  await s.page.click(SUBMIT);
  await s.page.waitForURL('**/obrigado/', {timeout: 10000});
  await s.page.waitForLoadState('load');
  await s.page.waitForTimeout(300);
}

// FT-01 visitor only ---------------------------------------------------------------------------
await run('FT-01', {}, async s => {
  await s.open('/');
  await s.page.waitForTimeout(300);
  const ev = mnt(await s.events());
  R.must('FT-01.a', by(ev, 'mnt_page_view').length === 1 && by(ev, 'mnt_page_view')[0].funnel_stage === 'discovery', 'visitor = exactly one mnt_page_view, funnel_stage=discovery');
  R.must('FT-01.b', ev.every(e => e.event === 'mnt_page_view'), 'visit alone emits no intent/form/lead event');
  R.must('FT-01.c', s.ledger.green.length === 0, 'visit alone sends nothing to the CRM');
});

// FT-02 project interest -----------------------------------------------------------------------
await run('FT-02', {}, async s => {
  await s.open('/');
  const card = s.page.locator('[data-interest]').first();
  await card.scrollIntoViewIfNeeded();
  await card.click();
  await s.page.waitForTimeout(300);
  const ev = mnt(await s.events()), intents = by(ev, 'mnt_intent');
  R.must('FT-02.a', intents.length === 1 && intents[0].intent_type === 'project_interest', 'project interest = one mnt_intent intent_type=project_interest');
  R.must('FT-02.b', !!intents[0] && intents[0].project_name && intents[0].project_name !== 'not_applicable' && intents[0].offer_name && intents[0].placement === 'catalog_card', 'interest carries project_name/offer_name and placement=catalog_card');
  R.must('FT-02.c', by(ev, 'mnt_lead_success').length === 0 && by(ev, 'mnt_form_submit_attempt').length === 0 && s.ledger.green.length === 0, 'interest is not a lead, not an attempt, not a CRM send');
  R.gap('FT-02.d', intents[0]?.contact_channel && intents[0].contact_channel !== undefined, 'mnt_intent carries contact_channel');
});

// FT-03 WhatsApp click ---------------------------------------------------------------------------
await run('FT-03', {}, async s => {
  await s.open('/empreendimentos/nova-vivere/');
  const wa = s.page.locator('a[data-mnt-wa-href^="https://wa.me/"], a[href^="https://wa.me/"]');
  const n = await wa.count();
  R.must('FT-03.pre', n > 0, `project page exposes WhatsApp links (found ${n})`);
  let clicked = false;
  for (let i = 0; i < n && !clicked; i++) { const l = wa.nth(i); if (await l.isVisible()) { await l.click({trial: false}).catch(() => {}); clicked = true; } }
  await s.page.waitForTimeout(300);
  const ev = mnt(await s.events()), intents = by(ev, 'mnt_intent');
  R.must('FT-03.a', clicked && intents.length >= 1 && intents.every(e => e.intent_type === 'whatsapp_contact' || e.intent_type === 'schedule_visit'), 'WhatsApp click = mnt_intent (whatsapp_contact/schedule_visit)');
  R.must('FT-03.b', intents.every(e => e.contact_channel === 'whatsapp'), 'contact_channel=whatsapp on every WhatsApp intent');
  R.must('FT-03.c', by(ev, 'mnt_lead_success').length === 0 && s.ledger.green.length === 0, 'WhatsApp click is not a lead and sends nothing to the CRM');
  R.must('FT-03.d', s.ledger.wa.length === 0, 'test navigation to wa.me was suppressed (no external navigation)');
});

// FT-04 invalid attempt --------------------------------------------------------------------------
await run('FT-04', {}, async s => {
  await s.open('/');
  await s.page.click('#mt-lead-name');
  await s.page.click(SUBMIT);
  await s.page.waitForTimeout(300);
  const ev = mnt(await s.events());
  R.must('FT-04.a', by(ev, 'mnt_form_start').length === 1 && by(ev, 'mnt_form_submit_attempt').length === 1, 'invalid submit: one form_start and one attempt');
  R.must('FT-04.b', s.ledger.green.length === 0 && (await marker(s.page)).v2 === null && by(ev, 'mnt_lead_success').length === 0, 'validation block: no POST, no marker, no lead');
  R.gap('FT-04.c', by(ev, 'mnt_form_submit_attempt').length === 0, 'attempt is NOT emitted when validation blocks the send (today it is: click-level)');
});

// FT-05 confirmed success + FT-06 refresh/back/direct ---------------------------------------------
await run('FT-05', {}, async s => {
  await submitOk(s);
  const ev = mnt(await s.events()), lead = by(ev, 'mnt_lead_success');
  R.must('FT-05.a', s.ledger.green.length === 1 && /form_id/.test(s.ledger.greenBodies[0]), 'exactly one POST to the (mocked) Green endpoint');
  R.must('FT-05.b', lead.length === 1 && lead[0].funnel_stage === 'lead' && lead[0].form_id === 46 && lead[0].lead_method === 'green_form_46', 'exactly one mnt_lead_success on /obrigado/ (form 46)');
  const order = ev.map(e => e.event), i = n => order.indexOf(n);
  R.must('FT-05.c', i('mnt_page_view') < i('mnt_form_start') && i('mnt_form_start') < i('mnt_form_submit_attempt') && i('mnt_form_submit_attempt') < i('mnt_lead_success'), 'order page_view < form_start < attempt < lead_success');
  R.must('FT-05.d', ev.filter(e => e.funnel_stage === 'lead').length === 1, 'only the confirmed lead carries funnel_stage=lead');
  R.must('FT-05.e', s.page.url() === ORIGIN + '/obrigado/', 'thank-you URL is clean (no query / provider ids): ' + s.page.url());
  R.must('FT-05.f', (await marker(s.page)).v2 === null, 'marker consumed (single use)');
  await s.page.reload(); await s.page.waitForLoadState('load'); await s.page.waitForTimeout(300);
  await s.page.goBack().catch(() => {}); await s.page.waitForTimeout(200);
  await s.page.goto(ORIGIN + '/obrigado/'); await s.page.waitForTimeout(300);
  R.must('FT-06.a', by(mnt(await s.events()), 'mnt_lead_success').length === 1, 'reload / back / direct revisit never add a second mnt_lead_success');
});
await run('FT-06b', {}, async s => {
  await s.open('/obrigado/'); await s.page.waitForTimeout(300);
  R.must('FT-06.b', by(mnt(await s.events()), 'mnt_lead_success').length === 0, 'direct access without marker emits no lead');
});
await run('FT-07', {}, async s => {
  await s.open('/obrigado/');
  for (const [name, raw] of [['expired', JSON.stringify({version: 2, submitted_at: Date.now() - 11 * 60000, form_id: '46'})], ['invalid-json', '{not json'], ['future', JSON.stringify({version: 2, submitted_at: Date.now() + 60000, form_id: '46'})], ['wrong-version', JSON.stringify({version: 3, submitted_at: Date.now(), form_id: '46'})]]) {
    await s.page.evaluate(r => sessionStorage.setItem('mnt.lead.pending.v2', r), raw);
    await s.page.reload(); await s.page.waitForLoadState('load'); await s.page.waitForTimeout(250);
    R.must('FT-07.' + name, by(mnt(await s.events()), 'mnt_lead_success').length === 0, `${name} marker never produces a lead`);
  }
});

// FT-08..FT-12 failure / retry / double click ---------------------------------------------------
for (const [id, mode] of [['FT-08', 'http500'], ['FT-09', 'abort']]) {
  await run(id, {green: [mode]}, async s => {
    await s.open('/'); await s.page.click('#mt-lead-name'); await s.fillForm();
    await s.page.click(SUBMIT); await s.page.waitForTimeout(700);
    const ev = mnt(await s.events());
    R.must(id + '.a', s.page.url() === ORIGIN + '/' && (await marker(s.page)).v2 === null, `${mode}: no redirect, no marker`);
    R.must(id + '.b', await s.page.locator('#mt-lead-error').isVisible(), `${mode}: visible error message`);
    R.must(id + '.c', await s.page.locator(SUBMIT).isEnabled() && (await s.page.locator('#mt-lead-name').inputValue()) === FAKE.name, `${mode}: button re-enabled and typed data preserved for retry`);
    R.must(id + '.d', by(ev, 'mnt_lead_success').length === 0, `${mode}: no lead event`);
    await s.page.goto(ORIGIN + '/obrigado/'); await s.page.waitForTimeout(300);
    R.must(id + '.e', by(mnt(await s.events()), 'mnt_lead_success').length === 0, `${mode}: opening /obrigado/ by hand after a failure does not create a lead`);
  });
}
await run('FT-10', {green: ['http500', 'ok']}, async s => {
  await s.open('/'); await s.page.click('#mt-lead-name'); await s.fillForm();
  await s.page.click(SUBMIT); await s.page.waitForTimeout(600);
  await s.page.click(SUBMIT);
  await s.page.waitForURL('**/obrigado/', {timeout: 10000}); await s.page.waitForTimeout(400);
  const ev = mnt(await s.events());
  R.must('FT-10.a', s.ledger.green.length === 2, 'retry sends a second POST (first failed, second accepted)');
  R.must('FT-10.b', by(ev, 'mnt_lead_success').length === 1, 'failure then retry yields exactly one mnt_lead_success');
  R.must('FT-10.c', by(ev, 'mnt_form_start').length === 1, 'form_start stays once per form across the retry');
  R.gap('FT-10.d', by(ev, 'mnt_form_submit_attempt').length === 1, `retry counted as ONE attempt (today: ${by(ev, 'mnt_form_submit_attempt').length}; every click counts)`);
});
await run('FT-11', {green: [{status: 200, delay: 900}]}, async s => {
  await s.open('/'); await s.page.click('#mt-lead-name'); await s.fillForm();
  await s.page.dblclick(SUBMIT);
  await s.page.waitForURL('**/obrigado/', {timeout: 10000}); await s.page.waitForTimeout(400);
  const ev = mnt(await s.events());
  R.must('FT-11.a', s.ledger.green.length === 1, 'double click sends exactly one POST');
  R.must('FT-11.b', by(ev, 'mnt_lead_success').length === 1, 'double click yields exactly one mnt_lead_success');
  R.gap('FT-11.c', by(ev, 'mnt_form_submit_attempt').length === 1, `double click counted as ONE attempt (today: ${by(ev, 'mnt_form_submit_attempt').length})`);
});
await run('FT-12', {green: [{status: 200, delay: 900}]}, async s => {
  await s.open('/'); await s.page.click('#mt-lead-name'); await s.fillForm();
  await s.page.evaluate(() => { const f = document.querySelector('[data-moretegra-lead-form]'); f.requestSubmit(); f.requestSubmit(); f.requestSubmit(); });
  await s.page.waitForURL('**/obrigado/', {timeout: 10000}); await s.page.waitForTimeout(400);
  R.must('FT-12.a', s.ledger.green.length === 1, 'three programmatic submits in one tick send exactly one POST (in-flight guard)');
  R.must('FT-12.b', by(mnt(await s.events()), 'mnt_lead_success').length === 1, 'and yield exactly one mnt_lead_success');
});
await run('FT-12b', {green: [{status: 200, delay: 900}]}, async s => {
  await s.open('/'); await s.page.click('#mt-lead-name'); await s.fillForm();
  await s.page.focus('#mt-lead-email'); await s.page.keyboard.press('Enter'); await s.page.keyboard.press('Enter');
  await s.page.waitForURL('**/obrigado/', {timeout: 10000}); await s.page.waitForTimeout(400);
  R.must('FT-12b.a', s.ledger.green.length === 1 && by(mnt(await s.events()), 'mnt_lead_success').length === 1, 'Enter pressed twice: one POST, one lead');
});

// FT-13 consent refusal / not decided / partial ------------------------------------------------------
await run('FT-13a', {consent: [false, false]}, async s => {
  await submitOk(s);
  R.must('FT-13a.a', mnt(await s.events()).length === 0, 'refusal: zero mnt_* events across the whole journey');
  R.must('FT-13a.b', s.ledger.vendor.length === 0, 'refusal: zero requests to GTM/GA/Clarity/ads vendors (' + JSON.stringify(s.ledger.vendor) + ')');
  R.must('FT-13a.c', s.ledger.green.length === 1, 'refusal: the lead still reaches the CRM (mock)');
  R.must('FT-13a.d', (await s.page.evaluate(id => window['ga-disable-' + id], GA4_ID)) === true, 'refusal: ga-disable flag set on the thank-you page');
  R.must('FT-13a.e', (await marker(s.page)).v2 === null, 'refusal: marker consumed without emitting');
});
await run('FT-13b', {consent: null}, async s => {
  await s.open('/');
  R.must('FT-13b.a', await s.page.locator('[data-mnt-v3]').isVisible(), 'no choice yet: consent banner shown');
  await s.page.click('#mt-lead-name'); await s.page.waitForTimeout(300);
  R.must('FT-13b.b', mnt(await s.events()).length === 0 && s.ledger.vendor.length === 0, 'no choice yet: no mnt_* event and no vendor request');
});
await run('FT-13c', {consent: [false, true]}, async s => {
  await s.open('/'); await s.page.click('#mt-lead-name'); await s.page.waitForTimeout(300);
  R.must('FT-13c.a', mnt(await s.events()).length === 0, 'marketing-only (analytics denied): no mnt_* event');
});
await run('FT-13d', {consent: [true, false]}, async s => {
  await submitOk(s);
  const ev = mnt(await s.events());
  R.must('FT-13d.a', by(ev, 'mnt_lead_success').length === 1, 'analytics-only: one lead event');
  R.must('FT-13d.b', s.ledger.vendor.some(v => /clarity\.ms/.test(v)) && s.ledger.vendor.some(v => /googletagmanager/.test(v)), 'analytics-only: GTM + Clarity partial loader requested');
});
await run('FT-13e', {consent: [false, false]}, async s => {
  await s.open('/obrigado/');
  await s.page.evaluate(() => sessionStorage.setItem('mnt.lead.pending.v2', JSON.stringify({version: 2, submitted_at: Date.now(), form_id: '46'})));
  await s.page.reload(); await s.page.waitForLoadState('load');
  await s.page.evaluate(() => window.MNTConsent.save(true, true));
  await s.page.waitForTimeout(500);
  R.must('FT-13e.a', by(mnt(await s.events()), 'mnt_lead_success').length === 0, 'late grant on /obrigado/ never back-fills a lead consumed under refusal');
});

// FT-14 revocation ----------------------------------------------------------------------------------
await run('FT-14', {consent: [true, true]}, async s => {
  await s.ctx.addCookies([{name: '_ga', value: 'GA1.1.1.1', domain: 'www.moretegra.com.br', path: '/'}, {name: '_ga_QA', value: 'x', domain: 'www.moretegra.com.br', path: '/'}, {name: '_clck', value: 'x', domain: 'www.moretegra.com.br', path: '/'}]);
  await s.open('/');
  await s.page.click('#mt-lead-name');
  const before = mnt(await s.events()).length;
  const vendorBefore = s.ledger.vendor.length;
  R.must('FT-14.a', before >= 2, 'granted: page_view + form_start recorded before revocation');
  await Promise.all([s.page.waitForNavigation({waitUntil: 'load'}), s.page.evaluate(() => window.MNTConsent.save(false, false))]);
  await s.page.waitForTimeout(500);
  const after = mnt(await s.events());
  R.must('FT-14.b', after.length === before, `revocation: zero new mnt_* events after revoke+reload (${before} -> ${after.length})`);
  R.must('FT-14.c', (await s.page.evaluate(id => window['ga-disable-' + id], GA4_ID)) === true, 'revocation: GA4 disabled flag true');
  const names = (await s.ctx.cookies()).map(c => c.name);
  R.must('FT-14.d', !names.some(n => /^(_ga|_clck)/.test(n)), 'revocation: analytics cookies removed (left: ' + names.join(',') + ')');
  R.must('FT-14.e', s.ledger.vendor.length === vendorBefore, 'revocation: no new vendor request after revoke');
  R.must('FT-14.f', JSON.parse(await s.page.evaluate(() => localStorage.getItem('mnt.consent.v3'))).analytics === false, 'revocation: persisted choice is analytics=false');
  await s.page.click('#mt-lead-name'); await s.fillForm(); await s.page.click(SUBMIT);
  await s.page.waitForURL('**/obrigado/', {timeout: 10000}); await s.page.waitForTimeout(400);
  R.must('FT-14.g', mnt(await s.events()).length === before && s.ledger.green.length === 1, 'after revocation the lead still reaches the CRM with zero analytics events');
  const preGrant = mnt(await s.events());
  const preGrantPV = by(preGrant, 'mnt_page_view');
  const preGrantLeads = by(preGrant, 'mnt_lead_success').length;
  await s.page.evaluate(() => window.MNTConsent.save(true, true)); await s.page.waitForTimeout(300);
  const onThanks = mnt(await s.events());
  const thanksPV = by(onThanks, 'mnt_page_view').slice(preGrantPV.length);
  // #723 intentionally measures the currently open confirmation document on later consent.
  // It must not backfill an analytics-denied lead or resurrect an already consumed marker.
  R.must('FT-14.h1', thanksPV.length === 1 && thanksPV[0].page_identity === 'moretegra_thank_you' && thanksPV[0].route === '/obrigado' && by(onThanks, 'mnt_lead_success').length === preGrantLeads, 'regrant: exactly one current confirmation view, no retroactive lead');
  await s.open('/'); await s.page.waitForTimeout(300);
  const final = mnt(await s.events());
  const pv = by(final, 'mnt_page_view');
  R.must('FT-14.h2', pv.length === preGrantPV.length + 2 && pv.at(-1).page_identity === preGrantPV[0].page_identity && by(final, 'mnt_lead_success').length === preGrantLeads && new Set(pv.map(e=>e.mnt_event_id)).size === pv.length, 'regrant: exactly one additional home view, distinct IDs, no backfill or repeat lead (' + pv.length + ')');
});
await run('FT-15', {consent: [true, true]}, async s => {
  await s.open('/'); await s.page.click('#mt-lead-name');
  const before = mnt(await s.events()).length;
  const other = await s.ctx.newPage();
  await other.goto(ORIGIN + '/'); await other.waitForFunction(() => window.MNTConsent?.version === 3);
  await Promise.all([s.page.waitForNavigation({waitUntil: 'load', timeout: 8000}), other.evaluate(() => window.MNTConsent.save(false, false))]);
  await s.page.waitForTimeout(300);
  R.must('FT-15.a', mnt(await s.events()).length === before, 'revocation in a second tab: first tab reloads and emits nothing new');
  R.must('FT-15.b', (await s.page.evaluate(id => window['ga-disable-' + id], GA4_ID)) === true, 'revocation in a second tab: first tab GA4 disabled');
});

// FT-16 Rio / Form47 ------------------------------------------------------------------------------------
await run('FT-16', {}, async s => {
  await submitOk(s, '/rio-de-janeiro/');
  const ev = mnt(await s.events()), lead = by(ev, 'mnt_lead_success');
  R.must('FT-16.a', by(ev, 'mnt_form_start').every(e => e.form_id === 47 && e.placement === 'form_47') && by(ev, 'mnt_form_submit_attempt').every(e => e.form_id === 47), 'Rio: form events carry form_id=47 / placement=form_47');
  R.must('FT-16.b', lead.length === 1 && lead[0].form_id === 47 && lead[0].lead_method === 'green_form_47', 'Rio: one lead with form_id=47 / lead_method=green_form_47');
  R.must('FT-16.c', /form_id[\s\S]*47/.test(s.ledger.greenBodies[0]), 'Rio: Green payload carries form_id 47');
});


// FT-20 interest -> lead continuity (project context must survive into the confirmed lead) ------------------
await run('FT-20', {}, async s => {
  await s.open('/');
  const card = s.page.locator('[data-interest]').first();
  const wanted = await card.getAttribute('data-interest');
  await card.scrollIntoViewIfNeeded(); await card.click();
  await s.page.click('#mt-lead-name'); await s.fillForm(); await s.page.click(SUBMIT);
  await s.page.waitForURL('**/obrigado/', {timeout: 10000}); await s.page.waitForTimeout(400);
  const ev = mnt(await s.events()), lead = by(ev, 'mnt_lead_success')[0], interest = by(ev, 'mnt_intent')[0], start = by(ev, 'mnt_form_start')[0];
  R.must('FT-20.a', !!interest && !!start && start.offer_name === wanted && start.project_name !== 'not_applicable', `interest -> form_start keeps project/offer (${wanted})`);
  R.must('FT-20.b', !!lead && lead.offer_name === wanted && !!lead.project_name && lead.project_name !== 'not_applicable', 'interest -> confirmed lead keeps project_name/offer_name (continuity for per-project conversion)');
});
// FT-21 exact project page form -------------------------------------------------------------------------------
await run('FT-21', {}, async s => {
  await submitOk(s, '/empreendimentos/nova-vivere/');
  const ev = mnt(await s.events()), lead = by(ev, 'mnt_lead_success');
  R.must('FT-21.a', lead.length === 1 && s.ledger.green.length === 1, 'exact project page: one POST, one confirmed lead');
  R.must('FT-21.b', by(ev, 'mnt_form_start').length === 1 && by(ev, 'mnt_form_start')[0].page_identity === 'nova_vivere_project', 'exact project page: form_start carries page_identity of the project');
  R.must('FT-21.c', lead[0]?.project_name === 'Nova Vivere', 'exact project page: confirmed lead carries project_name=Nova Vivere (got ' + lead[0]?.project_name + ')');
});
// FT-22 ACK semantico da Green (contrato observado em HAR real, Forms 46/47/48): 200 + lead.id inteiro positivo +
// register_form == form_id + status active + origin + eco de nome/e-mail/telefone. Qualquer outra coisa = NAO confirmado:
// sem marcador/generate_lead, sem redirect, sem "Solicitacao recebida", dados mantidos, sem reenvio, WhatsApp sem PII,
// diagnostico com enum fechado e sem PII. Casos negativos explicitos + positivo.
const REASONS = ['ack_http_status', 'ack_unreadable', 'ack_no_lead', 'ack_bad_id', 'ack_form_mismatch', 'ack_status_origin', 'ack_identity_mismatch'];
const NEG = [
  ['no-lead-key', 200, () => '{"status":false,"message":"simulated business error"}', 'ack_no_lead'],
  ['not-json', 200, () => 'not-json', 'ack_unreadable'],
  ['empty-body', 200, () => '', 'ack_unreadable'],
  ['lead-array', 200, raw => JSON.stringify({lead: [3030]}), 'ack_no_lead'],
  ['lead-string', 200, raw => JSON.stringify({lead: 'ok'}), 'ack_no_lead'],
  ['id-missing', 200, raw => ackBody(raw, {id: undefined}), 'ack_bad_id'],
  ['id-null', 200, raw => ackBody(raw, {id: null}), 'ack_bad_id'],
  ['id-false', 200, raw => ackBody(raw, {id: false}), 'ack_bad_id'],
  ['id-string', 200, raw => ackBody(raw, {id: '3030'}), 'ack_bad_id'],
  ['id-whitespace', 200, raw => ackBody(raw, {id: '   '}), 'ack_bad_id'],
  ['id-zero', 200, raw => ackBody(raw, {id: 0}), 'ack_bad_id'],
  ['id-negative', 200, raw => ackBody(raw, {id: -5}), 'ack_bad_id'],
  ['id-float', 200, raw => ackBody(raw, {id: 3030.5}), 'ack_bad_id'],
  ['id-object', 200, raw => ackBody(raw, {id: {n: 3030}}), 'ack_bad_id'],
  ['id-array', 200, raw => ackBody(raw, {id: [3030]}), 'ack_bad_id'],
  ['id-unsafe-int', 200, raw => ackBody(raw, {id: 1e21}), 'ack_bad_id'],
  ['form-mismatch', 200, raw => ackBody(raw, {register_form: 999}), 'ack_form_mismatch'],
  ['status-inactive', 200, raw => ackBody(raw, {status: 'inactive'}), 'ack_status_origin'],
  ['origin-other', 200, raw => ackBody(raw, {origin: 'Outra origem'}), 'ack_status_origin'],
  ['name-mismatch', 200, raw => ackBody(raw, {name: 'Outra Pessoa'}), 'ack_identity_mismatch'],
  ['email-mismatch', 200, raw => ackBody(raw, {email: 'outro@example.invalid'}), 'ack_identity_mismatch'],
  ['phone-mismatch', 200, raw => ackBody(raw, {phone: '+5511900000000'}), 'ack_identity_mismatch'],
  ['identity-missing', 200, raw => ackBody(raw, {name: undefined}), 'ack_identity_mismatch'],
  ['http-201-valid-body', 201, raw => ackBody(raw), 'ack_http_status']
];
const PAGES = [['sp', '/', 46], ['rj', '/rio-de-janeiro/', 47]];
for (const [pg, route, fid] of PAGES) for (const [name, status, mk, reason] of NEG) {
  await run('FT-22-' + pg + '-' + name, {green: [{status, body: mk}]}, async s => {
    const T = 'FT-22-' + pg + '-' + name;
    await s.open(route); await s.page.click('#mt-lead-name'); await s.fillForm(); await s.page.click(SUBMIT);
    await s.page.waitForTimeout(900);
    const ev = await s.events();
    const unconf = ev.filter(e => e.event === 'mnt_lead_unconfirmed');
    const u = unconf[0] || {};
    R.must(T + '.a', s.page.url() === ORIGIN + route && (await marker(s.page)).v2 === null && by(mnt(ev), 'mnt_lead_success').length === 0, 'no redirect, no marker, no mnt_lead_success/generate_lead');
    const msg = (await s.page.locator('#mt-lead-status').textContent().catch(() => '')) + ' ' + (await s.page.locator('#mt-lead-error').textContent().catch(() => ''));
    R.must(T + '.b', !/Solicitação recebida|Redirecionando/i.test(msg) && /não conseguimos confirmar/i.test(msg) && await s.page.locator('#mt-lead-error').isVisible(), 'user is NOT told the request was received; honest message shown');
    const wa = await s.page.locator('[data-mnt-unconfirmed-contact]').getAttribute('data-mnt-wa-href').catch(() => null);
    const WA = {46: 'https://wa.me/5511960779328', 47: 'https://wa.me/5511951667227'};
    R.must(T + '.c', wa === WA[fid], 'WhatsApp alternative is the exact regional channel (Form' + fid + ' -> ' + WA[fid] + '), no query/PII (got ' + wa + ')');
    R.must(T + '.d', (await s.page.inputValue('#mt-lead-name')) === FAKE.name && (await s.page.inputValue('#mt-lead-email')) === FAKE.email, 'typed data kept in the form');
    await s.page.locator(SUBMIT).click({force: true}).catch(() => {});
    await s.page.waitForTimeout(500);
    R.must(T + '.e', s.ledger.green.length === 1 && await s.page.locator(SUBMIT).isDisabled(), 'no automatic/manual resend in this document (1 POST, submit locked)');
    R.must(T + '.f', unconf.length === 1 && u.reason === reason && REASONS.includes(u.reason), 'exactly one diagnostic, closed-enum reason=' + reason + ' (got ' + u.reason + ')');
    const need = ['mnt_event_id', 'mnt_event_version', 'page_identity', 'product_identity', 'route', 'funnel_stage', 'contact_channel', 'form_provider', 'form_id', 'form_name', 'placement', 'project_name', 'offer_name'];
    R.must(T + '.g', need.every(k => u[k] !== undefined && u[k] !== null && u[k] !== '') && u.contact_channel === 'form' && u.form_id === fid && u.placement === 'form_' + fid && !('lead_id' in u), 'diagnostic carries common funnel context + mnt_event_id');
    // Diagnostico: as duas condicoes ficavam numa assercao so, entao a mensagem de falha nao dizia qual
    // disparou. Separadas, e com artefato de CATEGORIA, CAMINHO e CONTAGEM — sem valores, identificadores,
    // nomes ou hashes, e sem dump do dataLayer. Nenhuma assercao foi afrouxada: `piiFindings` continua
    // sendo a guarda que decide a falha.
    const piiHits = piiFindings([ev]);
    const idLeak = JSON.stringify(ev).includes('3030');
    let resumo = null;
    if (piiHits.length || idLeak) {
      try {
        resumo = classifyFindings([ev], {leadIdNeedle: '3030'});
        const fs = await import('node:fs');
        fs.mkdirSync('qa/cro/fasttrack/.diagnostics', {recursive: true});
        fs.writeFileSync('qa/cro/fasttrack/.diagnostics/pii-guard-' + T + '.json', JSON.stringify(
          {teste: T, quando: new Date().toISOString(), guardaDisparou: piiHits.length > 0, idDeLead: idLeak,
           categorias: resumo.categorias, caminhos: resumo.caminhos,
           sequencia: ev.map((e) => safeEventName(e && e.event))}, null, 1));
      } catch { /* diagnostico nunca derruba a suite */ }
    }
    R.must(T + '.h1', piiHits.length === 0, 'no PII in the dataLayer' + (piiHits.length && resumo ? ' :: ' + summarizeFindings(resumo) : ''));
    R.must(T + '.h2', !idLeak, 'no lead id anywhere in the dataLayer');
  });
}
await run('FT-22-positive', {}, async s => {
  await submitOk(s, '/');
  const ev = await s.events();
  R.must('FT-22-positive.a', by(mnt(ev), 'mnt_lead_success').length === 1 && ev.filter(e => e.event === 'mnt_lead_unconfirmed').length === 0 && s.ledger.green.length === 1, 'valid ACK (echoed identity): redirect, one confirmed lead, no diagnostic');
});
await run('FT-22-rj-positive', {}, async s => {
  await submitOk(s, '/rio-de-janeiro/');
  const ev = await s.events();
  R.must('FT-22-rj-positive.a', by(mnt(ev), 'mnt_lead_success').length === 1 && s.ledger.greenBodies[0].includes('name="form_id"') && /name="form_id"\r?\n\r?\n47/.test(s.ledger.greenBodies[0]), 'Form47 (RJ): ACK register_form=47 echoed, lead confirmed');
});
await run('FT-22-no-consent', {consent: [false, false], green: [{status: 200, body: () => '{}'}]}, async s => {
  await s.open('/'); await s.page.click('#mt-lead-name'); await s.fillForm(); await s.page.click(SUBMIT);
  await s.page.waitForTimeout(800);
  const ev = await s.events();
  R.must('FT-22-no-consent', ev.filter(e => e.event === 'mnt_lead_unconfirmed').length === 0 && s.page.url() === ORIGIN + '/' && await s.page.locator('[data-mnt-unconfirmed-contact]').count() === 1, 'analytics refused: no diagnostic event; customer still gets the honest message and WhatsApp');
});
// FT-22 canal regional no fallback mesmo sem consentimento de analytics (SP e RJ) e revogacao durante ACK pendente
for (const [pg, route, fid, wa] of [['sp', '/', 46, 'https://wa.me/5511960779328'], ['rj', '/rio-de-janeiro/', 47, 'https://wa.me/5511951667227'], ['rj-kronos', '/empreendimentos/kronos-by-tegra/', 47, 'https://wa.me/5511951667227'], ['sp-project', '/empreendimentos/nova-vivere/', 46, 'https://wa.me/5511960779328']]) {
  await run('FT-22-no-consent-' + pg, {consent: [false, false], green: [{status: 200, body: () => '{}'}]}, async s => {
    await s.open(route); await s.page.click('#mt-lead-name'); await s.fillForm(); await s.page.click(SUBMIT);
    await s.page.waitForTimeout(800);
    const ev = await s.events();
    const href = await s.page.locator('[data-mnt-unconfirmed-contact]').getAttribute('data-mnt-wa-href').catch(() => null);
    R.must('FT-22-no-consent-' + pg, href === wa && ev.filter(e => e.event === 'mnt_lead_unconfirmed').length === 0 && s.ledger.green.length === 1, 'analytics refused, invalid ACK on Form' + fid + ': regional WhatsApp ' + wa + ' and no diagnostic (got ' + href + ')');
  });
  // Revogacao com ACK pendente: o Consent V3 recarrega a pagina ao revogar (comportamento existente, nao alterado aqui),
  // o que cancela a continuacao do fetch. Caracterizacao: nada e coletado; o POST ja saiu uma unica vez.
  await run('FT-22-revoke-pending-' + pg, {green: [{status: 200, delay: 1500}]}, async s => {
    await s.open(route); await s.page.click('#mt-lead-name'); await s.fillForm(); await s.page.click(SUBMIT);
    await s.page.waitForTimeout(300);
    await s.page.evaluate(() => window.MNTConsent.save(false, false));
    await s.page.waitForTimeout(2500);
    const ev = await s.events();
    R.must('FT-22-revoke-pending-' + pg + '.a', s.ledger.green.length === 1 && by(mnt(ev), 'mnt_lead_success').length === 0 && ev.filter(e => e.event === 'mnt_lead_unconfirmed').length === 0, 'consent revoked while ACK pending (Form' + fid + '): one POST, nothing collected (no mnt_lead_success, no diagnostic)');
    R.gap('FT-22-revoke-pending-' + pg + '.b', s.page.url().includes('/obrigado/'), 'KNOWN GAP (Consent V3 reload cancels the in-flight fetch continuation): after revocation during a pending ACK the customer is not redirected to the thank-you page; url=' + s.page.url());
  });
}
// FT-23 timeout -------------------------------------------------------------------------------------------------
await run('FT-23', {green: [{status: 200, delay: 20000}]}, async s => {
  await s.open('/'); await s.page.click('#mt-lead-name'); await s.fillForm();
  await s.page.clock.install();
  await s.page.click(SUBMIT);
  await s.page.clock.runFor(16000);
  await s.page.waitForTimeout(500);
  R.must('FT-23.a', s.page.url() === ORIGIN + '/' && (await marker(s.page)).v2 === null, 'timeout (15 s abort): no redirect, no marker');
  R.must('FT-23.b', await s.page.locator('#mt-lead-error').isVisible() && await s.page.locator(SUBMIT).isEnabled(), 'timeout: error shown and button re-enabled');
});

// FT-17 dimension contract + dedupe + PII over the whole run ----------------------------------------------
{
  const dims = contract.p0_dimensions, NA = contract.not_applicable_value;
  const evs = allEvents.filter(e => typeof e.event === 'string' && /^mnt_(page_view|intent|form_start|form_submit_attempt|lead_success)$/.test(e.event));
  for (const [name, req] of Object.entries(contract.dimension_requirements)) {
    const rows = evs.filter(e => e.event === name);
    if (!rows.length) { R.fail('FT-17.' + name, 'no sample collected'); continue; }
    R.must('FT-17.' + name + '.req', rows.every(e => req.required.every(d => e[d] !== undefined && e[d] !== '')), `${name}: required P0 dimensions present (${req.required.join(',')})`);
    for (const d of req.target || []) R.gap('FT-17.' + name + '.' + d, rows.every(e => e[d] !== undefined && e[d] !== ''), `${name}: carries target dimension ${d}`);
  }
  R.must('FT-17.stage', evs.every(e => contract.allowed_funnel_stage.includes(e.funnel_stage)), 'funnel_stage values within contract enum');
  R.must('FT-17.na', evs.every(e => dims.every(d => e[d] !== '' && e[d] !== null)), 'no empty/null P0 dimension (absent or explicit not_applicable only)');
  const ids = evs.map(e => e.mnt_event_id);
  R.must('FT-18.a', ids.length === new Set(ids).size && ids.every(Boolean), `mnt_event_id unique and present on all ${ids.length} business events`);
  const pii = piiFindings(allEvents);
  const urlPii = outboundUrlFindings(allUrls);
  R.must('FT-19.b', urlPii.length === 0, `no PII/provider ids in any of the ${allUrls.length} third-party URLs requested (${urlPii.slice(0, 2).join('; ')})`);
  R.must('FT-19.a', pii.length === 0, 'no PII, provider ids or contact keys in any dataLayer item (' + pii.slice(0, 3).join('; ') + ')');
}

// FT-24 runtime -> GTM tag parity (historical export; the live V16 container is NOT verified here) -----------------
{
  const exportPath = 'docs/attribution/gtm/GTM-PGCR4R47_workspace14_export_2026-11-10.json';
  const gtm = JSON.parse(fs.readFileSync(exportPath, 'utf8')), cv = gtm.containerVersion || gtm;
  const mapped = new Map(); // dataLayer event -> Set of GA4 parameters mapped by its tag
  const trig = new Map(cv.trigger.map(t => [t.triggerId, t]));
  for (const t of cv.tag) {
    if (t.type !== 'gaawe') continue;
    const params = new Set((t.parameter || []).filter(p => p.key === 'eventSettingsTable').flatMap(p => (p.list || []).map(m => m.map[0].value)));
    for (const id of t.firingTriggerId || []) {
      const ce = (trig.get(id)?.customEventFilter || trig.get(id)?.filter || []).flatMap(f => (f.parameter || []).map(x => x.value)).find(v => /^mnt_/.test(v));
      const name = trig.get(id)?.name?.replace(/^CE - /, '');
      if (name) mapped.set(name, params);
    }
  }
  const infra = new Set(['event', 'mnt_event_id', 'mnt_event_version']);
  for (const name of ['mnt_page_view', 'mnt_intent', 'mnt_form_start', 'mnt_form_submit_attempt', 'mnt_lead_success']) {
    const samples = allEvents.filter(e => e.event === name);
    const pushed = new Set(samples.flatMap(e => Object.keys(e)));
    const tag = mapped.get(name);
    if (!tag) { R.gap('FT-24.' + name, false, `${name}: no GA4 tag found in the historical export`); continue; }
    const lost = [...pushed].filter(k => !infra.has(k) && !tag.has(k));
    R.gap('FT-24.' + name, lost.length === 0, `${name}: dataLayer keys not mapped by its GA4 tag in the historical export (lost in GA4 until GTM maps them): [${lost.join(', ')}]`);
  }
}
await browser.close();
const ok = R.summary(process.env.FT_REPORT);
process.exit(ok ? 0 : 1);
