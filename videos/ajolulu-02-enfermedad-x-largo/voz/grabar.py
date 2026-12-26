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
tomas, n = [], 0
for c, (_, esc) in enumerate(CAP):
    for q, nar, *_r in esc:
        n += 1
        if q == "Tinto":
            g = [x for x in tomas if x["voz"] == "Orus"]
            if not g or len(g[-1]["escenas"]) >= 6: tomas.append(dict(voz="Orus", modelo="gemini-2.5-flash-preview-tts", estilo=TI, cap=-1, escenas=[], textos=[])); g = [tomas[-1]]
        else:
            g = [x for x in tomas if x["cap"] == c]
            if not g or sum(len(t.split()) for t in g[-1]["textos"]) + len(nar.split()) > 200: tomas.append(dict(voz="Puck", modelo="gemini-3.1-flash-tts-preview", estilo=SERIO if c == 3 else AJ, cap=c, escenas=[], textos=[])); g = [tomas[-1]]
        g[-1]["escenas"].append(n); g[-1]["textos"].append(nar)
na = nt = 0
for t in tomas:
    if t["voz"] == "Orus": nt += 1; t["id"] = f"t{nt}"
    else: na += 1; t["id"] = f"a{na:02d}"
# el capitulo de Panzi va escena por escena: Google corta la toma larga
tomas = [y for t in tomas for y in ([{**t, "id": t["id"] + "abcdefgh"[i], "escenas": [e], "textos": [x]} for i, (e, x) in enumerate(zip(t["escenas"], t["textos"]))] if t["cap"] == 3 else [t])]
# escenas regrabadas: sustituyen a la version de su toma original
REGRABAR = {11: "Entonces el covid pasó a la lista con su propio nombre. ¿Y la equis? La equis volvió a quedar vacía… Esperando… al siguiente.",
 38: "Y tres: que llegue a todos. Una vacuna que solo tienen algunos países deja la puerta abierta para el resto. Pero ojo: la meta, la meta de los cien días, todavía no se ha alcanzado. Es un plan en construcción, y necesita dinero, fábricas y acuerdos entre países."}
tomas += [dict(voz="Puck", modelo="gemini-3.1-flash-tts-preview", estilo=AJ, cap=99, escenas=[e], textos=[x], id=f"r{e}") for e, x in REGRABAR.items()]
(C / "tomas.json").write_text(json.dumps(tomas, ensure_ascii=False, indent=1))
def pedir(t):
    c = {"contents": [{"parts": [{"text": t["estilo"] + "\n\n" + "\n\n".join(t["textos"])}]}], "generationConfig": {"responseModalities": ["AUDIO"], "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": t["voz"]}}}}}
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
