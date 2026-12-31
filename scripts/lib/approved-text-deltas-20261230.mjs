// Textos aprovados pelo Wagner a partir de 30/12/2026, por página: [texto antigo, texto novo, quantidade].
// Substituições exatas, lidas de approved-text-deltas-20261230.json na ordem do arquivo.
// Qualquer outro byte continua governado por consent-v3-migration.mjs e resf-g01-approved-snapshot.mjs.
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const deltas=new Map(Object.entries(JSON.parse(readFileSync(new URL("./approved-text-deltas-20261230.json",import.meta.url),"utf8"))));
export function applyApprovedTextDeltas(html,path){
 for(const [oldValue,newValue,count] of deltas.get(path)||[]){
  assert.equal(html.split(oldValue).length-1,count,path+": exact approved baseline for: "+oldValue.slice(0,80));
  html=html.split(oldValue).join(newValue);
 }
 return html;
}
// Mesmo mapa, sem contagem: para comparar só um trecho (ex.: perguntas do FAQ) com a versão anterior.
export function mapApprovedText(text,path){
 for(const [oldValue,newValue] of deltas.get(path)||[])text=text.split(oldValue).join(newValue);
 return text;
}
export function hasApprovedTextDeltas(path){return deltas.has(path);}
