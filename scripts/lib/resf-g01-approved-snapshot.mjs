// Exact owner-approved G01 integrated release (#659, #660, #661).
import {applyPageIdentityDelta} from './page-identity.mjs';
import {applyWaGateDelta} from "./wa-gate-delta-20261220.mjs";
// No moving main reference and no wildcard. A later edit requires an explicit
// per-route contract update; historical validators remain for all other routes.
import assert from 'node:assert/strict';
import {applyApprovedTextDeltas,hasApprovedTextDeltas} from "./approved-text-deltas-20261230.mjs";
import {applyOdeUnidade22,hasOdeUnidade22} from './ode-unidade-22-delta-20261230.mjs';
import {applyOrbitaLiveloPausa,hasOrbitaLiveloPausa} from './orbita-livelo-pausa-delta-20261230.mjs';
import {applyHomeMobileDelta,hasHomeMobileDelta} from './home-mobile-delta-20261230.mjs';
import {repairConsentMeasurementHtml} from './consent-measurement-repair.mjs';
import {execFileSync} from 'node:child_process';
import {applyFormPrivacyNoticeDelta,hasFormPrivacyNoticeDelta} from './form-privacy-notice-delta-20261220.mjs';
import {applyWaBadgeDelta} from './wa-badge-delta-20261206.mjs';
export const G01_RELEASE='da69974eb1a959401cad92406eff458a1e2649fd';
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
 let expected=applyWaBadgeDelta(repair?repairConsentMeasurementHtml(approved,path):approved,path);
 if(path==='src-greenn/preview/index.html'){
  // #703. Only the fallback and script cache key may differ from G01.
  for(const [from,to] of [
   ['Ative o som pelo player quando desejar.</p>','Ative o som no player.<br><a href="https://www.youtube.com/watch?v=SCCM3vzNlyk" target="_blank" rel="noopener noreferrer">Abrir vídeo no YouTube (nova aba)</a></p>'],
   ['moretegra.js?v=20261126-poster-stable','moretegra.js?v=20261213-video']
  ]){
   assert.equal(expected.split(from).length,2,'unique home video change');
   expected=expected.replace(from,to);
  }
 }
 const beforePrivacyNote=expected;
 expected=applyWaGateDelta(applyFormPrivacyNoticeDelta(expected,path),path);
 expected=applyPageIdentityDelta(expected,path);
 const beforeHomeMobile=expected;
 expected=applyHomeMobileDelta(expected,path);
 const beforeLivelo=expected;
 expected=applyOrbitaLiveloPausa(expected,path);
 const beforeOde=expected;
 expected=applyOdeUnidade22(expected,path);
 const beforeTexts=expected;
 expected=applyApprovedTextDeltas(expected,path);
 const equal=value=>assert.equal(value,expected,path+': differs from exact approved G01 runtime snapshot and authorized measurement delta');
 if(repair)assert.throws(()=>equal(approved),/differs from exact approved G01/);
 equal(current);
 if(hasApprovedTextDeltas(path))assert.throws(()=>equal(beforeTexts),/differs from exact approved G01/);
 if(hasOdeUnidade22(path))assert.throws(()=>equal(beforeOde),/differs from exact approved G01/);
 if(hasOrbitaLiveloPausa(path))assert.throws(()=>equal(beforeLivelo),/differs from exact approved G01/);
 if(hasHomeMobileDelta(path))assert.throws(()=>equal(beforeHomeMobile),/differs from exact approved G01/);
 if(hasFormPrivacyNoticeDelta(path))assert.throws(()=>equal(beforePrivacyNote),/differs from exact approved G01/);
 // Negative checks must reject both content drift and consent removal.
 assert.throws(()=>equal(current+'\n<!-- unauthorized drift -->'),/differs from exact approved G01/);
 const manager=/<script\b[^>]*src="\/src-greenn\/preview\/consent-v3\.js\?v=20261125-final"[^>]*><\/script>/g;
 assert.equal([...current.matchAll(manager)].length,1,path+': expected exactly one V3 manager');
 assert.throws(()=>equal(current.replace(manager,'')),/differs from exact approved G01/);
 // Os validadores históricos comparam com a base anterior aos textos aprovados; os bytes atuais já foram conferidos acima.
 return hasApprovedTextDeltas(path)?beforeTexts:current;
}
