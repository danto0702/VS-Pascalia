#!/usr/bin/env python3
"""Piano suave sintetizado (musica original, sin muestras) y efectos. Uso: musica.py SALIDA.wav tiempos.json"""
import json, sys, wave
import numpy as np
T = json.load(open(sys.argv[2])); E, M = T["escenas"], T["marcas"]
SR, DUR = 44100, E["fin"]
N = int(SR * DUR)
rng = np.random.default_rng(7)
seco = np.zeros((N + SR * 4, 2))

# segundo de la partitura -> segundo del video
PARES = [(0, 0), (2.2, E["e02"]), (4.8, E["e03"]), (7.4, M["t03"]["volcan"]), (8.4, M["t03"]["ballena"]), (9.4, M["t03"]["miedo"]), (11, E["e04"]),
         (13.4, M["t04"]["pregunta"]), (15.5, E["e05"]), (18.1, M["t05"]["cero"]), (20.3, E["e06"]), (25.4, M["t06"]["madre"]), (27.1, M["t06"]["abuelo"]),
         (28, M["t06"]["nino"]), (29.5, E["e07"]), (34.4, E["e08"]), (37.3, M["t08"]["pregunta"]), (39.6, E["e09"]), (42.4, E["e10"]), (45, E["fin"])]
def lugar(t): return float(np.interp(t, *zip(*PARES)))

def hz(m): return 440 * 2 ** ((m - 69) / 12)

def poner(s, t, vol=1.0, pan=0.0):
    i = int(lugar(t) * SR)
    if i >= len(seco): return
    s = s[: len(seco) - i] * vol
    seco[i:i + len(s), 0] += s * np.sqrt((1 - pan) / 2)
    seco[i:i + len(s), 1] += s * np.sqrt((1 + pan) / 2)

def piano(m, dur=3.0, brillo=1.0):
    f, t = hz(m), np.arange(int(dur * SR)) / SR
    s = np.zeros_like(t)
    for k in range(1, 9):
        fk = f * k * np.sqrt(1 + 0.0004 * k * k)
        if fk > 9000: break
        s += np.sin(2 * np.pi * fk * t) * (brillo ** k) / k ** 1.7 * np.exp(-t * (0.9 + 0.55 * k) * (f / 262) ** 0.4)
    s *= np.minimum(t / 0.006, 1) * np.minimum((dur - t) / 0.2, 1)
    return s

def cuerda(m, dur):
    t = np.arange(int(dur * SR)) / SR
    s = sum(np.sin(2 * np.pi * hz(m) * d * k * t + p) / k ** 2.2 for d, p in ((1, 0), (1.003, 1.1), (0.997, 2.3)) for k in (1, 2, 3))
    return s * np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 0.8 / 3

def campana(m, dur=1.6):
    t = np.arange(int(dur * SR)) / SR
    return sum(a * np.sin(2 * np.pi * hz(m) * r * t) * np.exp(-t * d) for r, a, d in ((1, 1, 3), (2.76, .35, 6), (5.4, .15, 10))) * np.minimum(t / 0.003, 1)

def arpegio(t0, notas, paso, vol, dur=3.0):
    for i, m in enumerate(notas):
        poner(piano(m, dur, 0.9), t0 + i * paso + rng.normal(0, 0.008), vol * rng.uniform(0.88, 1.08), (m - 66) / 40)

# 0-4,8 gancho: una nota y silencio
arpegio(0.0, [76, 71, 67], 0.8, 0.30, 4)
poner(campana(88), 2.35, 0.10); arpegio(3.2, [74, 69], 0.7, 0.22, 3)
# 4,8-11 juego: Do, Sol, La menor, Fa
for t0, ac in ((4.8, [60, 67, 72, 76, 79, 76]), (6.35, [59, 67, 74, 79, 74, 71]), (7.9, [57, 64, 72, 76, 72, 69]), (9.45, [53, 60, 69, 72, 77, 72])):
    arpegio(t0, ac, 0.25, 0.24, 2.4)
# 11-15,5 casi silencio
poner(piano(52, 4.5, 0.8), 11.0, 0.30); poner(piano(71, 4, 0.8), 13.4, 0.26)
# 15,5-20,3 busqueda: pulsos que se cortan en seco
for i, t in enumerate(np.arange(15.55, 18.05, 0.125)):
    poner(piano([64, 71, 76, 71][i % 4], 0.35, 0.8), t, 0.13 + 0.004 * i, [-.5, .5][i % 2])
poner(piano(40, 3.0, 0.8), 18.1, 0.40)
# 20,3-29,5 cuerdas que nacen
for t0, ac, d in ((20.3, (45, 57, 64), 3.6), (23.2, (41, 57, 65), 3.6), (26.0, (48, 60, 67), 4.2)):
    for m in ac: poner(cuerda(m, d), t0, 0.10)
arpegio(20.6, [69, 72, 76, 72], 0.7, 0.18); arpegio(23.5, [65, 69, 72], 0.7, 0.18)
# 29,5-34,4 cima
for t0, ac in ((29.4, (43, 55, 62, 67, 71)), (31.7, (48, 55, 64, 67, 72))):
    for m in ac: poner(cuerda(m, 3.4), t0, 0.13)
arpegio(29.5, [55, 62, 67, 71, 74, 79, 83, 79], 0.27, 0.27); arpegio(31.8, [60, 67, 72, 76, 79, 84, 88, 84, 79], 0.27, 0.27)
# 34,4-39,6 piano solo, eco del principio
arpegio(34.6, [76, 71, 67], 0.8, 0.26, 4); arpegio(37.2, [69, 72, 77], 0.6, 0.22, 4)
# 39,6-45 resolucion; la ultima nota es la primera
for m in (48, 55, 64): poner(cuerda(m, 5.0), 39.5, 0.09)
arpegio(39.7, [60, 67, 72, 76], 0.45, 0.25, 4); arpegio(42.4, [65, 69, 72], 0.4, 0.20, 3)
poner(piano(76, 1.2, 0.9), 44.2, 0.22)

# Efectos que siguen a la imagen: burbujas, toque de luz y cartas
EFECTOS = [(7.4, 79), (8.4, 83), (9.4, 86), (13.2, 91), (25.4, 81), (27.1, 84), (28.0, 88), (37.3, 91)]
for t, m in EFECTOS:
    poner(campana(m), t, 0.07)

# Sala: reverberacion por convolucion con ruido que decae
L = int(2.4 * SR); env = np.exp(-np.arange(L) / SR * 2.6)
n = 1 << int(np.ceil(np.log2(len(seco) + L)))
out = np.empty_like(seco)
for c in range(2):
    ir = np.convolve(rng.normal(0, 1, L), np.ones(9) / 9, "same") * env; ir /= np.sqrt((ir ** 2).sum())
    hum = np.fft.irfft(np.fft.rfft(seco[:, c], n) * np.fft.rfft(ir, n), n)[: len(seco)]
    out[:, c] = seco[:, c] + 0.35 * hum
out = out[:N]; out[-int(.25 * SR):] *= np.linspace(1, 0, int(.25 * SR))[:, None]
out *= 0.7 / np.abs(out).max()
with wave.open(sys.argv[1], "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype("<i2").tobytes())
