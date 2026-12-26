#!/usr/bin/env python3
"""Une las tomas de Ajolulu (p1, p2, p3) y Tinto (pt), fija los tiempos y mide el volumen por fotograma.
Uso: montar.py CARPETA -> voz.wav y tiempos.json"""
import json, subprocess, sys, wave
import numpy as np
C = sys.argv[1]; SR = 44100
W = {}
for i in ("p1", "pt", "p2", "p3"):
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{C}/{i}.wav", "-af", "loudnorm=I=-16:TP=-1.5", "-ac", "1", "-ar", str(SR), f"{C}/_{i}.wav"], check=True)
    with wave.open(f"{C}/_{i}.wav") as w: W[i] = np.frombuffer(w.readframes(w.getnframes()), "<i2").astype(float)
def valle(p, a, b):
    """Punto mas silencioso entre a y b: ahi se corta sin tocar palabras."""
    v = np.convolve(np.abs(W[p][int(a * SR):int(b * SR)]), np.ones(1300) / 1300, "same"); m = 700
    return a + (m + v[m:-m].argmin()) / SR
c1, c2, c3 = valle("p1", 2.45, 2.95), valle("p2", 4.7, 5.35), valle("p3", 4.7, 5.1)
# escena: (toma, inicio, fin, [(silencio ini, fin, duracion nueva)], silencio despues, marcas)
F = [
 ("e01", "p1", 0, c1, [], .10, {"x": 2.08}),
 ("e02", "p1", c1, 7.10, [], .30, {"sintomas": 3.36, "cura": 4.88, "enfermo": 5.68}),
 ("e03", "p2", .22, c2, [], .45, {"oms": 1.44, "lista": 3.60}),
 ("e04", "pt", 0, 4.42, [(.55, .87, .24), (2.83, 3.18, .16)], .45, {"existe": 1.95, "no": 3.36}),
 ("e05", "p2", c2, 11.68, [], .28, {"x": 5.52, "microbio": 7.44, "epidemia": 10.32}),
 ("e06", "p2", 11.98, 16.42, [], .28, {"nombre": 13.0, "preparar": 14.6, "llegue": 15.7}),
 ("e07", "p3", .28, c3, [], .15, {"veinticinco": 2.08, "infectan": 4.0}),
 ("e08", "p3", c3, 8.64, [], .30, {"vacuna": 6.6, "cien": 7.5}),
 ("e09", "p3", 8.86, 11.62, [], .35, {"alarma": 9.8, "plan": 11.1}),
 ("e10", "p3", 12.05, 13.92, [(12.40, 12.78, .30)], .95, {"nombre": 12.9}),
]
t, pista, esc, mar = 0.0, [], {}, {}
for e, p, a, b, pausas, tras, marcas in F:
    x, tr, n = a, [], dict(marcas)
    for s0, s1, d in pausas:
        sobra = s1 - s0 - d; c0 = (s0 + s1 - sobra) / 2; tr.append(W[p][int(x * SR):int(c0 * SR)]); x = c0 + sobra
        for k, v in marcas.items():
            if v >= (s0 + s1) / 2: n[k] -= sobra
    tr.append(W[p][int(x * SR):int(b * SR)]); r = 350; q = []
    for z in tr:
        z = z.copy(); z[:r] *= np.linspace(0, 1, r); z[-r:] *= np.linspace(1, 0, r); q.append(z)
    y = np.concatenate(q + [np.zeros(int(tras * SR))])
    esc[e] = round(t * 30) / 30; mar[e] = {k: round(v - a, 2) for k, v in n.items()}
    pista.append(y); t += len(y) / SR
fin = np.ceil(t * 30) / 30; v = np.concatenate(pista); v = np.r_[v, np.zeros(int(round(fin * SR)) - len(v))]
with wave.open(f"{C}/voz.wav", "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(np.clip(v, -32767, 32767).astype("<i2").tobytes())
k = SR // 30; vol = np.array([np.sqrt((v[i * k:(i + 1) * k] ** 2).mean()) for i in range(len(v) // k)])
vol = np.convolve(vol, [.25, .5, .25], "same"); vol = np.clip(vol / np.percentile(vol, 95), 0, 1)
json.dump({"escenas": {**esc, "fin": round(float(fin), 3)}, "marcas": mar, "volumen": [round(float(z), 2) for z in vol]}, open(f"{C}/tiempos.json", "w"))
print(json.dumps({**esc, "fin": float(fin)})); print(json.dumps(mar)); print("cortes", c1, c2, c3)
