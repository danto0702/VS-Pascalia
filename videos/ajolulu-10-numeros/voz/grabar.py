#!/usr/bin/env python3
"""Graba las tomas del guion con Gemini TTS. No repite las que ya existen (borra el .wav para regrabar una).
Uso: grabar.py CARPETA [ajolulu|tinto]. Deja tomas.json (toma -> escenas) y un .wav por toma."""
import base64, contextlib, io, json, re, subprocess, sys, time, wave
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent.parent))
with contextlib.redirect_stdout(io.StringIO()): from escribir_guion import CAP
C = Path(sys.argv[1]); QUE = sys.argv[2:] or ["ajolulu", "tinto"]
AJ = "Di esto como un ajolote científico joven, con voz masculina juvenil, español latinoamericano neutro, rápido, divertido y fascinado, como quien cuenta un secreto increíble:"
SERIO = "Di esto como un ajolote científico joven, con voz masculina juvenil, español latinoamericano neutro, sereno, serio y respetuoso, como quien cuenta una historia real y triste:"
TI = "Di esto como una taza de café gruñona y sarcástica, voz masculina, español colombiano, seca, incrédula y con humor:"
SUELTAS = set()
tomas, n = [], 0; sueltas = []
for c, (_, esc) in enumerate(CAP):
    for q, nar, *_r in esc:
        n += 1
        if n in SUELTAS: sueltas.append(dict(voz="Orus" if q == "Tinto" else "Puck", modelo="gemini-2.5-flash-preview-tts" if q == "Tinto" else "gemini-3.1-flash-tts-preview", estilo=TI if q == "Tinto" else AJ, cap=-2, escenas=[n], textos=[nar], id=f"s{n}")); continue
        if q == "Tinto":
            g = [x for x in tomas if x["voz"] == "Orus"]
            if not g or len(g[-1]["escenas"]) >= 6: tomas.append(dict(voz="Orus", modelo="gemini-2.5-flash-preview-tts", estilo=TI, cap=-1, escenas=[], textos=[])); g = [tomas[-1]]
        else:
            g = [x for x in tomas if x["cap"] == c]
            if not g or sum(len(t.split()) for t in g[-1]["textos"]) + len(nar.split()) > 200: tomas.append(dict(voz="Puck", modelo="gemini-3.1-flash-tts-preview", estilo=AJ, cap=c, escenas=[], textos=[])); g = [tomas[-1]]
        g[-1]["escenas"].append(n); g[-1]["textos"].append(nar)
na = nt = 0
for t in tomas:
    if t["voz"] == "Orus": nt += 1; t["id"] = f"t{nt}"
    else: na += 1; t["id"] = f"a{na:02d}"
# escenas regrabadas: sustituyen a la version de su toma original
REGRABAR = [5, 47, 68, 71]  # la 68 usa la toma del Short (misma frase)
DECIR = {"el ajolugúgol": "el ajolu gúgol"}  # como se escribe para que lo pronuncie bien
TODAS = [e for _, esc in CAP for e in esc]
tomas += sueltas
for e in REGRABAR:
    ti = TODAS[e - 1][0] == "Tinto"
    tomas.append(dict(voz="Orus" if ti else "Puck", modelo="gemini-2.5-flash-preview-tts" if ti else "gemini-3.1-flash-tts-preview", estilo=TI if ti else AJ, cap=99, escenas=[e], textos=[TODAS[e - 1][1]], id=f"r{e}"))
(C / "tomas.json").write_text(json.dumps(tomas, ensure_ascii=False, indent=1))
def pedir(t):
    dicho = "\n\n".join(t["textos"])
    for a, b in DECIR.items(): dicho = dicho.replace(a, b)
    c = {"contents": [{"parts": [{"text": t["estilo"] + "\n\n" + dicho}]}], "generationConfig": {"responseModalities": ["AUDIO"], "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": t["voz"]}}}}}
    r = subprocess.run(["curl", "-sS", "-m", "150", "-H", "x-goog-api-key: relleno", "-H", "content-type: application/json", "-d", json.dumps(c), f"https://generativelanguage.googleapis.com/v1beta/models/{t['modelo']}:generateContent"], capture_output=True, text=True)
    try:
        p = json.loads(r.stdout)["candidates"][0]["content"]["parts"][0]["inlineData"]; b = base64.b64decode(p["data"])
    except Exception: return (r.stdout or r.stderr)
    f = C / f"{t['id']}.wav"
    if b[:4] == b"RIFF": f.write_bytes(b)
    else:
        with wave.open(str(f), "wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(int(re.search(r"rate=(\d+)", p["mimeType"]).group(1))); w.writeframes(b)
for t in tomas:
    if (t["voz"] == "Orus") != ("tinto" in QUE) and len(QUE) == 1 or (C / f"{t['id']}.wav").exists(): continue
    for k in range(5):
        e = pedir(t)
        if not e: print(t["id"], "ok", t["escenas"], sum(len(x.split()) for x in t["textos"]), "palabras", flush=True); time.sleep(6); break
        m = re.search(r'"quotaId": "([^"]+)"', e); print(t["id"], "reintento", m.group(1) if m else e[:300].replace("\n", " "), flush=True)
        if m and "PerDay" in m.group(1): print("LIMITE DIARIO", re.findall(r'"quotaValue": "(\d+)"', e), flush=True); sys.exit(2)
        time.sleep(35)
print("FIN", QUE, flush=True)
