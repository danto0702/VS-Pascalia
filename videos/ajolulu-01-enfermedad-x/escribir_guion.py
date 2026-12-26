#!/usr/bin/env python3
"""Fuente unica del guion: genera guion.json y guion.md en esta carpeta."""
import json, pathlib
A = pathlib.Path(__file__).parent
T = "#12B5C4"; N = "#1B1040"; Y = "#FFD23F"; R = "#FF5C7A"
# id, nombre, fin, narracion, texto, enfasis, visual, ambiente, (mov, plano), (luz, color, pos), transicion, sonido
E = [
 ("Gancho: la pregunta", 2.6, "¿Sabías que existe la Enfermedad X?", "Enfermedad X", "X",
  "Ajolulu (pose 7, asombro) sale de golpe desde abajo con las manos en las mejillas. Detrás, una X gigante amarilla late una vez. El título ya está completo en el primer fotograma",
  "Laboratorio oscuro, frascos con burbujas turquesa", ("golpe", "primer plano"), ("Foco amarillo que sale de la X", Y, "centro"), "corte", "Golpe grave y campanita"),
 ("El misterio", 7.0, "No tiene síntomas conocidos. Ni cura. Ni un solo enfermo.", "0 enfermos", "0",
  "Una ficha médica con tres casillas: termómetro, frasco y cama. Cada casilla se tacha con una X al nombrarla y la cama queda vacía. Ajolulu (pose 8, duda) mira la ficha",
  "Estantes que se apagan uno a uno", ("acercar", "plano medio"), ("Luz fría sobre la ficha", T, "arriba"), "corte", "Tres trazos de marcador, uno por casilla"),
 ("La contradicción", 13.0, "Y aun así, la Organización Mundial de la Salud la puso en su lista de prioridades.", "En la lista\nde la OMS", "OMS",
  "Un pergamino baja con líneas de texto simuladas. La última línea se escribe sola: una X que brilla. Bip-9 (pose 7, sorpresa) la ilumina con su pantalla",
  "Mapa del mundo de puntos, muy tenue", ("acercar", "plano general corto"), ("Resplandor cian de la pantalla de Bip-9", T, "derecha"), "barrido", "Papel que se desenrolla y pitido"),
 ("La duda de Tinto", 15.6, "A ver… ¿entonces existe o no existe?", "¿Existe o no?", "no",
  "Doña Clara (pose 10, escéptica) entra desde la izquierda con Tinto en la mano. La cámara se fija en Tinto: frunce el ceño, habla y suelta una bocanada de vapor con forma de signo de interrogación",
  "Burbujas detenidas en el aire", ("fija", "primer plano de Tinto"), ("Luz pareja y cálida", Y, "izquierda"), "corte", "La música se detiene de golpe y sale un soplido de vapor"),
 ("La revelación", 22.6, "La equis es un espacio en blanco: un microbio que todavía no conocemos y que podría causar una epidemia.", "Un microbio\nsin conocer", "sin conocer",
  "La X se abre como una puerta y deja una silueta redonda punteada con un signo de interrogación. A su alrededor aparecen microbios de colores con nombre tapado; el del centro sigue vacío. Ajolulu (pose 6) lo señala",
  "Fondo violeta con células que flotan despacio", ("acercar", "primer plano de la silueta"), ("Halo violeta y amarillo desde el centro", "#8A5CF6", "centro"), "destello", "Puerta que se abre y nota de misterio"),
 ("El para qué", 28.0, "¿Y para qué ponerle nombre a algo desconocido? Para prepararnos antes de que llegue.", "Prepararse antes", "antes",
  "El Profesor Pluma señala una línea de tiempo: a la derecha espera la silueta con el signo de interrogación; a la izquierda se levanta un escudo pieza por pieza antes de que ella avance",
  "Biblioteca con libros que se ordenan solos", ("paneo-derecha", "plano general corto"), ("Luz cálida de biblioteca", "#FFB45C", "izquierda"), "barrido", "Piezas que encajan"),
 ("Las familias", 33.8, "Los científicos estudian las cerca de veinticinco familias de virus que ya nos infectan.", "Unas 25\nfamilias", "25",
  "Una cuadrícula de 25 casitas. En cada una se asoma un virus simpático de color distinto. Un contador sube hasta 25 y una lupa pasa por encima",
  "Vecindario de noche con ventanas encendidas", ("alejar", "plano general"), ("Ventanas amarillas sobre azul", Y, "abajo"), "corte", "Teclas suaves, una por casita"),
 ("La meta", 38.1, "Y tienen una meta: crear una vacuna en solo cien días.", "Meta: 100 días", "100",
  "Un calendario pasa sus hojas a toda velocidad y se detiene en 100. La hoja se transforma en un frasco con una curita. Bip-9 (pose 10, celebrando) sube los brazos",
  "Estelas de velocidad hacia el centro", ("golpe", "primer plano"), ("Destello turquesa", T, "centro"), "destello", "Hojas rápidas y campana"),
 ("El alivio", 41.9, "Así que no es una alarma. Es un plan.", "No es alarma.\nEs un plan.", "plan",
  "Una luz roja de alarma gira, se detiene y se convierte en un bombillo amarillo encendido. Ajolulu (pose 9, salto) celebra junto a Doña Clara y Tinto, que se ríen (pose 9)",
  "El laboratorio se enciende por completo", ("alejar", "plano medio"), ("De rojo a amarillo cálido", R, "arriba"), "corte", "Sirena que se apaga y acorde alegre"),
 ("Cierre en bucle", 45.0, "Y tú, ¿qué nombre le pondrías?", "¿Qué nombre\nle pondrías?", "nombre",
  "La X amarilla vuelve al centro con una etiqueta en blanco. Ajolulu (pose 1, saludo) ofrece un marcador. La X late y enlaza con el primer fotograma",
  "Laboratorio que se oscurece como al inicio", ("acercar", "primer plano"), ("Foco amarillo que sale de la X", Y, "centro"), "corte", "Marcador que se destapa y golpe grave"),
]
TI = json.loads((A / "voz/tiempos.json").read_text()); C = TI["escenas"]; K = list(C)
# el texto aparece cuando se dice
DESDE = dict(e02="enfermo", e03="lista", e05="microbio", e06="preparar", e07="veinticinco", e08="cien", e09="alarma", e10="nombre", e04="existe")
esc, t0 = [], 0.0
for i, (n, fin, nar, tx, enf, vis, amb, cam, luz, tr, son) in enumerate(E, 1):
    esc.append(dict(id=f"e{i:02d}", nombre=n, inicio=t0, fin=fin, narracion=nar, texto_pantalla=tx, enfasis=enf, visual=vis, ambiente_lateral=amb,
        camara=dict(movimiento=cam[0], plano=cam[1]), iluminacion=dict(descripcion=luz[0], color=luz[1], posicion=luz[2]), transicion=tr, sonido=son, motor="remotion"))
    x = esc[-1]; x["inicio"], x["fin"] = round(C[x["id"]], 3), round(C[K[i]], 3); x["marcas"] = TI["marcas"][x["id"]]
    if x["id"] in DESDE: x["texto_desde"] = round(max(0, x["marcas"][DESDE[x["id"]]] - .08), 2)
