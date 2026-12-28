// Identidade de página na medição. Uma rota, um nome: o mesmo valor que measurement-editorial.js já calcula pelo endereço.
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const {rewrites}=JSON.parse(readFileSync("vercel.json","utf8"));
export const identityOf=route=>route.split("/").filter(Boolean).join("_").replace(/-/g,"_")||"moretegra_home";
// 28/12/2026: home, blog e simulador nasceram sem os atributos; Tatuapé e Sacomã copiaram o nome de Alto do Ipiranga.
const COPIED={"/regioes/tatuape/":"tatuape_region","/regioes/sacoma/":"sacoma_region"};
const PLAIN='<html lang="pt-BR">';
export function applyPageIdentityDelta(html,path){
 const route=rewrites.find(r=>r.destination==="/"+path)?.source;
 if(COPIED[route]){
  assert.equal(html.split('"alto_do_ipiranga_region"').length,2,path+": identidade copiada");
  return html.replace('"alto_do_ipiranga_region"','"'+COPIED[route]+'"');
 }
 if(!(route==="/"||route==="/complexo-lapa-pirituba/"||/^\/blog\/([a-z0-9-]+\/){0,2}$/.test(route||""))||!PUBLISHED.has(route)||!html.includes(PLAIN))return html;
 return html.replace(PLAIN,`<html lang="pt-BR" data-mnt-page-identity="${identityOf(route)}" data-mnt-product-identity="moretegra_portfolio" data-mnt-route="${route}">`);
}
export const PUBLISHED=new Set([...readFileSync("sitemap.xml","utf8").matchAll(/<loc>https:\/\/www\.moretegra\.com\.br([^<]*)<\/loc>/g)].map(m=>m[1]));
