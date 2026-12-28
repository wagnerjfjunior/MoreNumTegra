// Toda página do sitemap, atual ou futura, tem nome próprio na medição. Sem nome ou com nome repetido, a PR não passa.
import fs from "node:fs";
import assert from "node:assert/strict";
import {PUBLISHED} from "./lib/page-identity.mjs";
const {rewrites}=JSON.parse(fs.readFileSync("vercel.json","utf8"));
// Estas duas são montadas no navegador a partir do documento editorial, que traz a identidade.
const DYNAMIC={"/empreendimentos/capiitolo-piero-lissoni/":"experiments/capiitolo-editorial-v3/index.html","/empreendimentos/dsg-itaim/":"experiments/dsg-itaim-editorial-v3/index.html"};
const attr=(tag,name)=>tag.match(new RegExp(`\\bdata-mnt-${name}="([^"]*)"`))?.[1];
export function check(pages){
 const seen=new Map();
 for(const [route,html] of pages){
  const tag=html.match(/<html\b[^>]*>/i)?.[0]||"",id=attr(tag,"page-identity");
  assert(id&&/^[a-z0-9_]{1,100}$/.test(id),route+": sem data-mnt-page-identity no <html>");
  assert(!seen.has(id),route+": mesma identidade de "+seen.get(id)+" ("+id+")");
  assert.equal(attr(tag,"route"),route,route+": data-mnt-route diferente do endereço");
  seen.set(id,route);
 }
 return seen.size;
}
const pages=[...PUBLISHED].map(route=>[route,fs.readFileSync(DYNAMIC[route]||rewrites.find(r=>r.source===route).destination.slice(1),"utf8")]);
const total=check(pages);
const [first,second]=pages,strip=h=>h.replace(/ data-mnt-page-identity="[^"]*"/,"");
assert.throws(()=>check([[first[0],strip(first[1])]]),/sem data-mnt-page-identity/);
assert.throws(()=>check([first,[second[0],first[1]]]),/mesma identidade/);
console.log("PASS identidade: "+total+" páginas do sitemap, todas com nome único.");
