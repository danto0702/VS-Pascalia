#!/usr/bin/env python3
"""Voz con Gemini 3.8 Flash TTS. Uso: voz38.py VOZ SALIDA.wav ESTILO TEXTO
Ajolulu A: Puck, "very high-pitched, squeaky, boyish cartoon character voice, Latin American Spanish accent, fast pace, wide-eyed amazement, big pitch swings, telling an incredible secret, no laughter"
Tinto A: Orus, "taza de café gruñona y sarcástica, voz masculina, español colombiano, seca, incrédula y con humor" """
import json,subprocess,sys,base64
voz,salida,estilo,texto=sys.argv[1:5]
c={"model":"gemini-3.8-flash-tts","input":[{"type":"user_input","content":[{"type":"text","text":texto,"annotations":[{"type":"speech_metadata","style":estilo}]}]}],"response_format":{"type":"audio"},"generation_config":{"speech_config":[{"voice":voz}]}}
r=subprocess.run(["curl","-sS","-m","100","-H","x-goog-api-key: relleno","-H","content-type: application/json","-d",json.dumps(c),"https://generativelanguage.googleapis.com/v1beta/interactions"],capture_output=True,text=True)
try:
    d=json.loads(r.stdout); a=[x for s in d["steps"] if s["type"]=="model_output" for x in s["content"] if x["type"]=="audio"][-1]
    open(salida,"wb").write(base64.b64decode(a["data"])); print(salida,"ok",a.get("mime_type"),d.get("usage",{}).get("total_output_tokens"))
except Exception as e: print(salida,"FALLO",(r.stdout or r.stderr)[:500])
