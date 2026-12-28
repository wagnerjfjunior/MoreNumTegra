// Toda página do sitemap, atual ou futura, precisa medir Web Vitals pelo núcleo do RESF.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
const SHA='3f5d751ef93141fa489c494c7d9fb2f4e116d531176b13561695f2591c404290'; // RESF v1/core/web-vitals, versão 1
const core=fs.readFileSync('src-greenn/preview/resf-web-vitals.js');
assert.equal(createHash('sha256').update(core).digest('hex'),SHA,'resf-web-vitals.js difere do núcleo do RESF: altere lá, não aqui');
const consent=fs.readFileSync('src-greenn/preview/consent-v3.js','utf8');
assert.equal(consent.split('/src-greenn/preview/resf-web-vitals.js?v=1').length-1,1,'consentimento carrega o módulo uma vez');
assert(consent.includes('setAttribute("data-resf-site","mnt")'),'sigla do site');
assert(consent.includes('if(p&&p.analytics)loadWV();'),'só depois do aceite de análise');
const vercel=JSON.parse(fs.readFileSync('vercel.json','utf8'));
const routes=[...fs.readFileSync('sitemap.xml','utf8').matchAll(/<loc>https:\/\/www\.moretegra\.com\.br([^<]*)<\/loc>/g)].map(m=>m[1]);
assert(routes.length>0,'sitemap vazio');
for(const route of routes){
 const rule=vercel.rewrites.find(x=>x.source===route);
 assert(rule,route+' sem rota');
 const html=fs.readFileSync(rule.destination.slice(1),'utf8');
 assert(html.includes('/src-greenn/preview/consent-v3.js'),route+' sem consentimento: não mede');
 assert(!html.includes('resf-web-vitals.js'),route+' carrega o módulo direto: mediria em dobro');
}
console.log('PASS Web Vitals: '+routes.length+' páginas do sitemap.');
