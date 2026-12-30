#!/usr/bin/env python3
"""Guion del Short: resumen propio de todo el video (no son fragmentos del largo) y grabacion de sus voces.
Uso: guion_short.py CARPETA. Despues: oir.py CARPETA small; montar.py CARPETA .3"""
import base64, json, re, subprocess, sys, time, wave
from pathlib import Path
A, T = "Puck", "Orus"
GUION = [
 (A, "Fundas un país con cien personas, y tiene que llegar vivo al día treinta. ¿A quién eliges?"),
 (A, "Primero, catorce para el agua y la limpieza. Sin eso, se enferman todos."),
 (A, "Treinta y cuatro para la comida. Las papas tardan unos cien días, así que el primer mes hay reservas… y rábanos."),
 (T, "Qué banquete."),
 (A, "Diez para la salud. Un solo médico no basta: en la Antártida, uno tuvo que operarse a sí mismo."),
 (A, "Veintidós que arreglen todo lo que se rompe. Y diez que enseñen, cuiden y calmen las peleas."),
 (A, "Seis artistas, porque un buen cuento también ayuda a cooperar. Y cuatro comodines, que aprenden de todo."),
 (A, "Día veinte: ¡tormenta! Tu electricista se rompe un brazo, y una comodín conecta los cables."),
 (A, "Día treinta: ¡cien de cien! ¿El secreto? Cada uno sabe su oficio, y también el de alguien más."),
 (A, "¿Y tú, qué oficio tendrías?"),
 (T, "Ministro del Desayuno."),
 (A, "Y si prefieres mil millones de dólares, mira este video."),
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
