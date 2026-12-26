#!/usr/bin/env python3
"""Separa las tomas por escena con ayuda de la transcripcion, las ordena y une.
Uso: montar.py CARPETA [pausa] -> voz.wav, tiempos.json (inicio y palabras por escena) y revision por pantalla."""
import difflib, json, re, subprocess, sys, unicodedata, wave
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import numpy as np
C = Path(sys.argv[1]); PAUSA = float(sys.argv[2]) if len(sys.argv) > 2 else .38; SR = 44100
tomas = json.loads((C / "tomas.json").read_text())
norm = lambda s: re.sub(r"[^a-z0-9]", "", unicodedata.normalize("NFD", s.lower()).encode("ascii", "ignore").decode())
def asr(i):
    f = C / f"{i}.asr.json"
    if not f.exists() or f.stat().st_mtime < (C / f"{i}.wav").stat().st_mtime:
        r = subprocess.run(["curl", "-sS", "-m", "120", "https://api.fish.audio/v1/asr", "-F", f"audio=@{C}/{i}.wav", "-F", "language=es", "-F", "ignore_timestamps=false"], capture_output=True, text=True).stdout
        assert json.loads(r).get("segments"), r[:300]; f.write_text(r)
    return json.loads(f.read_text())["segments"]
with ThreadPoolExecutor(3) as p: S = dict(zip([t["id"] for t in tomas], p.map(asr, [t["id"] for t in tomas])))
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
        z = env[int(a * SR):int(b * SR)]; cortes.append(a + z.argmin() / SR)
    cortes.append(len(x) / SR)
    for k, e in enumerate(t["escenas"]):
        a, b = int(cortes[k] * SR), int(cortes[k + 1] * SR); fuerte = np.flatnonzero(env[a:b] > 260)
        a, b = a + max(0, fuerte[0] - int(.05 * SR)), a + min(b - a, fuerte[-1] + int(.12 * SR))
        y, quita = x[a:b].copy(), []
        if t["cap"] == 3:  # Panzi: las pausas largas se dejan en 0,5 s
            q = np.r_[0, (env[a:b] < 260).astype(int), 0]; d = np.diff(q)
            quita = [((s0 + s1) // 2 - (s1 - s0 - SR // 2) // 2, s1 - s0 - SR // 2) for s0, s1 in zip(np.flatnonzero(d == 1), np.flatnonzero(d == -1)) if s1 - s0 > SR // 2 + 400]
            for s0, n in reversed(quita):
                j, f = np.split(y, [s0]); f = f[n:].copy(); j = j.copy(); j[-200:] *= np.linspace(1, 0, 200); f[:200] *= np.linspace(0, 1, 200); y = np.r_[j, f]
        r = 350; y[:r] *= np.linspace(0, 1, r); y[-r:] *= np.linspace(1, 0, r)
        pal = [(z[3], round(max(0, z[1] - a / SR), 2)) for z in oye if a / SR < (z[1] + z[2]) / 2 < b / SR]
        pal = [(w, round(h - sum(n for s0, n in quita if s0 / SR < h) / SR, 2)) for w, h in pal]
        dicho, debe = [norm(z[0]) for z in pal], [q[0] for q in g if q[1] == k]
        partes[e] = dict(y=y, pal=pal, voz=t["voz"], igual=difflib.SequenceMatcher(None, dicho, debe).ratio(), texto=" ".join(z[0] for z in pal), debe=t["textos"][k])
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
