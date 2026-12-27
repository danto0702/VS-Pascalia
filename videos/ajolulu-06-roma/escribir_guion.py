#!/usr/bin/env python3
"""Guion del video largo: viaje a la Antigua Roma con una mochila. Genera guion.md con tiempos estimados."""
from pathlib import Path
A, T = "Ajolulu", "Tinto"; RITMO, PAUSA = 2.75, .35
TITULO = "¿Y si viajaras a la Antigua Roma con tu mochila?"
# capitulo: (titulo, [(quien, narracion, texto en pantalla)])
CAP = [
("El viaje", [
 (A, "Parpadeas… y estás en la Antigua Roma. Año ciento veinticinco. Solo tienes tu ropa, y una mochila con cosas de todos los días. Y en menos de una hora, un guardia te apunta con una lanza.", "Roma, año 125"),
 (T, "Yo en una hora apenas me despierto.", ""),
 (A, "¿Qué hiciste? Nada grave. Encendiste un encendedor. Pero en Roma, un truco así puede convertirte en mago, en invitado del emperador… o en un problema.", "¿Mago, invitado o peligro?"),
 (A, "Hoy vamos a sacar tus cosas una por una, y a medir dos barras: cuánto asombras, y cuánto peligro corres. Si la roja se llena, adiós.", "Asombro · Peligro"),
 (T, "Apuesto por la roja.", ""),
 (A, "La historia es inventada, y nuestro emperador también. Pero las leyes, los juicios y los inventos que vas a oír están en textos antiguos. Y hay uno sobre pasta de dientes que no vas a creer.", "Historia inventada, datos reales"),
]),
("Un bárbaro con mochila", [
 (A, "Primero, mira a tu alrededor. ¡El Coliseo! Pero espera… está entero. Lleva unos cuarenta y cinco años abierto. En nuestra época está roto. Aquí todavía brilla.", "El Coliseo, casi nuevo"),
 (T, "Yo también vine sin grietas.", ""),
 (A, "La ciudad es gigantesca. Hay historiadores que calculan medio millón de personas, y otros, un millón. Y ahora mismo, todas te miran las piernas.", "Entre medio millón y un millón"),
 (A, "¡Llevas pantalones! Para muchos romanos, eso era ropa de bárbaros, de pueblos lejanos. Sus artistas incluso los pintaban así para que se notara que eran extranjeros.", "Pantalones = extranjero"),
 (T, "Y con tenis rojos. Discretísimo.", ""),
 (A, "Quieres pedir ayuda. ¿Sabes latín? Tampoco suena como en las películas. ¿Recuerdas veni, vidi, vici? Los expertos creen que Julio César diría algo como: ueni, uidi, uiki.", "Veni, vidi, vici → «ueni, uidi, uiki»"),
 (T, "Suena a bebé pidiendo galletas.", ""),
 (A, "Así que eres un extranjero raro, que no se hace entender, y con un bulto amarillo en la espalda. Lo abres. Haces zzzip. Y la gente da un paso atrás. ¡Faltan unos mil ochocientos años para ese cierre!", "¡Zzzip!"),
]),
("El encendedor", [
 (A, "Primer objeto: el encendedor. Un vendedor lleva rato peleando con sus brasas. Tú sonríes, mueves un dedo… y ¡fuego!", "Objeto 1: el encendedor"),
 (T, "Ahí empezó el problema.", ""),
 (A, "Ojo: los romanos sí sabían hacer fuego. El escritor Plinio cuenta que golpeaban ciertas piedras, y la chispa caía sobre azufre, hongos secos u hojas. Funcionaba. Pero había que preparar todo.", "Piedra + chispa + azufre"),
 (A, "Tú lo haces con una mano, sin piedra, sin yesca, y cuantas veces quieras. No te admiran por el fuego. Te admiran porque obedece.", "Fuego que obedece"),
 (A, "La barra del asombro sube muchísimo. Pero la del peligro también. Porque en Roma, el fuego da terror.", "Asombro ↑ · Peligro ↑"),
 (A, "Muchísima gente vivía apretada en edificios altos, con pisos de madera, lámparas de aceite y cocinas de fuego. Una chispa podía llevarse el barrio entero.", "Madera + aceite + fuego"),
 (T, "Un consejo: no soplar las velas del vecino.", ""),
 (A, "Por eso había unos siete mil vigilantes. Patrullaban de noche con baldes, ganchos y hachas, buscando incendios… y también ladrones. Y tú estás en plena calle, haciendo fuego con la mano.", "7.000 vigilantes"),
 (T, "Bomberos y policías. Te atrapan dos veces.", ""),
 (A, "Alguien grita una palabra. ¡Magus! ¡Mago! Y aquí es donde deja de ser divertido.", "¡Magus!"),
]),
("¿Era ilegal la magia?", [
 (A, "Existía una ley muy antigua contra asesinos y envenenadores. Con el tiempo, también se usó contra quien hiciera daño con magia.", "Una ley contra el daño"),
 (A, "Una colección de normas posterior era clarísima: a los magos profesionales, la hoguera. Y tú… acabas de inventar la hoguera de bolsillo.", "Castigo: la hoguera"),
 (T, "Al menos llevas con qué encenderla.", ""),
 (A, "Pero tranquilo, no perseguían a cualquiera. Lo peligroso era que alguien creyera que hiciste daño. O peor: que tus poderes amenazaban al emperador.", "Lo grave: dañar o amenazar"),
 (A, "En tiempos del emperador Tiberio, el Senado ordenó expulsar de Italia a astrólogos y magos. Y antes, Augusto mandó quemar más de dos mil libros de profecías.", "2.000 libros quemados"),
 (T, "Dos mil. Y yo me quejo por una reseña mala.", ""),
 (A, "Así que regla de oro del viajero: jamás digas que vienes del futuro. Y ni se te ocurra adivinar cuándo se acaba un emperador.", "Nunca digas: «vengo del futuro»"),
]),
("La pasta de dientes", [
 (A, "Buscas algo inocente en la mochila. ¡El cepillo de dientes! ¿Qué puede salir mal?", "Objeto 2: el cepillo"),
 (T, "Cuando alguien pregunta eso, ya salió mal.", ""),
 (A, "Unos treinta años después de tu visita, un escritor llamado Apuleyo fue a juicio, acusado de magia. Decían que había hechizado a una viuda rica para casarse con ella.", "Apuleyo, acusado de magia"),
 (A, "¿Y con qué lo atacaron sus enemigos? Leyeron en voz alta un poema suyo… sobre un polvo para limpiar los dientes. Y también le reprocharon tener un espejo.", "Pruebas: polvo dental y espejo"),
 (T, "Dientes limpios y espejo. Culpable de ir a una cita.", ""),
 (A, "Él se defendió con humor, y su discurso se conserva hasta hoy. No sabemos el resultado con certeza, pero la mayoría de los expertos cree que lo declararon inocente.", "Probablemente, inocente"),
 (A, "La lección es enorme. Si le caes mal a alguien, hasta tu cepillo parece un arma. Guarda el cepillo.", "Todo puede ser una prueba"),
]),
("El reloj", [
 (A, "Los guardias te llevan ante el emperador. Está en su trono, aburrido. Y de pronto, tu muñeca hace: ¡bip, bip! Todos saltan.", "Objeto 3: el reloj digital"),
 (T, "El único guardaespaldas valiente fue el florero.", ""),
 (A, "El emperador se acerca. Una piedra negra, con luz adentro, y signos que se mueven solos. Lee: doce, cero, cero. Bueno, no lo lee. Los romanos no usaban esos números. ¡Y no tenían un signo para el cero!", "12:00 → ¿?"),
 (A, "Tú explicas: es mediodía. Y él se ríe. Porque al mediodía, para un romano, se completaba la hora sexta. De esa palabra viene… la siesta.", "Hora sexta → siesta"),
 (T, "Gracias, Roma. Por fin algo útil.", ""),
 (A, "Y hay algo más raro. Ellos partían la luz del día en doce horas. Siempre doce. Entonces, en verano, cada hora era larga, de unos setenta y cinco minutos. Y en invierno, de unos cuarenta y cinco.", "Verano: 75 min · Invierno: 45 min"),
 (T, "Quiero trabajar en invierno y almorzar en verano.", ""),
 (A, "O sea que tu reloj exactísimo, en Roma, casi siempre está mal. El filósofo Séneca ya bromeaba con esto: es más fácil poner de acuerdo a los filósofos que a los relojes.", "Séneca: ni los relojes se ponen de acuerdo"),
 (A, "El emperador no te compra la hora. Pero esa lucecita azul… esa sí la quiere. El asombro sube, y el peligro baja un poco.", "Asombro ↑ · Peligro ↓"),
]),
("Los anteojos", [
 (A, "Entonces él mira tu cara. ¿Y esa ventana que llevas en los ojos? Tus anteojos. Los primeros que conocemos aparecieron en Italia, hacia mil doscientos ochenta y seis. ¡Más de mil cien años después!", "Objeto 4: los anteojos"),
 (T, "Llegaste temprano. Mil años temprano.", ""),
 (A, "Con la edad, a casi todos nos cuesta ver de cerca. En Roma también pasaba. Un rico podía pedir que otra persona le leyera en voz alta. Los demás, a estirar el brazo.", "Ver de cerca cuesta con la edad"),
 (A, "Y tenían una pista genial. El mismo Séneca escribió que las letras pequeñas se ven más grandes a través de una bola de vidrio llena de agua. ¡Tenían la lupa casi lista!", "Bola de agua = lupa"),
 (T, "Todo ese vidrio, y lo usaban para el vino.", ""),
 (A, "El emperador se pone tus anteojos, abre un pergamino, y… ¡grita! Ve todo peor. ¡Este bárbaro me embrujó los ojos!", "¡Ve peor!"),
 (A, "¿Qué pasó? Tus anteojos son para ver de lejos. Y él necesita unos para ver de cerca. Son lentes con formas opuestas. Con los tuyos, un lector cansado se cansa más.", "De lejos ≠ de cerca"),
 (T, "La receta equivocada. Un clásico desde el año ciento veinticinco.", ""),
 (A, "Un par para leer lo habría hecho llorar de felicidad. El tuyo casi te cuesta la cabeza. ¡Peligro al máximo! Necesitas algo rápido.", "Peligro al máximo"),
]),
("La botella y el celular", [
 (A, "Con los nervios, se te cae la botella de agua. ¡Pum! Todos cierran los ojos… y no se rompe. Transparente como el vidrio, pero se aplasta y vuelve.", "Objeto 5: la botella"),
 (A, "Uy. Hay una leyenda romana sobre esto. Un artesano le mostró a Tiberio un vaso de vidrio que no se rompía. El emperador le preguntó: ¿alguien más sabe hacerlo? Nadie, dijo él, orgulloso.", "La leyenda del vidrio irrompible"),
 (T, "No. No, no, no. Di que sí.", ""),
 (A, "Y Tiberio mandó matarlo, para que el oro no perdiera su valor. Ya en la Antigüedad, Plinio dudaba de que fuera cierto. Pero la moraleja sirve: un invento increíble puede asustar a quien manda.", "Moraleja: no seas el único que sabe"),
 (T, "Por eso yo no comparto mi receta.", ""),
 (A, "Queda la última carta: el celular. No hay internet, ni señal, ni mapas por satélite, porque no hay satélites. Pero sí hay linterna, música… y cámara.", "Objeto 6: el celular"),
 (A, "Le tomas una foto al emperador, y se la muestras. Silencio. Se ve a sí mismo, atrapado en una piedra brillante. Hay dos caminos: o te hace su artista favorito… o cree que le robaste el alma.", "¿Artista o ladrón de almas?"),
 (T, "O te pide otra, porque salió con papada.", ""),
 (A, "Y justo entonces aparece un aviso: batería, uno por ciento. La piedra mágica se apaga. Y no hay dónde enchufarla. Tu poder duró un día.", "Batería: 1 %"),
]),
("¿Y si no te creen?", [
 (A, "Además, no todos caerían de rodillas. Un ingeniero llamado Herón, de Alejandría, ya había descrito una máquina que daba agua sagrada al meterle una moneda. ¡Una máquina dispensadora!", "Herón: moneda → agua"),
 (T, "¿Y daba café? Entonces no me interesa.", ""),
 (A, "También describió unas puertas de templo que se abrían al encender fuego en un altar. Así que un sabio romano miraría tu encendedor, y preguntaría: muy bonito… ¿dónde está el truco?", "«¿Dónde está el truco?»"),
 (A, "Pero otros sí creían. Unas décadas después, un tal Alejandro se hizo famoso con un dios serpiente que daba profecías. Según el escritor Luciano, era una serpiente de verdad… con una cabeza falsa.", "Una serpiente con cabeza falsa"),
 (T, "Un títere con seguidores. Eso ya lo he visto.", ""),
 (A, "O sea que los romanos no eran tontos. Eran como nosotros. Unos preguntan cómo funciona, y otros preguntan dónde pagar.", "Como nosotros"),
]),
("Veredicto", [
 (A, "Entonces, ¿mago o peligro? Depende de lo que digas. Si dices: tengo poderes, estás perdido. Si dices: es una herramienta de mi tierra, y es un regalo para usted… quizá cenes en el palacio.", "Herramienta, no magia"),
 (T, "Pide postre antes de que se acabe la batería.", ""),
 (A, "Pero hay un problema. El gas se acaba. La pila se agota. La botella se pierde. ¿Y sabrías fabricar otro encendedor? Yo tampoco.", "¿Sabrías fabricarlo?"),
 (A, "Lo más valioso que llevas no está en la mochila. Está en ese reloj, escondido: el cero. Con diez signos puedes escribir cualquier número, y sumar sin volverte loco con las letras.", "El verdadero tesoro: 0"),
 (A, "Esos números nacieron en la India, y tardarían siglos en llegar a Europa. Un encendedor asombra una tarde. Una idea… puede durar dos mil años.", "Una idea dura más"),
 (T, "Qué bonito. Igual, yo llevaría café.", ""),
 (A, "Ahora te toca. Solo puedes meter un objeto en la mochila. ¿Cuál llevas a Roma? Escríbelo en los comentarios, y yo te digo si terminas en el palacio… o en la hoguera.", "¿Qué objeto llevarías?"),
 (A, "Yo soy Ajolulu. Suscríbete, porque mañana hay otra pregunta rara. ¡Curiosidades con branquias!", "¡Curiosidades con branquias!"),
 (T, "Ueni, uidi… y me enfrié.", ""),
]),
]
FUENTES = [
 ("Apertura del Coliseo, año 80", "History", "https://www.history.com/articles/colosseum"),
 ("Población de Roma: cálculos muy distintos", "WorldAtlas", "https://www.worldatlas.com/ancient-world/how-big-was-the-city-of-rome-at-its-peak.html"),
 ("Pantalones y extranjeros en Roma", "Encyclopedia.com", "https://www.encyclopedia.com/fashion/encyclopedias-almanacs-transcripts-and-maps/braccae"),
 ("Cómo sonaba el latín clásico", "The Open University", "https://www.open.edu/openlearn/history-the-arts/getting-started-on-classical-latin/content-section-3"),
 ("Plinio y las piedras que dan chispa", "ASEG, sobre la Historia natural 36", "https://www.aseg.org.au/sites/default/files/flipbooks/aseg-newsletter-issue-203/inc/html/58.html"),
 ("Edificios de Roma y riesgo de incendio", "Wikipedia", "https://en.wikipedia.org/wiki/Insula_(building)"),
 ("Los vigilantes de Roma", "World History Encyclopedia", "https://www.worldhistory.org/Vigiles/"),
 ("La ley contra asesinos y envenenadores", "Wikipedia", "https://en.wikipedia.org/wiki/Lex_Cornelia_de_sicariis_et_veneficis"),
 ("Castigos por magia: Opiniones de Paulo", "Roger Pearse, sobre Paulo 5.23", "https://www.roger-pearse.com/weblog/2009/08/08/roman-attitudes-to-magic/"),
 ("Expulsión de astrólogos y magos: Tácito, Anales 2.32", "Sacred Texts", "https://sacred-texts.com/cla/tac/a02030.htm"),
 ("Los libros que quemó Augusto: Suetonio, 31", "Lexundria", "https://lexundria.com/suet_aug/31/r"),
 ("El juicio de Apuleyo y el polvo dental: Apología", "Project Gutenberg", "https://gutenberg.org/files/26294/26294-h/26294-h.htm"),
 ("Las horas romanas", "Wikipedia", "https://en.wikipedia.org/wiki/Roman_timekeeping"),
 ("Origen de la palabra siesta", "RAE", "https://dle.rae.es/siesta"),
 ("Séneca, filósofos y relojes", "Project Gutenberg", "https://www.gutenberg.org/files/10001/10001-h/10001-h.htm"),
 ("Historia de los anteojos y la bola de agua", "Hektoen International", "https://hekint.org/2024/11/14/the-history-of-eyeglasses/"),
 ("Por qué cuesta ver de cerca con la edad", "Harvard Health", "https://www.health.harvard.edu/eye-health/presbyopia-a-to-z"),
 ("La leyenda del vidrio flexible", "Wikipedia", "https://en.wikipedia.org/wiki/Flexible_glass"),
 ("Las máquinas de Herón", "Amelia Sparavigna, arXiv", "https://arxiv.org/pdf/1101.3470"),
 ("Alejandro y su serpiente: Luciano", "Tertullian.org", "https://tertullian.org/rpearse/lucian/lucian_alexander.htm"),
 ("Los números de la India", "MacTutor, Universidad de St Andrews", "https://mathshistory.st-andrews.ac.uk/HistTopics/Arabic_numerals/"),
]
mmss = lambda s: f"{int(s // 60)}:{int(s % 60):02d}"
if __name__ == "__main__" or True:
    t, n, pal, cuerpo, caps = 0.0, 0, {A: 0, T: 0}, [], []
    for titulo, esc in CAP:
        caps.append(f"{mmss(t)} {titulo}"); cuerpo.append(f"\n## {mmss(t)} · {titulo}\n")
        for q, nar, tx in esc:
            n += 1; w = len(nar.split()); pal[q] += w
            cuerpo.append(f"**{n}. {q}** ({mmss(t)})  \n{nar}\n" + (f"\n> **En pantalla:** {tx}\n" if tx else "")); t += w / RITMO + PAUSA
    cab = f"# {TITULO}\n\n**Canal:** Ajolulu, video 6 (largo) · **Formato:** horizontal, YouTube · **Duración estimada:** {mmss(t)} · **Palabras:** {sum(pal.values())}  \n**Voces:** Ajolulu narra ({pal[A]} palabras); Tinto interrumpe ({pal[T]} palabras)\n\n## Capítulos\n\n"
    pie = "\n## Fuentes\n\n" + "\n".join(f"- {a}: " + (f"[{b}]({c})" if c else b) for a, b, c in FUENTES) + "\n"
    Path(__file__).with_name("guion.md").write_text(cab + "\n".join(f"- {c}" for c in caps) + "\n" + "\n".join(cuerpo) + pie)
    print(mmss(t), n, "escenas", pal); print("\n".join(caps))
