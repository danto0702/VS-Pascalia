#!/usr/bin/env python3
"""Musica original del video largo: un ambiente por capitulo, silencio bajo Tinto y sonidos en cada aparicion.
Uso: musica.py SALIDA.wav tiempos.json carpeta_src"""
import json, re, sys, unicodedata, wave
from pathlib import Path
import numpy as np
D = json.load(open(sys.argv[2])); E = {int(k[1:]): v for k, v in D["escenas"].items()}; COLA = 8
SR = 44100; FIN = D["fin"] + COLA; N = int(round(SR * FIN)); rng = np.random.default_rng(4)
mus, sfx = np.zeros((N + 4 * SR, 2)), np.zeros((N + 4 * SR, 2))
norm = lambda s: re.sub("[^a-z0-9]", "", unicodedata.normalize("NFD", s.lower()).encode("ascii", "ignore").decode())
ini = lambda n: E[n]["inicio"] if n in E else D["fin"]
def dice(n, p, v=1): return ini(n) + [t for w, t in E[n]["palabras"] if norm(w).startswith(p)][v - 1]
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


def colchon(ns, d):
    t = T(d); e = np.minimum(np.minimum(t / 1.5, 1), np.maximum(0, (d - t) / 1.5)).clip(0, 1)
    return sum(np.sin(2 * np.pi * hz(m) * k * t + rng.random() * 6) / k ** 2.2 * (1 + .15 * np.sin(2 * np.pi * (.13 + .05 * i) * t)) for i, m in enumerate(ns) for k in (1, 2, 3)) * e
