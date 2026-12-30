#!/usr/bin/env python3
"""Guion del video largo: fundar un pais con cien personas. Genera guion.md con tiempos estimados."""
from pathlib import Path
A, T = "Ajolulu", "Tinto"; RITMO, PAUSA = 2.75, .35
TITULO = "Funda tu propio país con 100 personas: ¿sobrevive un mes?"
# Reparto que se muestra en pantalla. Debe sumar 100.
REPARTO = {"Agua y limpieza": 14, "Comida": 34, "Salud": 10, "Técnicos": 22, "Cuidado y reglas": 10, "Creativos": 6, "Comodines": 4}
assert sum(REPARTO.values()) == 100
# capitulo: (titulo, [(quien, narracion, texto en pantalla)])
CAP = [
("Día 3: se acabó", [
 (A, "Día tres de tu país. No hay agua limpia. Hay cuarenta personas con dolor de barriga. Y el ministro de Diversión acaba de renunciar.", "Día 3"),
 (T, "Yo era el ministro de Diversión.", ""),
 (A, "¿Qué salió mal? Tenías una isla, una bandera preciosa y cien personas elegidas por ti. Pero elegiste a tus cien mejores amigos.", "100 amigos"),
 (A, "Rebobinemos. Vuelves al día cero, con cien sillas vacías. Tú decides quién se sienta en cada una. Y esta vez, tu país tiene que llegar vivo al día treinta.", "100 sillas · 30 días"),
 (T, "¿Y si solo me siento yo, en las cien?", ""),
 (A, "La isla es inventada, y el reparto es nuestro: no existe una receta oficial. Pero los casos y los números que vas a oír son reales. Y hay uno, con unas cien personas, que terminó muy mal.", "Isla inventada, casos reales"),
]),
("¿Qué necesita un país?", [
 (A, "Primero, lo legal. Un tratado de mil novecientos treinta y tres pide cuatro cosas: gente que viva allí, un territorio, un gobierno, y poder relacionarse con otros países.", "Gente · Territorio · Gobierno · Relaciones"),
 (T, "Yo me relaciono con una cuchara. ¿Cuenta?", ""),
 (A, "No dice cuánta gente. El Vaticano tiene menos de mil habitantes, y es un país. Así que cien… no suena tan loco.", "Vaticano: menos de 1.000"),
 (A, "Pero cumplir la lista no basta si nadie te hace caso. En mil novecientos sesenta y siete, un hombre se quedó con una vieja plataforma militar en el mar, frente a Inglaterra, y la declaró país: Sealand.", "Sealand, 1967"),
 (A, "Tiene bandera, himno, moneda y pasaportes. ¿Sabes cuántos países la reconocen oficialmente? Cero.", "Países que la reconocen: 0"),
 (T, "Y el himno, ¿quién lo canta? ¿Las gaviotas?", ""),
 (A, "O sea que la bandera es lo fácil. Lo difícil viene ahora: que tu gente desayune, tome agua y no se pelee. ¡A llenar sillas!", "¡A llenar sillas!"),
]),
("Las primeras 14 sillas", [
 (A, "¿A quién sientas primero? ¿Al médico? ¿Al presidente? No. A quien sepa conseguir agua.", "Lo primero: agua"),
 (A, "Las guías de ayuda para emergencias usan una meta: al menos quince litros por persona al día, para beber, cocinar y lavarse. Por cien personas, son mil quinientos litros. Cada día.", "15 litros × 100 = 1.500 al día"),
 (A, "Eso pesa una tonelada y media. Como cargar un carro pequeño, todos los días, antes del desayuno.", "1,5 toneladas diarias"),
 (T, "Yo cargo doscientos mililitros, y ya sudo.", ""),
 (A, "Y falta la parte que nadie pone en la bandera: los baños. Las mismas guías piden, como mínimo, uno por cada veinte personas. Tu primer monumento nacional serán… cinco letrinas.", "1 baño cada 20 personas = 5"),
 (T, "Quiero ver esa estampilla.", ""),
 (A, "Van lejos del agua, y con jabón al lado. Porque si se mezclan, se enferma todo el mundo a la vez. Catorce sillas: agua y limpieza. Quedan ochenta y seis.", "Agua y limpieza: 14 · Quedan 86"),
]),
("El problema de las papas", [
 (A, "Ahora, la comida. Imagina que todos comen unas dos mil cien calorías al día. En un mes, solo en energía, eso equivale a casi dos toneladas de arroz.", "Un mes = casi 2 toneladas de arroz"),
 (A, "Fácil, piensas: siembro papas. Excelente idea. Estarán listas en unos cien días.", "Papas: unos 100 días"),
 (T, "Pero el examen es en treinta.", ""),
 (A, "Exacto. ¿Y qué sí crece en menos de un mes? El rábano. Tu primera gran cosecha nacional es… una ensalada de rábanos.", "Rábanos: menos de 30 días"),
 (T, "El himno va a ser muy triste.", ""),
 (A, "Por eso, el primer mes no se gana sembrando. Se gana con lo que trajiste guardado. Tus agricultores no te salvan este mes. Te salvan el cuarto.", "Mes 1: reservas · Mes 4: cosecha"),
 (A, "¿Y cuánta tierra hace falta? En promedio, los cultivos del mundo producen calorías para unas diez personas por hectárea. Para cien, unas diez hectáreas. Como catorce canchas de fútbol.", "10 hectáreas ≈ 14 canchas"),
 (A, "Y ese es el promedio de fincas con máquinas, riego y fertilizante. A mano, prepárate para más. Treinta y cuatro sillas: agricultores, pescadores, cocineros y quien cuide las semillas. Quedan cincuenta y dos.", "Comida: 34 · Quedan 52"),
]),
("Un solo médico no basta", [
 (A, "Ahora sí, la salud. ¿Con un médico alcanza? Te cuento una historia. Antártida, mil novecientos sesenta y uno. Una base aislada, con una docena de personas, y un solo médico: Leonid Rogozov.", "Antártida, 1961"),
 (A, "Le empieza un dolor en el lado derecho. Sabe exactamente qué es: apendicitis. Hay que operar. Y el único que sabe operar… es el paciente.", "Médico = paciente"),
 (T, "No. Dime que no.", ""),
 (A, "Se operó a sí mismo. Con anestesia local, dos compañeros que le pasaban las herramientas, y casi todo al tacto, porque el espejo lo confundía. Y sobrevivió.", "Se operó él mismo… y vivió"),
 (T, "Y yo lloro cuando me lavan con agua fría.", ""),
 (A, "La lección no es ser valiente. Es esta: si algo vital lo sabe hacer una sola persona, no tienes un experto. Tienes un punto débil.", "1 experto = 1 punto débil"),
 (A, "Así que diez sillas: dos médicos, tres enfermeras, una partera, un dentista, alguien de farmacia, y dos más que aprendan de todos. Quedan cuarenta y dos.", "Salud: 10 · Quedan 42"),
]),
("Los que arreglan todo", [
 (A, "Noche siete. Se daña la bomba del agua. Tienes dos médicos, y treinta y cuatro personas que saben de comida. ¿Quién la arregla?", "Noche 7: se daña la bomba"),
 (T, "Yo le puedo gritar. A veces funciona.", ""),
 (A, "Necesitas manos técnicas. Carpinteros, albañiles, electricistas, mecánicos, soldadores, alguien de radio, y alguien que cosa. Sí, coser. Porque la ropa se rompe, y los techos de lona también.", "Construir · Reparar · Coser"),
 (A, "Y no traigas gente que solo sepa cambiar piezas. En tu isla no hay ferretería. Trae gente que sepa inventar la pieza.", "No hay ferretería"),
 (T, "Tengo un primo que arregla todo con cinta.", ""),
 (A, "¡Contratado! Veintidós sillas técnicas. Quedan veinte. Y aquí, casi todo el mundo comete el error. Dice: ya está, los demás que sean fuertes. Y su país se rompe… por dentro.", "Técnicos: 22 · Quedan 20"),
]),
("Día 12: la primera pelea", [
 (A, "Día doce. Todos están cansados. Alguien se comió dos raciones. Y de pronto, tu país tiene dos bandos que no se hablan.", "Día 12: dos bandos"),
 (A, "¿Exagero? En mil novecientos noventa y uno, ocho personas se encerraron dos años en un mundo en miniatura, de vidrio, en Arizona: Biosfera Dos. A los pocos meses, ya eran dos grupos enfrentados. ¡Eran ocho!", "Biosfera 2: 8 personas, 2 bandos"),
 (T, "Cuatro contra cuatro. Al menos quedó parejo.", ""),
 (A, "Eso sí, siguieron trabajando y cumplieron los dos años. Otros no tuvieron tanta suerte. En la isla Pitcairn, en mil setecientos noventa, desembarcaron quince hombres y doce mujeres. Diez años después, solo quedaba un hombre vivo.", "Pitcairn: de 15 hombres quedó 1"),
 (A, "Varios murieron en peleas entre ellos. No faltaba tierra. Faltaban acuerdos, y trato justo.", "Faltó un trato justo"),
 (T, "Bueno. Devuelvo la segunda ración.", ""),
 (A, "Entonces, ¿cómo se evita? Elinor Ostrom ganó el Nobel de Economía estudiando comunidades que cuidan juntas el agua, los bosques o la pesca durante generaciones.", "Elinor Ostrom, Nobel 2009"),
 (A, "Descubrió que las que duran se parecen: las reglas las ponen quienes las cumplen, alguien vigila, y el primer castigo es pequeño. No te expulsan por un rábano.", "Reglas propias · Vigilar · Castigos pequeños"),
 (A, "Diez sillas: maestros, gente que cuide a los demás, personas que sepan calmar una pelea, y alguien que anote cuánta comida queda. Quedan diez.", "Cuidado y reglas: 10 · Quedan 10"),
]),
("¿Para qué sirve un cuentacuentos?", [
 (A, "Te quedan diez sillas. En la puerta hay un músico, una actriz, un dibujante y un cuentacuentos. ¿Los dejas pasar?", "¿Pasan o no?"),
 (T, "¿Saben hacer letrinas?", ""),
 (A, "Unos investigadores estudiaron a los agta, un pueblo de Filipinas que vive en campamentos. Le preguntaron a casi trescientas personas con quién querían vivir.", "Los agta, Filipinas"),
 (A, "¿Los más pedidos? A los buenos cuentacuentos los elegían casi el doble. Y en los campamentos con más narradores hábiles, la gente cooperaba más.", "Los elegían casi el doble"),
 (A, "Ojo: eso no prueba que el cuento cause la cooperación. Pero muchas de esas historias hablaban justamente de compartir y de llevarse bien. Reglas que se recuerdan… porque son divertidas.", "Reglas en forma de cuento"),
 (T, "Yo cuento uno: había una vez un café. Fin.", ""),
 (A, "Seis sillas creativas. Eso sí, con condición: por la mañana, el músico también carga agua. Quedan cuatro. Y esas… no las llenes con un oficio.", "Creativos: 6 · Quedan 4"),
 (A, "Son tus comodines. Gente curiosa, que hace un poco de todo y aprende rápido. Para el problema que no se te ocurrió.", "Comodines: 4"),
]),
("Día 20: la tormenta", [
 (A, "Cien sillas llenas. Y el día veinte llega ese problema. Una tormenta se lleva tres techos, moja la mitad del arroz, y tu mejor electricista se rompe un brazo.", "Día 20: tormenta"),
 (T, "Ese día yo estaba enfermo.", ""),
 (A, "Con cien amigos, se acabó el país. Con tu nueva lista, mira. Mientras los médicos atienden a los demás, el dentista entablilla el brazo. Las costureras arreglan las lonas. Los cocineros secan el arroz. Y una comodín conecta los cables, porque lleva dos semanas aprendiendo.", "Todos saben dos oficios"),
 (A, "¿Ves el truco? No ganaste por tener a los mejores. Ganaste porque cada persona sabe su oficio… y el de alguien más.", "Oficio propio + oficio de otro"),
 (A, "¿Te acuerdas del caso que terminó mal? Jamestown, mil seiscientos siete. Unos ciento cuatro colonos ingleses se instalan en Norteamérica, en mayo. En enero, quedaban vivos unos treinta y ocho.", "Jamestown: de 104 a 38"),
 (A, "Hubo enfermedades, hambre, y los científicos investigan si el agua de sus pozos los fue enfermando. Agua, comida y salud. Las primeras sillas.", "Agua · Comida · Salud"),
 (T, "Ya no me río de las letrinas.", ""),
]),
("Día 30: el examen", [
 (A, "Día treinta. Cuenta a tu gente: cien. Tienes agua, algo de comida guardada, cinco letrinas gloriosas y una ensalada de rábanos. ¡Tu país sobrevivió!", "Día 30: ¡100 de 100!"),
 (A, "¿Y a largo plazo? Un equipo simuló una nave que viaja durante siglos, y calculó que noventa y ocho personas podrían bastar para una población sana. Pero otro investigador pide más de diez mil.", "¿98 o más de 10.000?"),
 (T, "Entre noventa y ocho y diez mil. Qué precisión.", ""),
 (A, "Así que con cien aguantas un mes. Para durar siglos, vas a necesitar lo que pedía aquel tratado: buenos vecinos.", "Ningún país vive solo"),
 (A, "Te toca. Queda una sola silla, y es la tuya. ¿Qué sabes hacer tú que tu país necesite? Escríbelo en los comentarios, y armamos el gobierno.", "¿Cuál sería tu oficio?"),
 (T, "Ministro del Desayuno. No acepto votación.", ""),
 (A, "Y ahora piensa en esto. ¿Y si en vez de cien personas te dieran mil millones de dólares, y solo siete días para gastarlos? Parece más fácil… hasta que lo intentas. Está en este video.", "¿Podrías gastar mil millones de dólares en 7 días?"),
 (A, "Yo soy Ajolulu. ¡Curiosidades con branquias!", "¡Curiosidades con branquias!"),
]),
]
FUENTES = [
 ("Requisitos de un Estado: Convención de Montevideo, 1933", "Universidad de Oslo", "https://jus.uio.no/english/services/library/treaties/01/1-02/rights-duties-states.xml"),
 ("Habitantes del Vaticano", "WorldAtlas", "https://worldatlas.com/society/the-10-least-populated-countries-in-the-world.html"),
 ("Sealand", "Wikipedia", "https://en.wikipedia.org/wiki/Principality_of_Sealand"),
 ("Agua y baños mínimos en emergencias", "The Open University", "https://www.open.edu/openlearncreate/mod/oucontent/view.php?id=80580&section=6"),
 ("2.100 calorías por persona, guías Esfera", "ACNUR", "https://emergency.unhcr.org/sites/default/files/2024-05/SphereFS%2BN.pdf"),
 ("Cuánto tardan las papas", "Universidad de California", "https://ucanr.edu/node/125620"),
 ("Cuánto tardan los rábanos", "Gardener's Path", "https://gardenerspath.com/plants/vegetables/harvest-radishes/"),
 ("Personas alimentadas por hectárea: Cassidy, 2013", "Environmental Research Letters", "https://iopscience.iop.org/article/10.1088/1748-9326/8/3/034015"),
 ("Leonid Rogozov", "Life in the Fast Lane", "https://litfl.com/leonid-rogozov/"),
 ("Biosfera 2", "History", "https://www.history.com/articles/biosphere-2-spaceship-earth"),
 ("Pitcairn", "Gobierno de Pitcairn", "https://www.government.pn/history"),
 ("Principios de Elinor Ostrom", "Universidad de Indiana", "https://ostromworkshop.indiana.edu/courses-teaching/teaching-tools/ostrom-design/index.html"),
 ("Los agta y los cuentacuentos: Smith, 2017", "Nature Communications", "https://pmc.ncbi.nlm.nih.gov/articles/PMC5717173"),
 ("Jamestown, primer año", "Servicio de Parques Nacionales de EE. UU.", "https://www.nps.gov/jame/learn/historyculture/a-short-history-of-jamestown.htm"),
 ("El agua de los pozos de Jamestown", "Colonial Williamsburg", "https://www.slaveryandremembrance.org/Foundation/journal/Winter07/starving.cfm"),
 ("98 personas para una nave", "MIT Technology Review", "https://www.technologyreview.com/s/611485/this-is-how-many-people-wed-have-to-send-to-proxima-centauri-to-make-sure-someone-actually/"),
 ("Más de diez mil personas: Smith, 2014", "Centauri Dreams", "https://www.centauri-dreams.org/2014/04/08/optimal-worldship-populations/"),
]
EXTRA = """
## Video anterior que recomienda

**¿Podrías gastar mil millones de dólares en 7 días?** · https://youtu.be/PnZRW0pxg8M  
Se menciona en la penúltima frase, y en pantalla aparecen su miniatura y su título.

## Miniatura (distinta a las anteriores)

- **Texto:** «FUNDA TU PAÍS CON 100 PERSONAS»
- **Dibujo:** una isla pequeña vista desde arriba, llena de gente, con una bandera gigante. Ajolulu no protagoniza: solo se ve su silueta en la bandera.
- **Diseño:** mar turquesa, texto a los dos lados de la bandera, sin rayos de luz ni primer plano.

## Short del mismo día

- **Título:** ¿A quién sentarías primero en tu país? 🏝️
- **Contenido:** resumen de unos 50 segundos: la lista de amigos que fracasa, las 100 sillas, el agua, las papas, el médico único y la pregunta final.
- **Cierre:** recomienda el mismo video de los mil millones.
"""
mmss = lambda s: f"{int(s // 60)}:{int(s % 60):02d}"
if __name__ == "__main__" or True:
    t, n, pal, cuerpo, caps = 0.0, 0, {A: 0, T: 0}, [], []
    for titulo, esc in CAP:
        caps.append(f"{mmss(t)} {titulo}"); cuerpo.append(f"\n## {mmss(t)} · {titulo}\n")
        for q, nar, tx in esc:
            n += 1; w = len(nar.split()); pal[q] += w
            cuerpo.append(f"**{n}. {q}** ({mmss(t)})  \n{nar}\n" + (f"\n> **En pantalla:** {tx}\n" if tx else "")); t += w / RITMO + PAUSA
    cab = f"# {TITULO}\n\n**Canal:** Ajolulu, video 7 (largo) · **Formato:** horizontal, YouTube · **Duración estimada:** {mmss(t)} · **Palabras:** {sum(pal.values())}  \n**Voces:** Ajolulu narra ({pal[A]} palabras); Tinto interrumpe ({pal[T]} palabras)\n\n## Capítulos\n\n"
    pie = EXTRA + "\n## Fuentes\n\n" + "\n".join(f"- {a}: " + (f"[{b}]({c})" if c else b) for a, b, c in FUENTES) + "\n"
    Path(__file__).with_name("guion.md").write_text(cab + "\n".join(f"- {c}" for c in caps) + "\n" + "\n".join(cuerpo) + pie)
    print(mmss(t), n, "escenas", pal); print("\n".join(caps))
    import importlib.util as _u
    _s = _u.spec_from_file_location("guion_short", Path(__file__).parent / "voz/guion_short.py"); _m = _u.module_from_spec(_s); _s.loader.exec_module(_m)
    with open(Path(__file__).parent / "guion.md", "a") as _f: _f.write("\n\n## Short: resumen del video\n\n" + "\n".join(f"{i}. **{'Ajolulu' if v == 'Puck' else 'Tinto'}:** {t}" for i, (v, t) in enumerate(_m.GUION, 1)) + "\n")
