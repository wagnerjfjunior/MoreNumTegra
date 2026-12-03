import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
const config=JSON.parse(fs.readFileSync("scripts/consent-global.json","utf8"));
const mode=process.argv[2]||"audit";
assert(["audit","sync","validate"].includes(mode),"Use audit, sync or validate");
const refPattern=/\/src-greenn\/preview\/consent-v\d+\.js(?:\?v=[A-Za-z0-9._-]+)?/g;
const active=config.active;
assert(/^\/src-greenn\/preview\/consent-v\d+\.js\?v=[A-Za-z0-9._-]+$/.test(active),"Invalid active manager reference");
assert(fs.existsSync(active.split("?")[0].slice(1)),"Manager file missing");
const excluded=new Set(config.excludedFragments);
const dynamic=new Set(config.dynamicDocuments);
const all=[];
function walk(dir){for(const entry of fs.readdirSync(dir,{withFileTypes:true})){const p=path.posix.join(dir,entry.name);if(entry.isDirectory())walk(p);else if(p.endsWith(".html"))all.push(p);}}
walk("src-greenn");
const docs=new Map(), errors=[], planned=[];
const fail=(p,m)=>errors.push(p+": "+m);
const headPattern=/<head\b[^>]*>[\s\S]*?<\/head\s*>/i;
for(const p of all.sort()){
 const html=fs.readFileSync(p,"utf8");
 const head=html.match(headPattern);
 if(excluded.has(p)){if(head)fail(p,"excluded fragment now contains a full head");continue;}
 if(!head){fail(p,"unclassified HTML fragment");continue;}
 let next=html;
 const refs=html.match(refPattern)||[];
 if(refs.length>1){fail(p,"multiple manager references; manual review");continue;}
 if(dynamic.has(p)){
  if(refs.length!==1||!/consentScript\.src\s*=\s*["']\/src-greenn\/preview\/consent-v\d+\.js[^"']*["']/.test(html)||!html.includes("doc.head.insertBefore(consentScript,doc.head.firstChild)")){fail(p,"dynamic adapter contract missing");continue;}
  next=html.replace(refPattern,active);
 }else if(refs.length===1){
  const tag=/<script\b[^>]*\bsrc\s*=\s*["']\/src-greenn\/preview\/consent-v\d+\.js[^"']*["'][^>]*>\s*<\/script\s*>/i;
  if(!tag.test(head[0])){fail(p,"manager is not a script in head");continue;}
  next=html.replace(refPattern,active);
 }else{
  next=html.replace(/<head\b[^>]*>/i,m=>m+'\n<script src="'+active+'"></script>');
 }
 const clean=next.replace(/<!--[\s\S]*?-->/g,"");
 if(/googletagmanager\.com\/(?:gtm\.js|ns\.html)|connect\.facebook\.net\/[^"'\s]*fbevents|clarity\.ms\/tag\/|<script\b[^>]*\bsrc\s*=\s*["'][^"']*googletagmanager\.com\/gtag\/js/i.test(clean))fail(p,"direct tracker or legacy bootstrap; manual review");
 if(/<script\b[^>]*>(?:(?!<\/script>)[\s\S])*?(?:\bdefault_consent\b|\bgtm\.start\b|\bfbq\s*\()/i.test(clean))fail(p,"inline legacy tracking marker; manual review");
 if(!dynamic.has(p)){
  const h=next.match(headPattern)[0];
  const marker=h.indexOf(active);
  const preceding=h.slice(0,marker);
  for(const match of preceding.matchAll(/<script\b([^>]*)>/gi)){
   if(!/\btype\s*=\s*["']application\/(?:ld\+json|json)["']/i.test(match[1])&&!/\bsrc\s*=\s*["'][^"']*$/.test(match[1]))fail(p,"executable script precedes manager; manual review");
  }
 }
 docs.set(p,{manager:refs[0]||null,dynamic:dynamic.has(p)});
 if(next!==html)planned.push({p,next});
}
for(const p of [...excluded,...dynamic])if(!all.includes(p))fail(p,"configured path missing");
const vercel=JSON.parse(fs.readFileSync("vercel.json","utf8"));
const rewrites=(vercel.rewrites||[]).filter(r=>r.destination.endsWith(".html"));
const routes=new Map(rewrites.map(r=>[r.source,r.destination.replace(/^\//,"")]));
for(const [route,p] of routes)if(!docs.has(p))fail(route,"rewrite target not a validated full document: "+p);
const sitemap=fs.readFileSync("sitemap.xml","utf8");
const urls=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
for(const url of urls){let route;try{route=new URL(url).pathname;}catch{fail(url,"invalid sitemap URL");continue;}if(!routes.has(route))fail(url,"no HTML rewrite");}
const result={mode,active,fullDocuments:docs.size,fragments:excluded.size,htmlRewrites:rewrites.length,sitemapUrls:urls.length,planned:planned.map(x=>x.p),errors};
console.log(JSON.stringify(result,null,2));
if(errors.length){process.exitCode=1;}else if(mode==="sync"){for(const x of planned)fs.writeFileSync(x.p,x.next);console.log("Synchronized "+planned.length+" documents. Run historical guards and review diff before release.");}else if(planned.length){process.exitCode=1;}
