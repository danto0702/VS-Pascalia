#!/usr/bin/env python3
"""Guion del Short: resumen propio de todo el video (no son fragmentos del largo) y grabacion de sus voces.
Uso: guion_short.py CARPETA. Despues: oir.py CARPETA small; montar.py CARPETA .3"""
import base64, json, re, subprocess, sys, time, wave
from pathlib import Path
A, T = "Puck", "Orus"
# Bucle: la ultima frase queda abierta y se completa con la primera.
GUION = [
 (A, "Esta imagen esconde un mensaje. ¿Lo ves?"),
 (A, "Quienes lo encontraron llegaron a un pato, a un teléfono, y a carteles con una cigarra en varios países."),
 (T, "¿Un pato?"),
 (A, "Buscaban personas muy inteligentes. Miles lo intentaron. Muy pocos entraron. Uno contó que el premio era… ¡tarea!"),
 (A, "Y dejaron un libro en runas que nadie ha podido leer completo."),
 (A, "¿Quién lo hizo? Nadie lo ha demostrado. Solo sabemos que todo empezó con…"),
]
AJ = "Di esto como un ajolote científico joven, con voz masculina juvenil, español latinoamericano neutro, rápido, divertido y fascinado, como quien cuenta un secreto increíble:"
TI = "Di esto como una taza de café gruñona y sarcástica, voz masculina, español colombiano, seca, incrédula y con humor:"
if __name__ == "__main__":
    C = Path(sys.argv[1]); tomas = []
    for v, m, s, i in ((A, "gemini-3.1-flash-tts-preview", AJ, "a01"), (T, "gemini-2.5-flash-preview-tts", TI, "t1")):
        g = [(n, x) for n, (q, x) in enumerate(GUION, 1) if q == v]; tomas.append(dict(voz=v, modelo=m, estilo=s, id=i, escenas=[n for n, _ in g], textos=[x for _, x in g]))
    (C / "tomas.json").write_text(json.dumps(tomas, ensure_ascii=False, indent=1))
    for t in tomas:
        f = C / f"{t['id']}.wav"
        if f.exists(): continue
        c = {"contents": [{"parts": [{"text": t["estilo"] + "\n\n" + "\n\n".join(t["textos"])}]}], "generationConfig": {"responseModalities": ["AUDIO"], "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": t["voz"]}}}}}
        for k in range(4):
            r = subprocess.run(["curl", "-sS", "-m", "150", "-H", "x-goog-api-key: relleno", "-H", "content-type: application/json", "-d", json.dumps(c), f"https://generativelanguage.googleapis.com/v1beta/models/{t['modelo']}:generateContent"], capture_output=True, text=True)
            try: p = json.loads(r.stdout)["candidates"][0]["content"]["parts"][0]["inlineData"]; b = base64.b64decode(p["data"])
            except Exception: print(t["id"], "reintento", (r.stdout or r.stderr)[:200]); time.sleep(20); continue
            if b[:4] == b"RIFF": f.write_bytes(b)
            else:
                with wave.open(str(f), "wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(int(re.search(r"rate=(\d+)", p["mimeType"]).group(1))); w.writeframes(b)
            print(t["id"], "ok"); break
