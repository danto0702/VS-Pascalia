#!/usr/bin/env python3
"""Transcribe en este equipo, gratis (faster-whisper). Uso: transcribir.py AUDIO SALIDA.json [modelo]"""
import json, subprocess, sys
import numpy as np
from faster_whisper import WhisperModel
m = WhisperModel(sys.argv[3] if len(sys.argv) > 3 else "small", device="cpu", compute_type="int8", cpu_threads=4)
x = subprocess.run(["ffmpeg", "-v", "error", "-i", sys.argv[1], "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True, check=True).stdout
s, i = m.transcribe(np.frombuffer(x, np.float32), language="es", word_timestamps=True, beam_size=5, condition_on_previous_text=False)
w = [dict(text=x.word.strip(), start=round(x.start, 2), end=round(x.end, 2)) for y in s for x in y.words]
json.dump(dict(duration=i.duration, text=" ".join(x["text"] for x in w), segments=w), open(sys.argv[2], "w"), ensure_ascii=False); print(" ".join(x["text"] for x in w))
