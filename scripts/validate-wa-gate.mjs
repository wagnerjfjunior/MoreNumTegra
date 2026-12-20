// Validador estatico do gate de WhatsApp. Falha se: loaders divergem entre runtimes; pagina com wa.me nao carrega runtime;
// numero fora de SP/RJ; JS navega direto para wa.me fora dos arquivos aprovados; gate sem POST proprio.
import {readFileSync, readdirSync, statSync} from "node:fs";
import {join} from "node:path";
const SP = "5511960779328", RJ = "5511951667227";
const errs = [];
const read = f => readFileSync(f, "utf8");
const block = s => (s.match(/\/\/ MNT_WA_GATE_LOADER_BEGIN[\s\S]*?\/\/ MNT_WA_GATE_LOADER_END/) || [""])[0];
const a = block(read("src-greenn/preview/runtime.js")), b = block(read("src-greenn/preview/runtime-resf-phone-v1.js"));
if (!a || a !== b) errs.push("loader do gate ausente ou diferente entre runtime.js e runtime-resf-phone-v1.js");
const gate = read("src-greenn/preview/whatsapp-gate.js");
if (/fetch\(|XMLHttpRequest|sendBeacon|back\.gdigital/.test(gate)) errs.push("whatsapp-gate.js nao pode fazer rede propria (usa o pipeline do runtime)");
if (/5511951667227/.test(gate + a)) errs.push("numero RJ nao pode ser hardcoded no gate/loader");
if (/dataLayer\.push\([^)]*(nome|name|email|telefone|url)/i.test(gate)) errs.push("gate nao pode colocar PII/url no dataLayer");
const walk = d => readdirSync(d).flatMap(n => { const p = join(d, n); return statSync(p).isDirectory() ? (n === "node_modules" ? [] : walk(p)) : [p]; });
let pages = 0;
for (const f of walk("src-greenn").filter(f => f.endsWith(".html"))) {
  const s = read(f);
  const nums = [...s.matchAll(/href="https:\/\/wa\.me\/(\d+)/g)].map(m => m[1]);
  if (!nums.length) continue;
  pages++;
  for (const n of new Set(nums)) if (n !== SP && n !== RJ) errs.push(`${f}: numero fora do contrato (${n})`);
  const hasRuntime = /preview\/runtime(-resf-phone-v1)?\.js/.test(s);
  if (!hasRuntime && !/^src-greenn\/(blocks|thank-you)\//.test(f)) errs.push(`${f}: tem wa.me mas nao carrega runtime (gate nao entra)`);
}
const allowed = new Set(["src-greenn/preview/runtime.js", "src-greenn/preview/runtime-resf-phone-v1.js", "src-greenn/preview/whatsapp-gate.js", "src-greenn/preview/thank-you-measurement.js"]);
for (const f of walk("src-greenn").filter(f => f.endsWith(".js"))) {
  if (allowed.has(f)) continue;
  const s = read(f);
  if (/(window\.open|location\.(assign|replace|href\s*=))\s*\(?[^;\n]*wa\.me/.test(s)) errs.push(`${f}: navegacao direta para wa.me em JS`);
}
console.log(`paginas com wa.me: ${pages}`);
if (errs.length) { console.error(errs.join("\n")); process.exit(1); }
console.log("validate-wa-gate: ok");
