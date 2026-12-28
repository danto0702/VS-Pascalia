# Catálogo de estilos

Contenido: familias técnicas, tabla de los 120 estilos por grupo y ficha completa de los construidos.

Solo se pueden renderizar los que tienen clave. Los marcados `pendiente` son una descripción para construirlos, no código.

## Familias técnicas

Construye primero estas piezas compartidas. Los 120 estilos son combinaciones de ellas.

| Clave | Familia | Cómo se construye |
|---|---|---|
| V | Vector plano | SVG con contorno, relleno y articulaciones en grupos con pivote |
| T | Trazo dibujado | `strokeDashoffset` con lápiz o mano siguiendo la punta (`getPointAtLength`), temblor por semilla |
| P | Papel y tela | Capas con sombra propia, borde irregular, fibra con ruido y paralaje |
| X | Pixel y rejilla | Lienzo de baja resolución ampliado sin suavizado, paleta limitada; mosaico y tejido usan la misma rejilla |
| U | Interfaz | HTML/CSS real: ventanas, celulares, controles, teclado |
| D | Datos y texto | Contadores con cifras de ancho fijo, barras, medidores, tipografía cinética |
| 3 | Tercera dimensión | Three.js: luz principal, relleno y contorno, sombras suaves, profundidad de campo |
| L | Luz y óptica | Suma de luz, resplandor en capas, partículas, desenfoque, refracción |
| F | Película | Grano, viñeta, parpadeo, líneas de barrido, separación de color, manchas |

## Catálogo de 120 estilos

✓ = movimiento visto en el video de referencia. Sin marca = el estilo solo aparece un cuarto de segundo y casi quieto, así que el movimiento es una propuesta. Puedes mejorarlo.

### Grupo A, 1 a 24. Color `#FBD245`

| # | Estilo | Aspecto | Movimiento | Familia | Clave |
|---|---|---|---|---|---|
| 1 | Mundo de vóxeles | Isla flotante de cubos, cielo celeste, sol suave | ✓ Los cubos se arman en figuras o cifras y estallan hacia la cámara | 3 | `mundo-de-voxeles` |
| 2 | Códice plegado | Biombo de papel de fibra, tinta roja y negra, símbolos mesoamericanos | Los paneles se despliegan y los glifos se pintan uno a uno | P, 3 | pendiente |
| 3 | Reloj de 24 horas | Esfera con aro dorado; el interior pasa de noche a día | ✓ La aguja barre y los hitos se encienden al paso | V, D | pendiente |
| 4 | Diario antiguo | Papel amarillento, titular con remates, grabado a líneas | El titular se imprime y la ilustración cobra vida; cámara lenta por las columnas | P, F | pendiente |
| 5 | Grabado japonés | Contorno índigo, colores planos degradados, olas y nubes | Olas en bucle y nubes por capas; tintas que entran una a una | V, P | `grabado-japones` |
| 6 | RPG de 16 bits | Mapa de pixeles visto desde arriba, personajes diminutos | Marcha de pocos cuadros, desplazamiento por casillas, globos de aviso | X | `rpg-16-bits` |
| 7 | Papel recortado | Cartulina rasgada con borde blanco y sombras | ✓ Las piezas giran sobre pivotes, a saltos de 12 fps | P | `papel-recortado` |
| 8 | Mapa antiguo | Hemisferios grabados sobre madera, alfileres e hilo rojo | El hilo se tensa entre puntos y la cámara sigue la ruta | P, T | pendiente |
| 9 | Dibujos de los años 30 | Blanco y negro, brazos de manguera, guantes, piso de ajedrez | ✓ Todos rebotan al compás, con grano y parpadeo | V, F | pendiente |
| 10 | Scrapbook | Hoja perforada, foto instantánea, cinta, tela a cuadros | Los recortes caen, rebotan y se pegan | P | pendiente |
| 11 | Receta cenital | Olla y utensilios vistos desde arriba, madera clara | Se revuelve en círculo y los ingredientes entran desde los bordes | 3, L | pendiente |
| 12 | Telenovela | Personaje muy maquillado, primer plano, fondo desenfocado | Acercamiento dramático, giro de cabeza y destello en los ojos | V, L | pendiente |
| 13 | Azulejos pintados | Azul cobalto sobre loza blanca, juntas y cenefas | ✓ Un pincel recorre las piezas y la escena aparece por azulejos | X, T | pendiente |
| 14 | Pop art | Trama de puntos, contorno grueso, rayos naranja y amarillo | Rayos que giran, gestos a golpe y objetos que saltan | V | pendiente |
| 15 | Escritorio de los 90 | Monitor de tubo, ventanas grises, fuente de pixeles | ✓ El texto se teclea, el cursor se mueve y las ventanas se apilan | U, X | pendiente |
| 16 | Tiza en la vereda | Asfalto rugoso, tiza de colores con borde polvoriento | El relleno se frota por zonas y suelta polvo | T | pendiente |
| 17 | Manuscrito iluminado | Pergamino, letra gótica, orla de flores y oro | ✓ Una pluma escribe; luego brilla el oro | T, P | pendiente |
| 18 | Ajustes del celular | Pantalla de ajustes con interruptores e íconos alrededor | Se activan interruptores, la lista se desplaza y los íconos orbitan | U | pendiente |
| 19 | Plastilina | Masa con huellas y brillo suave, ojos saltones, fondo liso | ✓ Las letras saltan de la boca; deformación a 12 fps | 3 | pendiente |
| 20 | Antes y después | Dos versiones de la misma vista y una barra central | Un dedo arrastra la barra y revela el cambio | U, V | pendiente |
| 21 | Corte satisfactorio | Objeto rebanado sobre tabla, luz de estudio | El cuchillo baja lento, las tajadas se abren y se ve el interior | 3 | pendiente |
| 22 | Maqueta 3D | Pueblo de juguete, bordes desenfocados | La cámara orbita y las piezas brotan del suelo | 3 | pendiente |
| 23 | Chat de celular | Conversación con burbujas y teclado | ✓ Llegan mensajes y una lupa recorre el texto clave | U | `chat-de-celular` |
| 24 | Navegador GPS | Mapa inclinado, ruta naranja, velocímetro | ✓ La flecha avanza, la velocidad cambia y la ruta falla | U, V | pendiente |

