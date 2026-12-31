#!/usr/bin/env python3
"""Guion del video largo: el acertijo de Cicada 3301. Genera guion.md con tiempos estimados."""
from pathlib import Path
A, T = "Ajolulu", "Tinto"; RITMO, PAUSA = 2.75, .35
TITULO = "Cicada 3301: el acertijo de internet que nadie terminó de resolver"
# Acertijo propio: una letra escondida en cada uno de los primeros ocho capitulos. Con Cesar de 4 hacia atras dan la palabra.
OCULTA = "GEJIXIVE"; SALIDA = "CAFETERA"
assert "".join(chr((ord(c) - 65 - 4) % 26 + 65) for c in OCULTA) == SALIDA and 509 * 503 * 3301 == 845145127
# capitulo: (titulo, [(quien, narracion, texto en pantalla)])
CAP = [
("La imagen negra", [
 (A, "Cuatro de enero de dos mil doce. En un foro anónimo de internet aparece una imagen negra, con letras blancas. Dice: buscamos personas muy inteligentes. Hay un mensaje escondido en esta imagen. Encuéntralo, y te llevará hasta nosotros.", "«Buscamos personas muy inteligentes»"),
 (A, "Sin nombre. Sin logo. Solo una firma: tres, tres, cero, uno.", "3301"),
 (T, "Eso es un virus. Ciérralo.", ""),
 (A, "Miles de personas no lo cerraron. Y terminaron descifrando libros medievales, llamando a un teléfono misterioso y buscando carteles en las calles de varios continentes.", "Libros · Teléfono · Carteles"),
 (A, "Muy pocos llegaron al final. Uno contó lo que había detrás de la puerta. Y hoy, todavía, nadie ha demostrado quién hizo todo esto.", "¿Quién fue?"),
 (A, "Y hay más: en este video también escondí un mensaje. En cada uno de los primeros ocho capítulos aparece una letra verde. Anótalas. Al final te digo cómo se leen.", "Busca las 8 letras verdes"),
]),
("El truco del emperador", [
 (A, "Empecemos. Tienes la imagen. ¿Dónde está el mensaje? No lo busques con los ojos. Ábrela como si fuera un texto. Sale basura… pero al final, hay una frase.", "Abrir la imagen como texto"),
 (A, "Dice: Tiberio Claudio César. Y luego, letras sin sentido: ele, equis, equis, te.", "TIBERIVS CLAVDIVS CAESAR · lxxt"),
 (T, "Se durmió encima del teclado.", ""),
 (A, "La pista es el nombre. Cuentan que Julio César escribía en clave corriendo cada letra unos puestos en el abecedario. Y Claudio fue el cuarto emperador de Roma. Cuarto: cuatro puestos.", "Claudio = 4.º emperador"),
 (A, "Hazlo conmigo. La ele, cuatro hacia atrás: hache. La equis: te. Otra vez te. Y la te: pe. ¿Qué dice?", "L→H · X→T · X→T · T→P"),
 (T, "Hache, te, te, pe… ¡Es una página web!", ""),
 (A, "¡Exacto! Todos corren a abrirla. Y encuentran… un pato de madera.", "http://…"),
]),
("El pato que se burlaba", [
 (A, "El pato traía un letrero: ups, por aquí solo hay señuelos. Parece que no puedes adivinar cómo sacar el mensaje.", "«Ups, solo señuelos por aquí»"),
 (T, "Me cae bien el pato.", ""),
 (A, "Parecía un callejón sin salida. Pero el pato estaba diciendo la respuesta. En inglés, adivinar es guess, y fuera es out. Júntalas al revés: OutGuess. El nombre de un programa que esconde mensajes dentro de fotos.", "OUT + GUESS"),
 (A, "¿Cómo se esconde algo en una foto? Una foto digital es una montaña de números. Si cambias algunos, poquito, tus ojos no lo notan. Pero un programa que sepa dónde mirar, sí.", "Una foto = millones de números"),
 (T, "O sea que mis fotos de desayuno pueden tener secretos.", ""),
 (A, "Pasaron el pato por el programa, y salió una lista larguísima: uno, veinte. Dos, tres. Tres, cinco. Línea y letra. Un código de libro. Solo faltaba… el libro.", "1:20 · 2:3 · 3:5…"),
]),
("Llame ya", [
 (A, "El libro estaba en otra página, también en clave. Para leerla había que reconocer números mayas. Y lo que apareció fue una historia medieval de Gales, con caballeros del rey Arturo.", "Números mayas · Rey Arturo"),
 (T, "Yo para eso no me levanto de la mesa.", ""),
 (A, "Línea por línea, letra por letra, salió un mensaje: llámanos. Y un número de teléfono de Texas. Alguien marcó. Contestó una voz de computador.", "«Llámanos»"),
 (A, "Muy bien. Lo has hecho bien. Hay tres números primos en la imagen original. Tres mil trescientos uno es uno de ellos. Encuentra los otros dos, multiplícalos, y agrega punto com.", "3301 × ? × ? = .com"),
 (A, "Un primo solo se puede dividir exacto entre uno y él mismo. ¿Y los que faltaban? Eran las medidas de la imagen: quinientos nueve de ancho, quinientos tres de alto. ¡Primos los dos!", "509 × 503 × 3301"),
 (T, "Llevaban días mirando la respuesta. Literalmente.", ""),
 (A, "Multiplicas, agregas punto com, y ahí está: el dibujo de una cigarra. Y debajo, un reloj… en cuenta regresiva.", "845145127.com"),
]),
("El acertijo sale a la calle", [
 (A, "Nueve de enero. El reloj llega a cero, y la página se llena de números. No eran otra clave. Eran coordenadas. Catorce puntos en el mapa: Varsovia, París, Seúl, Sídney, Miami, Hawái…", "14 puntos · 5 países"),
 (T, "Hasta aquí llegué. Yo no viajo.", ""),
 (A, "Hasta ese momento, todo cabía en la broma de una persona aburrida en su cuarto. Ahora alguien tenía que haber ido hasta allá. En varios puntos los voluntarios encontraron lo mismo: un papel pegado a un poste, con una cigarra y un código para escanear.", "Una cigarra en un poste"),
 (A, "Los códigos llevaban a otros textos. Uno era un poema de mil novecientos noventa y dos, de William Gibson, que se vendió en un disquete hecho para borrarse después de leerlo una vez.", "Agrippa, 1992: se lee una sola vez"),
 (T, "Como mi paciencia.", ""),
 (A, "Pero había un regaño. Los participantes se estaban pasando las respuestas en grupo. Y tres mil trescientos uno les escribió: ya han compartido demasiado. Queremos a los mejores, no a los seguidores.", "«A los mejores, no a los seguidores»"),
]),
("Tres semanas tarde", [
 (A, "El poema llevaba a una página oculta, que solo se abre con un navegador especial. Los primeros en llegar podían registrarse. Los demás, no.", "Solo entran los primeros"),
 (A, "Joel Eriksson, un experto sueco en seguridad, descubrió el acertijo cuando ya había empezado. Resolvió los pasos en menos de tres semanas. Llegó a la última página, y estaba cerrada.", "Joel: resuelto en 3 semanas"),
 (T, "Eso duele más que el café recalentado.", ""),
 (A, "Lo decepcionante, contó después, es que muchos de los que sí entraron habían resuelto muy poco. La gente compartía demasiado las respuestas.", "Entraron los rápidos"),
 (A, "Un mes después del comienzo, salió el último aviso: hemos encontrado a las personas que buscábamos. Nuestro viaje termina. Por ahora.", "«Por ahora»"),
 (A, "Y silencio. ¿Qué les pasó a los que entraron? Durante años, casi nadie habló. Hasta que un muchacho lo contó.", "¿Y los que entraron?"),
]),
("Detrás de la puerta", [
 (A, "Se llama Marcus Wanner. Tenía quince años cuando vio la imagen negra. Lo resolvió con un grupo de unas diez personas de varios países, que solo se conocían por chat.", "Marcus, 15 años"),
 (A, "Según le contó a la revista Rolling Stone, primero le llegó un correo con preguntas. ¿Crees que todo ser humano tiene derecho a la privacidad? ¿Crees que la censura le hace daño a la humanidad?", "Privacidad · Información · Censura"),
 (T, "¿Crees que son las seis de la mañana? Esa es la que me hacen a mí.", ""),
 (A, "Respondió, y entró a un foro secreto, con unas veinte personas nuevas y algunos que decían ser del grupo. Decían que los había fundado un puñado de amigos, y que no trabajaban para ningún gobierno.", "Unas 20 personas nuevas"),
 (A, "¿Y el premio? ¿Dinero? ¿Un tesoro? No. ¡Tarea! Tenían que crear un programa que publicara documentos solo, si la persona que los guardaba dejaba de dar señales.", "El premio: tarea"),
 (T, "Un mes de acertijos… para que te pongan a trabajar.", ""),
 (A, "La gente se fue aburriendo. A finales de dos mil doce, Marcus era el último que seguía programando. En marzo del año siguiente quiso entrar… y la página ya no existía. Nunca supo quiénes eran.", "Página no encontrada"),
 (A, "Ojo: esto es lo que él cuenta. El grupo nunca lo confirmó en público.", "Es su versión"),
]),
("El libro que nadie puede leer", [
 (A, "Mientras tanto, el cuatro de enero de dos mil trece, exactamente un año después, apareció otra imagen negra. Hola de nuevo. Nuestra búsqueda continúa.", "4 de enero de 2013"),
 (A, "Esta vez hubo una canción con un mensaje escondido, más carteles en la calle, y un alfabeto de runas en el que cada letra vale un número primo.", "Runas = números primos"),
 (A, "Y en dos mil catorce, la tercera ronda. Terminó en un libro entero escrito con runas: Liber Primus. En latín, primer libro.", "Liber Primus, 2014"),
 (T, "Dime que el segundo es de recetas.", ""),
 (A, "Las primeras páginas se descifraron. Hablan de sabiduría, y de cuestionarlo todo. Pero más de cincuenta siguen sin leerse. Más de diez años, miles de personas, computadores potentes… y nada.", "Más de 50 páginas sin leer"),
 (A, "El último mensaje con su firma auténtica es de dos mil diecisiete: cuidado con los caminos falsos. Comprueben siempre la firma.", "«Cuidado con los caminos falsos»"),
 (A, "Es una firma digital: como un sello de cera que cualquiera puede revisar, y casi imposible de falsificar. Gracias a ella sabemos cuáles mensajes son suyos. Y hay muchísimas imitaciones.", "Firma digital = sello de cera"),
]),
("¿Quién está detrás?", [
 (A, "Entonces, ¿quién fue? Sospechoso número uno: una agencia de espías. Suena lógico. Los británicos publicaron acertijos para buscar talento. Pero lo hicieron con su nombre, y el jefe de reclutamiento de la CIA dijo: no somos nosotros.", "¿Espías?"),
 (T, "Eso es justo lo que diría un espía.", ""),
 (A, "¡Buen punto! Decirlo no lo prueba. Sospechoso dos: una empresa. En dos mil cuatro, Google puso en una valla un problema de matemáticas, sin firma, para encontrar ingenieros. Pero aquí ninguna empresa apareció a cobrar la fama.", "¿Una empresa?"),
 (A, "Sospechoso tres: un grupo pequeño de amantes de la privacidad. Encaja con lo que contó Marcus. Y Joel calcula que bastarían entre tres y cinco personas. Es la idea que más encaja. Pero sigue sin haber pruebas.", "¿Un grupo pequeño? Sin pruebas"),
 (T, "Yo digo que fue el pato.", ""),
 (A, "¿Y por qué una cigarra? Hay cigarras que pasan trece o diecisiete años bajo tierra, y salen todas a la vez. Trece y diecisiete son números primos. Una explicación famosa es que así esquivan a sus enemigos, aunque los científicos lo siguen discutiendo.", "13 y 17 años bajo tierra"),
 (A, "Escondidas durante años. Y un día, de golpe, en todas partes. Qué buen nombre para un secreto.", "Cicada = cigarra"),
]),
("Tu turno", [
 (A, "Ahora, tus letras verdes. ¿Las encontraste todas? Ponlas en orden, y corre cada una cuatro puestos hacia atrás, como con el emperador. Usa el abecedario sin la eñe.", "4 puestos hacia atrás · sin Ñ"),
 (A, "Si te sale una palabra, escríbela en los comentarios. Y si ves que alguien ya la escribió… no copies. Queremos a los mejores, no a los seguidores.", "¿Cuál es la palabra?"),
 (T, "Yo ya la sé. Y me parece una falta de respeto.", ""),
 (A, "Un consejo de verdad: si un desconocido te propone un reto en internet, no instales nada, no des tus datos y no vayas solo a ninguna parte. El misterio puede esperar.", "Sin instalar · Sin datos · Sin ir solo"),
 (A, "Y ahora piensa en Joel, que llegó tarde a la puerta. ¿Qué habría pasado si pudiera ver el futuro, aunque fuera diez segundos antes? Lo descubres en este video.", "¿Y si vieras el futuro 10 segundos antes?"),
 (A, "Yo soy Ajolulu. ¡Curiosidades con branquias!", "¡Curiosidades con branquias!"),
]),
]
FUENTES = [
 ("Marcus Wanner, los correos y el foro; CIA, Google y agencia británica: Kushner, 2015", "Rolling Stone", "https://www.rollingstone.com/culture/culture-news/cicada-solving-the-webs-deepest-mystery-84394/"),
 ("Joel Eriksson, entrevista", "Fast Company", "https://www.fastcompany.com/3025785/meet-the-man-who-solved-the-mysterious-cicada-3301-puzzle"),
 ("Solución paso a paso del primer acertijo", "Joel Eriksson, ClevCode", "https://clevcode.org/cicada-3301/"),
 ("Resumen del misterio, 2014", "NPR", "https://www.npr.org/2014/01/05/259959632/the-internets-cicada-a-mystery-without-an-answer"),
 ("Mensajes originales con firma, crónicas y páginas del Liber Primus", "Archivo Cicada 3301", "https://github.com/krisyotam/cicada3301"),
 ("Ciclos de 13 y 17 años de las cigarras", "The American Naturalist", "https://www.journals.uchicago.edu/doi/10.1086/668596"),
]
EXTRA = """
## El acertijo escondido en el video

En cada uno de los primeros ocho capítulos aparece una letra verde, pequeña pero visible, durante unos cuatro segundos: **G · E · J · I · X · I · V · E**. Cuatro puestos hacia atrás dan **CAFETERA**. La respuesta no se escribe en el título, la descripción ni los subtítulos.

## Lo que se cuenta con cuidado

- La historia de Marcus es su versión y así se dice. El grupo nunca la confirmó.
- Nadie ha demostrado quién lo hizo: las teorías van como sospechas.
- Las fuentes no coinciden en cuántas páginas tiene el Liber Primus (58 o 75, según cómo se cuenten). «Más de cincuenta sin leer» vale para las dos cuentas.
- No se nombra el foro donde salió la imagen, porque tiene contenido para adultos.

## Video anterior que recomienda

**¿Y si vieras el futuro 10 segundos antes?** · https://youtu.be/Y_EvbRu-hBo  
Se menciona en la penúltima frase, y en pantalla aparecen su miniatura y su título.

## Miniatura (distinta a las anteriores)

- **Texto:** «EL ACERTIJO CICADA 3301»
- **Dibujo:** de noche, un poste con un papel pegado y una cigarra enorme que brilla en verde. Tinto la mira de espaldas con una linterna. Ajolulu no sale.
- **Diseño:** casi todo negro y verde, texto arriba. Nada que ver con la isla turquesa del video anterior.
"""
mmss = lambda s: f"{int(s // 60)}:{int(s % 60):02d}"
if __name__ == "__main__" or True:
    t, n, pal, cuerpo, caps = 0.0, 0, {A: 0, T: 0}, [], []
    for titulo, esc in CAP:
        caps.append(f"{mmss(t)} {titulo}"); cuerpo.append(f"\n## {mmss(t)} · {titulo}\n")
        for q, nar, tx in esc:
            n += 1; w = len(nar.split()); pal[q] += w
            cuerpo.append(f"**{n}. {q}** ({mmss(t)})  \n{nar}\n" + (f"\n> **En pantalla:** {tx}\n" if tx else "")); t += w / RITMO + PAUSA
    cab = f"# {TITULO}\n\n**Canal:** Ajolulu, video 8 (largo) · **Formato:** horizontal, YouTube · **Duración estimada:** {mmss(t)} · **Palabras:** {sum(pal.values())}  \n**Voces:** Ajolulu narra ({pal[A]} palabras); Tinto interrumpe ({pal[T]} palabras)\n\n## Capítulos\n\n"
    pie = EXTRA + "\n## Fuentes\n\n" + "\n".join(f"- {a}: " + (f"[{b}]({c})" if c else b) for a, b, c in FUENTES) + "\n"
    Path(__file__).with_name("guion.md").write_text(cab + "\n".join(f"- {c}" for c in caps) + "\n" + "\n".join(cuerpo) + pie)
    print(mmss(t), n, "escenas", pal); print("\n".join(caps))
    import importlib.util as _u
    _s = _u.spec_from_file_location("guion_short", Path(__file__).parent / "voz/guion_short.py"); _m = _u.module_from_spec(_s); _s.loader.exec_module(_m)
    with open(Path(__file__).parent / "guion.md", "a") as _f: _f.write("\n\n## Short: resumen en menos de 30 segundos, en bucle\n\nLa última frase queda abierta y se completa con la primera. Subtítulos grandes y sin tarjeta final. El video recomendado va en la descripción y en «Video relacionado».\n\n" + "\n".join(f"{i}. **{'Ajolulu' if v == 'Puck' else 'Tinto'}:** {t}" for i, (v, t) in enumerate(_m.GUION, 1)) + "\n")
