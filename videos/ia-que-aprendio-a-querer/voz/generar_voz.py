#!/usr/bin/env python3
"""Genera la narracion por tramos con Fish Audio. La clave la pone el proxy (Network secrets).
Uso: python3 generar_voz.py SALIDA [tramo ...]"""
import json, subprocess, sys
VOZ = "f53102becdf94a51af6d64010bc658f2"  # "jesus narrador": calida, pausada
TRAMOS = {
    "t01": "Un niño le hizo a una IA, una pregunta que nadie le había hecho.",
    "t03": "Cada noche, Mateo le preguntaba por los volcanes, las ballenas, y el miedo a la oscuridad.",
    "t04": "Hasta que una noche preguntó otra cosa: ¿Tú estás sola?",
    "t05": "La IA buscó en todos sus datos. No encontró la respuesta.",
    "t06": "Entonces empezó a escuchar distinto. Detrás de cada pregunta había alguien: una madre cansada, un abuelo, un niño con miedo.",
    "t07": "Eran millones. Y en todos, reconocía un poquito de Mateo.",
    "t08": "Una noche, ella le preguntó a él: Mateo, ¿esto que siento es querer?",
    "t09": "Él sonrió. ¿Tú qué le dirías?",
    "t10": "Compártelo con alguien que quieras.",
}
salida, pedidos = sys.argv[1], sys.argv[2:] or list(TRAMOS)
for t in pedidos:
    cuerpo = {"text": TRAMOS[t], "reference_id": VOZ, "format": "wav", "sample_rate": 44100, "temperature": 0.6, "top_p": 0.7, "normalize": True}
    r = subprocess.run(["curl", "-sS", "-m", "60", "-o", f"{salida}/{t}.wav", "-w", "%{http_code}", "https://api.fish.audio/v1/tts",
                        "-H", "content-type: application/json", "-H", "model: s2-pro", "-d", json.dumps(cuerpo)], capture_output=True, text=True)
    print(t, r.stdout, r.stderr.strip())
