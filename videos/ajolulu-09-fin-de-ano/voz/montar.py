#!/usr/bin/env python3
"""Separa las tomas por escena con ayuda de la transcripcion, las ordena y une.
Uso: montar.py CARPETA [pausa] -> voz.wav, tiempos.json (inicio y palabras por escena) y revision por pantalla."""
import difflib, json, re, subprocess, sys, unicodedata, wave
from pathlib import Path
import numpy as np
C = Path(sys.argv[1]); PAUSA = float(sys.argv[2]) if len(sys.argv) > 2 else .46; SR = 44100
tomas = json.loads((C / "tomas.json").read_text())
norm = lambda s: re.sub(r"[^a-z0-9]", "", unicodedata.normalize("NFD", s.lower()).encode("ascii", "ignore").decode())
S = {t["id"]: json.loads((C / f"{t['id']}.asr.json").read_text())["segments"] for t in tomas}  # salen de oir.py
partes = {}
for t in tomas:
    i = t["id"]
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{C}/{i}.wav", "-af", "loudnorm=I=-16:TP=-1.5", "-ac", "1", "-ar", str(SR), f"{C}/_{i}.wav"], check=True)
    with wave.open(f"{C}/_{i}.wav") as w: x = np.frombuffer(w.readframes(w.getnframes()), "<i2").astype(float)
    env = np.convolve(np.abs(x), np.ones(882) / 882, "same")
    oye = [(norm(z), s["start"], s["end"], z) for s in S[i] for z in s["text"].split() if norm(z)]
    g = [(norm(z), k) for k, tx in enumerate(t["textos"]) for z in tx.split() if norm(z)]
    par = {}
    for a, b, n in difflib.SequenceMatcher(None, [z[0] for z in g], [z[0] for z in oye], autojunk=False).get_matching_blocks():
        for k in range(n): par[a + k] = b + k
    cortes = [0.0]
    for k in range(1, len(t["textos"])):
        j = next(q for q, z in enumerate(g) if z[1] == k)
        antes = max(q for q in par if q < j); desp = min(q for q in par if q >= j)
        a, b = oye[par[antes]][2] - .12 + .22 * (j - 1 - antes), oye[par[desp]][1] + .12 - .22 * (desp - j)
        if b - a < .2: a, b = (a + b) / 2 - .25, (a + b) / 2 + .25
        z = env[int(a * SR):int((b + .1) * SR)]; q = np.diff(np.r_[0, (z < 260).astype(int), 0]); hu = max(zip(np.flatnonzero(q == 1), np.flatnonzero(q == -1)), key=lambda h: h[1] - h[0], default=None)
        cortes.append(a + ((hu[0] + hu[1]) / 2 if hu else z.argmin()) / SR)  # el centro del silencio mas largo, para no partir una palabra
    cortes.append(len(x) / SR)
    for k, e in enumerate(t["escenas"]):
        a, b = int(cortes[k] * SR), int(cortes[k + 1] * SR); fuerte = np.flatnonzero(env[a:b] > 260)
        a, b = a + max(0, fuerte[0] - int(.05 * SR)), a + min(b - a, fuerte[-1] + int(.12 * SR))
        y, quita = x[a:b].copy(), []
        if True:  # las pausas largas se dejan en 0,7 s
            q = np.r_[0, (env[a:b] < 260).astype(int), 0]; d = np.diff(q)
            quita = [((s0 + s1) // 2 - (s1 - s0 - int(.7 * SR)) // 2, s1 - s0 - int(.7 * SR)) for s0, s1 in zip(np.flatnonzero(d == 1), np.flatnonzero(d == -1)) if s1 - s0 > int(.7 * SR) + 400]
            for s0, n in reversed(quita):
                j, f = np.split(y, [s0]); f = f[n:].copy(); j = j.copy(); j[-200:] *= np.linspace(1, 0, 200); f[:200] *= np.linspace(0, 1, 200); y = np.r_[j, f]
        r = 350; y[:r] *= np.linspace(0, 1, r); y[-r:] *= np.linspace(1, 0, r)
        oidas = [z[3] for z in oye if a / SR - .3 < (z[1] + z[2]) / 2 < b / SR]
        # las palabras salen del guion; Whisper solo pone el momento, y las que no reconocio se reparten entre sus vecinas
        qs = [q for q, z in enumerate(g) if z[1] == k]; ws = [w for w in t["textos"][k].split() if norm(w)]
        m = {j: oye[par[q]][1] for j, q in enumerate(qs) if q in par}; m[0] = a / SR + .05; m[len(ws)] = b / SR - .1; ks = sorted(m); pal = []
        for u, v in zip(ks, ks[1:]):
            pesos = np.cumsum([0] + [len(w) + 1 for w in ws[u:v]])
            pal += [(ws[u + z], max(0, m[u] + (m[v] - m[u]) * pesos[z] / pesos[-1] - a / SR)) for z in range(v - u)]
        pal = [(w, round(h - sum(n for s0, n in quita if s0 / SR < h) / SR, 2)) for w, h in pal]
        dicho, debe = [norm(z) for z in oidas], [q[0] for q in g if q[1] == k]
        partes[e] = dict(y=y, pal=pal, voz=t["voz"], igual=difflib.SequenceMatcher(None, dicho, debe).ratio(), texto=" ".join(oidas), debe=t["textos"][k])
pista, esc, pos = [], {}, 0
for e in sorted(partes):
    p = partes[e]; ini = round(pos / SR * 30) / 30
    esc[f"e{e:02d}"] = dict(inicio=round(ini, 3), voz=p["voz"], palabras=p["pal"])
    sig = partes.get(e + 1); extra = .12 if sig and sig["voz"] != p["voz"] else 0
    y = np.r_[p["y"], np.zeros(int((PAUSA + extra) * SR))]; pista.append(y); pos += len(y)
    if p["igual"] < .93: print(f"REVISAR {e} ({p['igual']:.2f})\n  dice: {p['texto']}\n  debe: {p['debe']}")
v = np.concatenate(pista); fin = np.ceil(len(v) / SR * 30) / 30; v = np.r_[v, np.zeros(int(round(fin * SR)) - len(v))]
with wave.open(str(C / "voz.wav"), "wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(np.clip(v, -32767, 32767).astype("<i2").tobytes())
k = SR // 30; vol = np.array([np.sqrt((v[i * k:(i + 1) * k] ** 2).mean()) for i in range(len(v) // k)]); vol = np.clip(np.convolve(vol, [.25, .5, .25], "same") / np.percentile(vol, 95), 0, 1)
(C / "tiempos.json").write_text(json.dumps(dict(escenas=esc, fin=round(float(fin), 3), volumen=[round(float(z), 2) for z in vol]), ensure_ascii=False))
print(len(partes), "escenas ·", f"{int(fin // 60)}:{fin % 60:04.1f}")
