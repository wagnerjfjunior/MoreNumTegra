// CAPIITOLO e DSG Itaim: o conteúdo completo passa a vir no HTML (ordem do Wagner, 30/12/2026).
// Até então o servidor entregava uma casca e o navegador montava a página a partir de experiments/.
// Trava exata: qualquer byte alterado reprova. Mudança aprovada atualiza o SHA-256 na mesma PR.
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
const APPROVED=new Map([
 ["src-greenn/empreendimentos/capiitolo-piero-lissoni/index.html","e864b011175ad162ebd505e08d6aee158484903fb4be1542fcb282799ef8a45a"],
 ["src-greenn/empreendimentos/dsg-itaim/index.html","061ecab40146be0159259f3e2d87fa25a5979c21b7792f8f22dab5c55035c576"]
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
