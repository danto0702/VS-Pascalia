# Prompt: skill `estilos-animacion`

Copia todo lo que sigue y pégalo en Claude Code, dentro de este repositorio.

---

Crea una skill llamada `estilos-animacion` que construya, solo con código, escenas de video animadas en cualquiera de los 120 estilos del catálogo de abajo. Usa la skill `skill-creator` si está disponible.

## Qué debe lograr

Yo digo un estilo y una idea ("explica la inflación en plastilina") y recibo un MP4 terminado. Si no digo el estilo, la skill propone tres que encajen con el tema, explica cada uno en una frase y recomienda uno. También debe hacer un muestrario de varios estilos seguidos, como el video de referencia.

El estilo es el medio, no el tema. El catálogo describe materiales, trazo, luz y movimiento; el contenido sale siempre de mi idea. No repitas los ejemplos del video de referencia (Titanic, flamencos, pirámide).

## Tecnología

- Base: Remotion con React y TypeScript. Animación solo con `useCurrentFrame()`, `interpolate` y `spring`.
- 3D: `@remotion/three` con React Three Fiber, en la misma versión que Remotion. Configura el renderizador OpenGL de Chromium: `angle` con GPU, `swangle` sin ella.
- Prohibido `Math.random()`, `Date.now()`, `setTimeout`, `useFrame`, animaciones CSS y GSAP en tiempo real: cada fotograma debe depender solo de su número. Para azar, `random(semilla)` de Remotion.
- Todo se dibuja por código: SVG, Canvas 2D, HTML/CSS, Three.js y shaders. Sin imágenes de stock ni IA generativa, salvo que yo las entregue.
- Formatos: vertical 1080x1920 y horizontal 1920x1080, a 30 fps. Lo importante va en la zona central segura.
- Revisa primero `guion-viral-video/` y `estudio-video/remotion/`. Reutiliza sus convenciones y haz que un `guion.json` de esa skill pueda indicar el estilo de cada escena.

## Estructura de la skill

```
estilos-animacion/
  SKILL.md                    flujo de trabajo, menos de 200 líneas
  references/catalogo.md      los 120 estilos, con la ficha completa de cada uno
  references/materiales.md    recetas de texturas, luz y trazo reutilizables
  references/movimientos.md   movimientos, transiciones, montajes y subtítulos
  assets/plantilla/           proyecto Remotion que funciona sin cambios
    src/nucleo/               semilla, curvas, texturas, cámara, 3D, texto
    src/estilos/NNN-nombre.tsx  un componente por estilo
    src/estilos/indice.ts     registro: id, nombre, grupo, familia, componente
    src/montajes/             los cinco montajes y las transiciones
  scripts/crear_proyecto.sh
  scripts/hoja_contacto.sh    saca fotogramas de inicio, medio y final
```

Todos los estilos comparten esta interfaz:

```ts
type PropsEstilo = {
  titulo?: string;
  dato?: {valor: number; unidad?: string; etiqueta?: string};
  elementos?: {nombre: string; icono?: string; valor?: number}[];
  paleta?: Partial<Paleta>;
  semilla?: string;
};
```

Cada ficha del catálogo debe incluir: cuándo usarlo y cuándo no, paleta en hexadecimal, tipografía libre, materiales, movimiento principal, movimiento secundario, cámara, cadencia, sonido sugerido y el error típico que lo hace ver falso.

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

