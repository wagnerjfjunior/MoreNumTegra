// CRO Fast Track — TASK 05-A: dataLayer-level diagnosis of mnt_form_start / mnt_form_submit_attempt (QA-01, QA-08, G2).
// Hermetic: Green mocked, vendors stubbed, no GA4/GTM involved (dataLayer only). Transport/GTM/GA4 layers are NOT exercised here:
// see docs/cro/FORM_EVENT_DIAGNOSIS_2026-12-13.md and qa/cro/fasttrack/ga4-transport-replay.mjs.
// Run from the repo root: node qa/cro/fasttrack/form-diagnostic.mjs
import {launch, scenario, reporter, piiFindings, FAKE} from './lib.mjs';
const R = reporter();
const browser = await launch();
const FORMS = [
  ['/', 46, 'not_applicable'], ['/rio-de-janeiro/', 47, 'not_applicable'],
  ['/empreendimentos/nova-vivere/', 46, 'Nova Vivere'], ['/empreendimentos/kronos-by-tegra/', 47, 'Kronos by Tegra'], ['/empreendimentos/ampere-brooklin/', 46, 'Ampère Brooklin'],
];
const all = [];
const pick = (evs, name) => evs.filter(e => e.event === name);

async function ready(route, opts = {}) {
  const s = await scenario(browser, opts);
  await s.open(route);
  const form = s.page.locator('[data-moretegra-lead-form]').first();
  await form.scrollIntoViewIfNeeded();
  const f = {
    name: form.locator('input[name=nome],input[autocomplete=name]').first(), email: form.locator('input[type=email]').first(), tel: form.locator('input[type=tel]').first(),
    btn: form.locator('[data-moretegra-form-submit]').first(),
  };
  const fill = async (o = {}) => { await f.name.fill(o.name ?? FAKE.name); await f.email.fill(o.email ?? FAKE.email); await f.tel.fill(o.phone ?? FAKE.phoneMasked); };
  return {s, f, fill};
}

// FD-01 payload completeness at the dataLayer, per form and context
for (const [route, fid, proj] of FORMS) {
  const {s, f, fill} = await ready(route);
  await fill(); await f.btn.click({noWaitAfter: true}); await s.page.waitForTimeout(500);
  const evs = await s.events(); all.push(...evs);
  for (const name of ['mnt_form_start', 'mnt_form_submit_attempt']) {
    const e = pick(evs, name)[0];
    R.must(`FD-01.${route}.${name}`, !!e && e.contact_channel === 'form' && e.project_name === proj && e.offer_name === proj && e.form_id === fid && e.placement === `form_${fid}` && e.funnel_stage === 'intent',
      `${route} ${name}: contact_channel=form project_name=offer_name=${proj} form_id=${fid} placement=form_${fid} (got ${e ? [e.contact_channel, e.project_name, e.form_id, e.placement].join('/') : 'none'})`);
  }
  await s.close();
}

// FD-02 click vs Enter: exactly one start and one attempt each; start precedes attempt
for (const [route, fid] of [['/', 46], ['/rio-de-janeiro/', 47]]) for (const mode of ['click', 'enter']) {
  const {s, f, fill} = await ready(route);
  await fill(); if (mode === 'enter') await f.tel.press('Enter'); else await f.btn.click({noWaitAfter: true});
  await s.page.waitForTimeout(500);
  const evs = await s.events(), order = evs.map(e => e.event);
  R.must(`FD-02.${route}.${mode}`, pick(evs, 'mnt_form_start').length === 1 && pick(evs, 'mnt_form_submit_attempt').length === 1 && order.indexOf('mnt_form_start') < order.indexOf('mnt_form_submit_attempt'),
    `${route} ${mode}: 1 start then 1 attempt (got ${order.filter(n => /form_/.test(n)).join('>')})`);
  await s.close();
}

// FD-03 invalid input (G2 semantics: attempt = submit action BEFORE validation; never a POST and never a lead)
const invalid = {'campos vazios': null, 'e-mail inválido': {email: 'sem-arroba'}, 'telefone curto': {phone: '123'}, 'nome vazio': {name: ''}};
for (const [label, over] of Object.entries(invalid)) {
  const {s, f, fill} = await ready('/');
  if (over) await fill(over);
  await f.btn.click({noWaitAfter: true}); await s.page.waitForTimeout(500);
  const evs = await s.events(); all.push(...evs);
  R.must('FD-03.' + label, pick(evs, 'mnt_form_submit_attempt').length === 1 && pick(evs, 'mnt_lead_success').length === 0 && s.ledger.green.length === 0 && new URL(s.page.url()).pathname === '/',
    `${label}: 1 attempt, 0 lead_success, 0 Green POST, no redirect (attempt=${pick(evs, 'mnt_form_submit_attempt').length} POST=${s.ledger.green.length})`);
  await s.close();
}

