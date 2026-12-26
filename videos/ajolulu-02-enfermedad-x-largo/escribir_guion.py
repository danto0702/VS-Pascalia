#!/usr/bin/env python3
"""Guion del video largo sobre la Enfermedad X. Genera guion.md con tiempos estimados."""
from pathlib import Path
A, T = "Ajolulu", "Tinto"; RITMO, PAUSA = 2.75, .35
# capitulo: (titulo, [(quien, narracion, visual, texto en pantalla)])
CAP = [
("¿La próxima pandemia ya tiene nombre?", [
 (A, "Hay una enfermedad que no tiene síntomas conocidos. No tiene cura. Y no tiene ni un solo enfermo. Aun así, la Organización Mundial de la Salud la puso en la misma lista que el ébola.", "Tres fichas de hospital vacías caen sobre una mesa. La cuarta trae una X gigante. Ajolulu asoma detrás, asombrado", "Enfermedad X"),
 (T, "A ver. ¿Le tienen miedo a una enfermedad que no existe?", "Doña Clara levanta la taza. Primer plano de Tinto con el ceño fruncido. La música se detiene", "¿No existe?"),
 (A, "Suena absurdo, Tinto. Pero cuando termine este video vas a pensar que es una de las ideas más inteligentes de la medicina. Vamos a ver de dónde sale, dónde podría estar escondida, el día en que creyeron haberla encontrado, y el plan para ganarle en cien días.", "Cuatro puertas se iluminan una por una: una lista, un murciélago, una lupa y un reloj con el número 100", "Un plan de 100 días"),
]),
("La lista de la OMS", [
 (A, "Empecemos por la lista. En el mundo hay muchísimos microbios, y no hay dinero ni científicos para estudiarlos todos a la vez. Así que la OMS preguntó: ¿cuáles podrían causar una gran emergencia y todavía no tienen suficientes vacunas o tratamientos?", "El Profesor Pluma despliega un pergamino en su biblioteca. Cientos de microbios pasan por un embudo y solo salen unos pocos", "¿Cuáles son urgentes?"),
 (A, "En la lista de dos mil dieciocho había nombres conocidos: ébola, zika, fiebre de Lassa, nipah. Y al final, una línea muy rara: Enfermedad X.", "Los nombres se escriben uno a uno. La última línea se queda en blanco y aparece la X brillando", "Lista de 2018"),
 (T, "Se les olvidó escribir el nombre.", "Tinto sopla vapor en forma de tres puntos suspensivos", ""),
 (A, "¡No! La dejaron en blanco a propósito. La equis significa esto: una epidemia internacional grave causada por un microbio que hoy no sabemos que enferma a las personas.", "La X se abre como una puerta. Adentro hay una silueta punteada con un signo de interrogación", "Un microbio desconocido"),
 (A, "Es como la silla vacía que dejas en la mesa por si llega un invitado sorpresa. No sabes quién es, ni a qué hora llega. Pero ya tiene plato, y tú ya sabes qué hacer cuando suene el timbre.", "Mesa larga con virus sentados y sus tarjetas de nombre. Hay una silla vacía con una tarjeta que dice X", "Un puesto reservado"),
 (T, "Qué invitado tan maleducado.", "Doña Clara retira el plato de la silla vacía, muy seria", ""),
 (A, "Y llegó uno. A finales de dos mil diecinueve apareció un virus que nadie había visto en humanos. Primero no tuvo nombre. Después lo llamamos covid diecinueve. Encajaba con la descripción que se había escrito casi dos años antes.", "Calendario que pasa de 2018 a 2019. Una silueta con X se sienta en la silla y la tarjeta cambia a COVID-19", "2019: llegó uno"),
 (A, "Entonces el covid pasó a la lista con su propio nombre. ¿Y la equis? La equis volvió a quedar vacía. Esperando al siguiente.", "El virus se cambia de silla. La tarjeta X regresa sola a la silla vacía. La cámara se aleja", "La X sigue ahí"),
]),
("¿Dónde se esconde?", [
 (A, "Segunda pregunta: ¿de dónde saldría? No podemos saberlo con certeza, pero hay una pista enorme. Cerca del setenta por ciento de las enfermedades nuevas vienen de los animales.", "Diez siluetas de enfermedades. Siete se convierten en animales de colores", "7 de cada 10"),
 (A, "Se calcula que en los mamíferos y las aves hay un millón setecientos mil virus que todavía no hemos descubierto. Y que más de seiscientos mil tendrían la capacidad de infectar a una persona.", "Un contador sube sobre una selva de noche. Miles de ojitos se encienden entre las hojas. Aparece Roco con su linterna", "1,7 millones sin descubrir"),
 (T, "Me acabo de enfriar del susto.", "El vapor de Tinto se congela y cae hecho un cubito de hielo", ""),
 (A, "Tranquilo. Poder no es lo mismo que lograrlo. Para causar una pandemia, un virus tiene que pasar varias pruebas: llegar hasta una persona, entrar en sus células, multiplicarse y, lo más difícil, contagiar a otras con facilidad. La mayoría se queda en el camino.", "Carrera de obstáculos con cientos de virus. Van cayendo en cada valla. Al final queda uno solo, agotado", "Casi todos fallan"),
 (A, "Un ejemplo real. Malasia, mil novecientos noventa y ocho. Varios criadores de cerdos enferman de algo desconocido. El origen era un virus que vive en unos murciélagos que comen fruta, y a ellos no parece enfermarlos.", "Mapa que viaja a Malasia. Una granja al atardecer y murciélagos con cara tierna comiendo fruta", "Malasia, 1998"),
 (A, "De los murciélagos pasó a los cerdos, y de los cerdos a las personas. Hoy se llama nipah. Según el brote, muere entre el cuarenta y el setenta y cinco por ciento de los enfermos. Y todavía no hay una vacuna aprobada.", "Cadena de tres fichas: murciélago, cerdo, persona. Una barra se mueve entre 40 % y 75 %", "Virus nipah"),
 (T, "Entonces la culpa es del murciélago.", "Un murciélago pequeño mira a cámara, ofendido", ""),
 (A, "Tampoco. Los murciélagos polinizan plantas y controlan insectos. El riesgo crece cuando talamos bosques, criamos animales amontonados y los ponemos a todos demasiado cerca. A la puerta no la tumbó el murciélago. La abrimos nosotros.", "Un bosque se encoge mientras granjas y casas se acercan. Una puerta queda entreabierta", "La puerta la abrimos nosotros"),
]),
("El día que creyeron encontrarla", [
 (A, "Ahora viene mi historia favorita. Diciembre de dos mil veinticuatro, República Democrática del Congo. En una región llamada Panzi, muchas personas enferman con fiebre, tos y dificultad para respirar. Decenas mueren, sobre todo niños.", "El tono cambia: luz tenue y música suave. Mapa del Congo y un puesto de salud iluminado en la noche. Sin chistes", "Panzi, 2024"),
 (A, "Nadie sabe qué es. El lugar queda lejos, los caminos son malos y es temporada de lluvias. En las noticias del mundo aparece un titular: ¿es la Enfermedad X?", "Un camión con muestras avanza por el barro. Pantallas de noticias se llenan de X", "¿Es la X?"),
 (A, "Los equipos llegan, toman muestras y las llevan al laboratorio. Y el misterio se resuelve como en una buena novela de detectives: el culpable no era uno. Eran varios.", "Ajolulu con lupa frente a un tablero de detective. Los hilos rojos unen tres siluetas", "No era uno solo"),
 (A, "Era malaria, junto con virus respiratorios comunes, en una población con desnutrición grave. Tres enemigos que ya conocíamos, atacando al mismo tiempo.", "Las tres siluetas se revelan: un mosquito, un virus respiratorio y un plato vacío", "Tres enemigos conocidos"),
 (T, "Entonces fue una falsa alarma.", "Doña Clara baja la taza, sin burla", ""),
 (A, "No era la Enfermedad X. Pero la tragedia fue real. Y nos deja una lección muy importante: a veces no hace falta un virus nuevo. Basta con que lo conocido llegue a donde faltan comida, caminos y médicos.", "El tablero se apaga. Quedan encendidas las luces del puesto de salud", "Lo conocido también mata"),
]),
("El plan de los 100 días", [
 (A, "Muy bien. ¿Y cómo te preparas para algo que no conoces? Parece imposible. Pero los científicos encontraron un truco: no estudies al desconocido. Estudia a su familia.", "La música sube otra vez. Laboratorio encendido. La silueta X aparece frente a un árbol familiar", "Estudia a su familia"),
 (A, "Conocemos cerca de doscientos sesenta virus que infectan a los humanos. Y pertenecen a unas veinticinco familias. Los parientes se parecen: tienen formas parecidas y trucos parecidos.", "260 puntos se agrupan en 25 casitas. Una familia posa para la foto con la misma nariz", "Unas 25 familias"),
 (A, "Y es un trabajo gigante. Para actualizar sus prioridades, la OMS reunió a más de doscientos científicos de más de cincuenta países, y revisaron mil seiscientos cincuenta y dos microbios. La idea es elegir a uno que represente a cada familia, estudiarlo a fondo y usarlo como mapa si algún día aparece un pariente desconocido.", "El Profesor Pluma pasa lista en un auditorio de microbios. Uno de cada familia recibe una banda que dice: representante", "1.652 microbios revisados"),
 (T, "Como mis primos. Todos amargos.", "Cuatro tazas de café con el mismo ceño fruncido en un retrato familiar", ""),
 (A, "¡Parecidísimos! Y el truco ya funcionó una vez. Antes de la pandemia, en Oxford estaban probando una vacuna contra otro coronavirus, el mers. Cuando apareció su primo nuevo, no empezaron de cero. Cambiaron una pieza.", "Un vagón de tren dice MERS. Se desengancha, entra otro que dice COVID-19 y la locomotora sigue", "Cambiaron una pieza"),
 (A, "Por eso el mundo tuvo vacunas autorizadas trescientos veintiséis días después de conocer el código genético del virus. Menos de un año. Antes, lo normal era tardar muchos años.", "Bip-9 corre junto a un cronómetro que se frena en 326", "326 días"),
 (T, "¿Y por qué quieren hacerlo más rápido?", "Tinto levanta una ceja junto al cronómetro", ""),
 (A, "Porque en esos trescientos veintiséis días murieron más de un millón y medio de personas. Cada semana cuenta. Así que hay una nueva meta: cien días. Cien, desde que se identifica la amenaza hasta tener una vacuna segura y eficaz.", "El cronómetro baja de 326 a 100. Silencio breve y una fila de velas encendidas", "Meta: 100 días"),
 (A, "Un estudio calculó que, si esa meta se hubiera cumplido con el covid, se habrían podido salvar más de ocho millones de vidas. Es una estimación, no una certeza. Pero imagina ocho millones de sillas que no quedarían vacías.", "Una plaza enorme vista desde arriba se llena de luces. Vuelve la imagen de la silla", "8 millones de vidas"),
 (A, "¿Cómo se logra? Uno: preparar desde ya prototipos de vacunas para las familias más peligrosas. Como tener la masa de la pizza lista y poner los ingredientes al final.", "Bip-9 con gorro de chef amasa. Encima caen piezas de vacuna como ingredientes", "1. Prototipos listos"),
 (A, "Dos: detectar antes. En varios países ya se buscan virus en las aguas residuales, porque a veces la alcantarilla se entera antes que el hospital.", "Corte de una ciudad: bajo la calle, un robotito con lupa revisa una tubería", "2. Detectar antes"),
 (T, "Hay cosas que una taza prefiere no saber.", "Tinto mira de reojo la tubería, asqueado", ""),
 (A, "Y tres: que llegue a todos. Una vacuna que solo tienen algunos países deja la puerta abierta para el resto. Pero ojo: el objetivo de los cien días todavía no se ha alcanzado. Es un plan en construcción, y necesita dinero, fábricas y acuerdos entre países.", "Un globo terráqueo con muchas puertas. Se cierran unas y otras siguen abiertas. Un cartel dice: en obra", "3. Para todos"),
]),
("¿Y si llega mañana?", [
 (A, "Entonces, ¿qué pasaría si llegara mañana? No arrancaríamos de cero. En dos mil tres, un coronavirus nuevo, el sars, llegó a veintinueve países. Y se logró contener ese mismo año, sin vacuna.", "Mapa con 29 puntos rojos que se apagan uno a uno en un calendario de 2003", "SARS: contenido en 2003"),
 (A, "¿Con qué? Con cosas sencillas y rápidas: encontrar a los enfermos, aislarlos, avisar a sus contactos y compartir la información. No fue fácil, y murieron más de setecientas personas. Pero demostró algo: antes de que exista una vacuna, la primera defensa es enterarse a tiempo.", "Fichas de dominó cayendo. Una mano retira una ficha y la cadena se detiene", "Enterarse a tiempo"),
 (T, "¿Y yo qué hago? Soy una taza.", "Tinto mira a cámara. Doña Clara se encoge de hombros", ""),
 (A, "Tú, tener agua caliente y buen humor. Los demás, lo de siempre, que funciona: lavarnos las manos, tener las vacunas al día, ventilar, y quedarnos en casa si estamos enfermos. Y una más: antes de reenviar una noticia alarmante, revisar quién la dice.", "Cuatro iconos grandes y animados. El quinto es un celular con un botón de reenviar que Ajolulu tapa con la mano", "Lo que sí ayuda"),
]),
("No es una alarma, es un plan", [
 (A, "Volvamos al comienzo. Una enfermedad sin síntomas, sin cura y sin enfermos. ¿Le tienen miedo a algo que no existe?", "Vuelve la mesa del principio, ahora con luz cálida. La silla con la X sigue vacía", ""),
 (T, "No. Le están guardando el puesto para que no nos tome por sorpresa.", "Tinto sonríe por primera vez. Doña Clara lo mira, sorprendida", "Que no nos sorprenda"),
 (A, "¡Eso! La Enfermedad X no es una profecía ni una alarma. Es una pregunta que nos hacemos hoy, con calma, para no tener que responderla mañana, corriendo.", "La X amarilla se transforma en un bombillo encendido. El elenco completo se reúne alrededor", "Es un plan"),
 (A, "Ahora te toca a ti. Si mañana descubrieras un microbio nuevo, ¿qué nombre le pondrías? Una pista: al ébola le pusieron el nombre de un río para no marcar para siempre al pueblo donde apareció. Así que piénsalo bien, y escríbelo en los comentarios.", "Una etiqueta en blanco con el cursor titilando. Breve dibujo del río y del pueblo. La etiqueta vuelve", "¿Qué nombre le pondrías?"),
 (A, "Y si te gustan las curiosidades con branquias, suscríbete. Yo soy Ajolulu.", "Ajolulu saluda. Queda espacio libre para el botón de suscripción y el siguiente video", "Suscríbete"),
 (T, "Y yo sigo sin azúcar.", "Tinto, primer plano. Corte a negro con el logo", ""),
]),
]
FUENTES = [
 ("Lista de prioridades y definición de Enfermedad X", "OMS", "https://www.who.int/activities/prioritizing-diseases-for-research-and-development-in-emergency-contexts"),
 ("Origen animal (70 %) y virus sin descubrir (1,7 millones; 631.000 a 827.000 podrían infectar a humanos)", "IPBES", "https://ipbes.net/sites/default/files/2020-11/201104_IPBES_Workshop_on_Diversity_and_Pandemics_Executive_Summary_Digital_Version.pdf"),
 ("Nipah: 1998, murciélagos, letalidad de 40 a 75 %, sin vacuna aprobada", "OMS", "https://www.who.int/news-room/fact-sheets/detail/nipah-virus"),
 ("Panzi: malaria, virus respiratorios y desnutrición", "Healio, con datos de la OMS", "https://cm.healio.com/news/infectious-disease/20250116/qa-cause-of-drc-outbreak-identified-as-combination-of-malaria-flu-and-malnutrition"),
 ("260 virus y unas 25 familias; meta de 100 días", "CEPI", "https://cepi.net/100-days"),
 ("326 días y 1,6 millones de muertes en ese periodo", "Gavi", "https://gavi.org/vaccineswork/could-we-get-pandemic-vaccine-100-days"),
 ("Más de 8 millones de vidas (modelo de Barnsley y otros)", "CEPI", "https://cepi.net/100-days-mission"),
 ("Oxford y su trabajo previo con MERS", "Universidad de Oxford", "https://www.ox.ac.uk/news/2023-09-18-oxford-and-liverpool-scientists-launch-new-vaccine-trial-middle-east-respiratory"),
 ("Más de 200 científicos, más de 50 países y 1.652 microbios", "OMS", "https://www.who.int/publications/m/item/pathogens-prioritization-a-scientific-framework-for-epidemic-and-pandemic-research-preparedness"),
 ("SARS: 29 países, contenido en julio de 2003", "CDC", "https://archive.cdc.gov/www_cdc_gov/about/history/sars/timeline.htm"),
 ("Aguas residuales como alerta temprana", "RAND", "https://www.rand.org/pubs/commentary/2023/12/testing-the-waters-using-wastewater-surveillance-as.html"),
 ("El nombre del ébola", "CDC, Emerging Infectious Diseases", "https://wwwnc.cdc.gov/eid/article/21/11/et-2111_article"),
]
def mmss(s): return f"{int(s)//60}:{int(s)%60:02d}"
t, n, pal, cuerpo, caps = 0.0, 0, {A: 0, T: 0}, [], []
for titulo, esc in CAP:
    caps.append(f"{mmss(t)} {titulo}"); cuerpo.append(f"\n## {mmss(t)} · {titulo}\n")
    for q, nar, vis, tx in esc:
        n += 1; w = len(nar.split()); pal[q] += w
        cuerpo.append(f"**{n}. {q}** ({mmss(t)})  \n{nar}\n\n> **Se ve:** {vis}." + (f"  \n> **En pantalla:** {tx}" if tx else "") + "\n")
        t += w / RITMO + PAUSA