| # | Estilo | Aspecto | Movimiento | Familia |
|---|---|---|---|---|
| 1 | Mundo de vóxeles | Isla flotante de cubos, cielo celeste, sol suave | ✓ Los cubos se arman en figuras o cifras y estallan hacia la cámara | 3 |
| 2 | Códice plegado | Biombo de papel de fibra, tinta roja y negra, símbolos mesoamericanos | Los paneles se despliegan y los glifos se pintan uno a uno | P, 3 |
| 3 | Reloj de 24 horas | Esfera con aro dorado; el interior pasa de noche a día | ✓ La aguja barre y los hitos se encienden al paso | V, D |
| 4 | Diario antiguo | Papel amarillento, titular con remates, grabado a líneas | El titular se imprime y la ilustración cobra vida; cámara lenta por las columnas | P, F |
| 5 | Grabado japonés | Contorno índigo, colores planos degradados, olas y nubes | Olas en bucle y nubes por capas; tintas que entran una a una | V, P |
| 6 | RPG de 16 bits | Mapa de pixeles visto desde arriba, personajes diminutos | Marcha de pocos cuadros, desplazamiento por casillas, globos de aviso | X |
| 7 | Papel recortado | Cartulina rasgada con borde blanco y sombras | ✓ Las piezas giran sobre pivotes, a saltos de 12 fps | P |
| 8 | Mapa antiguo | Hemisferios grabados sobre madera, alfileres e hilo rojo | El hilo se tensa entre puntos y la cámara sigue la ruta | P, T |
| 9 | Dibujos de los años 30 | Blanco y negro, brazos de manguera, guantes, piso de ajedrez | ✓ Todos rebotan al compás, con grano y parpadeo | V, F |
| 10 | Scrapbook | Hoja perforada, foto instantánea, cinta, tela a cuadros | Los recortes caen, rebotan y se pegan | P |
| 11 | Receta cenital | Olla y utensilios vistos desde arriba, madera clara | Se revuelve en círculo y los ingredientes entran desde los bordes | 3, L |
| 12 | Telenovela | Personaje muy maquillado, primer plano, fondo desenfocado | Acercamiento dramático, giro de cabeza y destello en los ojos | V, L |
| 13 | Azulejos pintados | Azul cobalto sobre loza blanca, juntas y cenefas | ✓ Un pincel recorre las piezas y la escena aparece por azulejos | X, T |
| 14 | Pop art | Trama de puntos, contorno grueso, rayos naranja y amarillo | Rayos que giran, gestos a golpe y objetos que saltan | V |
| 15 | Escritorio de los 90 | Monitor de tubo, ventanas grises, fuente de pixeles | ✓ El texto se teclea, el cursor se mueve y las ventanas se apilan | U, X |
| 16 | Tiza en la vereda | Asfalto rugoso, tiza de colores con borde polvoriento | El relleno se frota por zonas y suelta polvo | T |
| 17 | Manuscrito iluminado | Pergamino, letra gótica, orla de flores y oro | ✓ Una pluma escribe; luego brilla el oro | T, P |
| 18 | Ajustes del celular | Pantalla de ajustes con interruptores e íconos alrededor | Se activan interruptores, la lista se desplaza y los íconos orbitan | U |
| 19 | Plastilina | Masa con huellas y brillo suave, ojos saltones, fondo liso | ✓ Las letras saltan de la boca; deformación a 12 fps | 3 |
| 20 | Antes y después | Dos versiones de la misma vista y una barra central | Un dedo arrastra la barra y revela el cambio | U, V |
| 21 | Corte satisfactorio | Objeto rebanado sobre tabla, luz de estudio | El cuchillo baja lento, las tajadas se abren y se ve el interior | 3 |
| 22 | Maqueta 3D | Pueblo de juguete, bordes desenfocados | La cámara orbita y las piezas brotan del suelo | 3 |
| 23 | Chat de celular | Conversación con burbujas y teclado | ✓ Llegan mensajes y una lupa recorre el texto clave | U |
| 24 | Navegador GPS | Mapa inclinado, ruta naranja, velocímetro | ✓ La flecha avanza, la velocidad cambia y la ruta falla | U, V |

### Grupo B, 25 a 48. Color `#4EC6F4`

