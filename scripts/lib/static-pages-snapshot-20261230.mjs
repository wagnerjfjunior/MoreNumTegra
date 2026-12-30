// CAPIITOLO e DSG Itaim: o conteúdo completo passa a vir no HTML (ordem do Wagner, 30/12/2026).
// Até então o servidor entregava uma casca e o navegador montava a página a partir de experiments/.
// Trava exata: qualquer byte alterado reprova. Mudança aprovada atualiza o SHA-256 na mesma PR.
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
const APPROVED=new Map([
 ["src-greenn/empreendimentos/capiitolo-piero-lissoni/index.html","10d404f59168e276c7f6231d8d4b2e1d394a3274c676de9b70034f0f82b6c4c4"],
 ["src-greenn/empreendimentos/dsg-itaim/index.html","7f9c427b8a0697a0f1b231c855d2a5637ad94b1fc52e482a9375c49146c414fc"]
]);
const MANAGER='/src-greenn/preview/consent-v3.js?v=20261125-final',RUNTIME='/src-greenn/preview/runtime-resf-phone-v1.js?v=20261126-g01';
export function isStaticPagePath(path){return APPROVED.has(path);}
export function assertStaticPageSnapshot(path,html){
 const check=value=>assert.equal(createHash("sha256").update(value).digest("hex"),APPROVED.get(path),path+": differs from approved static page");
 check(html);
 assert.equal(html.split(MANAGER).length,2,path+": V3 singleton");
 assert.equal(html.split(RUNTIME).length,2,path+": RESF runtime singleton");
 assert.ok(html.indexOf(MANAGER)<html.indexOf("</head>")&&html.indexOf(MANAGER)===html.indexOf("<script src=")+13,path+": consent manager must be the first external script, in HEAD");
 assert.ok(!/DOMParser|replaceChildren\(head|fetch\(source/.test(html),path+": page content must not be assembled in the browser");
 assert.throws(()=>check(html.replace(MANAGER,"")),/differs from approved static page/);
 assert.throws(()=>check(html+"<!-- unauthorized drift -->"),/differs from approved static page/);
}
