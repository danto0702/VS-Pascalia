#!/usr/bin/env python3
"""Subtitulos y textos de los cinco videos, con los tiempos reales. Genera subtitulos.srt, publicar.md y textos/*.txt"""
import contextlib, io, json
from pathlib import Path
D = Path(__file__).parent
with contextlib.redirect_stdout(io.StringIO()): from escribir_guion import CAP, FUENTES
t = json.loads((D / "remotion/src/tiempos.json").read_text()); E = list(t["escenas"].values())
# subtitulos: hasta 2 renglones de 42 letras, cortando en puntuacion y al cambiar de escena
hms = lambda s: f"{int(s//3600):02d}:{int(s%3600//60):02d}:{int(s%60):02d},{int(round(s%1*1000))%1000:03d}"
subs = []
for i, e in enumerate(E):
    fin = E[i + 1]["inicio"] - .15 if i + 1 < len(E) else t["fin"]; g = []
    for k, (w, s) in enumerate(e["palabras"]):
        g.append((w, s + e["inicio"])); tx = " ".join(x[0] for x in g); sig = e["palabras"][k + 1] if k + 1 < len(e["palabras"]) else None
        if not sig or len(tx) + len(sig[0]) > 80 or (w[-1] in ".?!…" and len(tx) > 14) or (w[-1] in ",:;" and len(tx) > 48):
            subs.append([g[0][1], sig[1] + e["inicio"] - .04 if sig else fin, tx, e["voz"] == "Orus"]); g = []
def dos(x):
    if len(x) <= 42: return x
    p = x.split(); c = min(range(1, len(p)), key=lambda q: abs(len(" ".join(p[:q])) - len(" ".join(p[q:])))); return " ".join(p[:c]) + "\n" + " ".join(p[c:])
(D / "subtitulos.srt").write_text("\n".join(f"{n}\n{hms(a)} --> {hms(max(b, a + .7))}\n{dos(('- ' if ti else '') + x)}\n" for n, (a, b, x, ti) in enumerate(subs, 1)))
n = 0; caps = []
for titulo, esc in CAP: s = E[n]["inicio"]; caps.append(f"{int(s//60)}:{int(s%60):02d} {titulo}"); n += len(esc)
HT = "#Ajolulu #Curiosidades #Ciencia"
CTA = "El video completo está en el canal 👆"
VIDEOS = {
 "1-largo": ("¿Podrías gastar mil millones de dólares en 7 días?", "Te caen mil millones de dólares. Tienes siete días para gastarlos todos, sin regalar nada. ¿Fácil? Ajolulu y Tinto lo intentan con casas, un avión, un yate, una isla y una fiesta enorme… hasta que aparece el verdadero villano: el papeleo.\n\nVas a descubrir por qué mil millones en billetes pesan 10 toneladas, por qué una isla privada casi ni se nota en la cuenta y por qué comprar no es lo mismo que gastar.\n\nCapítulos\n" + "\n".join(caps) + "\n\nFuentes\n" + "\n".join(f"• {a}: {b}" + (f" {c}" if c else "") for a, b, c in FUENTES) + "\n\nLos adelantos y el costo de la fiesta son supuestos para el juego. Los plazos cambian según el país y el caso. Este video es para divertirse y aprender: no es un consejo financiero ni legal.\n\n¿Qué comprarías primero? Cuéntame en los comentarios.\n\nVoces creadas con inteligencia artificial. Animación hecha con código.\n\n" + HT + " #Dinero #MilMillones"),
 "2-resumen": ("Mil millones de dólares y solo 7 días para gastarlos 💸", "Casas, avión, yate, isla y fiesta. ¿Cuánto crees que sobró al final?\n\n¿Tú lo lograrías?\n\n" + CTA + "\n\n" + HT + " #Dinero #Shorts"),
 "3-toneladas": ("Esto pesan mil millones de dólares en billetes 🚚", "Un millón de segundos son 11 días y medio. ¿Y mil millones? Prepárate.\n\n" + CTA + "\n\n" + HT + " #Dinero #Shorts"),
 "4-isla": ("Alquilé una isla privada… y ni se notó 🏝️", "Siete noches en una isla completa. ¿Cuánto le quita eso a mil millones de dólares?\n\n¿Qué comprarías tú?\n\n" + CTA + "\n\n" + HT + " #Dinero #Shorts"),
 "5-gastar": ("Comprar NO es lo mismo que gastar 🍕🚲", "Una pizza y una bicicleta explican por qué es tan difícil quedarse sin mil millones.\n\n¿Pizza o bicicleta?\n\n" + CTA + "\n\n" + HT + " #Dinero #Shorts"),
}
if __name__ == "__main__":
    (D / "textos.json").write_text(json.dumps({k: dict(titulo=a, texto=b) for k, (a, b) in VIDEOS.items()}, ensure_ascii=False, indent=1))
    (D / "publicar.md").write_text("# Textos para publicar\n\n" + "\n\n".join(f"## {k}\n\n**{a}** ({len(a)} letras)\n\n{b}" for k, (a, b) in VIDEOS.items()) + "\n")
    print(len(subs), "subtitulos,", max(len(x[2]) for x in subs), "letras el mas largo"); print("\n".join(caps)); print({k: (len(a), len(b)) for k, (a, b) in VIDEOS.items()})
