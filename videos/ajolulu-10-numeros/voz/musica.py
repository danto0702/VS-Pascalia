#!/usr/bin/env python3
"""Musica original del video largo: un ambiente por capitulo, silencio bajo Tinto y sonidos en cada aparicion.
Uso: musica.py SALIDA.wav tiempos.json carpeta_src"""
import json, re, sys, unicodedata, wave
from pathlib import Path
import numpy as np
D = json.load(open(sys.argv[2])); E = {int(k[1:]): v for k, v in D["escenas"].items()}; COLA = 8
SR = 44100; FIN = D["fin"] + COLA; N = int(round(SR * FIN)); rng = np.random.default_rng(7)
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
# un ambiente por capitulo: juego, millones, billete, ajedrez, cartas, arena, gugol, torres, arbolitos, duelo, infinito y cierre
for a, b, ac, k in ((1, 7, dorico, dict(bpm=114, mel=1)), (7, 13, mayor, dict(bpm=108)), (13, 18, calido, dict(bpm=112, mel=2)), (18, 24, dorico, dict(bpm=104, mel=1)), (24, 30, mayor, dict(bpm=114, mel=2)),
                    (30, 35, calido, dict(bpm=104, mel=1)), (35, 43, mayor, dict(bpm=112, mel=1)), (43, 52, menor, dict(bpm=116)), (52, 58, calido, dict(bpm=112, mel=2)), (58, 64, menor, dict(bpm=120, mel=1)), (64, 73, dorico, dict(bpm=110, mel=2))):
    capitulo(a, b, ac, v=.95, **k)
capitulo(73, 74, mayor, bpm=116, v=1.05); tramo(D["fin"], FIN - 1.6, mayor, bpm=118, v=1.25)
for i, m in enumerate((48, 60, 64, 67, 72, 76)): poner(mus, pizz(m, 1.6), FIN - 1.6 + i * .03, .22)
for n in TINTO: poner(mus, pizz(57, .7), ini(n + 1) - .42, .2); poner(mus, pizz(56, .7), ini(n + 1) - .2, .2)

# Un toque suave en cada palabra que hace aparecer algo en pantalla.
nota = [72, 74, 76, 79, 81]; mudas = set()
for a in ("escenas1.tsx", "escenas2.tsx"):
    for x in re.split(r"(?m)^const (?=E\d+ =)", (Path(sys.argv[3]) / a).read_text())[1:]:
        n = int(re.match(r"E(\d+)", x)[1]); ts = []
        for w, v in re.findall(r"\bw\('(\w+)'(?:, (\d))?\)", x):
            z = dice(n, w, int(v or 1)) - .08
            if n in mudas or n in TINTO or any(abs(z - y) < .3 for y in ts): continue
            ts.append(z)
        for i, z in enumerate(sorted(ts)): poner(sfx, marimba(nota[i % 5], .3), z, .13, (i % 3 - 1) * .3); poner(sfx, soplo(.14), z - .08, .16)
CAPS = (7, 13, 18, 24, 30, 35, 43, 52, 58, 64)
for n in CAPS: poner(sfx, soplo(.6), ini(n) - .12, .4)
for n in range(2, 74):
    if n not in CAPS: poner(sfx, soplo(.22), ini(n) - .1, .14)
X = lambda z, v=1: (poner(sfx, golpe(), z, .7 * v), poner(sfx, campana(88), z + .05, .09 * v), poner(sfx, campana(91), z + .16, .07 * v))
def tictac(a, b, paso=.5, v=.22):
    for k in range(int((b - a) / paso)): poner(sfx, clic(), a + k * paso, v); poner(sfx, marimba(84 if k % 2 else 79, .1), a + k * paso, v * .35)
def mazo(z, v=1):
    for k in (0, .3): poner(sfx, golpe(.5), z + k, .6 * v); poner(sfx, clic(), z + k, .8 * v)
def foto(z): poner(sfx, clic(), z, .8); poner(sfx, clic(), z + .09, .6); poner(sfx, soplo(.2, False), z + .1, .2)
def caja(z, v=1): poner(sfx, clic(), z, .7 * v); poner(sfx, campana(86), z + .07, .13 * v); poner(sfx, campana(93), z + .15, .1 * v)
def fuego(z, v=1): poner(sfx, clic(), z, .9 * v); poner(sfx, soplo(.7, False), z + .05, .55 * v)
def bip(z):
    for k in (0, .16): poner(sfx, np.sin(2 * np.pi * 2093 * T(.09)) * np.sin(np.pi * T(.09) / .09) ** .4, z + k, .09)