### Grupo B, 25 a 48. Color `#4EC6F4`

| # | Estilo | Aspecto | Movimiento | Familia | Clave |
|---|---|---|---|---|---|
| 25 | Manga | Blanco y negro, tramas de puntos, viñetas | ✓ El personaje abre los ojos y un recuadro circular muestra el detalle | V | pendiente |
| 26 | Probetas de laboratorio | Vidrio graduado, líquido azul, fondo blanco | Un objeto cae, el nivel sube y unos flotan y otros se hunden | L, V | pendiente |
| 27 | Línea continua | Un solo trazo negro sobre crema y una mancha de color | ✓ El trazo se transforma de una figura a otra sin cortarse | T | `linea-continua` |
| 28 | Texto cinético | Letra gigante condensada sobre color ácido | Palabras que entran a golpe de voz, cambian de tamaño y se empujan | D | `texto-cinetico` |
| 29 | Ciencia en blanco | Fondo blanco, órganos ilustrados, barras pequeñas | ✓ Una zona se ilumina y sus barras crecen a la vez | V, D | pendiente |
| 30 | Infografía plana | Tarjetas pastel, íconos planos, calendario | Los íconos llenan la cuadrícula y el total cierra abajo | V, D | pendiente |
| 31 | Cuaderno garabateado | Hoja rayada, bolígrafo azul, resaltador y nota adhesiva | ✓ Se garabatea, se tacha y se resalta; monigotes temblorosos | T, P | pendiente |
| 32 | Manual de instrucciones | Línea negra uniforme, monigote sin rostro, pasos numerados | Las piezas encajan con flechas; signos de duda azules | V | pendiente |
| 33 | Boceto a lápiz | Grafito, líneas de guía, sombreado a rayas | ✓ El lápiz dibuja, rodea en rojo y anota | T | pendiente |
| 34 | Gráficos de revista | Crema, titulares con remates, cuadrícula de cien cuadros | Los cuadros cambian de color y la cifra acompaña | D | pendiente |
| 35 | Pizarra blanca | Marcadores rojo, verde y negro, notas con imán | ✓ El marcador rellena, las notas se pegan y el borrador limpia | T | pendiente |
| 36 | Collage editorial | Recortes en trama de puntos, papel rasgado, clip | Los recortes entran a saltos y giran apenas | P | pendiente |
| 37 | Tinta china | Aguada gris, pincel seco, un sol rojo | Las pinceladas se expanden sobre papel húmedo | T, L | pendiente |
| 38 | Mundo isométrico | Casas y vehículos a 30 grados, colores suaves | El camión llega, el personaje entrega; ciclos en bucle | V, 3 | pendiente |
| 39 | Cómic | Viñetas, contorno grueso, trama y colores vivos | ✓ El reloj cuenta y una viñeta cae sobre otra | V | pendiente |
| 40 | Línea de metro | Líneas gruesas, estaciones blancas, esquinas redondas | La línea avanza, para en cada estación y abre una ficha | V, T | pendiente |
| 41 | Bloques de juguete | Plástico brillante, fondo cálido desenfocado | ✓ Luces en secuencia; los bloques encajan con rebote | 3 | pendiente |
| 42 | Low poly pastel | Isla de facetas en tonos pastel | La isla gira lento y aparecen etiquetas | 3 | pendiente |
| 43 | Swatches de maquillaje | Franjas de labial con textura cremosa | Los labiales arrastran barras que forman una gráfica | L, D | pendiente |
| 44 | Origami | Papel facetado, bandada de grullas, sol rojo | El papel se pliega por aristas y las grullas aletean | 3, P | pendiente |
| 45 | Pegatinas | Borde blanco, brillo, fondo de rayas | Se pegan con rebote, se despega una esquina y sale un visto bueno | V | pendiente |
| 46 | Acuarela | Manchas transparentes, borde irregular, línea fina | El color se difunde dentro del trazo y caen pétalos | L, T | pendiente |
| 47 | Unboxing | Caja abierta y producto sobre fondo claro | ✓ El objeto sube de la caja girando | 3 | pendiente |
| 48 | Cianotipia | Papel fotosensible con siluetas de plantas; tonos amarillos y grises que viran a azul | ✓ El objeto se retira y queda su huella clara; luego vira a azul | L, P | pendiente |

