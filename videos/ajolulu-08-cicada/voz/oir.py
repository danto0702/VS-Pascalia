#!/usr/bin/env python3
"""Tiempos de cada palabra con Whisper en este mismo equipo (gratis). Uso: oir.py CARPETA MODELO toma ... -> toma.asr.json"""
import json, subprocess, sys
import numpy as np
from pathlib import Path
from faster_whisper import WhisperModel
C = Path(sys.argv[1]); m = WhisperModel(sys.argv[2], device="cpu", compute_type="int8", cpu_threads=2)
T = {t["id"]: t for t in json.loads((C / "tomas.json").read_text())}
for i in sys.argv[3:] or T:
    s, _ = m.transcribe(np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f"{C}/{i}.wav", "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32), language="es", word_timestamps=True, beam_size=5, condition_on_previous_text=False, initial_prompt="Ajolulu y Tinto cuentan el acertijo de Cicada 3301. Tiberio Claudio César, OutGuess, guess, out, Varsovia, Seúl, Sídney, William Gibson, Joel Eriksson, Marcus Wanner, Rolling Stone, Liber Primus, runas, CIA, cigarra.")
    r = [dict(text=w.word.strip(), start=round(w.start, 3), end=round(w.end, 3)) for x in s for w in x.words]
    (C / f"{i}.asr.json").write_text(json.dumps(dict(segments=r), ensure_ascii=False)); print(i, len(r), "palabras", flush=True)