| # | Estilo | Aspecto | Movimiento | Familia |
|---|---|---|---|---|
| 25 | Manga | Blanco y negro, tramas de puntos, viñetas | ✓ El personaje abre los ojos y un recuadro circular muestra el detalle | V |
| 26 | Probetas de laboratorio | Vidrio graduado, líquido azul, fondo blanco | Un objeto cae, el nivel sube y unos flotan y otros se hunden | L, V |
| 27 | Línea continua | Un solo trazo negro sobre crema y una mancha de color | ✓ El trazo se transforma de una figura a otra sin cortarse | T |
| 28 | Texto cinético | Letra gigante condensada sobre color ácido | Palabras que entran a golpe de voz, cambian de tamaño y se empujan | D |
| 29 | Ciencia en blanco | Fondo blanco, órganos ilustrados, barras pequeñas | ✓ Una zona se ilumina y sus barras crecen a la vez | V, D |
| 30 | Infografía plana | Tarjetas pastel, íconos planos, calendario | Los íconos llenan la cuadrícula y el total cierra abajo | V, D |
| 31 | Cuaderno garabateado | Hoja rayada, bolígrafo azul, resaltador y nota adhesiva | ✓ Se garabatea, se tacha y se resalta; monigotes temblorosos | T, P |
| 32 | Manual de instrucciones | Línea negra uniforme, monigote sin rostro, pasos numerados | Las piezas encajan con flechas; signos de duda azules | V |
| 33 | Boceto a lápiz | Grafito, líneas de guía, sombreado a rayas | ✓ El lápiz dibuja, rodea en rojo y anota | T |
| 34 | Gráficos de revista | Crema, titulares con remates, cuadrícula de cien cuadros | Los cuadros cambian de color y la cifra acompaña | D |
| 35 | Pizarra blanca | Marcadores rojo, verde y negro, notas con imán | ✓ El marcador rellena, las notas se pegan y el borrador limpia | T |
| 36 | Collage editorial | Recortes en trama de puntos, papel rasgado, clip | Los recortes entran a saltos y giran apenas | P |
| 37 | Tinta china | Aguada gris, pincel seco, un sol rojo | Las pinceladas se expanden sobre papel húmedo | T, L |
| 38 | Mundo isométrico | Casas y vehículos a 30 grados, colores suaves | El camión llega, el personaje entrega; ciclos en bucle | V, 3 |
| 39 | Cómic | Viñetas, contorno grueso, trama y colores vivos | ✓ El reloj cuenta y una viñeta cae sobre otra | V |
| 40 | Línea de metro | Líneas gruesas, estaciones blancas, esquinas redondas | La línea avanza, para en cada estación y abre una ficha | V, T |
| 41 | Bloques de juguete | Plástico brillante, fondo cálido desenfocado | ✓ Luces en secuencia; los bloques encajan con rebote | 3 |
| 42 | Low poly pastel | Isla de facetas en tonos pastel | La isla gira lento y aparecen etiquetas | 3 |
| 43 | Swatches de maquillaje | Franjas de labial con textura cremosa | Los labiales arrastran barras que forman una gráfica | L, D |
| 44 | Origami | Papel facetado, bandada de grullas, sol rojo | El papel se pliega por aristas y las grullas aletean | 3, P |
| 45 | Pegatinas | Borde blanco, brillo, fondo de rayas | Se pegan con rebote, se despega una esquina y sale un visto bueno | V |
| 46 | Acuarela | Manchas transparentes, borde irregular, línea fina | El color se difunde dentro del trazo y caen pétalos | L, T |
| 47 | Unboxing | Caja abierta y producto sobre fondo claro | ✓ El objeto sube de la caja girando | 3 |
| 48 | Cianotipia | Papel fotosensible con siluetas de plantas; tonos amarillos y grises que viran a azul | ✓ El objeto se retira y queda su huella clara; luego vira a azul | L, P |

### Grupo C, 49 a 72. Color `#FD6854`