### Grupo C, 49 a 72. Color `#FD6854`

| # | Estilo | Aspecto | Movimiento | Familia | Clave |
|---|---|---|---|---|---|
| 49 | Fieltro | Muñeco cosido sobre tela mostaza | ✓ El hilo avanza puntada a puntada y forma una figura | P, T | pendiente |
| 50 | Pasaporte sellado | Página con sellos de tinta de formas distintas | Cada sello cae con golpe, giro leve y tinta desigual | P | pendiente |
| 51 | Ventanilla de avión | Marco redondeado, nubes y luz de atardecer | ✓ Una luz recorre el marco; nubes por capas | 3, L | pendiente |
| 52 | Reacción en cadena | Fichas de dominó cada vez más grandes | ✓ Cada ficha tumba a la siguiente y la cámara acompaña | 3 | pendiente |
| 53 | Papel picado | Calle colonial en perspectiva y banderines calados | ✓ Los banderines suben y ondean con desfase | P, 3 | pendiente |
| 54 | Presentador animado | Personaje de caricatura junto a un cuadro ilustrado | Señala, habla con bocas intercambiables y el cuadro cambia | V | pendiente |
| 55 | Acertijo en el pueblo | Plaza ilustrada, personajes y contadores de pasos | El agua pasa entre jarras y los contadores cambian | V, D | pendiente |
| 56 | Ticket de compra | Papel térmico saliendo de una impresora | El papel avanza renglón a renglón y se corta al final | U, 3 | pendiente |
| 57 | Espías de los 60 | Siluetas negras, círculo crema, mostaza, papel rasgado | ✓ Una flecha roja entra y la silueta camina | V, P | pendiente |
| 58 | Sismógrafo | Rollo de papel rosado, agujas, lámpara verde | La aguja traza en vivo y se agita en el pico | T, D | pendiente |
| 59 | Grabado de cordel | Xilografías colgadas de una cuerda con pinzas | ✓ La cámara recorre la cuerda y las hojas se mecen | P | pendiente |
| 60 | Desliza, verdad o mito | Tarjeta tipo aplicación con dos botones | La tarjeta se arrastra, gira y recibe el veredicto | U | pendiente |
| 61 | Cartoon cenital | Personaje visto desde arriba en una cocina | Las manos trabajan y una zona se pone roja | V | pendiente |
| 62 | Knolling en stop-motion | Objetos ordenados en cuadrícula, desde arriba | Se ordenan por color a 8 o 12 fps | 3, V | pendiente |
| 63 | Nube de puntos | Escaneo láser: miles de puntos amarillos y azules | ✓ La cámara vuela y las etiquetas aparecen; los puntos se condensan en la figura | 3, L | pendiente |
| 64 | Rayos X | Azul luminoso, piezas transparentes | Un barrido revela el interior y se encienden las piezas | L, 3 | pendiente |
| 65 | Bola de nieve | Esfera de vidrio con base de madera | ✓ La nieve cae y una etiqueta entra; antes, una sacudida | 3 | pendiente |
| 66 | Miniatura tilt-shift | Ciudad desde arriba con franja nítida | Gente y autos en cámara rápida y una cifra gigante | 3, L | pendiente |
| 67 | Mosaico romano | Teselas de piedra con juntas y cenefa | ✓ Las figuras cambian recolocando teselas | X | pendiente |
| 68 | Bloque de hielo | Hielo con burbujas, fondo oscuro y agua | Se derrite en cámara rápida con cronómetro | 3, L | pendiente |
| 69 | Sala cartoon | Interior cálido, personaje exagerado, medidor | Todo sale volando de lado con líneas de velocidad | V, D | pendiente |
| 70 | Pizarra de tiza | Verde oscuro, tizas de colores, borrones | Las ondas se trazan, rebotan y se dispersan | T | pendiente |
| 71 | Videojuego retro | Pixeles, barras de vida, jefe final | Ataques, golpes en pantalla y barra que baja | X | pendiente |
| 72 | Pintura al óleo | Empaste, luz de vela, claroscuro | ✓ Una mano firma; la llama tiembla sobre el relieve | L, T | pendiente |

