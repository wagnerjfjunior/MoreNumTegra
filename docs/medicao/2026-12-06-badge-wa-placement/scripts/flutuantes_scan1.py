#!/usr/bin/env python3
"""Fase 1 (somente leitura): quais estruturas de link/botão flutuante existem, e como cada uma desenha o ícone do WhatsApp.
Uso: python3 -I flutuantes_scan1.py <repo> """
import sys, os, re, collections, hashlib
from bs4 import BeautifulSoup
root=sys.argv[1]
combo=collections.Counter(); ex={}
for dp,dn,fn in os.walk(root):
    if any(s in dp for s in ("/.git","/node_modules")): continue
    for f in fn:
        if not f.endswith(".html"): continue
        p=os.path.join(dp,f)
        try: soup=BeautifulSoup(open(p,encoding="utf-8",errors="replace").read(),"html.parser")
        except Exception as e: continue
        for a in soup.find_all("a",href=re.compile(r"^https://wa\.me/|^https://api\.whatsapp\.com/")):
            chain=[]
            n=a
            for _ in range(4):
                if n is None or not getattr(n,"name",None): break
                c=".".join(n.get("class",[])) if n.get("class") else ""
                i=("#"+n["id"]) if n.get("id") else ""
                chain.append(f"{n.name}{i}{('.'+c) if c else ''}")
                n=n.parent
            s=" < ".join(chain)
            if not re.search(r"float|quick|floating|dock|fixed|fab",s,re.I): continue
            inner="img:"+os.path.basename(a.find("img").get("src","")) if a.find("img") else ("svg" if a.find("svg") else ("text:"+a.get_text(strip=True)[:25] if a.get_text(strip=True) else "vazio"))
            key=(s[:160],inner)
            combo[key]+=1; ex.setdefault(key,p.replace(root+"/",""))
for (s,inner),n in combo.most_common():
    print(f"{n:3d}  {inner:34s} {s}\n       ex: {ex[(s,inner)]}")
