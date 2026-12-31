"""Guion del Short del video 9: en bucle, la ultima frase se completa con la primera."""
import base64, json, re, subprocess, sys, time, wave
from pathlib import Path
A, T = "Puck", "Orus"
GUION = [
 (A, "Diciembre significa diez. Entonces, ¿por qué es el mes doce?"),
 (A, "Porque en la antigua Roma, el año empezaba en marzo."),
 (A, "Pero estalló una rebelión, y los jefes debían salir antes a la guerra. Así que adelantaron su año al primero de enero."),
 (T, "¿Entonces brindo por una guerra?"),
 (A, "Quizá sí. Los meses se corrieron, los nombres se quedaron, y por eso todavía…"),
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