### Grupo D, 73 a 96. Color `#8CEEA2`

| # | Estilo | Aspecto | Movimiento | Familia | Clave |
|---|---|---|---|---|---|
| 73 | Carrera en carriles | Pistas apiladas, siluetas, contador de días | ✓ Los corredores avanzan a ritmos distintos y el fondo cambia | V, D | pendiente |
| 74 | Tablero de investigación | Corcho en penumbra, notas y alfileres | Un hilo une pistas y la linterna las descubre | P, L | pendiente |
| 75 | Noticiero | Estudio rojo y azul, presentadora, cinta de texto | ✓ La placa de último momento se abre y la cinta corre | V, U | pendiente |
| 76 | Pintura rupestre | Roca rojiza irregular, siluetas de manos | ✓ La mano se retira y deja su huella; luz de antorcha | L, P | pendiente |
| 77 | Lotería | Cartas mexicanas ilustradas sobre mantel floral | Una mano voltea la carta y marca el tablero | V, P | pendiente |
| 78 | Terminal hacker | Verde fósforo sobre negro, letra de ancho fijo | ✓ Los dígitos giran y se fijan uno a uno | U, F | pendiente |
| 79 | Telar andino | Tejido escalonado, llamas, magenta y ocre | ✓ El dibujo crece fila a fila con la lanzadera | X | pendiente |
| 80 | Museo de noche | Vitrinas, esqueleto dorado, luz de linterna | ✓ La cámara retrocede y descubre más vitrinas | 3, L | pendiente |
| 81 | Simulación 3D | Autopista violeta, carros simples, etiquetas | ✓ Un círculo marca al protagonista y el atasco se propaga | 3, D | pendiente |
| 82 | Cámara trampa | Infrarrojo gris, barra con hora y temperatura | ✓ El animal se mueve y la cámara acerca a saltos | F, V | pendiente |
| 83 | Synthwave | Sol de franjas, rejilla magenta, palmeras | ✓ La rejilla avanza y un objeto baja a un contorno luminoso | L | pendiente |
| 84 | Vitral medieval | Plomo negro, vidrios azules y rojos, medallones | La luz enciende vidrio por vidrio y proyecta color | V, L | pendiente |
| 85 | Neón | Tubos de color sobre muro oscuro | ✓ Se encienden con parpadeo y se apagan por piezas | L | `neon` |
| 86 | Objeto en macro 3D | Corte de un objeto en extremo primer plano | ✓ Partículas brillantes suben y aparece una medida | 3, L | pendiente |
| 87 | Tablero de salidas | Paletas mecánicas negras y amarillas | ✓ Las paletas giran en cascada y forman mapas o texto | X | pendiente |
| 88 | Reto neón | Vasos luminosos sobre fondo violeta | ✓ Los vasos se cruzan y piden adivinar | L, 3 | pendiente |
| 89 | Art Déco | Negro y dorado, rayos y rascacielos simétricos | ✓ Las fechas corren y las bombillas se encienden | V, D | pendiente |
| 90 | Planetario | Cúpula estrellada con láser verde | ✓ El láser señala y las figuras se funden con las estrellas | L | pendiente |
| 91 | Alebrije | Criatura tallada con patrones de puntos vivos | ✓ La mesa gira y un pincel añade puntos | 3, V | pendiente |
| 92 | Microscopio | Vista circular, átomos en red, escala en nanómetros | ✓ Aparecen los enlaces; enfoque y aumento por niveles | L, 3 | pendiente |
| 93 | Fileteado porteño | Fondo negro, volutas, letra ornamentada | ✓ El pincel traza las volutas y el vehículo se llena | V, T | pendiente |
| 94 | Animación de arena | Mesa iluminada ámbar, silueta de una mano | ✓ La mano barre la arena y transforma la figura | L, T | pendiente |
| 95 | Show de drones | Puntos de luz sobre una ciudad y su reflejo | ✓ Los puntos vuelan de una figura a otra | L | pendiente |
| 96 | Quipu | Cuerdas, tonos tierra, mapa en relieve | ✓ Las piezas se balancean; los nudos se atan para contar | P, 3 | pendiente |

