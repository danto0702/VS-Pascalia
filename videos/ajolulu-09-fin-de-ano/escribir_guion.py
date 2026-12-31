#!/usr/bin/env python3
"""Guion del video largo: por qué el año se acaba el 31 de diciembre. Genera guion.md con tiempos estimados."""
from pathlib import Path
A, T = "Ajolulu", "Tinto"; RITMO, PAUSA = 2.75, .35
TITULO = "¿Por qué el año se acaba el 31 de diciembre?"
# capitulo: (titulo, [(quien, narracion, texto en pantalla)])
CAP = [
("Mira al cielo", [
 (A, "Treinta y uno de diciembre. Diez, nueve, ocho… Todo el mundo cuenta, abraza y grita. Ahora mira al cielo. ¿Qué cambió allá arriba a medianoche?", "10 · 9 · 8…"),
 (A, "Nada. Ninguna estrella se movió de golpe. La Tierra no cruzó ninguna meta.", "Nada"),
 (T, "¿Me desvelé por nada?", ""),
 (A, "Por una decisión. Alguien escogió esa fecha hace más de dos mil años. Y quizá fue por culpa de una guerra… y de un muro.", "Una guerra y un muro"),
 (A, "Y mientras tú comes uvas, hay países donde el año ni siquiera va a cambiar. En uno de ellos, ahora mismo, es dos mil diecinueve.", "En un país es 2019"),
]),
("Una vuelta sin meta", [
 (A, "Empecemos por lo que sí es real. Un año es una vuelta de la Tierra alrededor del Sol. Son unos novecientos cuarenta millones de kilómetros.", "940 millones de km"),
 (A, "Y vamos rápido: casi treinta kilómetros cada segundo. En lo que dices feliz año, ya avanzamos unos treinta.", "30 km por segundo"),
 (T, "Con razón se me riega el café.", ""),
 (A, "Pero un círculo no tiene principio. Pon el dedo en cualquier punto, da la vuelta, y ahí terminó tu año. Puede ser hoy, en marzo o el día de tu cumpleaños.", "¿Dónde empieza un círculo?"),
 (A, "El cielo sí ofrece cuatro buenos puntos: los dos días en que la noche y el día duran casi lo mismo, el día más largo y el más corto. ¿Y el primero de enero? No es ninguno de los cuatro.", "2 equinoccios · 2 solsticios"),
 (A, "Entonces, ¿quién puso ahí la meta?", "¿Quién puso la meta?"),
]),
("El año que empezaba en marzo", [
 (A, "Haz esta prueba. Septiembre suena a siete. Octubre, a ocho. Noviembre, a nueve. Diciembre, a diez. Ahora cuenta en qué puesto están.", "SEPTiembre · OCTubre · NOViembre · DICiembre"),
 (T, "Nueve, diez, once, doce. ¡Están mal contados!", ""),
 (A, "Estaban bien. Lo que se movió fue el comienzo. Según la tradición, el primer calendario de Roma empezaba en marzo y solo tenía diez meses.", "Marzo = mes 1"),
 (A, "¿Y el invierno? Cuentan que esos días no tenían mes. Se acababa diciembre y, simplemente, se esperaba la primavera.", "Invierno: sin mes"),
 (T, "Dos meses sin fecha. Dos meses sin facturas. Yo me apunto.", ""),
 (A, "Después llegaron enero y febrero a llenar ese hueco. Pero el año de los gobernantes seguía empezando en marzo.", "Enero + Febrero"),
]),
("La guerra del muro", [
 (A, "Roma tenía dos jefes, los cónsules. Mandaban un solo año, y el año llevaba sus nombres. Entraban al cargo el quince de marzo.", "Cónsules: 15 de marzo"),
 (A, "Hasta que en Hispania, la actual España, una ciudad llamada Segeda empezó a construir un muro enorme. Roma dijo: paren. Segeda dijo: no.", "Segeda, Hispania"),
 (T, "Todo esto por una pared.", ""),
 (A, "Roma quería guerra, pero había un problema. Si el jefe entraba en marzo y luego viajaba hasta allá, llegaba tarde para pelear.", "¡Llega tarde!"),
 (A, "La solución: adelantar el cargo. En el año ciento cincuenta y tres antes de Cristo, los cónsules empezaron el primero de enero. Los textos antiguos lo relacionan con esa rebelión, aunque algunos historiadores piensan que hubo más razones.", "153 a. C.: 1 de enero"),
 (T, "¿O sea que brindo por una reunión adelantada?", ""),
 (A, "Más o menos, sí.", ""),
]),
("El año más largo de la historia", [
 (A, "Un siglo después, el calendario era un desastre. Había que ajustarlo a mano, no siempre se hacía, y las fechas ya no cuadraban con las estaciones.", "Calendario desajustado"),
 (A, "Llegó Julio César y lo arregló de un golpe. Para poner todo en su sitio, hizo un año de cuatrocientos cuarenta y cinco días.", "Un año de 445 días"),
 (T, "Cuatrocientos cuarenta y cinco lunes. No, gracias.", ""),
 (A, "Le dijeron el año de la confusión. Y al terminar, el primero de enero, arrancó su calendario nuevo: trescientos sesenta y cinco días, y uno extra cada cuatro años.", "365 días + 1 cada 4 años"),
 (A, "Enero viene de Jano, un dios con dos caras. Una mira hacia atrás y la otra hacia adelante. Justo lo que haces tú cada fin de año.", "Jano → Enero"),
]),
("El día en que nadie se puso de acuerdo", [
 (A, "Fin de la historia, ¿no? Pues no. En la Edad Media, muchos lugares de Europa movieron el año nuevo a fechas religiosas. Unos en Navidad. Otros en Pascua. Otros el veinticinco de marzo.", "25 dic · Pascua · 25 mar"),
 (A, "Podías salir de una ciudad en un año, y llegar a otra en un año distinto. Sin máquina del tiempo.", "¿En qué año estás?"),
 (T, "Y yo que me pierdo con el cambio de hora.", ""),
 (A, "En mil quinientos ochenta y dos, el papa Gregorio trece corrigió otro desajuste. Después del cuatro de octubre vino el quince. Diez días borrados.", "4 oct → 15 oct de 1582"),
 (A, "Inglaterra siguió estrenando año cada veinticinco de marzo por casi dos siglos más. Cuando cambió, mil setecientos cincuenta y uno le quedó de solo doscientos ochenta y dos días.", "1751: solo 282 días"),
 (A, "Poco a poco, por comercio, por conquista o por comodidad, casi todo el planeta aceptó la misma fecha. Pero nadie tuvo que soltar la suya.", "Una fecha para todos"),
]),
("Los otros años nuevos", [
 (A, "Vamos de viaje. China: su fiesta sigue a la Luna y cae entre enero y febrero. En dos mil veintisiete será el seis de febrero, y empieza el año de la cabra.", "China · 6 de febrero"),
 (A, "Irán: el año empieza con la primavera del norte. No a medianoche, sino en el instante exacto del equinoccio. Puede ser a las tres de la tarde.", "Irán · Nowruz · marzo"),
 (T, "Un año nuevo que no trasnocha. Por fin.", ""),
 (A, "Bolivia: el veintiuno de junio, muy cerca de la noche más larga del sur, miles de personas madrugan y levantan las manos para recibir los primeros rayos del Sol. Es el año nuevo andino.", "Bolivia · 21 de junio"),
 (A, "El calendario islámico sigue solo a la Luna. Su año dura unos once días menos, así que su año nuevo va pasando por todas las estaciones.", "Año islámico · 354 o 355 días"),
 (A, "El año nuevo judío llega entre septiembre y octubre. Y celebran con manzana y miel, para que el año sea dulce.", "Rosh Hashaná · sep–oct"),
 (A, "¿Y el país donde es dos mil diecinueve? Etiopía. Su año empieza en septiembre, tiene trece meses y lleva la cuenta con siete u ocho años de diferencia.", "Etiopía · 13 meses"),
 (T, "¿Siete años menos? Empaca, Ajolulu. Me voy joven.", ""),
]),
("Veintiséis horas de medianoche", [
 (A, "Y ni siquiera los que celebramos el treinta y uno lo hacemos juntos. La primera medianoche llega a una isla del Pacífico: Kiritimati. Allá ya es año nuevo cuando en Colombia apenas son las cinco de la mañana.", "Kiritimati · 5:00 a. m. en Colombia"),
 (A, "De los últimos con gente es Samoa Americana, veinticinco horas después. Y una hora más tarde, dos islas sin habitantes. Nadie brinda. Solo los pájaros.", "Samoa Americana · 25 horas después"),
 (A, "Lo mejor: ahí al lado queda Samoa, el país. Tan cerca que se llega en un vuelo corto, pero con un día entero de diferencia.", "Samoa ≠ Samoa Americana"),
 (A, "En dos mil once, Samoa cambió de lado en el mapa del tiempo para negociar mejor con sus vecinos. Se acostaron un jueves veintinueve de diciembre… y despertaron el sábado treinta y uno.", "Jueves 29 → sábado 31"),
 (T, "¿Y al que cumplía el viernes?", ""),
 (A, "Ese año, se quedó sin día de cumpleaños.", "Viernes 30: no existió"),
]),
("Entonces, ¿para qué celebrar?", [
 (A, "Volvamos a la pregunta. ¿Por qué el año se acaba el treinta y uno de diciembre? No por el cielo. Por unos cónsules con prisa, un César con un calendario nuevo y siglos de gente poniéndose de acuerdo.", "Cónsules + César + acuerdo"),
 (A, "Es un invento. Pero también son inventos los cumpleaños, las canciones y los abrazos de medianoche. Y mira todo lo que mueven.", "Un invento que funciona"),
 (T, "Está bien. Pero el brindis, con café.", ""),
 (A, "Y si algo no te salió este año, tranquilo: siempre hay un año nuevo a punto de empezar en algún lugar. Tienes varias oportunidades.", "Siempre hay otro comienzo"),
 (A, "Cuéntame en los comentarios: si tú pudieras escoger, ¿qué día empezaría tu año?", "¿Qué día empezaría TU año?"),
 (A, "Y si quieres conocer de cerca a esos romanos, ya te mandé allá con una mochila. Mira si sobrevives.", "¿Y si viajaras a la Antigua Roma con tu mochila?"),
 (A, "Soy Ajolulu. ¡Feliz año, y curiosidades con branquias!", "¡Curiosidades con branquias!"),
]),
]
EXTRA = """
## Lo que se cuenta con cuidado

- El calendario de diez meses es lo que contaban los propios romanos; algunos historiadores dudan de que fuera exactamente así. Por eso se dice «según la tradición» y «cuentan».
- La guerra de Segeda como causa del 1 de enero es la explicación de los textos antiguos, no una certeza. Se dice en el video.
- «En un país es 2019» vale hasta septiembre de 2027.
- La fecha del año nuevo islámico depende de ver la Luna; no se da un día exacto.

## Video anterior que recomienda

**¿Y si viajaras a la Antigua Roma con tu mochila?** · https://youtu.be/RY18dVqGjL0  
Se menciona en la penúltima frase, y en pantalla aparecen su miniatura y su título.

## Miniatura (distinta a las anteriores)

- **Texto:** «¿POR QUÉ EL AÑO ACABA EL 31?».
- **Dibujo:** un calendario gigante al que se le cae la última hoja, y Ajolulu diminuto colgado de ella. Cielo morado con fuegos artificiales.
- **Diseño:** el calendario ocupa el centro; ni noche verde como Cicada ni isla como el del país.
- **Short:** la palabra DICIEMBRE partida, con un 10 gigante, sobre fondo rojo.
"""
W = "https://en.wikipedia.org/wiki/"
FUENTES = [
 ("Enero, cónsules y Segeda (153 a. C.)", "Encyclopaedia Romana, Universidad de Chicago", "https://penelope.uchicago.edu/encyclopaedia_romana/calendar/consuls.html"),
 ("Dudas sobre la guerra como única causa", "Xataka", "https://www.xataka.com/magnet/no-enero-no-es-el-primer-mes-del-ano-por-culpa-de-segeda-y-numancia"),
 ("Calendario de diez meses y reforma de César", "Observatorio Real de Bélgica", "https://robinfo.oma.be/en/astro-info/calendar/the-roman-and-julian-calendars/"),
 ("El año de 445 días", "IFLScience", "https://www.iflscience.com/46-bce-julius-caesars-year-of-confusion-was-80-days-longer-than-normal-78838"),
 ("Francia y sus varios años nuevos", "Edicto de Rosellón", W + "Edict_of_Roussillon"),
 ("Inglaterra, 25 de marzo y el año de 282 días", "Historic UK", "https://historic-uk.com/HistoryUK/HistoryofBritain/Give-us-our-eleven-days"),
 ("Año nuevo chino 2027", "Royal Museums Greenwich", "https://www.rmg.co.uk/stories/time/lunar-new-year-dates-animals-zodiac"),
 ("Nowruz", "Surfiran", "https://surfiran.com/what-is-nowruz/amp/"),
 ("Año nuevo andino", "Los Tiempos", "https://www.lostiempos.com/oh/actualidad/20250616/willka-kuti-15-espacios-sagrados-recibir-ano-nuevo-andino-bolivia"),
 ("Rosh Hashaná", "Hebcal", "https://www.hebcal.com/holidays/rosh-hashana-2027"),
 ("Etiopía", "SBS", "https://www.sbs.com.au/language/amharic/en/article/unravelling-ethiopias-enigmatic-calendar-the-mystery-of-the-seven-year-age-difference/b7pgy3ml6"),
 ("Primera y última medianoche", "National Geographic", "https://www.nationalgeographic.com/culture/article/new-year-map-first-last-countries-international-date-line"),
 ("Samoa se salta un viernes", "EarthSky", "https://earthsky.org/human-world/friday-december-30-2011-struck-from-samoan-calendar/"),
]
mmss = lambda s: f"{int(s // 60)}:{int(s % 60):02d}"
if __name__ == "__main__" or True:
    t, n, pal, cuerpo, caps = 0.0, 0, {A: 0, T: 0}, [], []
    for titulo, esc in CAP:
        caps.append(f"{mmss(t)} {titulo}"); cuerpo.append(f"\n## {mmss(t)} · {titulo}\n")
        for q, nar, tx in esc:
            n += 1; w = len(nar.split()); pal[q] += w
            cuerpo.append(f"**{n}. {q}** ({mmss(t)})  \n{nar}\n" + (f"\n> **En pantalla:** {tx}\n" if tx else "")); t += w / RITMO + PAUSA
    cab = f"# {TITULO}\n\n**Canal:** Ajolulu, video 9 (largo) · **Formato:** horizontal, YouTube · **Duración estimada:** {mmss(t)} · **Palabras:** {sum(pal.values())}  \n**Voces:** Ajolulu narra ({pal[A]} palabras); Tinto interrumpe ({pal[T]} palabras)\n\n## Capítulos\n\n"
    pie = EXTRA + "\n## Fuentes\n\n" + "\n".join(f"- {a}: " + (f"[{b}]({c})" if c else b) for a, b, c in FUENTES) + "\n"
    Path(__file__).with_name("guion.md").write_text(cab + "\n".join(f"- {c}" for c in caps) + "\n" + "\n".join(cuerpo) + pie)
    print(mmss(t), n, "escenas", pal); print("\n".join(caps))
    import importlib.util as _u
    _s = _u.spec_from_file_location("guion_short", Path(__file__).parent / "voz/guion_short.py"); _m = _u.module_from_spec(_s); _s.loader.exec_module(_m)
    with open(Path(__file__).parent / "guion.md", "a") as _f: _f.write("\n\n## Short: resumen en menos de 30 segundos, en bucle\n\nLa última frase queda abierta y se completa con la primera. Subtítulos grandes y sin tarjeta final. El video recomendado va en la descripción y en «Video relacionado».\n\n" + "\n".join(f"{i}. **{'Ajolulu' if v == 'Puck' else 'Tinto'}:** {t}" for i, (v, t) in enumerate(_m.GUION, 1)) + "\n")
