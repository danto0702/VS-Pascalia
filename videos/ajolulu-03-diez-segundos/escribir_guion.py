#!/usr/bin/env python3
"""Guion del video largo sobre ver el futuro con diez segundos de ventaja. Genera guion.md con tiempos estimados."""
from pathlib import Path
A, T = "Ajolulu", "Tinto"; RITMO, PAUSA = 2.75, .35
# capitulo: (titulo, [(quien, narracion, texto en pantalla)])
CAP = [
("¿Y si vieras el futuro?", [
 (A, "Tu celular se te resbala de la mano. Pero tú ya estabas ahí, esperándolo, con la palma abierta. Porque lo viste caer… hace diez segundos.", "10 segundos antes"),
 (T, "Yo también lo vi venir. Siempre se te cae.", ""),
 (A, "Imagina ese superpoder, Tinto. Ver el futuro exactamente diez segundos antes de que ocurra. Ni uno más, ni uno menos. Hoy vamos a descubrir en qué serías invencible, por qué tu cerebro ya hace un poquito de esto, qué cosas horribles te pasarían, y cuál es el enemigo que ni con este poder podrías ver.", "Exactamente 10 segundos"),
]),
("Tus reflejos llegan tarde", [
 (A, "Empecemos con una mala noticia: tú vives en el pasado. Cuando se enciende una luz, tu cuerpo tarda más o menos dos décimas de segundo en reaccionar. La señal viaja del ojo al cerebro, el cerebro decide, y luego les avisa a los músculos.", "0,2 segundos"),
 (A, "Parece poquito. Pero suelta un celular desde un metro de altura. Llega al piso en menos de medio segundo. Casi la mitad de ese tiempo ya se te fue en darte cuenta.", "Menos de medio segundo"),
 (T, "Y la otra mitad, en gritar.", ""),
 (A, "¡Exacto! Ahora compara. Dos décimas contra diez segundos. Tu superpoder te daría cincuenta veces más tiempo que tu reflejo. Alcanzas a dejar el café en la mesa, estirarte, bostezar… y poner la mano.", "50 veces más tiempo"),
 (T, "A mí no me dejes en ninguna mesa.", ""),
 (A, "Piensa en un día cualquiera. La leche que está a punto de derramarse. El dedo chiquito del pie, que va directo a la pata de la cama. El mensaje que le vas a mandar a la persona equivocada. Diez segundos antes… ¡No! ¡Espera! Y todo salvado.", "Todo salvado"),
]),
("Invencible en la cancha", [
 (A, "Vamos al estadio. Penalti. El balón puede tardar apenas medio segundo en llegar al arco. Y un portero necesita más o menos seis décimas para lanzarse hasta un lado. Haz la cuenta: si espera a ver hacia dónde va el balón, ya llegó tarde.", "0,5 contra 0,6 segundos"),
 (A, "Por eso muchos porteros se lanzan casi al mismo tiempo que la patada. Leen el cuerpo del jugador… y apuestan. Tú no. Tú ya viste el gol hace diez segundos. Caminas hasta esa esquina, te recuestas en el palo y esperas el balón.", "Ya sabes la esquina"),
 (T, "Y el jugador te ve ahí parado, y patea para el otro lado.", ""),
 (A, "¡Uy! Guarda esa idea, Tinto, porque es el problema más grande de todo este video. Ya vamos a llegar. Por ahora, el truco sería disimular, y moverte en el último instante.", "Guarda esta idea"),
 (A, "En tenis sabrías a dónde va cada saque. En boxeo esquivarías golpes que todavía no salen. Y en piedra, papel o tijera no volverías a perder en toda tu vida.", "Imposible perder"),
 (A, "Pero hay un deporte donde el poder te metería en problemas: los cien metros planos. Si un atleta reacciona en menos de una décima de segundo después del disparo, se marca salida falsa. La regla supone que nadie reacciona tan rápido. Que no escuchó: adivinó.", "Salida falsa"),
 (T, "Descalificado por ver el futuro. Qué elegante.", ""),
 (A, "¿Y para hacerte millonario? La lotería no te sirve: la venta de boletos se cierra mucho antes del sorteo. Cuando vieras los números, ya nadie te vendería uno. Diez segundos alcanzan para ganar un partido. Para cambiar tu vida… se quedan cortos. Recuerda esa frase.", "Se quedan cortos"),
 (T, "Yo solo quiero saber cuándo me van a soplar.", ""),
]),
("Tu cerebro ya es adivino", [
 (A, "Y ahora viene lo que me voló las branquias. Tu cerebro ya se adelanta al futuro. No diez segundos. Más o menos… una décima.", "Tú ya lo haces"),
 (A, "Procesar lo que ves toma tiempo: cerca de una décima de segundo. Si una pelota de tenis viene a casi doscientos kilómetros por hora, en ese ratico ya avanzó unos cinco metros. Si vieras el mundo sin corregir, siempre le pegarías al lugar donde la pelota ya no está.", "5 metros de retraso"),
 (A, "Entonces tu cerebro hace trampa. Calcula hacia dónde va la pelota, y te la muestra un poquito más adelante. Eso que tú llamas ahora es, en parte, una predicción.", "El ahora es una predicción"),
 (T, "O sea que me ves donde crees que voy a estar.", ""),
 (A, "Tú nunca te mueves, Tinto. Contigo es facilísimo. Y hay más. Intenta hacerte cosquillas. No funciona, ¿verdad? La explicación más aceptada es que tu cerebro ya sabe qué van a hacer tus dedos, y le baja el volumen a la sensación. Sin sorpresa, no hay cosquillas.", "Sin sorpresa no hay cosquillas"),
 (A, "¿Recuerdas al portero? Hace algo parecido. Los grandes deportistas no tienen ojos mágicos. Han practicado tanto que leen pistas: un hombro, una cadera, un pie. El futuro deja migajas… y ellos aprendieron a seguirlas.", "El futuro deja pistas"),
]),
("Diez segundos que salvan vidas", [
 (A, "Diez segundos también pueden salvarte la vida. Un carro que va a cien kilómetros por hora recorre casi doscientos ochenta metros en ese tiempo. Son más de dos canchas de fútbol. Te sobra espacio para frenar.", "280 metros"),
 (A, "Y esto no es pura fantasía. En México existe una alerta sísmica. Los sensores de la costa sienten el temblor, y mandan un aviso que viaja muchísimo más rápido que las ondas fuertes. Según dónde empiece el sismo, la capital puede tener veinte segundos… y a veces más de un minuto, para ponerse a salvo.", "Alerta sísmica"),
 (T, "Entonces sí adivinan los temblores.", ""),
 (A, "No. Cuando suena la alerta, el temblor ya empezó. Solo que la noticia corre más rápido que la sacudida. No es ver el futuro: es enterarse primero. Y con unos segundos ya puedes alejarte de una ventana, y cubrirte la cabeza.", "Enterarse primero"),
]),
("La letra pequeña", [
 (A, "Hasta aquí suena perfecto. Pero ahora viene la letra pequeña. Para empezar, ningún chiste te daría risa. Alguien empieza a contarlo, y tú ya escuchaste el final.", "Adiós a los chistes"),
 (T, "Con tus chistes, eso sería un alivio.", ""),
 (A, "¡Oye! Es más serio de lo que parece. En tu cerebro hay neuronas de dopamina que se activan cuando algo sale mejor de lo que esperabas. Pero si el premio llega tal como lo tenías previsto, casi no responden. La sorpresa nos ayuda a aprender. Sin ella, el mundo sería un poquito más gris.", "La sorpresa enseña"),
 (A, "Y conversar sería una pesadilla, porque oirías las respuestas antes de hacer las preguntas. Mira este experimento real: si te pones audífonos, y escuchas tu propia voz con dos décimas de segundo de retraso, te enredas y hablas más despacio. ¡Con solo dos décimas!", "Tu voz con retraso"),
 (A, "Ahora imagina ver dos películas a la vez, todo el día: la de ahora, y la de después. Vas a cruzar la calle, y no sabes si ese carro ya viene, ya pasó, o todavía no existe. El superpoder para esquivar accidentes… te podría causar uno.", "Dos películas a la vez"),
]),
("La paradoja", [
 (A, "Y llegamos al problema que descubrió Tinto en la cancha. Ves que el celular se va a caer. Lo atrapas. Entonces el celular no se cayó. Pero si nunca se cayó… ¿qué fue lo que viste?", "¿Qué fue lo que viste?"),
 (T, "Me duele el asa de tanto pensar.", ""),
 (A, "¡Y a mí las branquias! Hay dos salidas. La primera: el futuro está escrito. Lo que viste va a pasar, hagas lo que hagas. Sería el superpoder más triste del mundo. Mirar… y no poder cambiar nada.", "Salida 1: está escrito"),
 (A, "La segunda: lo que ves no es el futuro, sino lo que pasaría si no haces nada. Un pronóstico, como el del clima. Ese sí lo puedes cambiar. Pero apenas te mueves, tu visión se vuelve vieja, y te toca mirar otra vez.", "Salida 2: es un pronóstico"),
 (A, "Y aquí va mi truco favorito. Dentro de diez segundos, tú también estarás viendo diez segundos más allá. Si ese tú del futuro escribe en un papel lo que ve, tú puedes leer el papel ahora. Y ya son veinte segundos. Luego treinta. Luego… ¡una hora!", "El truco de los papelitos"),
 (T, "Tramposo. Dijimos diez segundos exactos.", ""),
 (A, "Es trampa, pero trampa con lógica. Eso sí: para ver una hora adelante necesitas una cadena de trescientos sesenta papelitos, sin un solo error. Es como jugar al teléfono roto… contigo mismo. Al final el mensaje diría: compra un pingüino. Y nadie sabría por qué.", "360 papelitos"),
]),
("El enemigo invisible", [
 (A, "Ahora sí, el enemigo que no podrías ver. Este poder te avisa de todo lo que pasa rápido. Pero los problemas más grandes de la vida no pasan rápido. Pasan… despacito.", "Lo que pasa despacio"),
 (A, "Mira diez segundos después de fumar un cigarrillo: todo se ve normal. Diez segundos después de otra noche sin dormir: normal. Diez segundos después de dejar la tarea para mañana: te sientes de maravilla.", "Todo normal"),
 (T, "Eso último lo vi ayer. Y antier.", ""),
 (A, "Ahí está la trampa. La consecuencia existe, pero vive a años de distancia. Según la Organización Mundial de la Salud, las enfermedades crónicas, como las del corazón o la diabetes, causan la mayoría de las muertes en el mundo. Y se construyen poco a poco. Ninguna cabe en diez segundos.", "Años, no segundos"),
 (A, "Una gota no asusta a nadie. Pero muchas gotas inundan una casa. Una grieta chiquita. Una deuda chiquita. Un amigo al que nunca llamas. Y tu visión te diría siempre lo mismo: dentro de diez segundos, todo está bien.", "Gota a gota"),
 (A, "Lo curioso es que para eso ya tienes otro superpoder. Cierra los ojos, e imagina tu vida dentro de diez años. No es exacto. Se equivoca muchísimo. Pero ve… lejísimos.", "Tu otro superpoder"),
]),
("¿Y si todos lo tuvieran?", [
 (A, "Y una última vuelta de tuerca. ¿Qué pasaría si todos tuviéramos el poder? El portero ve hacia dónde va el penalti. Pero el jugador ve que el portero ya lo vio, y cambia de lado. El portero ve el cambio. El jugador ve que el portero vio el cambio…", "Todos ven el futuro"),
 (T, "Y siguen ahí parados. Cero a cero, para siempre.", ""),
 (A, "¡Exacto! Nadie se dejaría sorprender. Adiós al escondite, adiós a las fiestas sorpresa, y adiós a piedra, papel o tijera. Un superpoder solo es una ventaja si lo tienes tú. Si lo tiene todo el mundo… estamos otra vez en el punto de partida.", "Otra vez al principio"),
]),
("¿Qué elegirías?", [
 (A, "Entonces, ¿qué preferirías? ¿Diez segundos perfectos, o diez años borrosos? Con los primeros salvas el celular. Con los segundos… te salvas tú.", "¿10 segundos o 10 años?"),
 (T, "Yo quiero diez minutos. Para que nadie me deje enfriar.", ""),
 (A, "Cuéntame en los comentarios: si tuvieras este poder por un solo día, ¿en qué lo usarías primero? Yo lo usaría para ganarle a Tinto en piedra, papel o tijera.", "¿En qué lo usarías?"),
 (T, "No tengo manos.", ""),
 (A, "¡Por eso! Suscríbete si te gustan las preguntas raras. Y prepárate, porque acabo de ver el futuro… y dentro de diez segundos, este video se acaba.", "Suscríbete"),
 (T, "Lo vi venir.", ""),
]),
]
FUENTES = [
 ("Tiempo de reacción a la luz: cerca de 0,2 segundos", "PubMed Central", "https://pmc.ncbi.nlm.nih.gov/articles/PMC4456887"),
 ("Penalti: vuelo del balón de 500 a 600 ms y al menos 600 ms para lanzarse", "arXiv 2505.24629", "https://arxiv.org/abs/2505.24629"),
 ("Salida falsa por debajo de 0,1 segundos", "World Athletics", "https://worldathletics.org/disciplines/sprint/100-metres"),
 ("El cerebro predice dónde están los objetos en movimiento", "Universidad de California en Berkeley", "https://news.berkeley.edu/2013/05/08/motion-vision"),
 ("Por qué no puedes hacerte cosquillas", "Blakemore y otros, 2000", "https://pubmed.ncbi.nlm.nih.gov/10943682/"),
 ("Alerta sísmica mexicana: segundos de aviso", "SASMEX", "https://en.wikipedia.org/wiki/Mexican_Seismic_Alert_System"),
 ("Dopamina, sorpresa y aprendizaje", "Schultz, 2016", "https://pmc.ncbi.nlm.nih.gov/articles/PMC4826767"),
 ("La voz con 200 ms de retraso", "Frontiers in Human Neuroscience, 2020", "https://www.frontiersin.org/articles/10.3389/fnhum.2020.00150/full"),
 ("Enfermedades crónicas", "OMS", "https://www.who.int/news-room/fact-sheets/detail/noncommunicable-diseases"),
 ("Caída del celular, distancia del carro y papelitos", "cálculos propios", ""),
]
mmss = lambda s: f"{int(s // 60)}:{int(s % 60):02d}"
if __name__ == "__main__" or True:
    t, n, pal, cuerpo, caps = 0.0, 0, {A: 0, T: 0}, [], []
    for titulo, esc in CAP:
        caps.append(f"{mmss(t)} {titulo}"); cuerpo.append(f"\n## {mmss(t)} · {titulo}\n")
        for q, nar, tx in esc:
            n += 1; w = len(nar.split()); pal[q] += w
            cuerpo.append(f"**{n}. {q}** ({mmss(t)})  \n{nar}\n" + (f"\n> **En pantalla:** {tx}\n" if tx else "")); t += w / RITMO + PAUSA
    cab = f"# ¿Y si vieras el futuro 10 segundos antes?\n\n**Canal:** Ajolulu, video 3 (largo) · **Formato:** horizontal, YouTube · **Duración estimada:** {mmss(t)} · **Palabras:** {sum(pal.values())}  \n**Voces:** Ajolulu narra ({pal[A]} palabras); Tinto interrumpe ({pal[T]} palabras)\n\n## Capítulos\n\n"
    pie = "\n## Fuentes\n\n" + "\n".join(f"- {a}: " + (f"[{b}]({c})" if c else b) for a, b, c in FUENTES) + "\n"
    Path(__file__).with_name("guion.md").write_text(cab + "\n".join(f"- {c}" for c in caps) + "\n" + "\n".join(cuerpo) + pie)
    print(mmss(t), n, "escenas", pal); print("\n".join(caps))