### Grupo E, 97 a 120. Color `#C98AFF`

| # | Estilo | Aspecto | Movimiento | Familia | Clave |
|---|---|---|---|---|---|
| 97 | Números que crecen | Cifras verdes gigantes que salen de cuadro, columna a escala | La cifra gana ceros y la cámara se aleja para que quepa | D | pendiente |
| 98 | Mola | Tela en capas con contornos concéntricos | Los contornos se expanden en ondas desde la figura | P, V | pendiente |
| 99 | Plano técnico (papel azul) | Línea blanca sobre azul, cotas y niveles | ✓ Se traza la estructura y las cotas se extienden | T | pendiente |
| 100 | Viaje 3D | Planetas a escala sobre negro | La cámara vuela y se compara el tamaño | 3 | pendiente |
| 101 | Hasta el fondo | Corte del subsuelo con regla de profundidad | La broca baja, cambian las capas y los hitos pasan | V, D | pendiente |
| 102 | Plano técnico (CAD) | Alambre blanco sobre azul en perspectiva | El modelo gira, se separa en piezas y se arma | 3 | pendiente |
| 103 | VHS y glitch | Televisor de tubo, fecha en pantalla | ✓ Líneas de rastreo, texto que se rompe y color corrido | F | `vhs-y-glitch` |
| 104 | App del clima | Tarjeta violeta con radar y medidor | El radar cambia, la aguja llega al extremo y destella | U, D | pendiente |
| 105 | Cine negro | Blanco y negro, lluvia, gabardina, luz dura | ✓ La figura camina bajo la lluvia | F, L | pendiente |
| 106 | Teatro de sombras | Siluetas negras sobre tela naranja | Las figuras articuladas se mueven y la llama tiembla | V, L | pendiente |
| 107 | Cámara térmica | Falso color de azul a naranja, lecturas en grados | La mira recorre zonas y las lecturas cambian | L, U | pendiente |
| 108 | Cartel chicha | Fluorescentes sobre negro, letra con sombra, serigrafía | La rasqueta baja y estampa un color por pasada | P, D | pendiente |
| 109 | Cartas coleccionables | Marco dorado, estrellas y estadísticas | La carta se inclina con reflejo tornasol y sube el dato | 3, D | pendiente |
| 110 | Contador cartoon | Personaje que celebra con una cifra enorme | La cifra salta con confeti y el personaje envejece | V, D | pendiente |
| 111 | Vidrio empañado | Vaho gris con luces borrosas detrás | ✓ Un dedo dibuja, se ve el fondo y caen gotas | L, T | pendiente |
| 112 | Póster constructivista | Rojo, negro y crema, diagonales y flechas | Los bloques entran en diagonal, a golpe | V, P | pendiente |
| 113 | Tier list | Filas de colores y fichas por ordenar | ✓ Una mano arrastra fichas; la mejor va al final | U | pendiente |
| 114 | Noche violeta | Personaje en su escritorio con luz violeta | Los interruptores cambian y el personaje reacciona | V, U | pendiente |
| 115 | Libro desplegable | Paisaje de papel que se levanta en capas | El libro se abre y las capas suben por bisagras | 3, P | pendiente |
| 116 | Grafiti | Aerosol sobre muro, colores vivos | La lata rocía con neblina y la pintura escurre | T, L | pendiente |
| 117 | Bordado | Lino en bastidor, hilos de color | La aguja entra y sale, y el relleno crece por puntadas | T, P | pendiente |
| 118 | Juego de mesa | Cartas, fichas y tablero | Se voltea una carta, rueda el dado y avanza la ficha | 3 | pendiente |
| 119 | Pantalla dividida con juego propio | Explicación arriba, minijuego abajo | ✓ El juego corre sin parar, con distancia y puntos | V, U | pendiente |
| 120 | Casa de muñecas | Casa en corte con cuartos iluminados | Cada cuarto se enciende con su miniescena | V, 3 | pendiente |

