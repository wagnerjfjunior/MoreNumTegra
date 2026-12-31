// CRO Fast Track — shared Playwright harness (MoreNumTegra).
// Runs the REAL site files from the working tree under the canonical host name, with every
// outbound request intercepted. The Green Sales endpoint is MOCKED: no real lead can ever be sent,
// and any request to an unknown host is aborted and recorded as a leak.
import {ackBody} from './green-ack.mjs';
import fs from 'node:fs';
import path from 'node:path';
import {chromium} from 'playwright';

export const HOST = 'www.moretegra.com.br';
export const ORIGIN = 'https://' + HOST;
export const GREEN_HOST = 'back.gdigital.com.br';
export const GA4_ID = 'G-57M2XR0CY2';
// Synthetic identity. The ".invalid" TLD can never resolve; nothing here is a real person.
export const FAKE = Object.freeze({name: 'Teste Automatizado Qa', email: 'qa.fasttrack@example.invalid', phoneMasked: '(11) 98765-4321', phoneDigits: '11987654321'});
const VENDOR = /(^|\.)((googletagmanager|google-analytics|analytics\.google|doubleclick|googleadservices|clarity\.ms)\.com?|clarity\.ms|facebook\.net|facebook\.com|connect\.facebook\.net)$/;
const WA = /^(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)$/;
const types = {'.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.txt': 'text/plain'};

export function loadRoutes(root) {
  const v = JSON.parse(fs.readFileSync(path.join(root, 'vercel.json'), 'utf8'));
  return new Map(v.rewrites.map(r => [r.source, r.destination]));
}

// Reporter: MUST assertions fail the run; GAP assertions record a known, documented gap.
export function reporter() {
  const rows = [];
  const strict = process.argv.includes('--strict');
  return {
    rows,
    pass(id, msg) { rows.push({id, kind: 'PASS', msg}); console.log(`PASS  ${id} ${msg}`); },
    fail(id, msg) { rows.push({id, kind: 'FAIL', msg}); console.log(`FAIL  ${id} ${msg}`); },
    must(id, cond, msg) { cond ? this.pass(id, msg) : this.fail(id, msg); return !!cond; },
    gap(id, cond, msg) {
      if (cond) { rows.push({id, kind: 'PASS', msg}); console.log(`PASS  ${id} ${msg} (gap closed)`); return true; }
      rows.push({id, kind: strict ? 'FAIL' : 'KNOWN_GAP', msg});
      console.log(`${strict ? 'FAIL ' : 'GAP  '} ${id} ${msg}`);
      return false;
    },
    summary(out) {
      const c = k => rows.filter(r => r.kind === k).length;
      console.log(`\nSUMMARY pass=${c('PASS')} known_gap=${c('KNOWN_GAP')} fail=${c('FAIL')}`);
      if (out) fs.writeFileSync(out, JSON.stringify({rows, pass: c('PASS'), known_gap: c('KNOWN_GAP'), fail: c('FAIL')}, null, 1));
      return c('FAIL') === 0;
    }
  };
}

export async function launch() {
  // Rede morta: o que escapar da interceptação falha aqui e nunca vira visita ou lead (keepalive ignora page.route).
  return chromium.launch({proxy:{server:"http://127.0.0.1:9",bypass:"<-loopback>,127.0.0.1,localhost,*.blob.core.windows.net,*.amazonaws.com"},headless: true});
}

/**
 * One isolated scenario = one browser context.
 *  consent: null (no choice yet) | [analytics, marketing]
 *  green:   array of behaviours consumed in order, last one repeats.
 *           'ok' | 'http500' | 'abort' | {status, delay, body}
 */