def cierre(z):
    t = T(.45); poner(sfx, rng.normal(0, 1, len(t)) * (np.sin(2 * np.pi * (40 + 60 * t) * t) > 0) * np.sin(np.pi * t / .45), z, .12)
def lluvia(a, b, v=.12):
    d = b - a; t = T(d); poner(sfx, np.convolve(rng.normal(0, 1, len(t)), np.ones(3) / 3, "same") * np.minimum(np.minimum(t / .5, 1), np.maximum(0, (d - t) / .5)), a, v)
def trueno(z, v=1):
    t = T(1.8); r = np.convolve(rng.normal(0, 1, len(t)), np.ones(160) / 160, "same") * 12; poner(sfx, r * np.exp(-t * 2.4) * np.minimum(t / .02, 1), z, .42 * v); poner(sfx, golpe(1.1), z, .6 * v)
def gota(z): t = T(.12); poner(sfx, np.sin(2 * np.pi * (700 * t + 2600 * t * t)) * np.exp(-t * 26), z, .24)
def ring(z, v=1):
    t = T(.9); poner(sfx, (np.sin(2 * np.pi * 950 * t) + np.sin(2 * np.pi * 1180 * t)) * (np.sin(2 * np.pi * 22 * t) > 0) * np.minimum(np.minimum(t / .02, 1), (.9 - t) / .05).clip(0, 1), z, .055 * v)
def pato(z, v=1):
    for k in (0, .2): t = T(.15); poner(sfx, np.sign(np.sin(2 * np.pi * (430 * t - 700 * t * t))) * np.sin(np.pi * t / .15) ** .6, z + k, .07 * v)
def cigarra(z, d=1.2, v=1):
    t = T(d); poner(sfx, np.sin(2 * np.pi * 4300 * t) * (.55 + .45 * np.sin(2 * np.pi * 46 * t)) * np.sin(np.pi * t / d), z, .035 * v)
def letra(n, t): poner(sfx, campana(96, .8), ini(n) + t, .035); poner(sfx, campana(100, .8), ini(n) + t + .09, .03)
# Grabaciones reales (earshot, libres para uso comercial): campana de iglesia, fuegos artificiales y gente
def real(n, z, v=1, d=None, sale=.6):
    with wave.open(str(Path(__file__).parent / f"sonidos/{n}.wav")) as w: x = np.frombuffer(w.readframes(w.getnframes()), "<i2").reshape(-1, 2) / 32768
    x = x / (np.sqrt((x ** 2).mean()) + 1e-9) * .05; x = x[:int(d * SR)] if d else x; k = min(len(x), int(sale * SR)); x = x.copy(); x[-k:] *= np.linspace(1, 0, k)[:, None]
    i = max(0, int(z * SR)); x = x[:max(0, len(sfx) - i)]; sfx[i:i + len(x)] += x * v