// FD-07 (combined tree only: runs when the #704 ACK mock exists) valid vs invalid Green ACK
const hasAck = await import('./green-ack.mjs').then(() => true, () => false);
if (hasAck) {
  for (const [label, body, wantLead] of [['ACK valido', undefined, 1], ['ACK invalido ({"mock":true})', '{"mock":true}', 0]]) {
    const g = body === undefined ? {status: 200} : {status: 200, body};
    const {s, f, fill} = await ready('/', {green: [g]});
    await fill(); await f.btn.click({noWaitAfter: true}); await s.page.waitForTimeout(1500);
    const evs = await s.events(); all.push(...evs);
    const on = new URL(s.page.url()).pathname;
    R.must('FD-07.' + label, s.ledger.green.length === 1 && pick(evs, 'mnt_lead_success').length === wantLead && (wantLead ? on.includes('obrigado') : on === '/' && pick(evs, 'mnt_form_submit_attempt').length === 1),
      `${label}: 1 POST; lead_success=${wantLead} and thank-you redirect only when ACK valid; invalid ACK keeps the page with 1 attempt (path=${on})`);
    await s.close();
  }
} else console.log('SKIP  FD-07 ACK mock (#704) not present in this tree; ACK cases run on the combined tree only');

// FD-04 double click on a valid form (slow ACK): attempts count CLICKS, POST/lead stay single (non-duplication preserved)
{
  const {s, f, fill} = await ready('/', {green: [{status: 200, delay: 700}]});
  await fill(); await f.btn.dblclick({noWaitAfter: true}); await s.page.waitForTimeout(2500);
  const evs = await s.events(); all.push(...evs);
  const att = pick(evs, 'mnt_form_submit_attempt').length;
  R.must('FD-04.post', s.ledger.green.length === 1, `double click: exactly 1 Green POST (got ${s.ledger.green.length})`);
  R.must('FD-04.lead', pick(evs, 'mnt_lead_success').length === 1, `double click: exactly 1 mnt_lead_success (got ${pick(evs, 'mnt_lead_success').length})`);
  R.must('FD-04.attempts', att >= 1 && att <= 2, `double click: attempts count clicks, not POSTs (got ${att}; documented G2 semantics)`);
  const ids = evs.map(e => e.mnt_event_id).filter(Boolean);
  R.must('FD-04.ids', ids.length === new Set(ids).size, 'mnt_event_id unique across the double-click run');
  await s.close();
}

// FD-05 consent matrix: granted / analytics denied / all denied / revoked mid-session
{
  const {s, f, fill} = await ready('/', {consent: [true, true]});
  await fill(); await f.btn.click({noWaitAfter: true}); await s.page.waitForTimeout(400);
  R.must('FD-05.granted', pick(await s.events(), 'mnt_form_submit_attempt').length === 1, 'analytics granted: attempt emitted');
  await s.close();
}
for (const [label, consent] of [['analytics denied, marketing granted', [false, true]], ['all denied', [false, false]]]) {
  const {s, f, fill} = await ready('/', {consent});
  await fill(); await f.btn.click({noWaitAfter: true}); await s.page.waitForTimeout(400);
  const evs = await s.events();
  R.must('FD-05.' + label, evs.filter(e => /^mnt_form_/.test(e.event)).length === 0, `${label}: no mnt_form_* event in dataLayer (got ${evs.filter(e => /^mnt_form_/.test(e.event)).length})`);
  await s.close();
}
{
  const {s, f, fill} = await ready('/', {consent: [true, true]});
  await f.name.focus(); await s.page.waitForTimeout(150);
  const before = pick(await s.events(), 'mnt_form_start').length;
  await s.page.evaluate(() => window.MNTConsent.save(false, false)); await s.page.waitForTimeout(300);
  await fill(); await f.btn.click({noWaitAfter: true}).catch(() => {}); await s.page.waitForTimeout(400);
  const evs = await s.events();
  R.must('FD-05.revoked', before === 1 && pick(evs, 'mnt_form_submit_attempt').length === 0, `revoked after start: start=${before}, attempt after revoke=${pick(evs, 'mnt_form_submit_attempt').length} (expected 0)`);
  await s.close();
}

// FD-06 privacy: no PII / provider ids / contact keys in any collected dataLayer item
R.must('FD-06', piiFindings(all).length === 0, `no PII or provider ids in ${all.length} dataLayer items of these runs (${piiFindings(all).slice(0, 2).join('; ')})`);
await browser.close();
process.exit(R.summary(process.env.FT_REPORT) ? 0 : 1);