export async function scenario(browser, {root = process.cwd(), consent = [true, true], green = ['ok'], viewport = {width: 390, height: 844}} = {}) {
  const routes = loadRoutes(root);
  const ctx = await browser.newContext({viewport, serviceWorkers: 'block'});
  const ledger = {static: [], green: [], vendor: [], wa: [], assets: [], leaks: [], greenBodies: [], gateway: []};
  let greenIdx = 0;
  await ctx.route('**/*', async route => {
    const req = route.request(), u = new URL(req.url());
    if (u.hostname === HOST) {
      if (req.method() !== 'GET') { ledger.leaks.push(`${req.method()} ${u.href}`); return route.abort(); }
      const rel = routes.get(u.pathname) || u.pathname;
      const file = path.resolve(root, '.' + rel);
      if (!file.startsWith(path.resolve(root) + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) return route.fulfill({status: 404, body: ''});
      ledger.static.push(u.pathname);
      const t = types[path.extname(file)];
      return route.fulfill({status: t ? 200 : 204, contentType: t || 'text/plain', body: t ? fs.readFileSync(file) : ''});
    }
    if (u.hostname === GREEN_HOST) {
      const mode = green[Math.min(greenIdx++, green.length - 1)];
      const cors = {'access-control-allow-origin': '*'};
      if (req.method() === 'OPTIONS') return route.fulfill({status: 204, headers: {...cors, 'access-control-allow-methods': 'POST', 'access-control-allow-headers': '*'}});
      ledger.green.push({mode: typeof mode === 'string' ? mode : JSON.stringify(mode), method: req.method(), url: u.href});
      ledger.greenBodies.push(req.postData() || '');
      if (mode === 'abort') return route.abort('failed');
      if (mode === 'http500') return route.fulfill({status: 500, headers: cors, body: 'mock-error'});
      const m = typeof mode === 'object' ? mode : {status: 200};
      if (m.delay) await new Promise(r => setTimeout(r, m.delay));
      return route.fulfill({status: m.status ?? 200, headers: cors, contentType: 'application/json', body: typeof m.body === 'function' ? m.body(req.postData() || '') : (m.body ?? ackBody(req.postData() || ''))});
    }
    // SWL Tracking Gateway (cliente gateway-meta.js): resposta simulada, nada sai do harness; o corpo fica no ledger para auditoria.
    if (u.hostname === 't.moretegra.com.br' && u.pathname === '/v1/browser-events') {
      const cors = {'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': 'POST'};
      if (req.method() === 'OPTIONS') return route.fulfill({status: 204, headers: cors});
      ledger.gateway.push({method: req.method(), url: u.href, body: req.postData() || ''});
      return route.fulfill({status: 202, headers: cors, contentType: 'application/json', body: '{}'});
    }
    if (VENDOR.test(u.hostname)) {
      ledger.vendor.push(u.hostname + u.pathname);
      // Empty script: proves the loader request happens, never reaches a real vendor.
      return route.fulfill({status: 200, contentType: 'application/javascript', body: ''});
    }
    if (WA.test(u.hostname)) { ledger.wa.push(u.href); return route.abort(); }
    // Image CDN used by the Green widget: GET-only, carries no lead data. Blocked to keep the run hermetic.
    if (u.hostname === 's3-gdigital.s3.amazonaws.com' && req.method() === 'GET') { ledger.assets.push(u.href); return route.abort(); }
    // Third-party page assets (images, map iframe): GET without body, aborted to stay hermetic.
    // They must never carry personal data in the URL: checked by outboundUrlFindings().
    if (req.method() === 'GET' && !req.postData()) { ledger.assets.push(u.href); return route.abort(); }
    ledger.leaks.push(`${req.method()} ${u.href}`);
    return route.abort();
  });
  await ctx.addInitScript(({consent}) => {
    // Evidence log that survives same-tab navigations; never leaves the browser.
    const log = [];
    const flush = () => { try { sessionStorage.setItem('ft.dl', JSON.stringify(JSON.parse(sessionStorage.getItem('ft.dl') || '[]').concat(log.splice(0)))); } catch {} };
    const dl = window.dataLayer = window.dataLayer || [];
    const orig = dl.push.bind(dl);
    dl.push = function (...args) {
      for (const a of args) {
        try { log.push(Array.isArray(a) || (a && typeof a === 'object' && 'length' in a && !('event' in a)) ? {gtag: Array.from(a)} : JSON.parse(JSON.stringify(a))); } catch {}
      }
      flush();
      return orig(...args);
    };
    try {
      if (consent && !sessionStorage.getItem('ft.seeded')) {
        const now = Date.now();
        localStorage.setItem('mnt.consent.v3', JSON.stringify({version: 3, analytics: consent[0], marketing: consent[1], originNotice: 1, ...(consent.length>2?{updNotice:2,upd:consent[2]}:{}), savedAt: now, expiresAt: now + 365 * 86400000}));
        sessionStorage.setItem('ft.seeded', '1');
      }
    } catch { /* opaque-origin frames (map iframe, error documents) have no storage */ }
    // Keep wa.me clicks from navigating the test browser; the click handlers still run first.
    window.addEventListener('click', e => { const a = e.target instanceof Element && e.target.closest('a[href]'); if (a && /^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(a.href)) e.preventDefault(); }, false);
  }, {consent});
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  const api = {
    ctx, page, ledger, errors,
    async open(route) {
      await page.goto(ORIGIN + route, {waitUntil: 'domcontentloaded'});
      await page.waitForFunction(() => window.MNTConsent?.version === 3);
      await page.waitForLoadState('load');
    },
    // Full ordered log of everything pushed to dataLayer across navigations of this tab.
    async log() { return page.evaluate(() => JSON.parse(sessionStorage.getItem('ft.dl') || '[]')); },
    async events(prefix = 'mnt_') { return (await api.log()).filter(e => typeof e.event === 'string' && e.event.startsWith(prefix)); },
    async fillForm(over = {}) {
      const d = {name: FAKE.name, email: FAKE.email, phone: FAKE.phoneMasked, ...over};
      await page.fill('#mt-lead-name', d.name);
      await page.fill('#mt-lead-email', d.email);
      await page.fill('#mt-lead-phone', d.phone);
    },
    async close() { await ctx.close(); }
  };
  return api;
}

// Everything that could carry personal data in an analytics-bound structure.
export function piiFindings(objs) {
  const out = [];
  const needles = [FAKE.name.toLowerCase(), FAKE.email.toLowerCase(), 'qa.fasttrack', FAKE.phoneDigits, '98765-4321'];
  const keyBad = /^(nome|name|email|e-mail|telefone|phone|tel|texto-livre|l_|p_id|lead_id|client_id)$/i;
  const walk = (v, p, ev) => {
    if (v && typeof v === 'object') { for (const [k, x] of Object.entries(v)) { if (/^gtm\./.test(k)) continue; if (keyBad.test(k) && p !== 'gtag') out.push(`${ev}: forbidden key ${k}`); walk(x, k, ev); } return; }
    if (typeof v === 'number' || typeof v === 'boolean' || v === null) return;
    const s = String(v).toLowerCase();
    for (const n of needles) if (s.includes(n)) out.push(`${ev}: value contains synthetic PII "${n}"`);
    if (/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i.test(s) && !/^https?:/.test(s)) out.push(`${ev}: email-like value`);
    if (/(^|[?&#])(l_|p_id)=/i.test(s)) out.push(`${ev}: provider id in URL-like value`);
    if (/\d{10,}/.test(s.replace(/\D/g, '')) && /^[\d\s()+.-]{10,}$/.test(s)) out.push(`${ev}: phone-like value`);
  };
  for (const o of objs) walk(o, '', o.event || 'gtag');
  return out;
}

// URLs of every third-party request: no synthetic PII and no provider ids may travel in them.
export function outboundUrlFindings(urls) {
  const out = [];
  for (const u of urls) {
    const x = decodeURIComponent(String(u)).toLowerCase();
    for (const n of [FAKE.email.toLowerCase(), 'qa.fasttrack', FAKE.phoneDigits, '98765-4321', 'teste automatizado']) if (x.includes(n)) out.push(`URL carries "${n}": ${u.slice(0, 120)}`);
    if (/[?&](l_|p_id)=/i.test(x)) out.push(`URL carries provider id: ${u.slice(0, 120)}`);
  }
  return out;
}
