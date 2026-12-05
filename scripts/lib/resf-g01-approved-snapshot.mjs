// Exact owner-approved G01 integrated release (#659, #660, #661).
// No moving main reference and no wildcard. A later edit requires an explicit
// per-route contract update; historical validators remain for all other routes.
import assert from 'node:assert/strict';
import {repairConsentMeasurementHtml} from './consent-measurement-repair.mjs';
import {execFileSync} from 'node:child_process';
import {BEM_MOEMA_MAP_DELTA} from './resf-g01-bem-moema-map-delta.mjs';
export const G01_RELEASE='da69974eb1a959401cad92406eff458a1e2649fd';
// Per-route exact deltas owner-approved after the G01 release. Each is a list of literal [from,to] pairs
// applied to the release snapshot; each anchor must occur exactly once and nothing else may differ.
const EXACT_DELTAS=new Map([
 ['src-greenn/empreendimentos/bem-moema/index.html',BEM_MOEMA_MAP_DELTA]
]);
function applyExactDelta(path,html){
 const pairs=EXACT_DELTAS.get(path);
 if(!pairs)return html;
 let out=html;
 for(const [from,to] of pairs){
  assert.equal(out.split(from).length,2,path+': exact delta anchor missing or duplicated');
  out=out.replace(from,()=>to);
 }
 return out;
}
const G01_PATHS=new Set([
 'src-greenn/preview/index.html',
 'src-greenn/empreendimentos/ampere-brooklin/index.html',
 'src-greenn/empreendimentos/aria-higienopolis/index.html',
 'src-greenn/empreendimentos/bem-moema/index.html',
 'src-greenn/empreendimentos/caminhos-da-lapa-elo-duo/index.html',
 'src-greenn/empreendimentos/mozae-higienopolis/index.html',
 'src-greenn/empreendimentos/ode-perdizes/index.html',
 'src-greenn/empreendimentos/tiel-vila-nova-conceicao/index.html',
 'src-greenn/empreendimentos/universo-tatuape-orbita/index.html',
 'src-greenn/empreendimentos/riio-by-piero-lissoni/index.html'
]);
export function isG01ApprovedPath(path){return G01_PATHS.has(path);}
export function assertG01ApprovedSnapshot(path,current){
 assert(isG01ApprovedPath(path),'Not an approved G01 path: '+path);
 const approved=execFileSync('git',['show',G01_RELEASE+':'+path],{encoding:'utf8'});
 const repair=/\/(?:aria-higienopolis|caminhos-da-lapa-elo-duo)\/index\.html$/.test(path);
 const expected=applyExactDelta(path,repair?repairConsentMeasurementHtml(approved,path):approved);
 const equal=value=>assert.equal(value,expected,path+': differs from exact approved G01 runtime snapshot and authorized measurement delta');
 if(repair)assert.throws(()=>equal(approved),/differs from exact approved G01/);
 equal(current);
 if(EXACT_DELTAS.has(path)){
  // Negative checks for the exact delta: the release without it, a tampered delta and a restored Google iframe are all rejected.
  assert.throws(()=>equal(approved),/differs from exact approved G01/);
  for(const [from,to] of EXACT_DELTAS.get(path)){
   assert.throws(()=>equal(current.replace(to,()=>to+'<!-- tampered -->')),/differs from exact approved G01/);
   assert.throws(()=>equal(current.replace(to,()=>from)),/differs from exact approved G01/);
  }
 }
 // Negative checks must reject both content drift and consent removal.
 assert.throws(()=>equal(current+'\n<!-- unauthorized drift -->'),/differs from exact approved G01/);
 const manager=/<script\b[^>]*src="\/src-greenn\/preview\/consent-v3\.js\?v=20261125-final"[^>]*><\/script>/g;
 assert.equal([...current.matchAll(manager)].length,1,path+': expected exactly one V3 manager');
 assert.throws(()=>equal(current.replace(manager,'')),/differs from exact approved G01/);
 return current;
}
