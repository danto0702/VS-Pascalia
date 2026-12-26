#!/usr/bin/env python3
"""Separa la grabacion por frases, acorta pausas largas y fija los tiempos de todo el video.
Uso: montar.py CARPETA  -> voz.wav y tiempos.json"""
import json, subprocess, sys, wave
import numpy as np
C = sys.argv[1]; VEL = 1.10; TOTAL = 47.0
# silencio extra despues de los momentos que deben respirar
RESPIRO = {"t04": 0.55, "t08": 0.55, "t09": 0.30}
# frase: (parte, inicio, fin, [(silencio ini, fin, duracion nueva)], {marca: segundo original})
F = [
 ("t01", 1, 0.28, 4.55, [], {"pregunta": 2.16}),
 ("t03", 1, 5.05, 11.25, [], {"volcan": 7.20, "ballena": 8.48, "miedo": 10.00}),
 ("t04", 1, 12.07, 17.45, [(12.99, 13.46, .3), (14.71, 15.86, .75), (16.08, 16.63, .15)], {"pregunta": 15.84}),
 ("t05", 2, 0.22, 5.00, [(2.88, 3.52, .5)], {"cero": 3.52}),
 ("t06", 2, 5.98, 17.50, [(8.55, 9.50, .55), (11.03, 11.38, .2), (12.26, 12.86, .5), (14.42, 14.71, .29), (15.53, 16.21, .5)], {"detras": 9.44, "madre": 13.04, "abuelo": 14.72, "nino": 16.16}),
 ("t07", 3, 0.36, 6.45, [], {}),
 ("t08", 3, 7.57, 14.48, [(9.93, 11.08, .6), (11.63, 12.29, .45)], {"pregunta": 12.24}),
 ("t09", 3, 15.70, 19.18, [(16.63, 17.64, .5), (17.84, 18.28, .1)], {"pregunta": 17.60}),
 ("t10", 3, 20.13, 21.88, [], {}),
]
wavs = {}
for i in (1, 2, 3):
    with wave.open(f"{C}/p{i}.wav") as w:
        SR = w.getframerate(); wavs[i] = np.frombuffer(w.readframes(w.getnframes()), "<i2").astype(float)
frases = []
for t, p, a, b, pausas, marcas in F:
    trozos, x, m, quitado, nuevas = [], a, wavs[p], 0.0, dict(marcas)
    for s0, s1, d in pausas:
        # se quita el centro del silencio, para no tocar las palabras
        sobra = (s1 - s0) - d; c0 = (s0 + s1 - sobra) / 2
        trozos.append(m[int(x * SR):int(c0 * SR)]); x = c0 + sobra
        for k, v in marcas.items():
            if v >= (s0 + s1) / 2: nuevas[k] -= sobra
    trozos.append(m[int(x * SR):int(b * SR)])
    r = int(.008 * SR)
    for z in range(len(trozos)):
        trozos[z] = trozos[z].copy(); trozos[z][:r] *= np.linspace(0, 1, r); trozos[z][-r:] *= np.linspace(1, 0, r)
    y = np.concatenate(trozos)
    with wave.open(f"{C}/{t}_.wav", "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(y.astype("<i2").tobytes())
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{C}/{t}_.wav", "-af", f"atempo={VEL}", "-ar", "44100", f"{C}/{t}.wav"], check=True)
    frases.append((t, len(y) / SR / VEL, {k: (v - a) / VEL for k, v in nuevas.items()}))
hablado = sum(f[1] for f in frases); COLA = 0.65; INI = 0.08
hueco = (TOTAL - COLA - INI - hablado - sum(RESPIRO.values())) / (len(frases) - 1)
print(f"hablado {hablado:.2f} s, pausa entre frases {hueco:.2f} s")
assert hueco > 0.12
pista = np.zeros(int(44100 * TOTAL)); t0 = INI; ini, fin, mar = {}, {}, {}
for t, d, m in frases:
    with wave.open(f"{C}/{t}.wav") as w: y = np.frombuffer(w.readframes(w.getnframes()), "<i2").astype(float)
    i = int(t0 * 44100); y = y[: len(pista) - i]; pista[i:i + len(y)] += y
    ini[t], fin[t] = t0, t0 + d; mar[t] = {k: t0 + v for k, v in m.items()}; t0 += d + hueco + RESPIRO.get(t, 0)
with wave.open(f"{C}/voz.wav", "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(44100); w.writeframes(np.clip(pista, -32767, 32767).astype("<i2").tobytes())
r = lambda x: round(x * 30) / 30
c = {"e01": 0, "e02": r(mar["t01"]["pregunta"])}
for e, t in (("e03", "t03"), ("e04", "t04"), ("e05", "t05"), ("e06", "t06"), ("e07", "t07"), ("e08", "t08"), ("e09", "t09"), ("e10", "t10")):
    c[e] = r(ini[t] - hueco * 0.6)
c["fin"] = TOTAL
json.dump({"escenas": c, "marcas": mar}, open(f"{C}/tiempos.json", "w"), indent=1)
print(json.dumps(c)); print(json.dumps({k: {a: round(b, 2) for a, b in v.items()} for k, v in mar.items()}))