esc[-1]["texto_hasta"] = round(esc[-1]["fin"] - esc[-1]["inicio"] - .4, 2)
g = dict(titulo="La enfermedad que nadie ha visto (y ya tiene nombre)", tema="Qué es la Enfermedad X", nicho="Curiosidades de ciencia", publico="Público general, jóvenes y adultos curiosos",
    objetivo="Que comenten un nombre y sigan el canal", plataformas=["tiktok", "instagram-reels", "youtube-shorts", "facebook-reels", "youtube"], duracion_s=C["fin"], narracion_audio="audio.m4a", fps=30,
    estilo=dict(fondo=N, fondo2="#0E6F86", acento=Y, texto="#FFFFFF", ambientacion="Laboratorio de Ajolulu, de noche misteriosa a luz cálida. Caricatura 2D con contorno negro y borde blanco de calcomanía"),
    miniatura=dict(texto="¿ENFERMEDAD X?", enfasis="x", concepto="Ajolulu asombrado (pose 7) en el centro, con una X amarilla gigante detrás, sobre fondo violeta oscuro", emocion="Asombro y curiosidad"),
    llamada_accion="Escribe en los comentarios qué nombre le pondrías", escenas=esc)
(A / "guion.json").write_text(json.dumps(g, ensure_ascii=False, indent=1) + "\n")
f = lambda x: f"{x:g}".replace(".", ",")
L = [f"# {g['titulo']}", "", f"**Canal:** Ajolulu, video 1 · **Tema:** {g['tema']} · **Público:** {g['publico']}  ", f"**Objetivo:** {g['objetivo']} · **Duración:** {f(round(C['fin'], 1))} s · **Plataformas:** TikTok, Reels, Shorts, Facebook y YouTube  ",
 f"**Estilo:** {g['estilo']['ambientacion']}  ", "**Voz:** Ajolulu (Gemini, voz Puck) narra, rápido y entusiasta. Tinto (Gemini, voz Orus), seco y sarcástico, dice solo la escena e04. **Música:** misterio juguetón con pizzicatos que termina alegre", "", "## Escenas", ""]