| # | Estilo | Aspecto | Movimiento | Familia |
|---|---|---|---|---|
| 49 | Fieltro | Muñeco cosido sobre tela mostaza | ✓ El hilo avanza puntada a puntada y forma una figura | P, T |
| 50 | Pasaporte sellado | Página con sellos de tinta de formas distintas | Cada sello cae con golpe, giro leve y tinta desigual | P |
| 51 | Ventanilla de avión | Marco redondeado, nubes y luz de atardecer | ✓ Una luz recorre el marco; nubes por capas | 3, L |
| 52 | Reacción en cadena | Fichas de dominó cada vez más grandes | ✓ Cada ficha tumba a la siguiente y la cámara acompaña | 3 |
| 53 | Papel picado | Calle colonial en perspectiva y banderines calados | ✓ Los banderines suben y ondean con desfase | P, 3 |
| 54 | Presentador animado | Personaje de caricatura junto a un cuadro ilustrado | Señala, habla con bocas intercambiables y el cuadro cambia | V |
| 55 | Acertijo en el pueblo | Plaza ilustrada, personajes y contadores de pasos | El agua pasa entre jarras y los contadores cambian | V, D |
| 56 | Ticket de compra | Papel térmico saliendo de una impresora | El papel avanza renglón a renglón y se corta al final | U, 3 |
| 57 | Espías de los 60 | Siluetas negras, círculo crema, mostaza, papel rasgado | ✓ Una flecha roja entra y la silueta camina | V, P |
| 58 | Sismógrafo | Rollo de papel rosado, agujas, lámpara verde | La aguja traza en vivo y se agita en el pico | T, D |
| 59 | Grabado de cordel | Xilografías colgadas de una cuerda con pinzas | ✓ La cámara recorre la cuerda y las hojas se mecen | P |
| 60 | Desliza, verdad o mito | Tarjeta tipo aplicación con dos botones | La tarjeta se arrastra, gira y recibe el veredicto | U |
| 61 | Cartoon cenital | Personaje visto desde arriba en una cocina | Las manos trabajan y una zona se pone roja | V |
| 62 | Knolling en stop-motion | Objetos ordenados en cuadrícula, desde arriba | Se ordenan por color a 8 o 12 fps | 3, V |
| 63 | Nube de puntos | Escaneo láser: miles de puntos amarillos y azules | ✓ La cámara vuela y las etiquetas aparecen; los puntos se condensan en la figura | 3, L |
| 64 | Rayos X | Azul luminoso, piezas transparentes | Un barrido revela el interior y se encienden las piezas | L, 3 |
| 65 | Bola de nieve | Esfera de vidrio con base de madera | ✓ La nieve cae y una etiqueta entra; antes, una sacudida | 3 |
| 66 | Miniatura tilt-shift | Ciudad desde arriba con franja nítida | Gente y autos en cámara rápida y una cifra gigante | 3, L |
| 67 | Mosaico romano | Teselas de piedra con juntas y cenefa | ✓ Las figuras cambian recolocando teselas | X |
| 68 | Bloque de hielo | Hielo con burbujas, fondo oscuro y agua | Se derrite en cámara rápida con cronómetro | 3, L |
| 69 | Sala cartoon | Interior cálido, personaje exagerado, medidor | Todo sale volando de lado con líneas de velocidad | V, D |
| 70 | Pizarra de tiza | Verde oscuro, tizas de colores, borrones | Las ondas se trazan, rebotan y se dispersan | T |
| 71 | Videojuego retro | Pixeles, barras de vida, jefe final | Ataques, golpes en pantalla y barra que baja | X |
| 72 | Pintura al óleo | Empaste, luz de vela, claroscuro | ✓ Una mano firma; la llama tiembla sobre el relieve | L, T |

### Grupo D, 73 a 96. Color `#8CEEA2`

