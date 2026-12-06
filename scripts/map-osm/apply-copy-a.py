import re,glob,html,urllib.parse,sys,json
DEFAULT='5511960779328'
rep=[];skip=[]
def esc(t): return html.escape(t,quote=False)
for path in sorted(glob.glob('src-greenn/empreendimentos/*/index.html')):
    if '/key-moema/' in path: continue
    s=open(path,encoding='utf-8').read()
    m=re.search(r'<div class="(mnt-)?map-actions">.*?</div>(?=</div>)',s,re.S)
    if not m:
        m=re.search(r'<div class="(mnt-)?map-actions">.*?</div>',s,re.S)
    if not m: continue
    blk=m.group(0); pre=m.group(1) or ''
    a=re.search(r'<a class="(?:mnt-)?map-whatsapp"[^>]*>|<a class="button yellow"[^>]*>',blk)
    href=re.search(r'href="([^"]*)"',a.group(0)).group(1) if a else ''
    num=DEFAULT; name=None
    w=re.search(r'wa\.me/(\d+)\?text=([^"]*)',href)
    if w:
        num=w.group(1); txt=urllib.parse.unquote(w.group(2)); n=re.search(r' do (.+?)\.?$',txt); name=n.group(1).strip() if n else None
    if not name:
        t=re.search(r'<strong>(.*?)</strong>',blk); 
        if t and '·' in t.group(1): name=html.unescape(t.group(1)).split('·')[0].strip()
    if not name:
        h=re.search(r'<h1[^>]*>(.*?)</h1>',s,re.S)
        name=None
    q=re.search(r'maps\.google\.com/maps\?[^"]*q=([^&"]+)',s)
    bairro=urllib.parse.unquote(q.group(1)).split(',')[0].strip() if q else None
    if not bairro:
        t=re.search(r'<strong>(.*?)</strong>',blk)
        if t and '·' in t.group(1): bairro=html.unescape(t.group(1)).split('·')[-1].strip()
    if not name or not bairro: skip.append((path,name,bairro)); continue
    msg=urllib.parse.quote(f'Olá! Vim pelo mapa da página do {name} e quero receber a localização exata.',safe='')
    wa=f'https://wa.me/{num}?text={msg}'
    nb=blk
    # strong
    nb=re.sub(r'<strong>.*?</strong>',f'<strong>{esc(name)} · {esc(bairro)}</strong>',nb,count=1,flags=re.S)
    small='<small>Quer saber exatamente onde fica? Toque no mapa ou use o botão e receba a localização pelo WhatsApp.</small>'
    if '<small>' in nb: nb=re.sub(r'<small>.*?</small>',small,nb,count=1,flags=re.S)
    else: nb=nb.replace('</strong>','</strong>'+small,1)
    # botão
    def fixa(mm):
        cls=re.search(r'class="([^"]*)"',mm.group(0)).group(1)
        return f'<a class="{cls}" href="{wa}" target="_blank" rel="noopener noreferrer" data-map-cta="receber-localizacao-exata">Receber localização exata</a>'
    nb=re.sub(r'<a class="(?:(?:mnt-)?map-whatsapp|button yellow)"[^>]*>.*?</a>',fixa,nb,count=1,flags=re.S)
    s2=s.replace(blk,nb,1)
    # hit
    def fixh(mm):
        cls=re.search(r'class="([^"]*)"',mm.group(0)).group(1)
        return f'<a class="{cls}" href="{wa}" target="_blank" rel="noopener noreferrer" aria-label="Receber a localização exata pelo WhatsApp">'
    s2,nh=re.subn(r'<a class="(?:mnt-)?map-hit"[^>]*>',fixh,s2,count=1)
    open(path,'w',encoding='utf-8').write(s2)
    rep.append((path.split('/')[2],name,bairro,num,nh))
for r in rep: print('OK ',r)
for k in skip: print('SKIP',k)
