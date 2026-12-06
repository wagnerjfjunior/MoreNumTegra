#!/usr/bin/env python3
"""Fase 1 (somente leitura): abre cada página HTML num Chrome headless (servidor local, rede externa bloqueada)
e registra todo link de WhatsApp/formulário que esteja dentro de um elemento fixo (flutuante), com estilo calculado.
Uso: python3 -I flutuantes_render.py <repo> <saida.json> [fatia i/n]"""
import sys, os, re, json, threading, http.server, socketserver, functools, base64, time
from playwright.sync_api import sync_playwright
repo=os.path.abspath(sys.argv[1]); out=sys.argv[2]
files=[]
for dp,dn,fn in os.walk(repo):
    if any(s in dp for s in ("/.git","/node_modules")): continue
    for f in sorted(fn):
        if f.endswith(".html"): files.append(os.path.join(dp,f))
files.sort()
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
Handler=functools.partial(H,directory=repo)
class T(socketserver.ThreadingMixIn,http.server.HTTPServer): daemon_threads=True
srv=T(("127.0.0.1",0),Handler); port=srv.server_address[1]
threading.Thread(target=srv.serve_forever,daemon=True).start()
PNG=base64.b64decode("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==")
JS=r"""
() => {
  const vis = el => { const r=el.getBoundingClientRect(); const cs=getComputedStyle(el); return r.width>0 && r.height>0 && cs.visibility!=='hidden' && cs.display!=='none'; };
  const out=[];
  const links=[...document.querySelectorAll('a[href^="https://wa.me/"],a[href^="https://api.whatsapp.com/"],a[href*="#formulario"]')];
  for (const a of links){
    let fixed=null, n=a;
    while(n && n.nodeType===1){ const p=getComputedStyle(n).position; if(p==='fixed'||p==='sticky'){fixed=n;break;} n=n.parentElement; }
    if(!fixed) continue;
    const cs=getComputedStyle(a), r=a.getBoundingClientRect(), img=a.querySelector('img'), svg=a.querySelector('svg');
    const chain=[]; let m=a; for(let i=0;i<4&&m&&m.nodeType===1;i++){ chain.push(m.tagName.toLowerCase()+(m.id?'#'+m.id:'')+(m.classList.length?'.'+[...m.classList].join('.'):'')); m=m.parentElement; }
    out.push({
      href:(a.getAttribute('href')||'').slice(0,160), kind:(a.getAttribute('href')||'').includes('wa.me')||(a.getAttribute('href')||'').includes('whatsapp')?'whatsapp':'formulario',
      chain:chain.join(' < '), fixed:fixed.tagName.toLowerCase()+(fixed.id?'#'+fixed.id:'')+(fixed.classList.length?'.'+[...fixed.classList].join('.'):''),
      text:(a.textContent||'').trim().slice(0,40), aria:a.getAttribute('aria-label')||'',
      img:img?(img.getAttribute('src')||''):null, img_w:img?img.getAttribute('width'):null, svg:!!svg,
      bg:cs.backgroundColor, color:cs.color, w:Math.round(r.width), h:Math.round(r.height), radius:cs.borderRadius, visible:vis(a),
      form_intent:a.getAttribute('data-form-intent')||'', injected: !(window.__staticHtml||'').includes((a.className||'').toString().split(' ')[0]||'__x__')
    });
  }
  return out;
}
"""
res={}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
    for vp,(w,h) in (("mobile",(390,844)),("desktop",(1280,800))):
        ctx=b.new_context(viewport={"width":w,"height":h})
        def route(r):
            u=r.request.url
            if u.startswith(f"http://127.0.0.1:{port}"): return r.continue_()
            if "whatsapp-removebg.webp" in u: return r.fulfill(status=200,content_type="image/png",body=PNG)
            return r.abort()
        ctx.route("**/*",route)
        for i,f in enumerate(files):
            rel=os.path.relpath(f,repo)
            try:
                raw=open(f,encoding="utf-8",errors="replace").read()
                pg=ctx.new_page(); pg.set_default_timeout(8000)
                pg.goto(f"http://127.0.0.1:{port}/{rel}",wait_until="domcontentloaded")
                pg.wait_for_timeout(900)
                pg.evaluate("s=>{window.__staticHtml=s}",raw)
                items=pg.evaluate(JS)
                pg.close()
                res.setdefault(rel,{})[vp]=items
            except Exception as e:
                res.setdefault(rel,{})[vp]={"erro":str(e)[:200]}
            if i%20==0: json.dump(res,open(out,"w"),ensure_ascii=False); print(vp,i,len(files),flush=True)
        ctx.close()
    b.close()
json.dump(res,open(out,"w"),ensure_ascii=False)
print("FIM",len(res),flush=True)
