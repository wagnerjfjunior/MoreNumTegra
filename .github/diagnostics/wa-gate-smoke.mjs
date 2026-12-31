// Smoke do gate de WhatsApp (formulario obrigatorio antes do WhatsApp). Rede 100% simulada: Green mockada, host "live"
// simulado por roteamento para um servidor estatico local. Nenhum lead real, nenhum POST fora do mock.
// Uso: python3 -m http.server 4173 (na raiz do repo) &  node .github/diagnostics/wa-gate-smoke.mjs
import {readFileSync} from "node:fs";
import {ackBody} from "../../qa/cro/fasttrack/green-ack.mjs";
import {chromium} from "playwright";

const ORIGIN = process.env.WA_ORIGIN || "http://127.0.0.1:4173";
const LIVE = "https://www.moretegra.com.br";
const rewrites = new Map(JSON.parse(readFileSync("vercel.json", "utf8")).rewrites.filter(r => !/[:*(]/.test(r.source)).map(r => [r.source, r.destination]));
const SP = "5511960779328", RJ = "5511951667227";
const results = [];
const check = (name, ok, extra = "") => { results.push({name, ok: !!ok, extra}); console.log((ok ? "PASS " : "FAIL ") + name + (ok ? "" : "  " + extra)); };

async function newCtx(browser, {ack = "ok", blockOpen = false, noHandoffStorage = false, consent = true, slowThanks = 0} = {}) {
  const ctx = await browser.newContext({viewport: {width: 393, height: 852}, hasTouch: true, locale: "pt-BR"});
  const state = {posts: [], popups: [], ctx, ack};
  if (blockOpen) await ctx.addInitScript(() => { window.__opens = 0; window.open = () => { window.__opens++; return null; }; });
  if (noHandoffStorage) await ctx.addInitScript(() => { const o = Storage.prototype.setItem; Storage.prototype.setItem = function (k, v) { if (k === "mnt.wa.handoff.v1") throw new Error("quota"); return o.call(this, k, v); }; });
  await ctx.addInitScript((c) => { try { const t = Date.now() - 1000, g = c === true; localStorage.setItem("mnt.consent.v3", JSON.stringify({version: 3, analytics: g, marketing: g, originNotice: 1, upd: g, updNotice: 2, savedAt: t, expiresAt: t + 365 * 86400000})); } catch (_) {} }, consent);
  ctx.on("page", p => { if (p.url() !== "about:blank" || true) state.popups.push(p); });
  await ctx.route("**/*", async route => {
    const u = new URL(route.request().url());
    if (u.hostname === "back.gdigital.com.br") {
      state.posts.push(route.request().postData() || "");
      if (state.ack === "ok") return route.fulfill({status: 200, headers: {"access-control-allow-origin": "*", "content-type": "application/json"}, body: ackBody(route.request().postData() || "")});
      if (state.ack === "bad") return route.fulfill({status: 200, headers: {"access-control-allow-origin": "*", "content-type": "application/json"}, body: "{}"});
      if (state.ack === "neterr") return route.abort();
    }
    if (u.hostname === "www.moretegra.com.br") {
      let p = u.pathname;
      if (rewrites.has(p)) p = rewrites.get(p);
      else if (/\/$/.test(p) && !/\.[a-z]+$/.test(p)) p = "/src-greenn" + p + "index.html";
      if (slowThanks && p === "/src-greenn/thank-you/obrigado.html") await new Promise(r => setTimeout(r, slowThanks));
      try { return await route.fulfill({response: await route.fetch({url: ORIGIN + p + u.search})}); } catch (_) { return route.abort(); }
    }
    if (u.hostname === "wa.me") return route.fulfill({status: 200, body: "wa", contentType: "text/html"});
    return route.abort();
  });
  return state;
}
const waAnchors = page => page.evaluate(() => [...document.querySelectorAll("a[data-mnt-wa-href]")].map(a => ({href: a.getAttribute("href"), orig: a.getAttribute("data-mnt-wa-href")})));
async function fillModal(page, {reason = "Consultar valores e condições", nome = "Wagner Teste", email = "teste@example.com", tel = "11 99999-1234"} = {}) {
  const m = page.locator("[data-mnt-wa-modal]");
  if (reason) await m.locator("label.mnt-wag__chip", {hasText: reason}).locator("input").check({force: true});
  await m.locator('input[name="nome"]').fill(nome);
  await m.locator('input[name="email"]').fill(email);
  await m.locator('[data-wag="phone"]').fill(tel);
  return m;
}
const popupUrls = s => s.popups.map(p => p.url()).filter(u => /wa\.me/.test(u));
const decode = u => decodeURIComponent((u.split("text=")[1] || ""));

// Rede morta: o que escapar da interceptação falha aqui e nunca vira visita ou lead (keepalive ignora page.route).
const browser = await chromium.launch({proxy:{server:"http://127.0.0.1:9",bypass:"<-loopback>,127.0.0.1,localhost,*.blob.core.windows.net,*.amazonaws.com"},headless: true});
try {
  // 1. Pagina SP: nenhum link direto em repouso; fluxo completo ate /obrigado/ e abertura unica
  {
    const s = await newCtx(browser); const page = await s.ctx.newPage();
    await page.goto(LIVE + "/empreendimentos/aria-higienopolis/", {waitUntil: "domcontentloaded"});
    await page.waitForSelector("a[data-mnt-wa-gate]");
    const direct = await page.evaluate(() => [...document.querySelectorAll("a[href]")].filter(a => /^(https?:\/\/(wa\.me|api\.whatsapp\.com)|whatsapp:)/i.test(a.getAttribute("href"))).length);
    check("SP: nenhum href direto de WhatsApp em repouso", direct === 0, String(direct));
    const anchors = await waAnchors(page);
    check("SP: ancoras neutralizadas guardam o destino original (so numero SP)", anchors.length > 0 && anchors.every(a => a.href === "#whatsapp" && a.orig.includes(SP)));
    const target = page.locator("a[data-mnt-wa-gate]").first();
    await target.scrollIntoViewIfNeeded(); await target.click();
    const m = page.locator("[data-mnt-wa-modal]");
    await m.waitFor({state: "visible"});
    const title = await m.locator("h2").innerText();
    check("SP: titulo com Tegra Vendas e nome do empreendimento", /Fale com um especialista da Tegra Vendas sobre Ária Higienópolis direto no WhatsApp/.test(title), title);
    check("SP: modal tem o link da Politica de Privacidade como o formulario da pagina", (await m.locator('.resf-privacy-notice a[href="/politicadeprivacidade/"]').count()) === 1 && (await page.locator('[data-moretegra-lead-form] a[href="/politicadeprivacidade/"]').count()) >= 1);
    check("SP: nenhuma navegacao/POST/popup ao abrir", s.posts.length === 0 && popupUrls(s).length === 0);
    check("SP: foco dentro do dialogo", await page.evaluate(() => !!document.activeElement.closest("[data-mnt-wa-modal]")));
    await m.locator('[data-wag="submit"]').click();
    check("SP: envio vazio nao posta e mostra erro", s.posts.length === 0 && (await m.locator('[data-wag="error"]').innerText()).length > 0);
    await page.keyboard.press("Escape");
    check("SP: ESC fecha sem lead", (await m.isHidden()) && s.posts.length === 0);
    check("SP: foco volta ao gatilho", await page.evaluate(() => document.activeElement?.hasAttribute("data-mnt-wa-gate")));
    await target.click();
    await fillModal(page);
    const btn = page.locator('[data-mnt-wa-modal] [data-wag="submit"]');
    const nav = page.waitForURL(/\/obrigado\/?$/, {timeout: 15000});
    await btn.dblclick();
    await nav;
    check("SP: exatamente 1 POST com duplo clique", s.posts.length === 1, String(s.posts.length));
    const body = s.posts[0] || "";
    check("SP: Form 46, motivo e origem no texto-livre", /name="form_id"\r?\n\r?\n46/.test(body) && /Valores e condições \| WhatsApp/.test(body) && /Ária Higienópolis/.test(body), body.slice(0, 400));
    await page.waitForTimeout(2600);
    const urls = popupUrls(s);
    check("SP: WhatsApp aberto uma unica vez, numero SP", urls.length === 1 && urls[0].includes(SP), JSON.stringify(urls));
    check("SP: texto personalizado", decode(urls[0] || "") === "Olá, sou Wagner Teste. Acessei a página Ária Higienópolis e gostaria de consultar valores e condições.", decode(urls[0] || ""));
    const dl = await page.evaluate(() => JSON.stringify(window.dataLayer || []));
    check("SP: nome/e-mail/telefone fora do dataLayer e da URL", !/Wagner Teste|teste@example|99999/.test(dl) && !/Wagner|teste@/.test(page.url()));
    const leads = await page.evaluate(() => (window.dataLayer || []).filter(e => e.event === "mnt_lead_success").length);
    check("SP: no maximo 1 mnt_lead_success", leads === 1, String(leads));
    const before = s.popups.length;
    await page.reload({waitUntil: "domcontentloaded"}); await page.waitForTimeout(2600);
    check("SP: recarregar /obrigado/ nao reabre WhatsApp nem reposta", s.popups.length === before && s.posts.length === 1);
    const leads2 = await page.evaluate(() => (window.dataLayer || []).filter(e => e.event === "mnt_lead_success").length);
    check("SP: recarregar nao gera nova conversao", leads2 === 0, String(leads2));
    await s.ctx.close();
  }
  // 2. ACK invalido: sem WhatsApp, sem /obrigado/, dados mantidos, sem reenvio
  {
    const s = await newCtx(browser, {ack: "bad"}); const page = await s.ctx.newPage();
    await page.goto(LIVE + "/empreendimentos/aria-higienopolis/", {waitUntil: "domcontentloaded"});
    await page.locator("a[data-mnt-wa-gate]").first().click();
    const m = await fillModal(page);
    await m.locator('[data-wag="submit"]').click();
    await page.waitForTimeout(1200);
    check("ACK invalido: 1 POST, sem /obrigado/, sem WhatsApp", s.posts.length === 1 && !/obrigado/.test(page.url()) && popupUrls(s).length === 0);
    check("ACK invalido: dados mantidos e erro visivel", (await m.locator('input[name="nome"]').inputValue()) === "Wagner Teste" && (await m.locator('[data-wag="error"]').innerText()).length > 0);
    await m.locator('[data-wag="submit"]').click({force: true, timeout: 1000}).catch(() => {});
    await page.waitForTimeout(400);
    check("ACK invalido: sem reenvio automatico nem manual (lock)", s.posts.length === 1, String(s.posts.length));
    await page.keyboard.press("Escape"); await page.locator("a[data-mnt-wa-gate]").first().click();
    check("ACK invalido: reabrir mostra bloqueio sem WhatsApp", await page.locator('[data-wag-pane="locked"]').isVisible());
    await s.ctx.close();
  }
  // 3. Falha de rede: dados mantidos, retry so por acao do usuario, depois sucesso
  {
    const s = await newCtx(browser, {ack: "neterr"}); const page = await s.ctx.newPage();
    await page.goto(LIVE + "/empreendimentos/aria-higienopolis/", {waitUntil: "domcontentloaded"});
    await page.locator("a[data-mnt-wa-gate]").first().click();
    const m = await fillModal(page);
    await m.locator('[data-wag="submit"]').click(); await page.waitForTimeout(800);
    check("Rede: 1 POST, sem WhatsApp, dados mantidos", s.posts.length === 1 && popupUrls(s).length === 0 && (await m.locator('input[name="email"]').inputValue()) === "teste@example.com");
    s.ack = "ok";
    const nav = page.waitForURL(/\/obrigado\/?$/, {timeout: 15000});
    await m.locator('[data-wag="submit"]').click(); await nav; await page.waitForTimeout(2600);
    check("Rede: retry manual faz 2o POST e segue ate o WhatsApp", s.posts.length === 2 && popupUrls(s).length === 1);
    await s.ctx.close();
  }
  // 4. Popup bloqueado em /obrigado/ (Chrome/Safari reais bloqueiam window.open sem gesto na pagina nova):
  //    uma unica tentativa de popup; ao falhar, a MESMA aba segue para o WhatsApp. Sem novo POST, sem repeticao ao recarregar.
  {
    const s = await newCtx(browser, {blockOpen: true}); const page = await s.ctx.newPage();
    const waNav = []; page.on("request", r => { if (r.isNavigationRequest() && /^https:\/\/wa\.me\//.test(r.url())) waNav.push(r.url()); });
    await page.goto(LIVE + "/empreendimentos/aria-higienopolis/", {waitUntil: "domcontentloaded"});
    await page.locator("a[data-mnt-wa-gate]").first().click();
    const m = await fillModal(page, {reason: "Agendar visita"});
    const nav = page.waitForURL(/\/obrigado\/?$/, {timeout: 15000});
    await m.locator('[data-wag="submit"]').click(); await nav;
    await page.waitForURL(/^https:\/\/wa\.me\//, {timeout: 8000}).catch(() => {});
    check("Bloqueio: popup bloqueado -> a mesma aba abre o WhatsApp (numero SP, texto pronto)", /^https:\/\/wa\.me\/5511960779328\?text=/.test(page.url()) && waNav.length === 1 && s.posts.length === 1, page.url() + " | navs=" + waNav.length + " posts=" + s.posts.length);
    check("Bloqueio: texto personalizado na navegacao da mesma aba", decode(waNav[0] || "") === "Olá, sou Wagner Teste. Acessei a página Ária Higienópolis e gostaria de agendar uma visita.", decode(waNav[0] || ""));
    await page.goBack({waitUntil: "domcontentloaded"}).catch(() => {}); await page.waitForTimeout(2600);
    check("Bloqueio: voltar para /obrigado/ nao reabre o WhatsApp sozinho (1 so tentativa) e oferece o botao", waNav.length === 1 && /obrigado/.test(page.url()) && await page.getByRole("button", {name: "Abrir WhatsApp"}).isVisible(), page.url() + " | navs=" + waNav.length);
    await s.ctx.close();
  }
  // 4b. Popup bloqueado + fragmento do /obrigado/ lento (2,5 s): a mesma aba so sai depois da conversao registrada
  {
    const s = await newCtx(browser, {blockOpen: true, slowThanks: 2500}); const page = await s.ctx.newPage();
    await s.ctx.addInitScript(() => { const q = window.dataLayer = window.dataLayer || []; const o = q.push.bind(q); q.push = function () { for (const e of arguments) if (e && e.event) console.log("DL:" + e.event); return o.apply(q, arguments); }; });
    const seq = []; page.on("console", m => { if (/^DL:mnt_lead_success$/.test(m.text())) seq.push("lead"); });
    page.on("request", r => { if (r.isNavigationRequest() && /^https:\/\/wa\.me\//.test(r.url())) seq.push("wa"); });
    await page.goto(LIVE + "/empreendimentos/aria-higienopolis/", {waitUntil: "domcontentloaded"});
    await page.locator("a[data-mnt-wa-gate]").first().click();
    const m = await fillModal(page, {reason: "Consultar valores e condições"});
    const nav = page.waitForURL(/\/obrigado\/?$/, {timeout: 15000});
    await m.locator('[data-wag="submit"]').click(); await nav;
    await page.waitForURL(/^https:\/\/wa\.me\//, {timeout: 12000}).catch(() => {});
    check("Bloqueio + fragmento lento: mnt_lead_success sai ANTES da navegacao para o WhatsApp", seq.join(",") === "lead,wa", seq.join(",") + " | " + page.url());
    await s.ctx.close();
  }
  // 4c. Volta pelo bfcache (pageshow persisted): o botao reaparece, sem nova autoabertura
  {
    const s = await newCtx(browser, {blockOpen: true}); const page = await s.ctx.newPage();
    await page.goto(LIVE + "/empreendimentos/aria-higienopolis/", {waitUntil: "domcontentloaded"});
    await page.locator("a[data-mnt-wa-gate]").first().click();
    const m = await fillModal(page, {reason: "Agendar visita"});
    const nav = page.waitForURL(/\/obrigado\/?$/, {timeout: 15000});
    await m.locator('[data-wag="submit"]').click(); await nav;
    await page.waitForURL(/^https:\/\/wa\.me\//, {timeout: 8000}).catch(() => {});
    await page.goBack({waitUntil: "domcontentloaded"}).catch(() => {});
    await page.evaluate(() => { const box = document.querySelector("[data-mnt-wa-handoff]"); if (box) { box.querySelector("button").hidden = true; box.querySelector("p").textContent = "Abrindo o WhatsApp."; } window.dispatchEvent(new PageTransitionEvent("pageshow", {persisted: true})); });
    check("bfcache: pageshow persisted restaura o botao Abrir WhatsApp", await page.getByRole("button", {name: "Abrir WhatsApp"}).isVisible());
    await s.ctx.close();
  }
  // 5. Armazenamento indisponivel apos ACK: recuperacao sem recadastro
  {
    const s = await newCtx(browser, {noHandoffStorage: true}); const page = await s.ctx.newPage();
    await page.goto(LIVE + "/empreendimentos/aria-higienopolis/", {waitUntil: "domcontentloaded"});
    await page.locator("a[data-mnt-wa-gate]").first().click();
    const m = await fillModal(page);
    await m.locator('[data-wag="submit"]').click(); await page.waitForTimeout(1500);
    check("Storage: ficou no modal com botao de recuperacao, 1 POST", await page.locator('[data-wag-pane="done"]').isVisible() && s.posts.length === 1);
    await page.locator('[data-wag="reopen"]').click(); await page.waitForTimeout(1200);
    check("Storage: recuperacao abre WhatsApp e segue para /obrigado/ sem novo POST", s.posts.length === 1 && popupUrls(s).length === 1 && /obrigado/.test(page.url()));
    await s.ctx.close();
  }
  // 6. Acesso direto a /obrigado/: nada de autoabertura; WhatsApp exige o modal
  {
    const s = await newCtx(browser); const page = await s.ctx.newPage();
    await page.goto(LIVE + "/obrigado/", {waitUntil: "domcontentloaded"}); await page.waitForTimeout(3000);
    check("Direto: sem autoabertura nem POST", popupUrls(s).length === 0 && s.posts.length === 0);
    const wa = page.locator("a[data-mnt-wa-gate]").first();
    if (await wa.count()) { await wa.click(); check("Direto: link do WhatsApp abre o modal", await page.locator("[data-mnt-wa-modal]").isVisible()); }
    else check("Direto: link do WhatsApp neutralizado/ausente", (await page.locator('a[href*="wa.me"]').count()) === 0);
    await s.ctx.close();
  }
  // 7. Formulario convencional: /obrigado/ sem autoabertura
  {
    const s = await newCtx(browser); const page = await s.ctx.newPage();
    await page.goto(LIVE + "/empreendimentos/aria-higienopolis/", {waitUntil: "domcontentloaded"});
    const f = page.locator("[data-moretegra-lead-form]").first();
    await f.locator('select[name="texto-livre"]').selectOption({index: 1});
    await f.locator('input[name="nome"]').fill("Maria Teste"); await f.locator('input[name="email"]').fill("maria@example.com"); await f.locator("#mt-lead-phone").fill("11 98888-1234");
    const nav = page.waitForURL(/\/obrigado\/?$/, {timeout: 15000});
    await f.locator("[data-moretegra-form-submit]").click(); await nav; await page.waitForTimeout(2600);
    check("Form normal: 1 POST, /obrigado/ sem autoabertura do WhatsApp", s.posts.length === 1 && popupUrls(s).length === 0 && (await page.locator("[data-mnt-wa-handoff]").count()) === 0);
    await s.ctx.close();
  }
  // 7b. Consentimento recusado: fluxo e WhatsApp seguem, sem conversao
  {
    const s = await newCtx(browser, {consent: false}); const page = await s.ctx.newPage();
    await page.goto(LIVE + "/empreendimentos/aria-higienopolis/", {waitUntil: "domcontentloaded"});
    await page.locator("a[data-mnt-wa-gate]").first().click();
    const m = await fillModal(page);
    const nav = page.waitForURL(/\/obrigado\/?$/, {timeout: 15000});
    await m.locator('[data-wag="submit"]').click(); await nav; await page.waitForTimeout(2600);
    const leads = await page.evaluate(() => (window.dataLayer || []).filter(e => e.event === "mnt_lead_success").length);
    check("Consentimento recusado: sem mnt_lead_success, WhatsApp abre mesmo assim", leads === 0 && popupUrls(s).length === 1, String(leads));
    await s.ctx.close();
  }
  // 8. Rio: Form 47 e numero RJ vindo do proprio link
  {
    const s = await newCtx(browser); const page = await s.ctx.newPage();
    await page.goto(LIVE + "/rio-de-janeiro/", {waitUntil: "domcontentloaded"});
    const a = page.locator('a[data-mnt-wa-href*="' + RJ + '"]').first();
    if (await a.count()) {
      await a.click();
      const m = await fillModal(page, {reason: "Saber a localização"});
      const nav = page.waitForURL(/\/obrigado\/?$/, {timeout: 15000});
      await m.locator('[data-wag="submit"]').click(); await nav; await page.waitForTimeout(2600);
      check("RJ: Form 47 e numero RJ", /name="form_id"\r?\n\r?\n47/.test(s.posts[0] || "") && popupUrls(s)[0]?.includes(RJ), popupUrls(s)[0]);
    } else check("RJ: pagina tem link com numero RJ", false, "nenhum anchor RJ em /rio-de-janeiro/");
    await s.ctx.close();
  }
  // 8b. Mapa das paginas de Moema: abre o modal (origem mapa), nao navega para a pagina de bairro
  for (const slug of ["key-moema", "chez-vous-moema", "viso-moema", "ayla-moema-studio-office"]) {
    const s = await newCtx(browser); const page = await s.ctx.newPage();
    await page.goto(LIVE + "/empreendimentos/" + slug + "/", {waitUntil: "domcontentloaded"});
    await page.locator(".map-hit").first().scrollIntoViewIfNeeded();
    await page.locator(".map-hit").first().click({force: true});
    await page.waitForTimeout(400);
    check("Mapa " + slug + ": abre o modal e continua na pagina do empreendimento", await page.locator("[data-mnt-wa-modal]").isVisible() && page.url().includes("/empreendimentos/" + slug + "/"), page.url());
    // Empilhamento: nada do dock flutuante pode ficar por cima do modal (ou do botao do formulario).
    const stack = await page.evaluate(() => {
      const dock = document.querySelector("#mt-floating-dock");
      const btn = document.querySelector("[data-mnt-wa-modal] .mnt-wag__btn");
      if (!btn) return {skip: "sem botao do modal"};
      const r = btn.getBoundingClientRect();
      const pts = [[r.left + 6, r.top + r.height / 2], [r.right - 6, r.top + r.height / 2], [r.left + r.width / 2, r.top + r.height / 2]];
      const bad = pts.filter(([x, y]) => { const el = document.elementFromPoint(x, y); return !el || !el.closest("[data-mnt-wa-modal]"); }).length;
      return {dock: !!dock, bad};
    });
    check("Mapa " + slug + ": dock flutuante nao sobrepoe o botao do modal", !stack.skip && stack.bad === 0, JSON.stringify(stack));
    await s.ctx.close();
  }
  // 8c. GTM "clique em link + aguardar tags (2 s)": simula o redirecionamento da MESMA aba para o href capturado
  // no clique quando o link nao abre em nova aba. O WhatsApp nao pode abrir antes do lead confirmado.
  for (const route of ["/empreendimentos/nova-vivere/", "/"]) {
    const s = await newCtx(browser);
    await s.ctx.addInitScript(() => {
      document.addEventListener("click", (e) => {
        const a = e.target instanceof Element ? e.target.closest("a[href]") : null;
        if (!a || a.target === "_blank") return;
        const url = a.href; e.preventDefault();
        setTimeout(() => { window.__gtmNav = url; }, 2000);
      }, true);
    });
    const page = await s.ctx.newPage();
    await page.goto(LIVE + route, {waitUntil: "domcontentloaded"}); await page.waitForTimeout(1500);
    await page.evaluate(() => window.scrollTo(0, 1800)); await page.waitForTimeout(600);
    const vis = page.locator("a[data-mnt-wa-gate]:visible").first();
    const has = await vis.count();
    if (has) { await vis.click({force: true}).catch(() => {}); await page.waitForTimeout(2600); }
    const nav = await page.evaluate(() => window.__gtmNav || null);
    check("GTM 2s (" + route + "): clique em saida do WhatsApp nao agenda navegacao para wa.me", has > 0 && !(nav && /wa\.me|whatsapp/i.test(nav)) && await page.locator("[data-mnt-wa-modal]").isVisible(), String(nav));
    await s.ctx.close();
  }
  // 9. Home: cards e dock flutuante (criados por moretegra.js)
  {
    const s = await newCtx(browser); const page = await s.ctx.newPage();
    await page.goto(LIVE + "/", {waitUntil: "domcontentloaded"}); await page.waitForTimeout(2000);
    const n = await page.evaluate(() => [...document.querySelectorAll("a[href]")].filter(a => /wa\.me/.test(a.getAttribute("href"))).length);
    check("Home: nenhum link wa.me direto (cards, dock, dinamicos)", n === 0, String(n));
    await s.ctx.close();
  }
} finally { await browser.close(); }
const bad = results.filter(r => !r.ok);
console.log(`\n${results.length - bad.length}/${results.length} ok`);
process.exit(bad.length ? 1 : 0);
