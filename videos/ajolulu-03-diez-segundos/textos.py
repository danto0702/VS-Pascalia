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
VIDEOS = {
 "1-largo": ("¿Y si vieras el futuro 10 segundos antes?", "Tu celular se resbala… pero tú ya tienes la mano abajo, porque lo viste caer hace diez segundos. ¿En qué serías invencible? ¿Qué cosas horribles te pasarían? ¿Y cuál es el enemigo que ni con este superpoder podrías ver?\n\nAjolulu y Tinto lo averiguan con penaltis, cosquillas, temblores, una paradoja y un pingüino.\n\nCapítulos\n" + "\n".join(caps) + "\n\nFuentes\n" + "\n".join(f"• {a}: {b}" + (f" {c}" if c else "") for a, b, c in FUENTES) + "\n\nSi tuvieras este poder por un solo día, ¿en qué lo usarías primero? Te leo en los comentarios.\n\nVoces creadas con inteligencia artificial. Animación hecha con código.\n\n" + HT + " #Futuro #Cerebro"),
 "2-resumen": ("¿10 segundos perfectos o 10 años borrosos? 🔮", "Ver el futuro diez segundos antes te haría invencible… hasta que intentas usarlo para lo importante.\n\n¿Tú qué elegirías?\n\nEl video completo está en el canal 👆\n\n" + HT + " #Futuro #Shorts"),
 "3-portero": ("¿Por qué el portero se lanza antes de ver el balón? ⚽", "El balón tarda cerca de medio segundo en llegar. El portero necesita más. La cuenta no da… a menos que veas el futuro.\n\nEl video completo está en el canal 👆\n\n" + HT + " #Fútbol #Shorts"),
 "4-cerebro": ("Tu cerebro ya ve el futuro (y no te avisó) 🧠", "Lo que llamas «ahora» es, en parte, una predicción. Por eso no puedes hacerte cosquillas.\n\nEl video completo está en el canal 👆\n\n" + HT + " #Cerebro #Shorts"),
 "5-paradoja": ("Si evitas el futuro… ¿qué fue lo que viste? 🤯", "Ves que el celular se va a caer. Lo atrapas. Entonces nunca se cayó. ¿Y qué fue lo que viste?\n\nEl video completo está en el canal 👆\n\n" + HT + " #Paradoja #Shorts"),
}
if __name__ == "__main__":
    (D / "textos.json").write_text(json.dumps({k: dict(titulo=a, texto=b) for k, (a, b) in VIDEOS.items()}, ensure_ascii=False, indent=1))
    (D / "publicar.md").write_text("# Textos para publicar\n\n" + "\n\n".join(f"## {k}\n\n**{a}** ({len(a)} letras)\n\n{b}" for k, (a, b) in VIDEOS.items()) + "\n")
    print(len(subs), "subtitulos,", max(len(x[2]) for x in subs), "letras el mas largo"); print("\n".join(caps)); print({k: (len(a), len(b)) for k, (a, b) in VIDEOS.items()})
