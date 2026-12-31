#!/usr/bin/env python3
"""Musica y sonidos del Short; usa los instrumentos de musica.py. Uso: musica_short.py SALIDA.wav tiempos-short.json"""
import sys
from pathlib import Path
import numpy as np
F = (Path(__file__).parent / "musica.py").read_text()
exec(F[:F.index('    """De la escena a hasta antes de b')].rsplit("\ndef capitulo", 1)[0].replace("COLA = 8", "COLA = .1"))
X = lambda t, v=1: [poner(sfx, campana(m), t + k * .07, .12 * v) for k, m in enumerate((72, 76, 79))]
i = 0
for n in TINTO + [max(E) + 1]:
    f = ini(n) if n in E else FIN
    if f - i > .5: tramo(i, f - .1, menor, bpm=124)
    i = ini(n + 1)
for n in E:
    if n > 1: poner(sfx, soplo(.35), max(0, ini(n) - .2), .22)
A = F.index("def real"); exec(F[A:F.index("for p in", A)])
poner(sfx, golpe(.9), 0, .6); poner(sfx, golpe(.9), dice(1, "doce") - .25, .8); X(dice(2, "marzo") - .3, .9)
for k in (0, .16, .32): poner(sfx, golpe(.4), ini(3) + k, .5)
real("gente", ini(3), .5, 1.4, .5); poner(sfx, soplo(.5), dice(3, "salir") - .2, .4); X(dice(3, "primero") - .3, 1); X(dice(4, "brindo"), .7)
real("fuegos", ini(5), .8, 1.6, .5); real("campana", ini(5), .5, 1.6, .5); poner(sfx, soplo(.5), dice(5, "corrieron") - .3, .4); poner(sfx, golpe(.9), dice(5, "y") - .12, .5)
exec(F[F.index("L = int(.9 * SR)"):].replace("out[-int(.05 * SR):] *= np.linspace(1, 0, int(.05 * SR))[:, None]; ", ""))  # sin apagar el final: se repite en bucle
