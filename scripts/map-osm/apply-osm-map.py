#!/usr/bin/env python3
"""Troca o iframe do Google Maps pelo cartão de mapa OSM estático (imagem na Green) em 24 páginas.
Idempotente: pula página que já tem a imagem. Pino fixo no centro da imagem (mapa centrado no bairro).
Uso (na raiz do repositório): python3 -I scripts/map-osm/apply-osm-map.py [--dry-run]
"""
import re, sys, html
GREEN = 'https://s3-gdigital.s3.amazonaws.com/gdigital/313/'
# slug da página: (bairro, cidade, arquivo na Green)
PAGES = {
    'ampere-brooklin': ('Brooklin', 'São Paulo', 'mapa-localizacao-ampere-brooklin-sao-paulo-tegra-openstreetmap-1600x900.webp'),
    'bem-moema-studios-offices': ('Moema', 'São Paulo', 'mapa-localizacao-bem-moema-studios-offices-sao-paulo-tegra-openstreetmap-1600x900.webp'),
    'bem-moema': ('Moema', 'São Paulo', 'mapa-localizacao-bem-moema-sao-paulo-tegra-openstreetmap-1600x900.webp'),
    'bueno-brandao-257': ('Vila Nova Conceição', 'São Paulo', 'mapa-localizacao-bueno-brandao-257-vila-nova-conceicao-sao-paulo-tegra-openstreetmap-1600x900.webp'),
    'chateau-jardin': ('Cidade Jardim', 'São Paulo', 'mapa-localizacao-chateau-jardin-cidade-jardim-sao-paulo-tegra-openstreetmap-1600x900.webp'),
    'claris-casa-e-clube': ('Parque das Rosas', 'Rio de Janeiro', 'mapa-localizacao-claris-casa-e-clube-parque-das-rosas-rio-de-janeiro-tegra-openstreetmap-1600x900.webp'),
    'claris-rosas': ('Parque das Rosas', 'Rio de Janeiro', 'mapa-localizacao-claris-rosas-parque-das-rosas-rio-de-janeiro-tegra-openstreetmap-1600x900.webp'),
    'gaea-home-resort': ('Barra da Tijuca', 'Rio de Janeiro', 'mapa-localizacao-gaea-home-resort-barra-da-tijuca-rio-de-janeiro-tegra-openstreetmap-1600x900.webp'),
    'garden-design': ('Lapa', 'São Paulo', 'mapa-localizacao-garden-design-lapa-sao-paulo-tegra-openstreetmap-1600x900.webp'),
    'gran-thai-leisure-residence': ('Península', 'Rio de Janeiro', 'mapa-localizacao-gran-thai-leisure-residence-peninsula-rio-de-janeiro-tegra-openstreetmap-1600x900.webp'),
    'jerivas-caminhos-da-lapa': ('Lapa', 'São Paulo', 'mapa-localizacao-jerivas-caminhos-da-lapa-sao-paulo-tegra-openstreetmap-1600x900.webp'),
    'kronos-by-tegra': ('Barra da Tijuca', 'Rio de Janeiro', 'mapa-localizacao-kronos-by-tegra-barra-da-tijuca-rio-de-janeiro-tegra-openstreetmap-1600x900.webp'),
    'ledge-brooklin': ('Brooklin', 'São Paulo', 'mapa-localizacao-ledge-brooklin-sao-paulo-tegra-openstreetmap-1600x900.webp'),
    'mozae-higienopolis': ('Higienópolis', 'São Paulo', 'mapa-localizacao-mozae-higienopolis-sao-paulo-tegra-openstreetmap-1600x900.webp'),
    'nova-vivere': ('Lapa', 'São Paulo', 'mapa-localizacao-nova-vivere-lapa-sao-paulo-tegra-openstreetmap-1600x900.webp'),
    'ode-perdizes': ('Perdizes', 'São Paulo', 'mapa-localizacao-ode-perdizes-sao-paulo-tegra-openstreetmap-1600x900.webp'),
    'reserva-caminhos-da-lapa': ('Lapa', 'São Paulo', 'mapa-localizacao-reserva-caminhos-da-lapa-sao-paulo-tegra-openstreetmap-1600x900.webp'),
    'singular-private-residence': ('Península', 'Rio de Janeiro', 'mapa-localizacao-singular-private-residence-peninsula-rio-de-janeiro-tegra-openstreetmap-1600x900.webp'),
    'soma-perdizes': ('Perdizes', 'São Paulo', 'mapa-localizacao-soma-perdizes-sao-paulo-tegra-openstreetmap-1600x900.webp'),
    'teg-sacoma': ('Sacomã', 'São Paulo', 'mapa-localizacao-teg-sacoma-sao-paulo-tegra-openstreetmap-1600x900.webp'),
    'tiel-vila-nova-conceicao': ('Vila Nova Conceição', 'São Paulo', 'mapa-localizacao-tiel-vila-nova-conceicao-sao-paulo-tegra-openstreetmap-1600x900.webp'),
    'universo-tatuape-orbita': ('Tatuapé', 'São Paulo', 'mapa-localizacao-universo-tatuape-orbita-sao-paulo-tegra-openstreetmap-1600x900.webp'),
    'ypy-alto-do-ipiranga': ('Alto do Ipiranga', 'São Paulo', 'mapa-localizacao-ypy-alto-do-ipiranga-sao-paulo-tegra-openstreetmap-1600x900.webp'),
    'zahle-jardins': ('Jardins', 'São Paulo', 'mapa-localizacao-zahle-jardins-sao-paulo-tegra-openstreetmap-1600x900.webp')
}
UF = {'São Paulo': 'SP', 'Rio de Janeiro': 'RJ'}
SVG = ('<svg class="{p}-pin-icon" viewBox="0 0 24 32" width="32" height="43" aria-hidden="true" focusable="false">'
       '<path d="M12 .75C5.7.75.75 5.7.75 11.8c0 8.2 11.25 19.45 11.25 19.45S23.25 20 23.25 11.8C23.25 5.7 18.3.75 12 .75z" fill="#d7263d" stroke="#8f1424" stroke-width="1.2"/>'
       '<circle cx="12" cy="11.8" r="4.3" fill="#8f1424"/></svg>')
