#!/usr/bin/env python3
"""Tono de cada frase de Tinto, para que no cambie de voz entre videos. Lo normal es 100-150 Hz, con centro en unos 125.
Uso: tono_tinto.py CARPETA (con voz.wav y tiempos.json de montar.py). Marca las frases que hay que regrabar."""
import json, sys, wave
from pathlib import Path
import numpy as np
C = Path(sys.argv[1]); D = json.loads((C / "tiempos.json").read_text()); E = D["escenas"]; K = list(E)
with wave.open(str(C / "voz.wav")) as w: SR = w.getframerate(); x = np.frombuffer(w.readframes(w.getnframes()), "<i2").astype(float)
mal = 0
for i, k in enumerate(K):
    if E[k]["voz"] != "Orus": continue
    y = x[int(E[k]["inicio"] * SR):int((E[K[i + 1]]["inicio"] if i + 1 < len(K) else D["fin"]) * SR)]; y = y / np.percentile(abs(y), 99) * .5; n = int(.064 * SR); F = []
    for j in range(0, len(y) - n, SR // 50):
        z = y[j:j + n] * np.hanning(n)
        if np.sqrt((z ** 2).mean()) < .03: continue
        r = np.fft.irfft(abs(np.fft.rfft(z, 2 * n)) ** 2); a, b = SR // 300, SR // 65; q = a + r[a:b].argmax()
        if r[q] / r[0] > .45: F.append(SR / q)
    h = np.median(F); malo = not 95 <= h <= 150; mal += malo; print(k, round(h), "Hz", "REGRABAR" if malo else "", " ".join(p for p, _ in E[k]["palabras"]))
print("frases por regrabar:", mal)
