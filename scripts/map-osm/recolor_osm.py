#!/usr/bin/env python3
"""Recolor de um print de tela cheia do OpenStreetMap para um estilo claro parecido com o Google Maps.

Uso:  python3 -I recolor_osm.py ENTRADA.png SAIDA.webp CENTRO_X CENTRO_Y [LARGURA_RECORTE=1990]

- Recorte 16:9 em torno do centro (coordenadas em pixels do print), saida 1600x900, WebP q80.
- So as cores de PREENCHIMENTO sao trocadas (terreno, predios, vias, parques). Texto, icones e
  contornos ficam como no OSM, por isso as ruas continuam legiveis.
ATENCAO - APROXIMACAO, NAO O PROCESSO ORIGINAL.
O script que gerou o mapa aprovado do Key Moema foi escrito em linha de comando e nao foi salvo.
Este foi reconstruido em 04/12/2026 por engenharia reversa. O recorte (centro 1400,1000; largura
~1990 px no print de 2560x1600) e as cores de preenchimento conferem, MAS ele NAO reproduz o
"achatamento" dos predios: o mapa aprovado remove a hachura densa das casas e deixa so os contornos
maiores; este script mantem a hachura. Diferenca media contra o aprovado: ~15 em 255.
Por isso: o arquivo aprovado assets/resf/key-moema/mapa-key-moema-osm-1600.webp (branch do PR #684)
e a REFERENCIA VISUAL. Todo mapa novo deve ser comparado lado a lado com ele e aprovado pelo Wagner
antes de entrar numa pagina. Requer: pillow, numpy.
"""
import sys
import numpy as np
from PIL import Image

# (cor de origem no OSM, cor de destino, tolerancia total, tolerancia plena)
ANCHORS = [
    ((242, 238, 234), (241, 239, 238), 14, 6),   # terreno
    ((216, 208, 202), (241, 239, 238), 14, 6),   # predios (preenchimento) -> terreno
    ((198, 198, 180), (241, 239, 238), 12, 5),   # areas cinza-esverdeadas (estacionamento, etc.)
    ((254, 254, 254), (255, 255, 253), 6, 3),    # vias brancas
    ((246, 214, 170), (252, 223, 155), 14, 6),   # vias amarelas
    ((236, 182, 158), (246, 195, 131), 14, 6),   # vias laranja (arteriais)
]

def recolor_array(a):
    a = a.astype(float)
    out = a.copy()
    best_w = np.zeros(a.shape[:2])
    for src, dst, tol, full in ANCHORS:
        d = np.sqrt(((a - np.array(src, float)) ** 2).sum(axis=2))
        w = np.clip((tol - d) / max(tol - full, 1e-6), 0, 1)
        upd = w > best_w
        tgt = a + (np.array(dst, float) - a) * w[..., None]
        out[upd] = tgt[upd]
        best_w[upd] = w[upd]
    return np.clip(out, 0, 255).astype("uint8")

def render(img, cx, cy, width=1990):
    W, H = img.size
    h = round(width * 9 / 16)
    x0 = max(0, min(int(round(cx - width / 2)), W - width))
    y0 = max(0, min(int(round(cy - h / 2)), H - h))
    crop = img.crop((x0, y0, x0 + width, y0 + h))
    rec = Image.fromarray(recolor_array(np.asarray(crop)))
    return rec.resize((1600, 900), Image.LANCZOS)

if __name__ == "__main__":
    src, dst, cx, cy = sys.argv[1], sys.argv[2], float(sys.argv[3]), float(sys.argv[4])
    width = int(sys.argv[5]) if len(sys.argv) > 5 else 1990
    render(Image.open(src).convert("RGB"), cx, cy, width).save(dst, "WEBP", quality=80, method=6)
    print("ok", dst)
