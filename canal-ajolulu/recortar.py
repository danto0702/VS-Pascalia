#!/usr/bin/env python3
"""Recorta las poses de una hoja de personaje (5x2, fondo blanco) a PNG transparente.
Uso: recortar.py HOJA.jpg CARPETA_SALIDA"""
import sys, pathlib
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as nd
im = Image.open(sys.argv[1]).convert("RGB"); out = pathlib.Path(sys.argv[2]); out.mkdir(parents=True, exist_ok=True)
a = np.asarray(im).astype(int); H, W = a.shape[:2]
blanco = a.min(2) > 236
lab, _ = nd.label(blanco)
borde = np.unique(np.r_[lab[0], lab[-1], lab[:, 0], lab[:, -1]]); borde = borde[borde > 0]
fig = ~np.isin(lab, borde)
fig = nd.binary_opening(fig, iterations=1)
# cada trozo va a la pose cuyo cuerpo (trozo grande) le queda mas cerca
l, n = nd.label(fig, np.ones((3, 3))); t = nd.sum(fig, l, range(1, n + 1)); cm = nd.center_of_mass(fig, l, range(1, n + 1))
masc = [np.zeros((H, W), bool) for _ in range(10)]
for i in range(n):
    if t[i] < 25: continue
    y, x = cm[i]; masc[min(int(y / H * 2), 1) * 5 + min(int(x / W * 5), 4)] |= l == i + 1
for k, m in enumerate(masc, 1):
    if not m.any(): continue
    ys, xs = np.where(m); y0, y1, x0, x1 = max(ys.min() - 4, 0), ys.max() + 5, max(xs.min() - 4, 0), xs.max() + 5
    alfa = Image.fromarray((m * 255).astype("uint8")).filter(ImageFilter.GaussianBlur(0.8))
    p = im.copy(); p.putalpha(alfa); p.crop((x0, y0, x1, y1)).save(out / f"pose_{k:02d}.png")
print(out.name, len(list(out.glob("*.png"))))
