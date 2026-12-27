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
 "1-largo": ("¿Por qué te salen ojeras? (No siempre es el sueño)", "Dormiste ocho horas y en el espejo hay un mapache. ¿Quién es el culpable? Ajolulu y Tinto abren el caso de las ojeras: tres sospechosos, un falso culpable y una prueba que puedes hacer en casa con una lámpara.\n\nVas a descubrir por qué tu sangre nunca es azul, qué pasó cuando 181 personas participaron en un estudio sobre una noche sin dormir, y por qué el pepino funciona… pero no por ser pepino.\n\nCapítulos\n" + "\n".join(caps) + "\n\nFuentes\n" + "\n".join(f"• {a}: {b}" + (f" {c}" if c else "") for a, b, c in FUENTES) + "\n\nEste video es informativo y no reemplaza una consulta. Si la ojera sale en un solo ojo y empeora, o hay dolor o mucha hinchazón, consulta con un médico.\n\n¿La tuya es azul, marrón o sombra? Haz la prueba y cuéntame en los comentarios.\n\nVoces creadas con inteligencia artificial. Animación hecha con código.\n\n" + HT + " #Ojeras #CuerpoHumano"),
 "2-resumen": ("¿Por qué tienes ojeras si dormiste bien? 🦝", "Tres sospechosos: el azul, el marrón y la sombra. ¿Y el sueño? No es tan culpable como parece.\n\n¿Cuál es la tuya?\n\n" + CTA + "\n\n" + HT + " #Ojeras #Shorts"),
 "3-azul": ("Tu sangre nunca es azul (te engaña la luz) 🩸", "La ojera morada no es una mancha: es sangre roja disfrazada por la luz y por una piel finísima.\n\n" + CTA + "\n\n" + HT + " #CuerpoHumano #Shorts"),
 "4-sueno": ("Una noche sin dormir… ¿y las ojeras? Lo midieron 😴", "Todos culpan al sueño. Cuando lo midieron con más gente, llegó la sorpresa. Ojo: fue una sola noche, y dormir bien sigue siendo importante.\n\n" + CTA + "\n\n" + HT + " #Sueño #Shorts"),
 "5-lampara": ("Descubre qué tipo de ojera tienes 🔦", "Solo necesitas un espejo y una lámpara. Es una pista casera, no un diagnóstico.\n\n¿Cuál te salió?\n\n" + CTA + "\n\n" + HT + " #Ojeras #Shorts"),
}
if __name__ == "__main__":
    (D / "textos.json").write_text(json.dumps({k: dict(titulo=a, texto=b) for k, (a, b) in VIDEOS.items()}, ensure_ascii=False, indent=1))
    (D / "publicar.md").write_text("# Textos para publicar\n\n" + "\n\n".join(f"## {k}\n\n**{a}** ({len(a)} letras)\n\n{b}" for k, (a, b) in VIDEOS.items()) + "\n")
    print(len(subs), "subtitulos,", max(len(x[2]) for x in subs), "letras el mas largo"); print("\n".join(caps)); print({k: (len(a), len(b)) for k, (a, b) in VIDEOS.items()})
