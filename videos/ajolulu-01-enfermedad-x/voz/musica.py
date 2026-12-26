#!/usr/bin/env python3
"""Musica original de misterio jugueton (pizzicato, contrabajo, marimba) y efectos ligados a la imagen.
Uso: musica.py SALIDA.wav tiempos.json"""
import json, sys, wave
import numpy as np
D = json.load(open(sys.argv[2])); E, M = D["escenas"], D["marcas"]
SR = 44100; N = int(round(SR * E["fin"])); rng = np.random.default_rng(4)
mus, sfx = np.zeros((N + 4 * SR, 2)), np.zeros((N + 4 * SR, 2))
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def poner(b, s, t, v=1.0, pan=0.0):
    i = max(0, int(t * SR)); s = s[:len(b) - i] * v; b[i:i + len(s), 0] += s * np.sqrt((1 - pan) / 2); b[i:i + len(s), 1] += s * np.sqrt((1 + pan) / 2)
T = lambda d: np.arange(int(d * SR)) / SR
def pizz(m, d=.55):
    t = T(d); f = hz(m); return sum(np.sin(2 * np.pi * f * k * t) / k ** 1.3 * np.exp(-t * (7 + 5 * k)) for k in range(1, 7)) * np.minimum(t / .003, 1)
def bajo(m, d=.7):
    t = T(d); f = hz(m); return sum(np.sin(2 * np.pi * f * k * t) / k ** 1.8 * np.exp(-t * (4 + 2 * k)) for k in range(1, 5)) * np.minimum(t / .006, 1)
def marimba(m, d=.8):
    t = T(d); f = hz(m); return (np.sin(2 * np.pi * f * t) * np.exp(-t * 7) + .3 * np.sin(2 * np.pi * f * 3.93 * t) * np.exp(-t * 22)) * np.minimum(t / .002, 1)
def campana(m, d=1.3):
    t = T(d); return sum(a * np.sin(2 * np.pi * hz(m) * r * t) * np.exp(-t * k) for r, a, k in ((1, 1, 4), (2.76, .35, 7), (5.4, .15, 11))) * np.minimum(t / .002, 1)
def golpe(d=.9):
    t = T(d); return np.sin(2 * np.pi * (48 * t + 70 / 18 * (1 - np.exp(-18 * t)))) * np.exp(-t * 5)
def soplo(d, sube=True):
    t = T(d); r = rng.normal(0, 1, len(t)); a = np.convolve(r, np.ones(14) / 14, "same"); b = r - np.convolve(r, np.ones(5) / 5, "same"); p = t / d if sube else 1 - t / d
    return (a * (1 - p) * 2 + b * p * .6) * np.sin(np.pi * t / d) ** 1.5
def clic(): t = T(.05); return rng.normal(0, 1, len(t)) * np.exp(-t * 130)