for x in esc:
    tx = x["texto_pantalla"].replace("\n", " / ")
    L += [f"### {x['id']} · {x['nombre']} · {f(round(x['inicio'], 1))} a {f(round(x['fin'], 1))} s", f"- **Narración{' (Tinto)' if x['id']=='e04' else ''}:** {x['narracion']}", f"- **Texto en pantalla:** {tx} (destacar «{x['enfasis']}»)", f"- **Visual en el centro:** {x['visual']}", f"- **Ambiente lateral:** {x['ambiente_lateral']}",
      f"- **Cámara:** {x['camara']['plano']}, {x['camara']['movimiento']}", f"- **Iluminación:** {x['iluminacion']['descripcion']}", f"- **Sonido:** {x['sonido']}", f"- **Transición:** {x['transicion']} · **Motor:** Remotion", ""]
L += ["## Miniatura", f"**{g['miniatura']['texto']}** · {g['miniatura']['concepto']}", "", "## Títulos alternativos", "- ¿Sabías que existe la Enfermedad X?", "- La OMS le puso nombre a algo que nadie conoce", "- Enfermedad X: ¿existe o no existe?", "- 100 días para frenar una enfermedad desconocida", "",
 "## Descripción y hashtags", "La Enfermedad X no es una enfermedad que ya esté circulando: es el nombre que la OMS le dio a una posible amenaza que todavía no conocemos. Ajolulu te cuenta para qué sirve. ¿Qué nombre le pondrías tú?", "", "#Ajolulu #EnfermedadX #Curiosidades #Ciencia #SabíasQue", "",
 "## Fuentes", "- «Un microbio desconocido que podría causar una epidemia internacional grave» y su lugar en la lista: OMS, https://www.who.int/activities/prioritizing-diseases-for-research-and-development-in-emergency-contexts", "- Unas 25 familias de virus que infectan a las personas: CEPI, https://cepi.net/cepi-30-explained-vaccines-and-viral-families", "- Meta de una vacuna en 100 días: CEPI, https://cepi.net/100-days", "",
 "## Por confirmar", "- Al subirlo, elegir «No es contenido para niños»: el tema, el lenguaje y el humor van dirigidos a público general.", "- La OMS incluyó la Enfermedad X en 2018 y desde 2022 revisa su lista. Por eso el guion dice «la puso» y no «está». Revisar la página de la OMS antes de publicar.", "- Los 100 días son una meta, no algo ya logrado: no cambiar esa palabra.", ""]
(A / "guion.md").write_text("\n".join(L))
