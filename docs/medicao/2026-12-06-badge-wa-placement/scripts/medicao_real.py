#!/usr/bin/env python3
"""Mede de verdade (Chrome headless, scripts reais da página) o que cada link de WhatsApp e cada botão flutuante de formulário
empurra no dataLayer ao clique. Somente leitura (nada é enviado: rede externa bloqueada, navegação cancelada).
Uso: python3 -I medicao_real.py <repo> <moretegra|caminhos> <saida.json> [--site-root DIR]
O host do site é simulado por rota (www.moretegra.com.br ou www.caminhosdalapategra.com.br) servindo os arquivos locais;
o consentimento é concedido só no teste, pela própria API da página (MNTConsent.save(true,true))."""
import sys, os, re, json, base64, mimetypes
from playwright.sync_api import sync_playwright
repo=os.path.abspath(sys.argv[1]); site=sys.argv[2]; out=sys.argv[3]
HOST={"moretegra":"www.moretegra.com.br","caminhos":"www.caminhosdalapategra.com.br"}[site]
files=[]
for dp,dn,fn in os.walk(repo):
    if any(s in dp for s in ("/.git","/node_modules")): continue
    for f in sorted(fn):
        if f.endswith(".html"): files.append(os.path.join(dp,f))
files.sort()
rew={}
vj=os.path.join(repo,"vercel.json")
if os.path.exists(vj):
    for r in json.load(open(vj)).get("rewrites",[]):
        if "destination" in r and r["source"].startswith("/") and "(" not in r["source"] and ":" not in r["source"]:
            rew[r["destination"]]=r["source"]
def route_of(f):
    rel="/"+os.path.relpath(f,repo).replace(os.sep,"/")
    if rel in rew: return rew[rel]
    r=rel
    if r.startswith("/src-greenn/"): r=r[len("/src-greenn"):]
    return re.sub(r"index\.html$","",r)
route2file={}
for f in files: route2file.setdefault(route_of(f),f)
route2file.setdefault("/",None)
home=os.path.join(repo,"src-greenn/preview/index.html")
if os.path.exists(home): route2file["/"]=home
PNG=base64.b64decode("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==")
JS=r"""
async () => {
  try{ window.MNTConsent && window.MNTConsent.save(true,true); }catch(e){}
  await new Promise(r=>setTimeout(r,200));
  document.addEventListener('click', e => { if (e.target && e.target.closest && e.target.closest('a')) e.preventDefault(); }, false);
  const posFixed = el => { let n=el; while(n && n.nodeType===1){ const p=getComputedStyle(n).position; if(p==='fixed') return n; n=n.parentElement;} return null; };
  const chainOf = el => { const c=[]; let m=el; for(let i=0;i<4&&m&&m.nodeType===1;i++){ c.push(m.tagName.toLowerCase()+(m.id?'#'+m.id:'')+(m.classList.length?'.'+[...m.classList].join('.'):'')); m=m.parentElement;} return c.join(' < '); };
  const links=[...document.querySelectorAll('a[href^="https://wa.me/"],a[href^="https://api.whatsapp.com/"],a[href*="#formulario"],a[href="#contato"]')];
  const out=[];
  for (const a of links){
    const fx=posFixed(a); const href=a.getAttribute('href')||'';
    const isWa=/wa\.me|whatsapp/.test(href);
    if(!isWa && !fx) continue;                     // formulário só interessa se for flutuante
    const map=!!a.closest('.map-card,.mnt-map-card,.mt-map-card,.map-visual,.map-actions') || /map/i.test(a.className||'');
    const before=(window.dataLayer||[]).length;
    a.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,view:window}));
    await new Promise(r=>setTimeout(r,60));
    const ev=(window.dataLayer||[]).slice(before).filter(x=>x && x.event && !/^gtm\.|^gtag|consent/i.test(x.event))
      .map(x=>({event:x.event,intent_type:x.intent_type||null,contact_channel:x.contact_channel||null,placement:x.placement||null}));
    const cs=getComputedStyle(a), r=a.getBoundingClientRect();
    out.push({href:href.slice(0,70), kind:isWa?'whatsapp':'formulario', floating:!!fx, map, chain:chainOf(a),
      text:(a.textContent||'').trim().slice(0,30), has_img:!!a.querySelector('img'), has_svg:!!a.querySelector('svg'),
      bg:cs.backgroundColor, w:Math.round(r.width), h:Math.round(r.height), events:ev});
  }
  return out;
}
"""
res={}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
    ctx=b.new_context(viewport={"width":390,"height":844})
    def handler(r):
        u=r.request.url
        m=re.match(r"https://"+re.escape(HOST)+r"(/[^?#]*)",u)
        if m:
            path=m.group(1)
            f=route2file.get(path)
            if f is None and path.endswith("/") is False and (path+"/") in route2file: f=route2file[path+"/"]
            if f is None:
                f2=os.path.join(repo,path.lstrip("/"))
                if os.path.isfile(f2): f=f2
                elif os.path.isdir(f2) and os.path.isfile(os.path.join(f2,"index.html")): f=os.path.join(f2,"index.html")
            if f and os.path.isfile(f):
                ct=mimetypes.guess_type(f)[0] or "text/html"
                return r.fulfill(status=200,content_type=ct+("; charset=utf-8" if ct.startswith("text") or "javascript" in ct else ""),body=open(f,"rb").read())
            return r.fulfill(status=404,body=b"nf")
        if "whatsapp-removebg.webp" in u: return r.fulfill(status=200,content_type="image/png",body=PNG)
        return r.abort()
    ctx.route("**/*",handler)
    n=0
    for route,f in sorted(route2file.items()):
        if not f: continue
        rel=os.path.relpath(f,repo)
        try:
            pg=ctx.new_page(); pg.set_default_timeout(10000)
            pg.goto(f"https://{HOST}{route}",wait_until="load")
            pg.wait_for_timeout(1000)
            items=pg.evaluate(JS)
            pg.close()
            res[rel]={"route":route,"items":items}
        except Exception as e:
            res[rel]={"route":route,"erro":str(e)[:200]}
        n+=1
        if n%20==0: json.dump(res,open(out,"w"),ensure_ascii=False); print(n,len(route2file),flush=True)
    b.close()
json.dump(res,open(out,"w"),ensure_ascii=False)
print("FIM",len(res),flush=True)