| # | Estilo | Aspecto | Movimiento | Familia |
|---|---|---|---|---|
| 73 | Carrera en carriles | Pistas apiladas, siluetas, contador de días | ✓ Los corredores avanzan a ritmos distintos y el fondo cambia | V, D |
| 74 | Tablero de investigación | Corcho en penumbra, notas y alfileres | Un hilo une pistas y la linterna las descubre | P, L |
| 75 | Noticiero | Estudio rojo y azul, presentadora, cinta de texto | ✓ La placa de último momento se abre y la cinta corre | V, U |
| 76 | Pintura rupestre | Roca rojiza irregular, siluetas de manos | ✓ La mano se retira y deja su huella; luz de antorcha | L, P |
| 77 | Lotería | Cartas mexicanas ilustradas sobre mantel floral | Una mano voltea la carta y marca el tablero | V, P |
| 78 | Terminal hacker | Verde fósforo sobre negro, letra de ancho fijo | ✓ Los dígitos giran y se fijan uno a uno | U, F |
| 79 | Telar andino | Tejido escalonado, llamas, magenta y ocre | ✓ El dibujo crece fila a fila con la lanzadera | X |
| 80 | Museo de noche | Vitrinas, esqueleto dorado, luz de linterna | ✓ La cámara retrocede y descubre más vitrinas | 3, L |
| 81 | Simulación 3D | Autopista violeta, carros simples, etiquetas | ✓ Un círculo marca al protagonista y el atasco se propaga | 3, D |
| 82 | Cámara trampa | Infrarrojo gris, barra con hora y temperatura | ✓ El animal se mueve y la cámara acerca a saltos | F, V |
| 83 | Synthwave | Sol de franjas, rejilla magenta, palmeras | ✓ La rejilla avanza y un objeto baja a un contorno luminoso | L |
| 84 | Vitral medieval | Plomo negro, vidrios azules y rojos, medallones | La luz enciende vidrio por vidrio y proyecta color | V, L |
| 85 | Neón | Tubos de color sobre muro oscuro | ✓ Se encienden con parpadeo y se apagan por piezas | L |
| 86 | Objeto en macro 3D | Corte de un objeto en extremo primer plano | ✓ Partículas brillantes suben y aparece una medida | 3, L |
| 87 | Tablero de salidas | Paletas mecánicas negras y amarillas | ✓ Las paletas giran en cascada y forman mapas o texto | X |
| 88 | Reto neón | Vasos luminosos sobre fondo violeta | ✓ Los vasos se cruzan y piden adivinar | L, 3 |
| 89 | Art Déco | Negro y dorado, rayos y rascacielos simétricos | ✓ Las fechas corren y las bombillas se encienden | V, D |
| 90 | Planetario | Cúpula estrellada con láser verde | ✓ El láser señala y las figuras se funden con las estrellas | L |
| 91 | Alebrije | Criatura tallada con patrones de puntos vivos | ✓ La mesa gira y un pincel añade puntos | 3, V |
| 92 | Microscopio | Vista circular, átomos en red, escala en nanómetros | ✓ Aparecen los enlaces; enfoque y aumento por niveles | L, 3 |
| 93 | Fileteado porteño | Fondo negro, volutas, letra ornamentada | ✓ El pincel traza las volutas y el vehículo se llena | V, T |
| 94 | Animación de arena | Mesa iluminada ámbar, silueta de una mano | ✓ La mano barre la arena y transforma la figura | L, T |
| 95 | Show de drones | Puntos de luz sobre una ciudad y su reflejo | ✓ Los puntos vuelan de una figura a otra | L |
| 96 | Quipu | Cuerdas, tonos tierra, mapa en relieve | ✓ Las piezas se balancean; los nudos se atan para contar | P, 3 |

### Grupo E, 97 a 120. Color `#C98AFF`