## Fichas de los estilos construidos

### 1. Mundo de vóxeles (`mundo-de-voxeles`)

- **Cuándo usarlo:** cifras, metas, construir algo paso a paso, público joven
- **Cuándo no:** temas solemnes o textos largos
- **Paleta:** #FFB21A #35B36B #FFF2C9 #5B3AA8 #FF5A36, cielo azul
- **Tipografía:** Anton (cifra en cubos), Sora
- **Materiales:** cubos con sombra real, isla de pasto, tierra y roca
- **Movimiento principal:** los cubos se arman en cada figura y al final en la cifra
- **Movimiento secundario:** nubes que pasan, personaje que saluda, confeti
- **Cámara:** órbita lenta alrededor de la isla
- **Cadencia (dibujos por segundo):** 30
- **Sonido sugerido:** clics de bloques y un golpe suave al completar
- **Error que lo hace ver falso:** cubos sin sombra o de tamaños distintos: deja de parecer un solo mundo

### 5. Grabado japonés (`grabado-japones`)

- **Cuándo usarlo:** viajes, historia, calma, frases con peso
- **Cuándo no:** datos rápidos o humor
- **Paleta:** #C8553D #7D9A7A #F1E4C6 #2B3F5C #E0A94E, índigo #24456B
- **Tipografía:** Shippori Mincho
- **Materiales:** veta de madera en la tinta, degradado plano, contorno índigo
- **Movimiento principal:** olas en bucle por capas que llevan una barca con la figura
- **Movimiento secundario:** las tintas entran una a una, el sol sube, la espuma salpica
- **Cámara:** paralaje lateral mínimo
- **Cadencia (dibujos por segundo):** 30 en el agua, 12 en la tinta
- **Sonido sugerido:** olas suaves y un tambor grave
- **Error que lo hace ver falso:** contorno negro puro o degradados brillantes

### 6. RPG de 16 bits (`rpg-16-bits`)

- **Cuándo usarlo:** procesos con etapas, ahorro, avances, retos
- **Cuándo no:** temas médicos o de duelo
- **Paleta:** 16 colores: #F7A81B #3FAE5A #FFF0B8 #6B2F2A #58C7F3
- **Tipografía:** Press Start 2P
- **Materiales:** mapa de baja resolución ampliado sin suavizar
- **Movimiento principal:** el personaje camina y recoge cada elemento; el contador sube
- **Movimiento secundario:** agua, pasto, brillo al recoger y diálogo que se teclea
- **Cámara:** desplazamiento por pixeles enteros
- **Cadencia (dibujos por segundo):** 8 dibujos en la marcha
- **Sonido sugerido:** música de 8 bits y tono de objeto recogido
- **Error que lo hace ver falso:** mezclar pixeles de tamaños distintos o girar un sprite

### 7. Papel recortado (`papel-recortado`)

- **Cuándo usarlo:** cuentos, educación, hogar, explicar con cariño
- **Cuándo no:** tecnología o urgencia
- **Paleta:** #E9573F #3F8F6B #F6E7C4 #4A3B52 #F4B63F, fondo #9FD3D6
- **Tipografía:** Fredoka
- **Materiales:** cartulina con fibra, borde blanco rasgado, sombra propia por capa
- **Movimiento principal:** las piezas suben de atrás de las lomas y giran sobre su pivote
- **Movimiento secundario:** sol que rota, nubes con hilo, pasto que se mece
- **Cámara:** paralaje por capas
- **Cadencia (dibujos por segundo):** 12 dibujos por segundo
- **Sonido sugerido:** roce de papel y tijeras
- **Error que lo hace ver falso:** movimiento fluido a 30: el papel se vuelve plástico

### 23. Chat de celular (`chat-de-celular`)

