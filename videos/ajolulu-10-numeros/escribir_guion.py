#!/usr/bin/env python3
"""Guion del video largo: los numeros mas grandes del mundo. Genera guion.md con tiempos estimados."""
from pathlib import Path
A, T = "Ajolulu", "Tinto"; RITMO, PAUSA = 3.0, .35
TITULO = "¿Cuál es el número más grande del mundo?"
# capitulo: (titulo, [(quien, narracion, texto en pantalla)])
CAP = [
("El juego que siempre pierdes", [
 (A, "Piensa en el número más grande que puedas. ¿Lo tienes? Súmale uno. Perdiste.", "+ 1"),
 (T, "Eso es trampa.", ""),
 (A, "Es la única regla de este juego. Y hay gente que lo ha jugado muy en serio: un sabio griego, un niño de nueve años y dos profesores que se enfrentaron en un duelo, tiza en mano.", "Un sabio · un niño · un duelo"),
 (A, "Hoy vamos a subir una escalera de números. Empieza en tu bolsillo, se sale del universo y termina en uno tan grande que nadie lo puede escribir.", "La escalera"),
 (T, "Yo también juego. Digo… mil tazas de café.", "1.000"),
 (A, "Ay, Tinto. Agárrate del plato.", ""),
]),
("El millón que te engaña", [
 (A, "Primer escalón: un millón. Suena enorme. Si cuentas un número por segundo, sin dormir ni parar, llegas a un millón en once días y medio.", "1.000.000 = 11 días y medio"),
 (A, "¿Y a mil millones? Parece que está cerquita. Pues tardarías más de treinta y un años.", "1.000.000.000 = 31 años"),
 (A, "¿Y a un billón? Casi treinta y dos mil años. Tendrías que haber empezado cuando la gente pintaba animales en las cuevas.", "1.000.000.000.000 = 31.700 años"),
 (T, "Y todavía dicen que llego tarde.", ""),
 (A, "Ojo con una trampa: cuando alguien dice billion en inglés, habla de mil millones. Nuestro billón es mil veces más grande. Por culpa de esa palabra, muchas noticias multiplican la plata por mil sin querer.", "billion ≠ billón"),
 (A, "Nuestro cerebro es malísimo para esto. Ve ceros, y todos le parecen iguales. Pero cada cero es diez veces más.", "Cada cero = 10 veces más"),
]),
("El billete con veinte ceros", [
 (A, "Los números gigantes también han estado en los bolsillos. Hungría, mil novecientos cuarenta y seis. Los precios se duplicaban más o menos cada quince horas.", "Hungría, 1946"),
 (T, "¿El café de la tarde costaba el doble que el de la mañana?", ""),
 (A, "Casi. Y el país terminó imprimiendo un billete de cien trillones de pengos. Un uno con veinte ceros.", "100.000.000.000.000.000.000"),
 (A, "Eran tantos ceros que ni los dibujaron todos. El billete decía cien millones, y al lado una abreviatura que significaba: agrégale otros doce.", "100 millones de B.-pengő"),
 (A, "Es el billete con el número más alto que ha circulado, según los récords Guinness. Y no alcanzaba para casi nada. En este juego, grande no significa valioso.", "Grande no es valioso"),
]),
("El rey que no sabía doblar", [
 (A, "Siguiente escalón, y este viene de una leyenda. Un sabio le regala el ajedrez a un rey. El rey, feliz, le ofrece cualquier premio.", "La leyenda del ajedrez"),
 (A, "El sabio pide trigo. Un grano en la primera casilla, dos en la segunda, cuatro en la tercera. Siempre el doble, hasta llenar las sesenta y cuatro.", "1 · 2 · 4 · 8 · 16…"),
 (T, "Qué sabio tan barato.", ""),
 (A, "Eso pensó el rey. En la fila uno caben en una cuchara. Pero al final del tablero son más de dieciocho trillones de granos.", "18.446.744.073.709.551.615"),
 (A, "Eso equivale a más de mil cosechas de trigo de todo el planeta. El rey no tenía con qué pagar. Ni él ni nadie.", "Más de 1.000 cosechas del mundo"),
 (A, "Doblar parece poca cosa, pero es un cohete. Guarda esa idea, porque con cincuenta y dos cartas se pone peor.", "Doblar = cohete"),
]),
("El número que tienes en un cajón", [
 (A, "Busca una baraja normal, de cincuenta y dos cartas, y mézclala bien. Mira el orden. Es casi seguro que nadie en la historia había tenido esas cartas en ese mismo orden.", "52 cartas"),
 (T, "¿Nadie? ¿Ni en Las Vegas?", ""),
 (A, "Ni en Las Vegas. Las formas de ordenarlas son un número de sesenta y ocho cifras.", "Un número de 68 cifras"),
 (A, "Imagina a una persona mezclando una vez por segundo desde que nació el universo. Ahora pon a mil millones de personas a hacer lo mismo. No habrían recorrido ni una migaja de la lista.", "Ni una migaja"),
 (A, "O sea que en un cajón de tu casa hay un número más grande que todos los granos de arena de la Tierra.", "Más que toda la arena"),
 (A, "Y hablando de arena…", ""),
]),
("El hombre que llenó el universo de arena", [
 (A, "Hace más de dos mil doscientos años, Arquímedes le escribió una carta a un rey. Mucha gente creía que los granos de arena eran infinitos. Él dijo: no, yo los cuento.", "Arquímedes"),
 (A, "Y no contó los de una playa. Calculó cuántos cabrían si el universo entero, como él lo imaginaba, estuviera relleno de arena.", "El universo lleno de arena"),
 (T, "Alguien tenía mucho tiempo libre.", ""),
 (A, "El problema es que los griegos no tenían palabras para tanto. Su número con nombre más grande era la miríada: diez mil. Así que Arquímedes inventó un sistema nuevo para nombrar números gigantes.", "Miríada = 10.000"),
 (A, "¿El resultado? En nuestros números, un ocho con sesenta y tres ceros. Lo importante no era la arena. Era demostrar que algo puede ser enorme y aun así tener nombre.", "8 con 63 ceros"),
]),
("El niño que le puso nombre a Google", [
 (A, "Ahora sí, el número más famoso. El matemático Edward Kasner quería un nombre divertido para un uno con cien ceros. Le preguntó a su sobrino Milton, de nueve años, y el niño dijo: gúgol.", "1 con 100 ceros = gúgol"),
 (A, "¿Es grande? En todo el universo que podemos observar hay, más o menos, un uno con ochenta ceros de átomos. Un gúgol es mucho más. Necesitarías cien trillones de universos para juntar un gúgol de átomos.", "Átomos del universo: 1 con 80 ceros"),
 (T, "O sea que no hay un gúgol de nada.", ""),
 (A, "De átomos, no. Y seguro el nombre te suena. En mil novecientos noventa y siete, unos estudiantes buscaban cómo llamar a su buscador. Alguien propuso gúgol, lo escribieron mal, y quedó Google.", "googol → Google"),
 (A, "Pero Milton no se quedó ahí. Propuso otro más grande, el gúgolplex: un uno, y después ceros hasta que te canses.", "Gúgolplex"),
 (T, "Yo me canso en tres.", ""),
 (A, "Su tío lo arregló: un uno seguido de un gúgol de ceros. Y ahí se acabó el papel. Aunque escribieras un cero en cada átomo del universo, no te alcanzaría.", "No cabe en el universo"),
 (A, "Ya tenemos un número que existe, tiene nombre, y no se puede escribir completo. Nos salimos del universo. Y apenas vamos calentando.", "Fuera del universo"),
]),
("El número que no cabe en tu cabeza", [
 (A, "Hasta aquí nos sirvieron los ceros. Ya no. Ahora hacen falta torres.", "Adiós, ceros"),
 (A, "Mira. Tres multiplicado por sí mismo tres veces da veintisiete. Ahora multiplica el tres por sí mismo, pero veintisiete veces. Da más de siete billones. Tres treses, uno encima del otro, y ya vamos en billones.", "3 pisos = 7.625.597.484.987"),
 (A, "Ponle un cuarto piso a la torre, y el resultado tiene más de tres billones de cifras.", "4 pisos = 3,6 billones de cifras"),
 (A, "Ahora imagina una torre con más de siete billones de pisos. Ese monstruo es apenas un paso intermedio para llegar al primer escalón de otra escalera, que tiene sesenta y cuatro. En el último está el número de Graham.", "Número de Graham"),
 (T, "Me está hirviendo el café.", ""),
 (A, "Lo usó el matemático Ronald Graham en un problema sobre cubos de muchas dimensiones. En mil novecientos ochenta salió en el libro Guinness como el número más grande usado en una demostración seria.", "Récord Guinness, 1980"),
 (A, "El físico Antonio Padilla hizo una cuenta muy loca. Si intentaras guardar todas sus cifras en la cabeza, habría tanta información en tan poco espacio, que tu cabeza se volvería un agujero negro.", "Cabeza → agujero negro"),
 (T, "Y yo que me quejaba de las tablas de multiplicar.", ""),
 (A, "Lo más lindo es que nadie sabe con qué cifra empieza. Pero sí sabemos con cuál termina: siete.", "…7"),
]),
("Uno, tres… y el abismo", [
 (A, "¿Crees que Graham ganó? Hay un juego de dibujar arbolitos que lo deja en ridículo.", "Árbol contra Graham"),
 (A, "Las reglas: haces árboles con semillas de colores. El primero lleva una semilla como máximo, el segundo dos, el tercero tres. Y ningún árbol puede contener a uno que ya dibujaste. Si pasa, se acaba el juego.", "Ningún árbol repetido adentro"),
 (A, "¿Cuánto dura la partida? Con un color, un solo árbol. Con dos colores, máximo tres árboles.", "1 color: 1 · 2 colores: 3"),
 (T, "Con tres colores, digamos… cinco.", "¿5?"),
 (A, "Con tres colores la partida también se acaba. Eso está demostrado. Pero dura tantos turnos que, a su lado, el número de Graham es prácticamente cero. Se llama árbol de tres.", "TREE(3)"),
 (A, "Uno, tres… y el abismo.", "1 · 3 · …"),
]),
("El duelo", [
 (A, "Y llegamos al duelo. Año dos mil siete, Instituto Tecnológico de Massachusetts. Dos profesores de filosofía frente a un tablero: Adam Elga y el mexicano Agustín Rayo. Gana quien escriba el número más grande.", "El duelo, 2007"),
 (A, "Elga empieza suave: escribe un uno. Rayo llena el tablero de unos. Elga borra un pedacito de algunos y los convierte en signos de exclamación, que en matemáticas hacen explotar los números.", "1 → 111111 → 11!!!!"),
 (T, "Por fin una pelea de filósofos que sí entiendo.", ""),
 (A, "Así siguieron, cada vez más raro, hasta que Rayo escribió una frase. En palabras sencillas decía: el número más pequeño que sea mayor que todos los que se pueden describir con un gúgol de símbolos.", "El número de Rayo"),
 (A, "O sea: piensa en cualquier número que se pueda explicar con esa cantidad absurda de símbolos. El mío es más grande. Elga no pudo responder. Ganó Rayo.", "Ganó Rayo"),
 (A, "Su número deja chiquito al árbol de tres. Y nadie puede calcularlo, ni con el mejor computador posible. Después otros han inventado números todavía mayores, aunque los expertos discuten si están bien definidos.", "Nadie puede calcularlo"),
]),
("La jugada final de Tinto", [
 (T, "Un momento. Tengo la jugada ganadora: infinito.", "∞"),
 (A, "Buen intento. Pero infinito no es el número más grande. Es otra cosa: la idea de que la cuenta no se acaba nunca. Si el uno es el primer escalón, infinito no es el último. Es que no hay último.", "No hay último escalón"),
 (A, "Y te cuento un secreto: hay infinitos más grandes que otros. Lo demostró Georg Cantor en el siglo diecinueve. Pero esa es otra escalera.", "Hay infinitos más grandes que otros"),
 (A, "Entonces, ¿cuál es el número más grande del mundo? No existe. Cualquiera que digas pierde contra la jugada más simple de todas.", "No existe"),
 (T, "El tuyo… más uno.", "+ 1"),
 (A, "¡Tinto! Me ganaste.", "¡Ganó Tinto!"),
 (A, "Por eso me encanta este juego. Una persona sola, con una tiza y una idea, puede construir algo que no cabe en el universo. Y cualquiera puede ganarle sumando uno.", "Una idea más grande que el universo"),
 (A, "Ahora te toca. ¿Cuál es el número más grande que has usado en tu vida? ¿Y qué nombre le pondrías a uno gigante? Escríbelo en los comentarios. Yo ya tengo el mío: el ajolugúgol.", "¿Qué nombre le pondrías?"),
 (A, "Y si quieres sentir de verdad lo que pesa un número grande, mira este video: te doy mil millones de dólares y solo siete días para gastarlos. Es mucho más difícil de lo que crees.", "¿Podrías gastar mil millones en 7 días?"),
 (A, "Soy Ajolulu. ¡Curiosidades con branquias!", "¡Curiosidades con branquias!"),
]),
]
EXTRA = """
## Notas

- El trigo del ajedrez es una leyenda, y así se dice en el video. La comparación usa la cosecha mundial de 2025/2026, de unos 842 millones de toneladas.
- Arquímedes calculó con el universo que se imaginaban en su época, mucho más pequeño que el que conocemos.
- La cuenta de los átomos del universo es una estimación. Lo del orden de la baraja es casi seguro, no seguro.
- El récord Guinness de Graham ya no está vigente: otras demostraciones usaron números mayores.
- Las fuentes no coinciden en la fecha en que Milton inventó la palabra gúgol (1920 o finales de los años treinta), por eso el video no la dice.
- Sobre el origen de «Google» hay versiones distintas de quién escribió mal la palabra; por eso no se nombra a nadie.
- Video recomendado al final: ¿Podrías gastar mil millones de dólares en 7 días? https://youtu.be/PnZRW0pxg8M
"""
W = "https://en.wikipedia.org/wiki/"
FUENTES = [
 ("Billón y billion", "RAE, Diccionario panhispánico de dudas", "https://www.rae.es/dpd/bill%C3%B3n"),
 ("El billete de cien trillones de pengos", "Guinness World Records", "https://www.guinnessworldrecords.com/world-records/highest-denomination-banknote"),
 ("El trigo y el ajedrez", "Wolfram MathWorld", "https://mathworld.wolfram.com/WheatandChessboardProblem.html"),
 ("Las 52 cartas", "Harvey Mudd College", "https://math.hmc.edu/funfacts/?p=226"),
 ("El contador de arena, de Arquímedes", "The Sand Reckoner", W + "The_Sand_Reckoner"),
 ("Gúgol y gúgolplex", "Word Origins", "https://www.wordorigins.org/big-list-entries/googol-google"),
 ("Átomos del universo", "Peter Norvig", "https://norvig.com/atoms.html"),
 ("El origen del nombre Google", "Universidad de Stanford", "https://graphics.stanford.edu/~dk/google_name_origin.html"),
 ("Número de Graham", "Brilliant", "https://brilliant.org/wiki/grahams-number/"),
 ("La cabeza y el agujero negro", "NBC News", "https://www.nbcnews.com/news/amp/wbna50708723"),
 ("El árbol de tres", "Teorema de Kruskal", W + "Kruskal%27s_tree_theorem"),
 ("El duelo de Rayo y Elga", "Richard Zach", "https://richardzach.org/2007/02/the-mexican-multiplier-trounces-dr-evil-in-large-number-duel/"),
 ("Infinitos de distinto tamaño", "Scientific American", "https://www.scientificamerican.com/article/strange-but-true-infinity-comes-in-different-sizes/"),
]
mmss = lambda s: f"{int(s // 60)}:{int(s % 60):02d}"
if __name__ == "__main__" or True:
    t, n, pal, cuerpo, caps = 0.0, 0, {A: 0, T: 0}, [], []
    for titulo, esc in CAP:
        caps.append(f"{mmss(t)} {titulo}"); cuerpo.append(f"\n## {mmss(t)} · {titulo}\n")
        for q, nar, tx in esc:
            n += 1; w = len(nar.split()); pal[q] += w
            cuerpo.append(f"**{n}. {q}** ({mmss(t)})  \n{nar}\n" + (f"\n> **En pantalla:** {tx}\n" if tx else "")); t += w / RITMO + PAUSA
    cab = f"# {TITULO}\n\n**Canal:** Ajolulu, video 10 (largo) · **Formato:** horizontal, YouTube · **Duración estimada:** {mmss(t)} · **Palabras:** {sum(pal.values())}  \n**Voces:** Ajolulu narra ({pal[A]} palabras); Tinto interrumpe ({pal[T]} palabras)\n\n## Capítulos\n\n"
    pie = EXTRA + "\n## Fuentes\n\n" + "\n".join(f"- {a}: " + (f"[{b}]({c})" if c else b) for a, b, c in FUENTES) + "\n"
    Path(__file__).with_name("guion.md").write_text(cab + "\n".join(f"- {c}" for c in caps) + "\n" + "\n".join(cuerpo) + pie)
    print(mmss(t), n, "escenas", pal); print("\n".join(caps))
    import importlib.util as _u
    _s = _u.spec_from_file_location("guion_short", Path(__file__).parent / "voz/guion_short.py"); _m = _u.module_from_spec(_s); _s.loader.exec_module(_m)
    with open(Path(__file__).parent / "guion.md", "a") as _f: _f.write("\n\n## Short: resumen en menos de 30 segundos, en bucle\n\nLa última frase queda abierta y se completa con la primera. Subtítulos grandes y sin tarjeta final. El video recomendado va en la descripción y en «Video relacionado».\n\n" + "\n".join(f"{i}. **{'Ajolulu' if v == 'Puck' else 'Tinto'}:** {t}" for i, (v, t) in enumerate(_m.GUION, 1)) + "\n")
