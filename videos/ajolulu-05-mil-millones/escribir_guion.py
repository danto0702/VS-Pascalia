#!/usr/bin/env python3
"""Guion del video largo: gastar mil millones en siete dias. Genera guion.md con tiempos estimados."""
from pathlib import Path
A, T = "Ajolulu", "Tinto"; RITMO, PAUSA = 2.75, .35
TITULO = "¿Podrías gastar mil millones de dólares en 7 días?"
# capitulo: (titulo, [(quien, narracion, texto en pantalla)])
CAP = [
("El reto", [
 (A, "Te acaban de dar mil millones de dólares. Son tuyos. Pero hay una condición: tienes siete días para gastarlos todos. Si el domingo a medianoche te sobra un solo dólar… devuelves todo lo que compraste.", "$1.000.000.000"),
 (T, "Fácil. Dame una tarde y una tarjeta.", ""),
 (A, "Eso pensaría cualquiera. Casas, aviones, yates, ¡y listo! Pero vas a descubrir que tu peor enemigo no es el precio. Es el papeleo.", "El enemigo: el papeleo"),
 (A, "Las reglas son tres. Uno: gastarlo todo. Dos: no puedes regalarlo. Ni a tu mamá. Y tres: el reloj no se detiene.", "Gastar todo · No regalar · 7 días"),
 (T, "Mi mamá era una cafetera. No le hace falta.", ""),
]),
("¿Cuánto es mil millones?", [
 (A, "Primero, ¿cuánto es eso? Un millón de segundos son once días y medio. Mil millones de segundos… son casi treinta y dos años.", "1 millón = 11 días · 1.000 millones = 32 años"),
 (T, "Yo a los treinta y dos años ya estaría frío.", ""),
 (A, "Ojo con el nombre: en inglés a esto le dicen one billion. Pero en español, un billón es mil veces más. Así que tranquilo: lo tuyo son mil millones. Una pobreza.", "One billion = mil millones"),
 (A, "Y en billetes de cien dólares, sería una montaña de diez millones de billetes. Cada uno pesa más o menos un gramo. O sea… diez toneladas de plata.", "10 toneladas en billetes de 100"),
 (A, "Si gastaras mil dólares cada día, sin descansar, tardarías más de dos mil setecientos años. Tendrías que haber empezado antes del Imperio romano.", "$1.000 al día = 2.700 años"),
 (A, "Pero tú tienes siete días. Eso es ciento cuarenta y tres millones diarios. Mil seiscientos cincuenta dólares… cada segundo. Incluso dormido.", "$1.650 por segundo"),
 (T, "Acabas de gastar como diez mil dólares explicándolo.", ""),
 (A, "¡Entonces corre! Que empiece el lunes.", "¡Lunes!"),
]),
("Día 1: las casas", [
 (A, "Lunes. Quedan mil millones. Primera parada: mansiones. Ves diez casas de diez millones cada una, y dices las palabras mágicas: las quiero todas, y pago de contado.", "10 mansiones"),
 (T, "Diez casas. Y yo durmiendo en un estante.", ""),
 (A, "El vendedor llora de felicidad. Tú sacas la plata. Y entonces llega una persona con una carpeta. Hay que revisar quién es el dueño, si la casa debe algo, y firmar una pila de hojas.", "Revisar · Buscar deudas · Firmar"),
 (A, "En Estados Unidos, una compra con préstamo tarda entre treinta y sesenta días. De contado es rapidísimo: entre siete y catorce.", "De contado: 7 a 14 días"),
 (T, "¿Rapidísimo? Al reto le quedan siete.", ""),
 (A, "Y falta la pregunta incómoda: ¿de dónde salió esta plata? Agentes y bancos deben revisar quién eres, para frenar el lavado de dinero. Y tú llegaste con mil millones que ayer no tenías.", "¿De dónde salió?"),
 (T, "Me los dio un ajolote. Suena perfectamente legal.", ""),
 (A, "¿Y si pagas en efectivo? Peor. Allá, cuando un negocio recibe más de diez mil dólares en billetes, tiene que reportarlo. Y tú vienes con diez toneladas.", "Efectivo: más de $10.000 se reporta"),
 (A, "Supongamos que hoy solo te aceptan el adelanto: diez millones. Fin del lunes. Te quedan novecientos noventa.", "Quedan $990 millones"),
]),
("Día 2: el avión", [
 (A, "Martes. Vamos por algo grande: un avión privado nuevo, de los más lujosos. Vale alrededor de ochenta millones. Lo miras, lo hueles, y preguntas: ¿me lo llevo puesto?", "Unos $80 millones"),
 (A, "Y te muestran la fila. En dos mil veintiséis, solo uno de esos fabricantes tenía pedidos pendientes por unos veinticuatro mil millones de dólares. Tu avión puede tardar años.", "La fila: $24.000 millones"),
 (T, "Hay más gente con plata que aviones.", ""),
 (A, "Bueno, ¿y uno usado? Tampoco. Primero lo revisan mecánicos, durante dos a cuatro semanas. Y toda la compra suele tomar de seis a ocho.", "Usado: 6 a 8 semanas"),
 (A, "Y un avión no viene solo. Necesitas pilotos, seguro, un sitio donde guardarlo y ponerlo a tu nombre. Es como adoptar un perro… de cuarenta toneladas.", "Pilotos · Seguro · Hangar"),
 (T, "Lo esperan más a él que a mí en la oficina.", ""),
 (A, "Así que dejas otro adelanto. Digamos, diez millones más. Llevas dos días siendo multimillonario… y todavía vas a llegar a tu casa en bus.", "Quedan $980 millones"),
]),
("Día 3: el yate y la isla", [
 (A, "Miércoles. ¡Al agua! Quieres un superyate hecho a tu medida. Con piscina, helipuerto, y un cuarto solo para gorras de capitán.", "Un superyate"),
 (A, "Construir uno así suele tomar de tres a cuatro años. Solo diseñarlo puede llevar más de seis meses. Para cuando esté listo, tu reto habrá terminado hace rato.", "3 a 4 años"),
 (T, "Yo floto. Y estoy listo en cinco minutos.", ""),
 (A, "Pagas el primer adelanto. Supongamos, veinte millones. Y para consolarte, alquilas una isla privada completa, de esas famosas del Caribe. Unos ciento cincuenta mil dólares por noche.", "Una isla: $150.000 por noche"),
 (A, "¡Eso sí es gastar! ¿Verdad? Pues saca la cuenta. Siete noches en la isla son un millón. De mil. Es el cero coma uno por ciento.", "7 noches = 0,1 %"),
 (T, "Alquilaste una isla y no se notó. Qué triste.", ""),
 (A, "Esa es la trampa de este reto. Lo que puedes gastar rápido… es demasiado barato. Y lo que es caro de verdad… es lentísimo.", "Lo rápido es barato. Lo caro es lento."),
 (A, "Haz la prueba con un almuerzo. Digamos que es de mil dólares, con langosta y violinista. Para acabar con tu plata necesitas un millón de almuerzos. En una semana.", "1 millón de almuerzos"),
 (T, "Con langosta de desayuno, me retiro.", ""),
 (A, "Vamos en la mitad del reto, y te quedan novecientos cincuenta y nueve millones.", "Quedan $959 millones"),
]),
("Día 4: la subasta", [
 (A, "Jueves. Ya aprendiste. Necesitas algo carísimo, que ya exista, y que quepa en un camión. ¡Arte!", "Caro + ya existe"),
 (A, "El cuadro más caro vendido en una subasta es el Salvator Mundi, atribuido a Leonardo da Vinci. En dos mil diecisiete costó cuatrocientos cincuenta millones de dólares.", "$450 millones"),
 (T, "Dos de esos y nos vamos a dormir.", ""),
 (A, "¡Sería casi todo el reto! Pero hay un problema. Ese cuadro no está en venta. Y las grandes subastas tienen fecha. No las hacen porque tú tengas afán.", "No está en venta"),
 (A, "Y hay algo mejor. Según la prensa, quien lo compró arregló pagarlo en seis cuotas mensuales.", "6 cuotas"),
 (T, "¿A cuotas? Como mi licuadora.", ""),
 (A, "¿Y un carro? El más caro de la historia es un Mercedes de mil novecientos cincuenta y cinco. Se vendió por ciento treinta y cinco millones de euros. Pero hicieron solo dos, y la subasta fue secreta, con invitación.", "€135 millones"),
 (A, "Desesperado, corres a una tienda de celulares. Cada uno vale mil dólares. ¡Me los llevo todos! Pero tendrías que comprar un millón. Pasando uno por segundo en la caja, sin parar, tardarías once días y medio.", "1 millón de celulares = 11 días y medio"),
 (T, "Y la fila detrás de ti, furiosa.", ""),
 (A, "Así que el jueves termina con mucha elegancia, muchas copas en la mano… y cero dólares gastados. Siguen siendo novecientos cincuenta y nueve.", "Jueves: $0"),
]),
("Día 5: comprar una empresa", [
 (A, "Viernes. Plan desesperado: comprar una empresa entera. Una fábrica, una cadena de restaurantes, lo que sea. ¡De un solo golpe!", "Una empresa entera"),
 (A, "Pero en Estados Unidos, una compra así de grande normalmente se avisa antes al gobierno. Y toca esperar, en general, treinta días, mientras revisan que no dañe la competencia.", "Espera: 30 días"),
 (A, "Además hay que leer sus cuentas, sus deudas y sus demandas. Porque si compras rápido y sin mirar, a lo mejor compraste un problema gigante. Con sillas incluidas.", "Cuentas · Deudas · Demandas"),
 (T, "Treinta días. Este reto lo diseñó una oficina.", ""),
 (A, "Y son las siete de la noche. En Nueva York se cierra la gran red por la que los bancos mueven sumas enormes. ¿Y sabes cuándo vuelve a abrir? El domingo por la noche, para la jornada del lunes.", "Red cerrada el fin de semana"),
 (T, "Hasta el dinero descansa. Menos yo.", ""),
 (A, "O sea que tu reto no era de siete días. Era de cinco. Y nadie te avisó.", "No eran 7. Eran 5."),
]),
("El fin de semana", [
 (A, "Sábado y domingo. Te queda la tarjeta. Haces la fiesta más grande de tu vida. Comida, músicos, fuegos artificiales, y una estatua tuya hecha de hielo.", "¡La gran fiesta!"),
 (T, "La estatua se derritió. Ese sí fue un gasto perfecto.", ""),
 (A, "Invitas a diez mil personas. Pero cuidado con la regla dos: la fiesta es tuya, no un regalo. Que nadie se lleve la torta en una servilleta.", "Prohibido llevarse la torta"),
 (A, "Supongamos que logras gastar nueve millones. ¡Nueve millones en una fiesta! Suena el reloj. Domingo, medianoche.", "¡Tiempo!"),
 (A, "Resultado: después de siete días, con adelantos para casas, avión y yate, con isla y con fiesta… te sobran novecientos cincuenta millones. Gastaste apenas el cinco por ciento.", "Sobran $950 millones"),
 (T, "Perdiste mil millones por no llenar formularios.", ""),
]),
("La trampa", [
 (A, "¡Espera! Sí hay una forma de lograrlo. Y es aburridísima. Comprar acciones: pedacitos de empresas gigantes que se venden todos los días. En Estados Unidos, la compra queda lista al siguiente día hábil.", "Acciones: 1 día hábil"),
 (T, "¿Todo este drama, y era un botón?", ""),
 (A, "Con calma, para no mover los precios, podrías usar los mil millones en la semana. Pero mira tu bolsillo: ya no tienes mil millones en dinero. Tienes mil millones en acciones. ¿Gastaste… o solo cambiaste de forma?", "¿Gastaste o cambiaste?"),
 (A, "Ahí está el secreto. Comprar no es lo mismo que gastar. Una casa, un cuadro o el oro siguen valiendo algo. Gastar de verdad es que al final no te quede nada.", "Comprar ≠ gastar"),
 (A, "Piénsalo con una pizza y una bicicleta. Te comes la pizza, y ese dinero desapareció. Compras la bicicleta, y una parte de ese dinero sigue ahí, con dos ruedas.", "Pizza o bicicleta"),
 (T, "Yo soy pizza. Me toman y se acabó.", ""),
 (A, "Esta idea es viejísima. En mil novecientos dos salió una novela, Los millones de Brewster, sobre un hombre que debe gastar un millón en un año. Y en la película de mil novecientos ochenta y cinco son treinta millones en treinta días, y tiene que terminar sin nada.", "Brewster, 1902"),
 (T, "Yo termino sin nada cada quincena. ¿Dónde reclamo?", ""),
 (A, "¿Y cómo se gasta sin que quede nada? Con cosas que desaparecen. Por ejemplo, publicidad. En el Super Bowl de dos mil veintiséis, algunos anuncios de treinta segundos costaron diez millones.", "30 segundos: $10 millones"),
 (A, "Con cien de esos, listo: mil millones, y no te queda ni un tornillo. Pero también hay fila. Ese año, los espacios se vendieron meses antes.", "100 anuncios = $1.000 millones"),
]),
("Veredicto", [
 (A, "Entonces, ¿se puede? Si vale comprar acciones, sí. Si tienes que terminar sin nada, en siete días es casi imposible… a menos que abogados y contratos estén listos antes de que arranque el reloj.", "El truco: prepararse antes"),
 (A, "Porque a cierta altura, el dinero deja de ser el límite. El límite es el tiempo. Y ese no lo venden, ni con mil millones.", "El límite es el tiempo"),
 (T, "Yo vendo tiempo. Cinco minutos por taza.", ""),
 (A, "Y una última cosa. ¿Recuerdas la regla de no regalar? Varios experimentos han encontrado que gastar en otros puede dar un poquito más de alegría que gastar en uno mismo. El efecto es pequeño, y no siempre aparece. Pero este reto te prohíbe justo eso.", "Gastar en otros"),
 (T, "Entonces invítame a algo. A un café no, que es raro.", ""),
 (A, "Ahora te toca a ti. Tienes mil millones y siete días. ¿Qué es lo primero que compras? Escríbelo en los comentarios, y yo te digo cuánto se demora el papeleo.", "¿Qué comprarías primero?"),
 (A, "Yo soy Ajolulu. Suscríbete, porque mañana hay otra pregunta rara. ¡Curiosidades con branquias!", "¡Curiosidades con branquias!"),
 (T, "Firme aquí, aquí… y aquí.", ""),
]),
]
FUENTES = [
 ("Tiempo para comprar casa: 30 a 60 días con préstamo, 7 a 14 de contado", "Redfin", "https://www.redfin.com/blog/how-long-does-it-take-to-buy-a-house"),
 ("Peso de un billete: cerca de un gramo", "U.S. Currency Education Program", "https://www.uscurrency.gov/currency-facts"),
 ("Precio aproximado de un avión privado nuevo", "Business Jet Traveler", "https://bjtonline.com/business-jet-news/gulfstreams-g700"),
 ("Pedidos pendientes de aviones privados en 2026", "Forecast International", "https://flightplan.forecastinternational.com/2026/08/07/the-46-billion-backlog-problem-inside-business-aviations-biggest-oems/"),
 ("Comprar un avión usado: 6 a 8 semanas", "AvBuyer", "https://avbuyer.com/articles/aircraft-ownership/buying-a-jet-the-seven-steps-to-completion-113686"),
 ("Revisión del avión usado: 2 a 4 semanas", "Flycraft", "https://www.flycraft.com/ownership/aircraft-pre-buy-inspection-cost"),
 ("Cómo se construye un superyate", "Boat International", "https://www.boatinternational.com/yachts/luxury-yacht-advice/the-life-cycle-of-constructing-a-superyacht-sale-launch-delivery"),
 ("Salvator Mundi: 450,3 millones", "NPR", "https://www.npr.org/sections/thetwo-way/2017/11/16/564527819/da-vinci-portrait-of-christ-sells-for-record-shattering-450-million"),
 ("El pago en seis cuotas, según la prensa", "Hyperallergic", "https://hyperallergic.com/leonardo-salvator-mundi-buyer-saudi-prince"),
 ("El carro más caro de la historia", "Guinness World Records", "https://www.guinnessworldrecords.com/news/2022/8/why-the-worlds-most-expensive-car-cost-so-much-money-713584"),
 ("Espera de 30 días para compras grandes de empresas", "FTC", "https://www.ftc.gov/advice-guidance/competition-guidance/guide-antitrust-laws/mergers/premerger-notification-merger-review-process"),
 ("Horario de la red Fedwire", "Federal Reserve Financial Services", "https://www.frbservices.org/resources/financial-services/wires/operating-hours.html"),
 ("Las acciones se liquidan en un día hábil", "Investor.gov (SEC)", "https://www.investor.gov/newT1settlement-cycle"),
 ("Revisión de clientes contra el lavado de dinero", "GAFI, Recomendación 22", "https://cfatf-gafic.org/documents/fatf-40r/388-fatf-recommendation-22-dnfbps-customer-due-diligence"),
 ("Pagos en efectivo de más de 10.000 dólares: Formulario 8300", "IRS", "https://www.irs.gov/businesses/small-businesses-self-employed/irs-form-8300-reference-guide"),
 ("Los millones de Brewster, novela de 1902", "Project Gutenberg", "https://www.gutenberg.org/ebooks/4709"),
 ("Película de 1985", "Wikipedia", "https://en.wikipedia.org/wiki/Brewster%27s_Millions_(1985_film)"),
 ("Precio de los anuncios del Super Bowl 2026", "TVLine", "https://www.tvline.com/2092715/super-bowl-commercial-2026-cost-explained/"),
 ("Gastar en otros y felicidad", "Aknin y otros, 2020", "https://pubmed.ncbi.nlm.nih.gov/32250135/"),
]
mmss = lambda s: f"{int(s // 60)}:{int(s % 60):02d}"
if __name__ == "__main__" or True:
    t, n, pal, cuerpo, caps = 0.0, 0, {A: 0, T: 0}, [], []
    for titulo, esc in CAP:
        caps.append(f"{mmss(t)} {titulo}"); cuerpo.append(f"\n## {mmss(t)} · {titulo}\n")
        for q, nar, tx in esc:
            n += 1; w = len(nar.split()); pal[q] += w
            cuerpo.append(f"**{n}. {q}** ({mmss(t)})  \n{nar}\n" + (f"\n> **En pantalla:** {tx}\n" if tx else "")); t += w / RITMO + PAUSA
    cab = f"# {TITULO}\n\n**Canal:** Ajolulu, video 5 (largo) · **Formato:** horizontal, YouTube · **Duración estimada:** {mmss(t)} · **Palabras:** {sum(pal.values())}  \n**Voces:** Ajolulu narra ({pal[A]} palabras); Tinto interrumpe ({pal[T]} palabras)\n\n## Capítulos\n\n"
    pie = "\n## Fuentes\n\n" + "\n".join(f"- {a}: " + (f"[{b}]({c})" if c else b) for a, b, c in FUENTES) + "\n"
    Path(__file__).with_name("guion.md").write_text(cab + "\n".join(f"- {c}" for c in caps) + "\n" + "\n".join(cuerpo) + pie)
    print(mmss(t), n, "escenas", pal); print("\n".join(caps))