- **Cuándo usarlo:** diálogos, objeciones, pregunta y respuesta, revelar un dato
- **Cuándo no:** mostrar objetos grandes o paisajes
- **Paleta:** #FF8A5C #7A5CF0 #FFF3D6 #3A2A6B #FFD166, fondo #CDBDFB
- **Tipografía:** Sora
- **Materiales:** interfaz limpia, sombra suave, pegatinas con borde blanco
- **Movimiento principal:** llegan los mensajes y la lupa se detiene en la palabra clave
- **Movimiento secundario:** teclas que se hunden, tres puntos que laten, pegatinas de fondo
- **Cámara:** acercamiento leve con giro del celular
- **Cadencia (dibujos por segundo):** 30
- **Sonido sugerido:** tono de mensaje propio y tecleo
- **Error que lo hace ver falso:** copiar una aplicación real o que los mensajes salgan sin escribirse

### 27. Línea continua (`linea-continua`)

- **Cuándo usarlo:** ideas sencillas, emociones, marcas sobrias
- **Cuándo no:** muchos datos a la vez
- **Paleta:** papel #F3EAD9, tinta #1D1B1A y manchas #E9B44C #7FA7C9 #9DBF8A #E08E79
- **Tipografía:** Instrument Serif cursiva
- **Materiales:** trazo de grosor parejo sobre papel y mancha de acuarela
- **Movimiento principal:** la línea se transforma de una figura a otra sin cortarse
- **Movimiento secundario:** la mancha crece y cambia de color
- **Cámara:** fija, con respiración mínima
- **Cadencia (dibujos por segundo):** 30
- **Sonido sugerido:** lápiz sobre papel y piano suelto
- **Error que lo hace ver falso:** cortar la línea o cambiar el grosor entre figuras

### 28. Texto cinético (`texto-cinetico`)

- **Cuándo usarlo:** ganchos, frases contundentes, opinión
- **Cuándo no:** explicar un objeto que hay que ver
- **Paleta:** #D9FF1F #0D0D0D #FF4B33 #FFF6E8
- **Tipografía:** Anton y Instrument Serif cursiva
- **Materiales:** color plano, sin textura
- **Movimiento principal:** las palabras entran a golpe de voz y empujan a las anteriores
- **Movimiento secundario:** la figura marca el compás en la esquina
- **Cámara:** empujón corto en cada golpe
- **Cadencia (dibujos por segundo):** 30
- **Sonido sugerido:** golpe grave por palabra clave
- **Error que lo hace ver falso:** todas las palabras del mismo tamaño o entrando igual

### 85. Neón (`neon`)

- **Cuándo usarlo:** vida nocturna, ofertas, negocios, anuncios
- **Cuándo no:** infancia o temas formales
- **Paleta:** #FF4FA0 #33FF9C #4FD8FF #FFD23F #B07BFF sobre ladrillo violeta oscuro
- **Tipografía:** Tilt Neon
- **Materiales:** tubo claro por dentro con resplandor en capas; vidrio gris apagado
- **Movimiento principal:** los tubos se encienden por piezas con parpadeo
- **Movimiento secundario:** bombillas en marcha, lluvia y reflejo en el piso
- **Cámara:** acercamiento lento
- **Cadencia (dibujos por segundo):** 30
- **Sonido sugerido:** zumbido eléctrico y chispazo al encender
- **Error que lo hace ver falso:** tubo del mismo color que el resplandor: el centro debe ser casi blanco

### 103. VHS y glitch (`vhs-y-glitch`)

- **Cuándo usarlo:** nostalgia, misterio, contar algo del pasado
- **Cuándo no:** lectura cuidadosa de textos largos
- **Paleta:** #FF5C7A #FFB43D #FFEEC2 #3A1C5C #4DE1E8
- **Tipografía:** VT323, Anton, Caveat en los casetes
- **Materiales:** tubo curvo con líneas de barrido, madera, nieve de señal
- **Movimiento principal:** cada idea es un canal: al cambiar, la imagen se rompe y se asienta
- **Movimiento secundario:** banda de rastreo, reloj, luz de la pantalla en la pared
- **Cámara:** acercamiento lento al televisor
- **Cadencia (dibujos por segundo):** 30, ruido a 10
- **Sonido sugerido:** estática, clic del dial y zumbido
- **Error que lo hace ver falso:** separar los colores todo el tiempo: en calma, el texto se lee limpio