| # | Estilo | Aspecto | Movimiento | Familia |
|---|---|---|---|---|
| 97 | Números que crecen | Cifras verdes gigantes que salen de cuadro, columna a escala | La cifra gana ceros y la cámara se aleja para que quepa | D |
| 98 | Mola | Tela en capas con contornos concéntricos | Los contornos se expanden en ondas desde la figura | P, V |
| 99 | Plano técnico (papel azul) | Línea blanca sobre azul, cotas y niveles | ✓ Se traza la estructura y las cotas se extienden | T |
| 100 | Viaje 3D | Planetas a escala sobre negro | La cámara vuela y se compara el tamaño | 3 |
| 101 | Hasta el fondo | Corte del subsuelo con regla de profundidad | La broca baja, cambian las capas y los hitos pasan | V, D |
| 102 | Plano técnico (CAD) | Alambre blanco sobre azul en perspectiva | El modelo gira, se separa en piezas y se arma | 3 |
| 103 | VHS y glitch | Televisor de tubo, fecha en pantalla | ✓ Líneas de rastreo, texto que se rompe y color corrido | F |
| 104 | App del clima | Tarjeta violeta con radar y medidor | El radar cambia, la aguja llega al extremo y destella | U, D |
| 105 | Cine negro | Blanco y negro, lluvia, gabardina, luz dura | ✓ La figura camina bajo la lluvia | F, L |
| 106 | Teatro de sombras | Siluetas negras sobre tela naranja | Las figuras articuladas se mueven y la llama tiembla | V, L |
| 107 | Cámara térmica | Falso color de azul a naranja, lecturas en grados | La mira recorre zonas y las lecturas cambian | L, U |
| 108 | Cartel chicha | Fluorescentes sobre negro, letra con sombra, serigrafía | La rasqueta baja y estampa un color por pasada | P, D |
| 109 | Cartas coleccionables | Marco dorado, estrellas y estadísticas | La carta se inclina con reflejo tornasol y sube el dato | 3, D |
| 110 | Contador cartoon | Personaje que celebra con una cifra enorme | La cifra salta con confeti y el personaje envejece | V, D |
| 111 | Vidrio empañado | Vaho gris con luces borrosas detrás | ✓ Un dedo dibuja, se ve el fondo y caen gotas | L, T |
| 112 | Póster constructivista | Rojo, negro y crema, diagonales y flechas | Los bloques entran en diagonal, a golpe | V, P |
| 113 | Tier list | Filas de colores y fichas por ordenar | ✓ Una mano arrastra fichas; la mejor va al final | U |
| 114 | Noche violeta | Personaje en su escritorio con luz violeta | Los interruptores cambian y el personaje reacciona | V, U |
| 115 | Libro desplegable | Paisaje de papel que se levanta en capas | El libro se abre y las capas suben por bisagras | 3, P |
| 116 | Grafiti | Aerosol sobre muro, colores vivos | La lata rocía con neblina y la pintura escurre | T, L |
| 117 | Bordado | Lino en bastidor, hilos de color | La aguja entra y sale, y el relleno crece por puntadas | T, P |
| 118 | Juego de mesa | Cartas, fichas y tablero | Se voltea una carta, rueda el dado y avanza la ficha | 3 |
| 119 | Pantalla dividida con juego propio | Explicación arriba, minijuego abajo | ✓ El juego corre sin parar, con distancia y puntos | V, U |
| 120 | Casa de muñecas | Casa en corte con cuartos iluminados | Cada cuarto se enciende con su miniescena | V, 3 |

## Montajes para muestrarios

Impleméntalos como componentes aparte, sin mezclarlos con los estilos. En la referencia cada estilo dura 0,25 s; por defecto usa 0,8 s para que se alcance a leer, y deja la duración como parámetro.

1. **Corte seco.** Pantalla completa, un estilo tras otro.
2. **Barrido diagonal.** Una línea fina celeste cruza de izquierda a derecha en 2 o 3 cuadros y revela el siguiente.
3. **Pila de fotos.** Tarjetas con borde blanco: entran un poco más grandes, con transparencia, se asientan en 3 cuadros con giro de ±5° y quedan amontonadas.
4. **Cuadrícula 2x2.** Se reemplaza una celda por turno y la activa lleva borde verde. Al empezar, la pila se reparte en las cuatro celdas.
5. **Muro.** Tarjeta central sobre un muro oscurecido con todos los estilos. Entra al 78 % de su tamaño, crece en 3 cuadros y luego vuela a su casilla, que se ilumina. Al final se enciende todo el muro.