menor = [(45, (57, 60, 64)), (41, (57, 60, 65)), (38, (57, 62, 65)), (40, (56, 59, 64))]
dorico = [(38, (57, 62, 65)), (43, (59, 62, 67)), (45, (57, 60, 64)), (43, (59, 62, 67))]
mayor = [(48, (60, 64, 67)), (43, (59, 62, 67)), (41, (60, 65, 69)), (43, (59, 65, 67))]
calido = [(41, (60, 65, 69)), (48, (60, 64, 67)), (43, (59, 62, 67)), (45, (57, 60, 64))]
MEL = [[76, None, 72, 71, None, 69, None, 71, 72, None, 69, None, 68, None, 64, None], [None, 64, None, 69, None, None, 72, None, None, 71, None, 69, None, None, 64, None], [69, None, None, 74, None, 72, None, None, 71, None, None, 67, None, 69, None, None]]
def tramo(a, b, ac, v=1, bpm=112, mel=0, denso=True):
    """Alterna compases con melodia, solo base y contrapunto para que no canse."""
    q = 30 / bpm; n = 0; t = a
    while t < b - .1:
        k = n % 8; vuelta = n // 32; r, c = ac[(n // 8) % 4]; f = min(1, (b - t) / .6 + .25)
        if k in ((0, 3, 6) if denso else (0, 6)): poner(mus, bajo(r + (7 if k == 6 else 0)), t, .32 * v * f)
        if k in (2, 4, 7) or (denso and k == 1 and vuelta % 2): poner(mus, pizz(c[(n * 2 + k + vuelta) % 3] + 12), t + rng.normal(0, .004), .16 * v * f, [-.45, .45][n % 2])
        m = MEL[(mel + vuelta // 2) % 3][n % 16]
        if vuelta % 2 == 0 and m:  # la melodia se ajusta a la nota mas cercana del acorde en tiempos fuertes
            if k in (0, 4): m = min((x + o for x in c for o in (0, 12, 24)), key=lambda x: abs(x - m))
            elif ac is not menor and m == 68: m = 67
            poner(mus, marimba(m), t, .13 * v * f, .2)
        n += 1; t += q
TINTO = [n for n in E if E[n]["voz"] == "Orus"]
def capitulo(a, b, ac, **k):
    """De la escena a hasta antes de b, callando mientras habla Tinto."""
    i = ini(a)
    for n in [x for x in TINTO if a <= x < b] + [b]:
        if ini(n) - i > .5: tramo(i, ini(n) - .1, ac, **k)
        i = ini(n + 1)
capitulo(1, 4, menor, v=.95); capitulo(4, 12, dorico, bpm=104, mel=1, v=.9); capitulo(12, 20, menor, bpm=116, mel=2, v=.95)
serio = [(45, 57, 64), (41, 60, 65), (38, 57, 65), (40, 59, 64)]
t = ini(20); i = 0
while t < ini(26) - .5: d = min(9.5, ini(26) - t + 1); poner(mus, colchon(serio[i % 4], d), t, .11); poner(mus, campana([76, 72, 69, 71][i % 4] - 12, 3), t + 3, .035); t += 8; i += 1
capitulo(26, 33, mayor, bpm=118, v=1); corte = dice(33, "cada")
poner(mus, colchon((41, 60, 65), corte - ini(33) + 1), ini(33), .11)
tramo(corte + .3, ini(34), mayor, bpm=118, v=1.05); poner(mus, colchon((48, 60, 67, 72), ini(35) - ini(34) + .8), ini(34), .1); capitulo(35, 39, mayor, bpm=118, mel=1)
vela, sigue = dice(40, "no") - .3, dice(40, "demostro") - .3
tramo(ini(39), vela, dorico, bpm=108, mel=2, v=.9); poner(mus, colchon((38, 57, 65), sigue - vela + 1), vela, .1); tramo(sigue, ini(41) - .1, dorico, bpm=108, v=.9); capitulo(42, 43, mayor, bpm=112, mel=1)
capitulo(43, 45, calido, bpm=96, mel=1, v=.8, denso=False); capitulo(45, 49, calido, bpm=112, v=1); tramo(D["fin"], FIN - 1.6, mayor, bpm=118, v=1.25)
for i, m in enumerate((48, 60, 64, 67, 72, 76)): poner(mus, pizz(m, 1.6), FIN - 1.6 + i * .03, .22)
for n in TINTO: poner(mus, pizz(57, .7), ini(n + 1) - .42, .2); poner(mus, pizz(56, .7), ini(n + 1) - .2, .2)

# Un toque suave en cada palabra que hace aparecer algo en pantalla.
nota = [72, 74, 76, 79, 81]; mudas = {20, 21, 22, 24, 25}
for a in ("escenas1.tsx", "escenas2.tsx"):
    for x in re.split(r"(?m)^const (?=E\d+ =)", (Path(sys.argv[3]) / a).read_text())[1:]:
        n = int(re.match(r"E(\d+)", x)[1]); ts = []
        for w, v in re.findall(r"\bw\('(\w+)'(?:, (\d))?\)", x):
            z = dice(n, w, int(v or 1)) - .08
            if n in mudas or n in TINTO or (n == 33 and z < corte) or (n == 40 and vela <= z < sigue) or any(abs(z - y) < .3 for y in ts): continue
            ts.append(z)
        for i, z in enumerate(sorted(ts)): poner(sfx, marimba(nota[i % 5], .3), z, .13, (i % 3 - 1) * .3); poner(sfx, soplo(.14), z - .08, .16)
for n in (4, 12, 26, 39, 43): poner(sfx, soplo(.6), ini(n) - .12, .4)
for n in range(2, 49):
    if n not in (4, 12, 20, 24, 26, 39, 43): poner(sfx, soplo(.22), ini(n) - .1, .14)
X = lambda z, v=1: (poner(sfx, golpe(), z, .7 * v), poner(sfx, campana(88), z + .05, .09 * v), poner(sfx, campana(91), z + .16, .07 * v))
X(dice(1, "puso")); X(dice(5, "enfermedad") + .25); X(dice(7, "significa"), .6); X(dice(33, "100"), .9); X(ini(45), .5)
poner(sfx, golpe(1.4), ini(20), .5); poner(sfx, golpe(1.2), dice(21, "es", 3), .5)
for k in range(9): poner(sfx, campana(96 + (k % 2) * 4, .35), dice(8, "timbre") - .1 + k * .07, .09)
for k in range(24): poner(sfx, campana(100 + (k * 5) % 9, .3), ini(14) + .2 + k * .06, .03, rng.uniform(-.7, .7))
llu = dice(21, "en") - .3 - ini(21); tt = T(llu); poner(sfx, np.convolve(rng.normal(0, 1, len(tt)), np.ones(4) / 4, "same") * np.minimum(np.minimum(tt / 1, 1), (llu - tt) / .6).clip(0, 1), ini(21), .07)
for k in range(30): poner(sfx, clic(), ini(31) + .4 + dice(31, "326") * 0 + k * (dice(31, "326") + .4 - ini(31) - .4) / 30, .12)
for k in range(26): poner(sfx, clic(), dice(33, "100") - 1 + k * .038, .12)
for k in (0, .32): poner(sfx, sum(np.sin(2 * np.pi * h * T(.25)) for h in (622, 740, 932)) * np.sin(np.pi * T(.25) / .25) ** .5, ini(30) + .2 + k, .035)
for k in range(8): poner(sfx, clic(), sigue + .7 + k * .34, .3); poner(sfx, marimba(60 + k, .15), sigue + .7 + k * .34, .1)
for k, m in enumerate((72, 76, 79, 84, 88)): poner(sfx, campana(m), dice(45, "pregunta") - .05 + k * .06, .09, (k - 2) / 3)
poner(sfx, campana(84), dice(47, "suscribete"), .14); poner(sfx, campana(91), dice(47, "suscribete") + .1, .1)

L = int(.9 * SR); env = np.exp(-np.arange(L) / SR * 6); n = 1 << int(np.ceil(np.log2(len(mus) + L)))
out = np.zeros((N, 2))
for c in range(2):
    ir = np.convolve(rng.normal(0, 1, L), np.ones(5) / 5, "same") * env; ir /= np.sqrt((ir ** 2).sum()); s = mus[:, c] + sfx[:, c] * .9
    out[:, c] = (s + .16 * np.fft.irfft(np.fft.rfft(s, n) * np.fft.rfft(ir, n), n)[:len(s)])[:N]
out[-int(.05 * SR):] *= np.linspace(1, 0, int(.05 * SR))[:, None]; out = np.tanh(out * 1.1); out *= .75 / np.abs(out).max()
with wave.open(sys.argv[1], "wb") as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype("<i2").tobytes())