cab = f"""# Enfermedad X: la próxima pandemia ya tiene nombre

**Canal:** Ajolulu, video 2 (largo) · **Formato:** horizontal, YouTube · **Duración estimada:** {mmss(t)} · **Palabras:** {sum(pal.values())}  
**Voces:** Ajolulu narra ({pal[A]} palabras); Tinto interrumpe ({pal[T]} palabras). Los demás personajes aparecen sin hablar  
**Tono:** curioso y tranquilo. La parte de Panzi va sin chistes, por respeto a las víctimas

## Título y miniatura

- **Título:** La próxima pandemia ya tiene nombre: Enfermedad X
- **Alternativas:** «La enfermedad que nadie tiene (y todos esperan)» · «¿Por qué la OMS dejó un espacio en blanco?»
- **Miniatura:** la mesa con los virus sentados y una silla vacía con la X. Ajolulu, asombrado, la señala. Texto: «¿QUIÉN FALTA?»

## Capítulos para la descripción

"""
pie = "\n## Fuentes para la descripción del video\n\n" + "\n".join(f"- {a}: [{b}]({c})" for a, b, c in FUENTES) + "\n\nEste video es divulgativo y no reemplaza la consulta médica.\n"
Path(__file__).with_name("guion.md").write_text(cab + "\n".join(f"- {c}" for c in caps) + "\n" + "\n".join(cuerpo) + pie)
print(mmss(t), n, "escenas", pal); print("\n".join(caps))
