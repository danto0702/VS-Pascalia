#!/usr/bin/env python3
"""Subtitulos y textos del video largo y del Short, con los tiempos reales. Genera subtitulos.srt, publicar.md y textos/*.txt"""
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
ANTERIOR = "👉 Mira también: ¿Podrías gastar mil millones de dólares en 7 días?\nhttps://youtu.be/PnZRW0pxg8M"
VIDEOS = {
 "1-largo": ("¿Y si fundaras tu propio país con solo 100 personas?", "Tienes una isla, una bandera y cien sillas vacías. ¿A quién sientas primero: al médico, al presidente… o a quien sabe conseguir agua? Ajolulu y Tinto arman un país desde cero, y tiene que llegar vivo al día 30.\n\nVas a descubrir por qué sembrar papas no te salva el primer mes, qué hizo el único médico de una base en la Antártida cuando el paciente era él, y para qué sirve un cuentacuentos cuando falta la comida.\n\n" + ANTERIOR + "\n\nCapítulos\n" + "\n".join(caps) + "\n\nFuentes\n" + "\n".join(f"• {a}: {b}" + (f" {c}" if c else "") for a, b, c in FUENTES) + "\n\nEl país de este video es inventado y el reparto de las 100 sillas es nuestra propuesta: no existe una receta oficial. Los casos reales y las cifras vienen de las fuentes de arriba.\n\n¿Cuál sería tu oficio en ese país? Cuéntame en los comentarios.\n\nVoces creadas con inteligencia artificial. Animación hecha con código.\n\n" + HT + " #TuPropioPaís"),
 "2-resumen": ("¿A quién sentarías primero en tu país? 🏝️", "Tienes una isla y cien sillas vacías. Si eliges mal, tu país no llega al día 30.\n\n¿Qué sabes hacer tú que tu país necesite?\n\n" + CTA + "\n\nY después mira: ¿Podrías gastar mil millones de dólares en 7 días?\n\n" + HT + " #Shorts"),
}
if __name__ == "__main__":
    (D / "textos.json").write_text(json.dumps({k: dict(titulo=a, texto=b) for k, (a, b) in VIDEOS.items()}, ensure_ascii=False, indent=1))
    (D / "publicar.md").write_text("# Textos para publicar\n\n" + "\n\n".join(f"## {k}\n\n**{a}** ({len(a)} letras)\n\n{b}" for k, (a, b) in VIDEOS.items()) + "\n")
    print(len(subs), "subtitulos,", max(len(x[2]) for x in subs), "letras el mas largo"); print("\n".join(caps)); print({k: (len(a), len(b)) for k, (a, b) in VIDEOS.items()})