def sube(z, n=10, v=.12, base=72, paso=.07):
    for k in range(n): poner(sfx, marimba(base + [0, 2, 4, 7, 9][k % 5] + 12 * (k // 5), .22), z + k * paso, v)
def tiza(z, n=3):
    for k in range(n): t = T(.09); poner(sfx, rng.normal(0, 1, len(t)) * np.sin(np.pi * t / .09) ** 2, z + k * .17, .1); poner(sfx, clic(), z + k * .17, .22)
def carta(z): poner(sfx, soplo(.1, False), z, .3); poner(sfx, clic(), z + .05, .35)
mazo(dice(1, "perdiste") - .1, .8); X(dice(3, "regla") - .1, .5); sube(ini(4) + .5, 10, .1); X(dice(4, "nadie") - .1, .5); mazo(dice(6, "agarrate") - .1, .6)
X(dice(7, "millon") - .1, .7); tictac(dice(7, "si"), ini(8) - .2, .5, .13); tictac(dice(8, "pues"), ini(9) - .2, .25, .1); mazo(dice(9, "casi") - .1, .7); mazo(dice(11, "mil", 2) - .15, .7); foto(dice(11, "noticias") - .1)
sube(dice(12, "cada") - .1, 5, .16); real("campana", dice(13, "hungria") - .2, .5, 2.6, 1.2)
for k in range(4): caja(dice(13, "duplicaban") - .1 + k * .45, .5 + k * .15)
caja(dice(15, "billete") - .1); sube(dice(15, "un", 3) - .1, 14, .09, 72, .09); mazo(dice(16, "millones") - .1, .5); mazo(dice(16, "doce") - .1, .6); X(dice(17, "numero") - .1, .6)
for p, v in (("un", 1), ("dos", 1), ("cuatro", 1)): gota(dice(19, p, v))
sube(dice(19, "siempre") - .1, 15, .1, 67, .1); mazo(dice(21, "pero") - .1, .6); X(dice(21, "dieciocho") - .15, .6); mazo(dice(22, "no") - .1, .6); poner(sfx, soplo(1.1), dice(23, "cohete") - .6, .5)
for k in range(9): carta(dice(24, "mezclala") - .1 + k * .1)
X(dice(24, "nadie") - .1, .6); mazo(ini(26) + .1, .7); sube(dice(26, "numero") - .1, 12, .09); tictac(dice(27, "una", 2), dice(27, "ahora") - .2, .5, .12); real("gente", dice(27, "mil") - .2, .45, 3, 1.2)
lluvia(dice(29, "arena") - .4, ini(30) + .5, .05); X(dice(30, "no") - .1, .4); lluvia(dice(31, "relleno") - .4, ini(32) - .1, .06); sube(dice(34, "sesenta") - .1, 14, .09); X(dice(35, "gugol") - .15, .9)
X(dice(36, "mas", 2) - .1, .5); foto(dice(38, "google") - .1); sube(dice(39, "ceros") - .1, 12, .1); mazo(dice(41, "no") - .15, .8); poner(sfx, soplo(1.3), dice(42, "salimos") - .4, .5)
for k in range(5): mazo(dice(43, "torres") - .2 + k * .13, .35)
X(dice(44, "veintisiete") - .1, .5); mazo(dice(45, "cuarto") - .1, .7); sube(dice(46, "escalera") - .5, 14, .1, 64, .1); X(dice(46, "graham") - .1, .8); lluvia(ini(47), ini(48) - .2, .05)
foto(dice(48, "guinness") - .1); trueno(dice(49, "agujero") - .15, .8); mazo(ini(50) + 1.2, .5); X(dice(51, "siete") - .15, .9); mazo(dice(52, "ridiculo") - .2, .9)
for p in ("primero", "segundo", "tercero"): gota(dice(53, p))
mazo(dice(53, "acaba") - .1, .8); sube(dice(56, "turnos") - .1, 16, .09, 60, .1); X(dice(56, "arbol") - .1, .8); trueno(dice(57, "abismo") - .1, .7)
ring(ini(58) + .15, 1); ring(dice(58, "gana") - .5, .8); tiza(dice(59, "uno") - .1, 1); tiza(dice(59, "llena"), 9); tiza(dice(59, "borra"), 4); real("fuegos", dice(59, "explotar") - .2, .7, 2.2, .8)
tiza(dice(61, "escribio"), 5)
for p in ("numero", "mayor", "describir", "gugol"): tiza(dice(61, p) - .2, 4)
real("gente", dice(62, "gano") - .2, .8, 2.2, .8); X(dice(62, "gano") - .15, .9); bip(dice(63, "computador")); bip(dice(63, "computador") + .5); cierre(dice(63, "computador") + .9)
X(dice(64, "infinito") - .1, .9); mazo(dice(65, "no") - .1, .6); sube(dice(65, "primer") - .1, 15, .09, 64, .12); X(dice(66, "infinitos") - .1, .5); mazo(dice(67, "no") - .1, 1)
X(dice(68, "mas") - .1, 1); real("fuegos", ini(69) - .05, .8, ini(70) - ini(69), .5); real("gente", ini(69) - .05, .6, ini(70) - ini(69), .5); tiza(dice(70, "tiza") - .1, 2); X(dice(70, "sumando") - .1, .5)
X(dice(71, "ajolu") - .1, .9); caja(dice(72, "dolares") - .1); tictac(dice(72, "solo"), dice(72, "es") - .1, .4, .1); real("fuegos", D["fin"] + .4, .4)
for k, z in enumerate((72, 76, 79, 84, 88)): poner(sfx, campana(z), dice(73, "curiosidades") + k * .06, .07, (k - 2) / 3)

L = int(.9 * SR); env = np.exp(-np.arange(L) / SR * 6); n = 1 << int(np.ceil(np.log2(len(mus) + L)))
out = np.zeros((N, 2))
for c in range(2):
    ir = np.convolve(rng.normal(0, 1, L), np.ones(5) / 5, "same") * env; ir /= np.sqrt((ir ** 2).sum()); s = mus[:, c] + sfx[:, c] * .9
    out[:, c] = (s + .16 * np.fft.irfft(np.fft.rfft(s, n) * np.fft.rfft(ir, n), n)[:len(s)])[:N]
out[-int(.05 * SR):] *= np.linspace(1, 0, int(.05 * SR))[:, None]; out = np.tanh(out * 1.1); out *= .75 / np.abs(out).max()
with wave.open(sys.argv[1], "wb") as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype("<i2").tobytes())
