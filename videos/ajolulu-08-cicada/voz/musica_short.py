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
A = F.index("def ring"); exec(F[F.index("def clic"):F.index("\n", F.index("def clic"))]); exec(F[A:F.index("def letra")])
poner(sfx, golpe(.9), 0, .6); pato(dice(2, "pato") - .3, 1.2); ring(dice(2, "telefono") - .2); cigarra(dice(2, "cigarra") - .1, 1, 1.2)
X(dice(4, "tarea") - .1, 1.1); poner(sfx, golpe(.9), dice(5, "completo") - .3, .6); poner(sfx, golpe(.9), ini(6), .5); poner(sfx, soplo(.5), dice(6, "todo") - .5, .3)
exec(F[F.index("L = int(.9 * SR)"):].replace("out[-int(.05 * SR):] *= np.linspace(1, 0, int(.05 * SR))[:, None]; ", ""))  # sin apagar el final: se repite en bucle
