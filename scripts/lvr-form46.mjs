// Run from repo root. Runs both production clients inside a local VM with a synthetic DOM and fetch.
import {readFileSync,writeFileSync,mkdtempSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {pathToFileURL} from "node:url";
import vm from "node:vm";
import assert from "node:assert/strict";
import {randomUUID} from "node:crypto";
const read=name=>readFileSync("src-greenn/preview/"+name,"utf8");
const scenarios={
  "Todos os campos (sintético)":"gclid=qa_g&gbraid=qa_gb&wbraid=qa_w&fbclid=qa_f&ttclid=qa_t&msclkid=qa_ms&li_fat_id=qa_li",
  "Google Ads":"gclid=qa_g",
  "Meta Ads":"fbclid=qa_f",
  "Direto":""
};
const permissions={"Tudo":[true,true],"Só análise":[true,false],"Só marketing":[false,true],"Recusado":[false,false]};
const runtimes=["runtime-resf-phone-v1.js","runtime.js"];
const channels=["Página","WhatsApp"];
const results=[];
class Field {
  constructor(value=""){this.value=value;this.validity={valid:true};this.listeners={};}
  addEventListener(k,fn){this.listeners[k]=fn}
  setAttribute(){} removeAttribute(){} focus(){}
}
for(const file of runtimes) {
  const source=read(file);
  for(const [label,ids] of Object.entries(scenarios))
  for(const [choice,[analytics,marketing]] of Object.entries(permissions))
  for(const channel of channels){
    const modal=channel==="WhatsApp", iso=file===runtimes[0], all=label.startsWith("Todos");
    const fields={"#mt-phone-country":new Field(iso?"BR":"+55"),"#mt-lead-phone":new Field("11987654321"),
      "#mt-company-website":new Field(),"[data-moretegra-form-submit]":new Field(),"[data-submit-label]":new Field(),
      "#mt-lead-error":new Field(),"#mt-lead-status":new Field(),'input[name="form_id"]':new Field("46"),
      '[data-wag="reason"]:checked':modal?new Field("visita"):null};
    const form=new Field();
    form.dataset={formId:"46",resfRegion:"SP",projectName:"Ária Higienópolis",unitId:"2102"};
    form.elements={nome:new Field("Teste Local"),email:new Field("qa@example.invalid"),telefone_display:fields["#mt-lead-phone"],
      "texto-livre":new Field(modal?"Agendar visita":"Condições e disponibilidade")};
    form.querySelector=k=>fields[k]||null;
    const origin="https://www.moretegra.com.br",meta=ids.includes("fbclid");
    const search=ids?"?utm_source="+(label==="Meta Ads"?"meta":"google")+"&utm_medium=cpc&utm_campaign=qa&utm_id=a1&utm_term=teste&utm_content=demo&traffic_channel=paid&"+ids:"";
    const store=new Map(),calls=[],redirects=[];
    const document={readyState:"loading",referrer:ids?"https://example.org/qa":"",documentElement:{dataset:{}},addEventListener(){},
      cookie:"_ga=GA1.1.123.456; _ga_57M2XR0CY2=GS2.1.s123$o4$g1"+(meta?"; _fbc=fb.1.1700000000000.qa_f; _fbp=fb.1.1700000000000.123":"")+(all?"; _ttp=qa_t":"")};
    const window={location:{origin,hostname:"www.moretegra.com.br",pathname:"/empreendimentos/aria-higienopolis/",search,assign:x=>redirects.push(x)},
      sessionStorage:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)},
      crypto:{randomUUID},setTimeout:()=>1,clearTimeout(){},MNTConsent:{allowed:k=>({analytics,marketing})[k]===true,get:()=>({version:3,analytics:analytics,marketing:marketing,originNotice:1,savedAt:Date.now(),expiresAt:Date.now()+86400000})}};
    const fetch=async(url,{body,method})=>{
      assert.equal(method,"POST");assert.equal(url,"https://back.gdigital.com.br/form/register");
      const p=Object.fromEntries(body); calls.push(p);
      return {ok:true,status:200,json:async()=>({lead:{id:1,register_form:46,status:"active",origin:"Cadastro formulario",name:p.nome,email:p.email,phone:p.telefone}})};
    };
    const context={window,document,fetch,HTMLFormElement:Field,HTMLSelectElement:Field,Element:Field,URL,URLSearchParams,FormData,AbortController};
    vm.runInNewContext(source,context);
    window.MNTLeadForm.bind(form,{isModal:modal});
    await form.listeners.submit({preventDefault(){}});
    assert.equal(calls.length,1);assert.deepEqual(redirects,["/obrigado/"]);
    const p=calls[0];
    for(const k of ["tenant_id","form_id","nome","email","telefone"]) delete p[k];
    document.readyState="complete";document.querySelector=()=>({dataset:{},querySelector:()=>null});
    window.dataLayer=[];window.location.pathname="/obrigado/";
    vm.runInNewContext(read("thank-you-measurement.js"),context);
    assert.equal(window.dataLayer.length,analytics?1:0);
    if(analytics)assert.equal(p.event_id,window.dataLayer[0].mnt_event_id);
    else assert(!p.event_id&&!p.utm_source&&!p.ga_client_id);
    if(!marketing)assert(!p.gclid&&!p.fbclid&&!p.fbc&&!p.fbp&&!p.ttp);
    if(all&&analytics&&marketing)assert.equal(Object.keys(p).length,33);
    results.push({file,label,choice,channel,p});
  }
}
const options=items=>items.map(item=>'<option>'+item+'</option>').join("");
const html=`<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none';script-src 'unsafe-inline';style-src 'unsafe-inline';form-action 'none';base-uri 'none'">
<title>MoreTegra · Formulário 46</title>
<style>*{box-sizing:border-box}body{margin:0 auto;padding:5vh 5vw;max-width:1050px;background:#f5f7f5;color:#14342f;font:16px/1.5 system-ui}
small{font-weight:700;color:#08735c;letter-spacing:1px}h1{font-size:clamp(24px,4vw,38px);margin:8px 0}p{max-width:72ch}
section{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px;margin:28px 0}
label{font-size:14px;font-weight:600}select{display:block;width:100%;font:14px system-ui;padding:10px 6px;background:white;border:1px solid #a5bdb3;border-radius:6px;margin-top:6px}
table{background:white;text-align:left;border-collapse:collapse;width:100%;table-layout:fixed}th,td{padding:9px 12px;border-bottom:1px solid #e2eae4;overflow-wrap:anywhere}th{background:#123a33;color:white}td{font:14px/1.5 monospace}td:first-child,th:first-child{width:36%}tr.off{color:#687972;background:#edf1ef}h2{font-size:19px}</style>
<small>MORETEGRA &nbsp; / &nbsp; TESTE LOCAL</small><h1>O que o formulário 46 envia?</h1>
<p>Compare os dados de teste capturados antes da resposta simulada da Greenn. Nenhum cadastro real foi enviado. A opção com todos os campos combina identificadores de várias plataformas para testar o limite de cobertura.</p>
<section><label>Origem<select>${options(Object.keys(scenarios))}</select></label><label>Consentimento<select>${options(Object.keys(permissions))}</select></label>
<label>Formulário<select>${options(channels)}</select></label><label>Arquivo<select>${options(runtimes)}</select></label></section>
<h2 aria-live="polite"></h2><table><thead><tr><th>Campo</th><th>Valor simulado</th></tr></thead><tbody></tbody></table>
<p>Os cinco campos básicos de identificação e contato foram excluídos da tabela. O ensaio do WhatsApp cobre o envio do modal. Não abre o aplicativo.</p>
<script>const rows=${JSON.stringify(results).replaceAll("<","\\u003c")};
const selects=[...document.querySelectorAll("select")];
function render(){const [a,b,c,d]=selects.map(s=>s.value);const {p}=rows.find(r=>r.label===a&&r.choice===b&&r.channel===c&&r.file===d);
document.querySelector("h2").textContent=Object.keys(p).length+" de 33 campos presentes · "+(p.event_id?"ID confirmado na simulação de conversão":"Sem evento de análise");
const body=document.querySelector("tbody");body.replaceChildren();
for(const k of Object.keys(rows[0].p)){const row=body.insertRow();row.insertCell().textContent=k;row.insertCell().textContent=p[k]??"Omitido";if(!p[k])row.className="off"}}
selects.forEach(s=>s.onchange=render);render()</script></html>`;
const output=join(mkdtempSync(join(tmpdir(),"greenn46-")),"Form46-LVR.html");
writeFileSync(output,html);
console.log("PASS",results.length,"simulações sem rede",pathToFileURL(output).href);