# Musica: 112 pulsos por minuto, en corcheas. Menor hasta la meta; mayor desde "Es un plan".
q = 60 / 112 / 2; plan = E["e09"] + M["e09"]["plan"]
menor = [(45, (57, 60, 64)), (41, (57, 60, 65)), (38, (57, 62, 65)), (40, (56, 59, 64))]; mayor = [(48, (60, 64, 67)), (43, (59, 62, 67)), (41, (60, 65, 69)), (43, (59, 65, 67))]
mel = [76, None, 72, 71, None, 69, None, 71, 72, None, 69, None, 68, None, 64, None]
def tramo(a, b, acordes, v, melodia=True, medio=False):
    n = 0; t = a
    while t < b - .05:
        r, ac = acordes[(n // 8) % 4]; k = n % 8
        if k in (0, 3, 6) and not (medio and k == 3): poner(mus, bajo(r - (0 if r > 40 else -12) + (7 if k == 6 else 0)), t, .34 * v)
        if k in (2, 4, 7) or (k == 1 and not medio): poner(mus, pizz(ac[(n * 2 + k) % 3] + 12), t + rng.normal(0, .004), .17 * v, [-.45, .45][n % 2])
        if melodia and mel[n % 16]: poner(mus, marimba(mel[n % 16] + (0 if acordes is menor else (0 if mel[n % 16] in (76, 72, 64, 71) else -2))), t, .15 * v, .2)
        n += 1; t += q
tramo(0, E["e02"], menor, .9, False); tramo(E["e02"], E["e04"] - .1, menor, .85, True, True)
# Tinto: silencio; solo un pizzicato de duda
for t, m in ((E["e04"] + M["e04"]["existe"] - .5, 57), (E["e04"] + M["e04"]["no"] - .28, 56)): poner(mus, pizz(m, .7), t, .3)
tramo(E["e05"], E["e07"], menor, .9); tramo(E["e07"], E["e09"], menor, 1.05); poner(mus, bajo(33, 2.4), E["e09"], .5)
tramo(plan, E["fin"] - .75, mayor, 1.1)

# Efectos
z = lambda e, k, d=0: E[e] + M[e][k] + d
poner(sfx, golpe(), 0, .8); poner(sfx, campana(88), .06, .10); poner(sfx, golpe(.5), z("e01", "x"), .5)
poner(sfx, soplo(.35), E["e02"] - .15, .25)
for i, t in enumerate((z("e02", "sintomas", .25), z("e02", "cura"), z("e02", "enfermo", .35))): poner(sfx, soplo(.16), t, .35); poner(sfx, soplo(.16, False), t + .14, .35); poner(sfx, golpe(.3), t + .24, .3)
poner(sfx, soplo(.9), E["e03"], .28); poner(sfx, campana(84), z("e03", "lista", .1), .13); poner(sfx, campana(91), z("e03", "lista", .22), .10)
for k in range(3): poner(sfx, marimba(96, .12), z("e03", "oms", k * .09), .12)
poner(sfx, soplo(.4), E["e04"] - .05, .35); poner(sfx, soplo(.8, False), z("e04", "existe"), .22); poner(sfx, soplo(.9, False), z("e04", "no"), .28)
poner(sfx, soplo(.7), z("e05", "microbio", -.45), .4); poner(sfx, golpe(), z("e05", "microbio", .1), .55)
for i in range(5): poner(sfx, marimba(76 + 2 * i, .3), z("e05", "microbio", .75 + i * .16), .13, (i - 2) / 3)
for i in range(4): poner(sfx, marimba(64 + 4 * i, .35), z("e06", "preparar", .1 + i * .17), .2); poner(sfx, clic(), z("e06", "preparar", .12 + i * .17), .16)
poner(sfx, golpe(.5), z("e06", "llegue"), .7); poner(sfx, campana(79), z("e06", "llegue", .02), .10)
for i in range(25): poner(sfx, marimba([72, 74, 76, 79, 81][i % 5] + 12 * (i // 10), .16), E["e07"] + .3 + i / 25 * (M["e07"]["veinticinco"] + .05), .075, (i % 5 - 2) / 3)
dur = M["e08"]["cien"] - .35
for i in range(34): poner(sfx, clic(), E["e08"] + .35 + dur * np.sqrt((i + 1) / 35), .13)
poner(sfx, golpe(.6), z("e08", "cien"), .6); poner(sfx, campana(83), z("e08", "cien"), .14); poner(sfx, campana(90), z("e08", "cien", .1), .10)
d = M["e09"]["plan"] - .15; t = T(d); poner(sfx, np.sin(2 * np.pi * np.cumsum(520 + 130 * np.sin(2 * np.pi * 1.6 * t)) / SR) * np.sin(np.pi * np.clip(t / d, 0, 1)) ** .4, E["e09"], .05)
for i, m in enumerate((72, 76, 79, 84)): poner(sfx, campana(m), plan + i * .06, .09, (i - 1.5) / 3)
poner(sfx, marimba(84, .3), z("e10", "nombre"), .2); poner(sfx, soplo(.55), E["fin"] - .6, .3)

L = int(.9 * SR); env = np.exp(-np.arange(L) / SR * 6); n = 1 << int(np.ceil(np.log2(len(mus) + L)))
out = np.zeros((N, 2))
for c in range(2):
    ir = np.convolve(rng.normal(0, 1, L), np.ones(5) / 5, "same") * env; ir /= np.sqrt((ir ** 2).sum()); s = mus[:, c] + sfx[:, c] * .9
    out[:, c] = (s + .16 * np.fft.irfft(np.fft.rfft(s, n) * np.fft.rfft(ir, n), n)[:len(s)])[:N]
out[-int(.05 * SR):] *= np.linspace(1, 0, int(.05 * SR))[:, None]; out = np.tanh(out * 1.1); out *= .75 / np.abs(out).max()
with wave.open(sys.argv[1], "wb") as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype("<i2").tobytes())