Marcador superior en los cinco: barra de progreso de 5 tramos con el color de cada grupo, número grande en ese color, "de N estilos" debajo y el nombre del estilo en una etiqueta oscura redondeada. Fondo `#0E0B1F` aproximado y degradado oscuro bajo el marcador.

## Narrativa que une las escenas

- **Números de cubos:** un conteo de bloques sube de 0 a la cifra, estalla en confeti y se rearma en la siguiente.
- **Absorción:** las tarjetas del muro caen con desenfoque de movimiento dentro de una carpeta 3D.
- **Portal:** la siguiente escena aparece dentro de un objeto (tarjeta, pantalla del celular, pantalla del portátil) y la cámara entra hasta llenar el cuadro. En la referencia dura unos 10 cuadros.
- **Caja mágica:** tarjetas a elegir con borde luminoso, la elegida cae en la caja, baja una bombilla que se enciende, la caja se cierra y se abre con luz y confeti, y sale el celular con el resultado.
- **Insignias:** visto bueno y flecha de subir que entran con rebote.
- **Encendido de neón:** el contorno aparece primero, después el teclado y al final la palabra clave, a tiempo con la voz.
- **Cierre:** cifra grande, botón con relieve, dedo que lo presiona, dos ondas de contorno y muro animado de fondo.

## Subtítulos

Palabra por palabra, sincronizados con la voz. La palabra actual va en blanco y negrita; las anteriores bajan a gris y peso normal. Cada una entra con desenfoque y transparencia en 2 o 3 cuadros. La palabra clave lleva un recuadro azul fino con puntos en las esquinas, como una caja de selección. Máximo dos líneas, sobre una sombra suave.

## Reglas de calidad

- Cada estilo combina un movimiento principal, uno secundario y una cámara. Una imagen quieta con acercamiento no cuenta.
- El material manda: plastilina, papel, fieltro y stop-motion van a 8 o 12 dibujos por segundo; interfaz y 3D a 30.
- La textura debe reaccionar a la luz o al movimiento. No la pongas como capa plana encima.
- El primer fotograma ya se entiende y el estilo se reconoce sin leer su nombre.
- Dos estilos parecidos deben distinguirse a simple vista: 16 y 70, 35 y 31, 99 y 102, 25 y 39, 83, 85 y 88.
- No imites personajes, logos, tipografías comerciales ni la obra de un artista concreto. En estilos de tradición cultural (códice, mola, telar andino, alebrije, quipu, cordel) usa motivos propios respetuosos y nómbralos bien.
- Si una escena da un dato, pídeme la fuente o márcalo por confirmar.

## Cómo quiero que lo construyas

1. Lee el repositorio y dime en pocas líneas qué vas a reutilizar.
2. Construye el núcleo y un piloto de 9 estilos, uno por familia: 27, 7, 6, 23, 28, 1, 85, 103 y 5. Hazme un muestrario y espera mi visto bueno.
3. Sigue por grupos, de A a E. Después de cada grupo, renderiza el muestrario, revísalo, corrige y haz commit.
4. Al terminar, haz el muestrario de los 120 con los cinco montajes.

Para cada estilo, antes de darlo por hecho:

- `npx tsc --noEmit` pasa sin errores.
- Renderiza inicio, medio y final en vertical y horizontal, y **mira las imágenes**. No basta con que compile.
- El mismo fotograma renderizado dos veces da el mismo resultado.
- Funciona con otro tema, no solo con el ejemplo.

Lleva la cuenta en `references/estado.md` con pendiente, hecho y revisado. No digas que los 120 están listos si alguno es un marcador de posición: dime cuántos faltan.

## Cuándo debe activarse

La descripción de la skill debe cubrir: "anímalo en estilo...", "hazlo en plastilina, neón, manga, acuarela...", "qué estilos tienes", "muéstrame estilos de animación", "dale otro aspecto a esta escena" y "haz un muestrario". Prueba la activación con 5 frases que sí deban usarla y 5 que no, como "edita este video" o "escribe un guion", que es de `guion-viral-video`.
