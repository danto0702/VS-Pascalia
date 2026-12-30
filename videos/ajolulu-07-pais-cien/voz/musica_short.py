#!/usr/bin/env python3
"""Musica y sonidos del Short; usa los instrumentos de musica.py. Uso: musica_short.py SALIDA.wav tiempos-short.json"""
import sys
from pathlib import Path
import numpy as np
F = (Path(__file__).parent / "musica.py").read_text()
exec(F[:F.index('    """De la escena a hasta antes de b')].rsplit("\ndef capitulo", 1)[0].replace("COLA = 8", "COLA = 2"))
X = lambda t, v=1: [poner(sfx, campana(m), t + k * .07, .12 * v) for k, m in enumerate((72, 76, 79))]
i = 0
for n in TINTO + [max(E) + 1]:
    f = ini(n) if n in E else FIN - .3
    if f - i > .5: tramo(i, f - .1, mayor, bpm=124)
    i = ini(n + 1)
for n in E:
    if n > 1: poner(sfx, soplo(.35), max(0, ini(n) - .2), .22)
D8 = dice(8, "tormenta") - .15
t = T(1.8); r = np.convolve(rng.normal(0, 1, len(t)), np.ones(160) / 160, "same") * 12; poner(sfx, r * np.exp(-t * 2.4) * np.minimum(t / .02, 1), D8, .45)
poner(sfx, golpe(1), D8, .6); poner(sfx, golpe(.8), dice(8, "rompe"), .5); X(dice(8, "cables")); X(dice(9, "cien"), 1.2); X(dice(12, "mil"), .8); poner(sfx, golpe(.9), 0, .5); poner(sfx, golpe(.8), dice(5, "tuvo"), .4)
exec(F[F.index("L = int(.9 * SR)"):])