CSS = ('.{p}-img{{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 50%;pointer-events:none}}'
       '.{p}-pin{{position:absolute;left:50%;top:50%;transform:translate(-50%,-100%);z-index:1;display:grid;justify-items:center;gap:4px;text-align:center;pointer-events:none}}'
       '.{p}-pin-label{{display:grid;justify-items:center;background:#fff;color:#111;border:1px solid #171713;border-radius:14px;padding:6px 14px}}'
       '.{p}-pin-label b{{font-size:16px;font-weight:600}}.{p}-pin-label small{{font-size:12px;color:#5f5b54}}'
       '.{p}-pin-icon{{display:block}}'
       '.{p}-credit{{position:absolute;right:0;bottom:0;z-index:3;background:rgba(255,255,255,.88);color:#111;font-size:9px;line-height:1.3;padding:2px 6px;text-decoration:none;border-top-left-radius:6px}}')
CREDIT = '<a class="{p}-credit" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">© Contribuidores do OpenStreetMap</a>'
# Rio: validate-resf-conversion-guard (R1, Wagner 2026-11-10) só admite links para moretegra.com.br e wa.me do RJ.
# Por isso o crédito do OSM nas páginas do Rio é texto, sem link, e não captura o clique do mapa.
CREDIT_RIO = '<span class="{p}-credit">© Contribuidores do OpenStreetMap</span>'
CSS_RIO_EXTRA = '.{p}-credit{{pointer-events:none}}'

def apply(slug, bairro, cidade, arq, dry):
    path = 'src-greenn/empreendimentos/%s/index.html' % slug
    s = open(path, encoding='utf-8').read()
    p = 'mnt-map' if 'class="mnt-map-card"' in s else 'map'
    if '%s-img' % p in s: return 'JA-FEITO'
    ifr = re.findall(r'<iframe[^>]*maps\.google\.com[^>]*></iframe>', s)
    hit = re.findall(r'<a class="%s-hit"[^>]*></a>' % p, s)
    rule = re.findall(r'\.%s-hit\{[^}]*\}' % p, s)
    ext = None  # CSS externo (resf-rio.css, jerivas.css) quando a página não traz o CSS do mapa inline
    if not rule:
        for href in re.findall(r'<link rel="stylesheet" href="(/src-greenn/[^"]+\.css)"', s):
            cs = open(href.lstrip('/'), encoding='utf-8').read()
            r2 = re.findall(r'\.%s-hit\{[^}]*\}' % p, cs)
            if len(r2) == 1: ext = (href.lstrip('/'), cs, r2[0]); break
    if len(ifr) != 1 or len(hit) != 1 or (len(rule) != 1 and not ext): return 'ERRO ifr=%d hit=%d css=%d' % (len(ifr), len(hit), len(rule))
    b, c = html.escape(bairro, quote=False), html.escape(cidade, quote=False)
    img = ('<img class="{p}-img" src="{u}" width="1600" height="900" loading="lazy" decoding="async" alt="Mapa da região de {b}, {c}">'
           '<span class="{p}-pin"><span class="{p}-pin-label"><b>{b}</b><small>{c}, {uf}</small></span>{svg}</span>').format(p=p, u=GREEN + arq, b=b, c=c, uf=UF[cidade], svg=SVG.format(p=p))
    s2 = s.replace(ifr[0], img, 1)
    rio = cidade == 'Rio de Janeiro'
    s2 = s2.replace(hit[0], hit[0] + (CREDIT_RIO if rio else CREDIT).format(p=p), 1)
    css = CSS.format(p=p) + (CSS_RIO_EXTRA.format(p=p) if rio else '')
    if ext:
        css_path, cs, r0 = ext
        if '.%s-img{' % p not in cs and not dry:
            open(css_path, 'w', encoding='utf-8').write(cs.replace(r0, r0 + css, 1))
    else:
        s2 = s2.replace(rule[0], rule[0] + css, 1)
    if not dry: open(path, 'w', encoding='utf-8').write(s2)
    return 'OK %s%s' % (p, ' (css externo: %s)' % ext[0] if ext else '')

if __name__ == '__main__':
    dry = '--dry-run' in sys.argv
    bad = 0
    for slug, (bairro, cidade, arq) in PAGES.items():
        r = apply(slug, bairro, cidade, arq, dry); bad += r.startswith('ERRO')
        print('%-32s %s' % (slug, r))
    sys.exit(1 if bad else 0)
