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
HT = "#Ajolulu #Curiosidades #Historia"
CTA = "El video completo está en el canal 👆"
VIDEOS = {
 "1-largo": ("¿Y si viajaras a la Antigua Roma con tu mochila?", "Año 125. Estás en Roma con un encendedor, un cepillo de dientes, un reloj digital, unos anteojos, una botella y un celular. ¿Te invitan al palacio… o terminas en la hoguera? Ajolulu y Tinto miden cuánto asombras y cuánto peligro corres con cada objeto.\n\nVas a descubrir por qué un juicio por magia incluyó un polvo para los dientes, por qué una hora romana podía durar 75 minutos y qué hacía la máquina de Herón cuando le metías una moneda.\n\nCapítulos\n" + "\n".join(caps) + "\n\nFuentes\n" + "\n".join(f"• {a}: {b}" + (f" {c}" if c else "") for a, b, c in FUENTES) + "\n\nEl viaje y el emperador de este video son inventados. Las leyes, los juicios y los inventos vienen de textos antiguos y de los expertos que los estudian; el vaso irrompible es una leyenda.\n\n¿Qué objeto llevarías tú? Cuéntame en los comentarios.\n\nVoces creadas con inteligencia artificial. Animación hecha con código.\n\n" + HT + " #AntiguaRoma"),
 "2-resumen": ("Viajas a la Antigua Roma con tu mochila. ¿Te salvas? 🎒", "Un encendedor, un reloj y unos anteojos. En Roma, eso te puede convertir en mago… o en un problema.\n\n¿Qué objeto llevarías tú?\n\n" + CTA + "\n\n" + HT + " #AntiguaRoma #Shorts"),
 "3-encendedor": ("Enciendes un encendedor en la Antigua Roma 🔥", "Los romanos sí sabían hacer fuego. Entonces, ¿por qué el tuyo los asustaría tanto?\n\n¿Tú lo encenderías?\n\n" + CTA + "\n\n" + HT + " #AntiguaRoma #Shorts"),
 "4-dientes": ("Un juicio por magia… ¡y le sacaron su pasta de dientes! 🪥", "Le pasó a un escritor romano llamado Apuleyo. Y también le reprocharon tener un espejo.\n\n¿Culpable o inocente?\n\n" + CTA + "\n\n" + HT + " #AntiguaRoma #Shorts"),
 "5-reloj": ("Por qué tu reloj no serviría en la Antigua Roma ⌚", "En verano, una hora romana duraba unos 75 minutos. En invierno, unos 45. Y de la hora sexta viene la palabra siesta.\n\n¿Horas largas o cortas?\n\n" + CTA + "\n\n" + HT + " #AntiguaRoma #Shorts"),
}
if __name__ == "__main__":
    (D / "textos.json").write_text(json.dumps({k: dict(titulo=a, texto=b) for k, (a, b) in VIDEOS.items()}, ensure_ascii=False, indent=1))
    (D / "publicar.md").write_text("# Textos para publicar\n\n" + "\n\n".join(f"## {k}\n\n**{a}** ({len(a)} letras)\n\n{b}" for k, (a, b) in VIDEOS.items()) + "\n")
    print(len(subs), "subtitulos,", max(len(x[2]) for x in subs), "letras el mas largo"); print("\n".join(caps)); print({k: (len(a), len(b)) for k, (a, b) in VIDEOS.items()})
