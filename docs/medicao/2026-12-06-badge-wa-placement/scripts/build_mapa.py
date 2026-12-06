#!/usr/bin/env python3
"""Monta os CSVs do mapeamento a partir das medições reais. Uso: build_mapa.py <fase: antes|depois> <saida_dir>"""
import sys, os, re, json, csv, collections
fase=sys.argv[1]; outdir=sys.argv[2]; os.makedirs(outdir,exist_ok=True)
S="/home/claude/scripts"
REPOS=[("MoreNumTegra","/home/claude/morenumtegra",f"{S}/real_moretegra_{fase}.json","https://www.moretegra.com.br"),
       ("CaminhosdaLapaTegra","/home/claude/caminhosdalapategra",f"{S}/real_caminhos_{fase}.json","https://www.caminhosdalapategra.com.br")]
def tipo_pagina(rel):
    r=rel.replace("src-greenn/","")
    for k,v in (("empreendimentos/","empreendimento"),("blog/","blog"),("regioes/","regiões SP"),("rio-de-janeiro/regioes","regiões RJ"),("rio-de-janeiro/","Rio (hub)"),
                ("investimentos/","investimentos"),("complexo-lapa-pirituba","complexo Lapa-Pirituba"),("preview/","home"),("experiments/","experimento"),
                ("prototypes/","protótipo"),("docs/","documento"),("thank-you/","obrigado"),("blocks/","bloco/fragmento")):
        if r.startswith(v if False else k): return v
    return "caminhos" if "caminhosdalapa" in rel else "outro"
def sig(ev): return " + ".join(f"{e['event']}:{e['intent_type'] or '-'}/{e['placement']}" for e in ev) or "NENHUM EVENTO"
def placements(ev): return [e["placement"] for e in ev]
links=[]; pages=[]
for repo,root,jf,base in REPOS:
    if not os.path.exists(jf): continue
    sm=set(re.findall(r"<loc>"+re.escape(base)+r"([^<]*)</loc>",open(f"{root}/sitemap.xml").read()))
    d=json.load(open(jf))
    for rel,v in sorted(d.items()):
        route=v.get("route",""); insm=route in sm
        tp="caminhos" if repo.startswith("Caminhos") else tipo_pagina(rel)
        items=v.get("items",[])
        fl_wa=[i for i in items if i["floating"] and i["kind"]=="whatsapp"]
        fl_fm=[i for i in items if i["floating"] and i["kind"]=="formulario"]
        mp=[i for i in items if i["map"] and i["kind"]=="whatsapp" and not i["floating"]]
        for i in items:
            grp="MAPA" if (i["map"] and not i["floating"]) else ("FLUTUANTE" if i["floating"] else "conteúdo")
            if grp=="conteúdo" and i["kind"]!="whatsapp": continue
            pl=placements(i["events"])
            if grp=="FLUTUANTE": esperado="floating"
            elif grp=="MAPA": esperado="map"
            else: esperado="(inalterado)"
            icon=""
            cta_lead="lead" in i["chain"].split(" < ")[0]
            if grp=="FLUTUANTE" and i["kind"]=="whatsapp" and not cta_lead:
                ok_icon=i["has_img"] and i["bg"]=="rgb(37, 211, 102)" and i["w"]==54 and i["h"]==54
                icon="OK (verde 54x54 + imagem)" if ok_icon else f"ERRADO ({'imagem' if i['has_img'] else 'sem ícone, texto \"'+i['text']+'\"'}; fundo {i['bg']}; {i['w']}x{i['h']})"
            if grp=="conteúdo": st="fora do escopo"+(" (sem evento)" if not i["events"] else "")
            else:
                probs=[]
                if not i["events"]: probs.append("sem evento")
                elif esperado not in pl: probs.append(f"placement {pl[0]} -> {esperado}")
                if len(i["events"])>1: probs.append("evento duplicado")
                if icon.startswith("ERRADO"): probs.append("ícone")
                if repo.startswith("Caminhos") and grp=="FLUTUANTE" and i["kind"]=="formulario": probs=["sem evento (fora do escopo: Caminhos não tem GTM)"] if not i["events"] else probs
                st="OK" if not probs else "CORRIGIR: "+"; ".join(probs)
            links.append(dict(repo=repo,arquivo=rel,rota=route,no_sitemap="sim" if insm else "não",tipo_pagina=tp,grupo=grp,tipo=("WhatsApp" if i["kind"]=="whatsapp" else "formulário"),
                familia=re.sub(r"\s<\sbody.*","",i["chain"]),texto=i["text"],icone=icon,fundo=i["bg"],tamanho=f"{i['w']}x{i['h']}",evento_atual=sig(i["events"]),placement_esperado=esperado,situacao=st))
        def fam(L): return "; ".join(sorted({re.sub(r"\s<\sbody.*","",x["chain"]).split(" < ")[0] for x in L})) or "—"
        def iconst(L):
            if not L: return "sem badge de WhatsApp"
            bad=[x for x in L if "lead" not in x["chain"].split(" < ")[0] and not (x["has_img"] and x["bg"]=="rgb(37, 211, 102)" and x["w"]==54 and x["h"]==54)]
            return "OK" if not bad else "ERRADO: "+("sem ícone (texto)" if any(not x["has_img"] for x in bad) else "visual diferente")
        pages.append(dict(repo=repo,arquivo=rel,rota=route,no_sitemap="sim" if insm else "não",tipo_pagina=tp,
            wa_flutuante=fam(fl_wa),icone_wa_flutuante=iconst(fl_wa),form_flutuante=fam(fl_fm),links_mapa=len(mp),
            pendencias=sum(1 for l in links if l["arquivo"]==rel and l["repo"]==repo and l["situacao"].startswith("CORRIGIR"))))
def wr(name,rows):
    p=os.path.join(outdir,name)
    with open(p,"w",newline="",encoding="utf-8-sig") as f:
        w=csv.DictWriter(f,fieldnames=list(rows[0].keys()),delimiter=";"); w.writeheader(); w.writerows(rows)
    return p
a=wr(f"mapa-links-flutuantes-e-mapa-{fase}.csv",links); b=wr(f"mapa-paginas-{fase}.csv",pages)
c=collections.Counter((l["repo"],l["grupo"],l["situacao"].split(":")[0] if l["situacao"].startswith("CORRIGIR") else l["situacao"]) for l in links)
print(a,len(links)); print(b,len(pages))
for k,v in sorted(c.items()): print(k,v)
pend=[l for l in links if l["situacao"].startswith("CORRIGIR")]
print("links a corrigir:",len(pend)," em páginas:",len({(l['repo'],l['arquivo']) for l in pend}))
cc=collections.Counter(re.sub(r"^CORRIGIR: ","",l["situacao"]) for l in pend); print(cc.most_common(12))
