#!/usr/bin/env python3
"""Guion del video largo sobre las ojeras. Genera guion.md con tiempos estimados."""
from pathlib import Path
A, T = "Ajolulu", "Tinto"; RITMO, PAUSA = 2.75, .35
TITULO = "¿Por qué te salen ojeras? (No siempre es el sueño)"
# capitulo: (titulo, [(quien, narracion, texto en pantalla)])
CAP = [
("El caso de las ojeras", [
 (A, "Dormiste ocho horas. Te levantas feliz, te miras al espejo… y ahí está: un mapache. ¿Cómo puede ser, si dormiste perfecto?", "Dormiste 8 horas"),
 (T, "Yo tengo cara de cansado, y ni siquiera tengo ojeras.", ""),
 (A, "Todo el mundo culpa al sueño. Pero cuando unos científicos lo pusieron a prueba con ciento ochenta y una personas, se llevaron una sorpresa. Hoy abrimos el caso de las ojeras. Hay tres sospechosos, un falso culpable, y una prueba que puedes hacer con una lámpara.", "3 sospechosos"),
 (T, "¿Y yo qué soy en esta historia?", ""),
 (A, "Tú eres café, Tinto. Eres el cuarto sospechoso.", "¿El café?"),
]),
("La escena del crimen", [
 (A, "Primero, la escena del crimen: tus párpados. Ahí está la piel más delgada del cuerpo. En un estudio que midió la piel en veintiocho zonas, la del párpado tenía más o menos medio milímetro. La de la espalda, casi dos.", "Medio milímetro"),
 (A, "Medio milímetro es menos que el grosor de una tarjeta del banco. Con esa cortinita tan fina tienes que tapar un músculo, y un montón de vasos sanguíneos.", "Más fina que una tarjeta"),
 (T, "Es como taparse con una servilleta.", ""),
 (A, "¡Exacto! Y debajo de esa piel hay un músculo redondo, que rodea todo el ojo. Es el que usas para parpadear. Lo mueves miles de veces al día, y casi no hay grasa que lo esconda. En la mejilla tienes un buen colchón. En el párpado, no.", "Casi sin colchón"),
 (A, "Por eso lo que pasa ahí se nota tanto. No es que tus ojos trabajen más que tu espalda. Es que la espalda tiene cobija gruesa… y el párpado, una cortina transparente.", "Una cortina transparente"),
 (T, "Con razón nadie habla de las ojeras de la espalda.", ""),
]),
("Sospechoso 1: el azul", [
 (A, "Primer sospechoso: el azul. Son las ojeras moradas o azuladas. No son una mancha. Lo que ves es la sangre y el músculo, asomándose por debajo de esa piel tan fina.", "Ojera azulada"),
 (T, "Entonces la sangre sí es azul.", ""),
 (A, "¡No! Y este es uno de los engaños más bonitos del cuerpo. Tu sangre siempre es roja. Más clarita cuando lleva mucho oxígeno, y más oscura cuando lleva poco. Pero azul, nunca.", "Tu sangre nunca es azul"),
 (A, "El truco lo hace la luz. La luz roja se mete hondo en la piel, y la sangre se la traga. La luz azul entra poquito, rebota, y vuelve a tus ojos. Entonces a esa zona le falta rojo, y tu cerebro la pinta de azul.", "La luz roja entra, la azul rebota"),
 (T, "O sea que la ojera es una ilusión óptica.", ""),
 (A, "En parte, sí. Es sangre roja disfrazada. Y hay días en que se disfraza mejor. Si estás pálido, la cortina se ve más clara, y lo de atrás resalta. Es como poner una lámpara detrás de una sábana blanca.", "Sangre roja disfrazada"),
 (A, "Y si tienes alergia o la nariz tapada, hay otra pista. Las venitas de debajo del ojo comparten desagüe con las de la nariz. Si la nariz se inflama, la sangre sale más despacio, y se hace un trancón justo debajo del ojo.", "Trancón de venas"),
 (T, "Un trancón. Y a hora pico.", ""),
 (A, "Eso tiene hasta nombre. En inglés les dicen moretones alérgicos, aunque nadie te haya pegado. Un equipo midió las ojeras de más de cien niños con alergia, y las comparó con las de niños sanos. Las de los alérgicos eran más grandes, y más oscuras.", "Moretones sin golpe"),
]),
("Sospechoso 2: el marrón", [
 (A, "Segundo sospechoso: el marrón. Aquí sí hay pigmento de verdad. Es melanina, el mismo tinte natural que le da color a tu piel, a tu pelo y a tus ojos. Solo que en esa zona se acumuló un poquito más.", "Melanina"),
 (A, "¿Por qué? A veces por el sol. A veces porque la piel estuvo irritada, y al sanar dejó una marca. Y a veces, por una costumbre que parece inocente: frotarse los ojos.", "Sol, irritación y frotarse"),
 (T, "Todos los que me miran por la mañana hacen eso.", ""),
 (A, "¡Pues que lo hagan menos! Frotar irrita, y la piel irritada puede fabricar más pigmento. Imagina una servilleta mojada. Si la frotas una vez, no pasa nada. Si la frotas todos los días durante años… pobre servilleta.", "No te frotes"),
 (A, "Y ojo: las ojeras marrones son más comunes en pieles morenas. No es suciedad, ni descuido, ni cansancio. Es, sencillamente, cómo reparte el color tu cuerpo.", "No es descuido"),
]),
("Sospechoso 3: la sombra", [
 (A, "Tercer sospechoso, y mi favorito: el que no existe. Hay ojeras que no son azules ni marrones. No tienen ningún color. Son… una sombra.", "Una sombra"),
 (T, "Una ojera fantasma.", ""),
 (A, "Tal cual. Entre el párpado y la mejilla hay un canalito. Con los años la cara pierde volumen, la piel se afloja, y ese canal se hace más hondo. Llega la luz desde arriba, y el canal queda a oscuras. Como un valle al atardecer.", "Un valle en tu cara"),
 (A, "¿Y las bolsas? Son lo contrario. No son un valle, sino una montaña. Puede ser líquido que se junta mientras duermes acostado, o grasita que se asoma con la edad. Pero toda montaña hace sombra. Entonces la bolsa te regala una ojera gratis.", "Bolsas: la montaña"),
 (T, "Dos por uno. Qué promoción tan fea.", ""),
 (A, "Por eso en el espejo de un ascensor te ves terrible. La luz viene del techo, y dibuja todas las sombras. No amaneciste peor. Te iluminaron mal.", "La culpa es del ascensor"),
 (T, "Voy a decir eso todos los días de mi vida.", ""),
]),
("El falso culpable", [
 (A, "Y ahora sí, el juicio más esperado: el sueño. En dos mil trece, unos investigadores en Suecia fotografiaron a diez personas. Una vez descansadas, y otra vez después de treinta y una horas sin dormir. Luego les mostraron las fotos a cuarenta jueces.", "31 horas sin dormir"),
 (A, "¿El veredicto? Con sueño se veían con ojos más rojos, piel más pálida… y ojeras más oscuras. ¡Culpable! Caso cerrado.", "¿Caso cerrado?"),
 (T, "Qué video tan corto.", ""),
 (A, "¡Espera! Diez personas son muy poquitas. Así que años después, varios de esos mismos científicos lo repitieron en grande. Ciento ochenta y una personas. La mitad durmió, y la otra mitad pasó la noche en vela. Y esta vez no solo opinaron: midieron las fotos.", "181 personas"),
 (A, "¿Y sabes qué encontraron? Nada. Después de una noche sin dormir, las ojeras no salieron más oscuras. Ni la piel más pálida. Con más gente, y mejores medidas… el efecto desapareció.", "No encontraron diferencia"),
 (T, "Entonces puedo trasnochar.", ""),
 (A, "¡No tan rápido! Ese estudio probó una sola noche, no años de dormir mal. Y dormir poco te afecta la memoria, el ánimo y el corazón. Los expertos recomiendan siete horas o más para los adultos. Hazlo por tu cerebro, no por tus ojeras.", "7 horas o más"),
 (A, "Pero hay un detalle buenísimo. En ese mismo estudio, a la gente con el contorno del ojo más oscuro la veían más cansada… aunque hubiera dormido perfecto. O sea que la ojera no siempre dice que tienes sueño. Pero todo el mundo lo cree.", "Parecer no es estar"),
 (T, "A mí me ven bravo. Y sí estoy bravo.", ""),
]),
("El cerebro de la banda", [
 (A, "Entonces, ¿quién es el jefe de la banda? En Brasil estudiaron a casi quinientas mujeres, y les preguntaron por sus hábitos y su familia. ¿El sueño? No tuvo relación con qué tan marcadas eran las ojeras. ¿Y qué fue lo que más pesó? La familia.", "La familia"),
 (T, "Siempre es la familia.", ""),
 (A, "Heredas el grosor de tu piel, el color, y hasta la forma del hueso que rodea el ojo. Así que mira las fotos de tus abuelos. Es muy posible que tus ojeras lleven generaciones viajando hasta tu cara.", "Una herencia"),
 (T, "Otros heredan una finca.", ""),
 (A, "Y casi nunca actúa un solo sospechoso. Lo normal es la mezcla: un poquito de azul, un poquito de marrón, y una sombra encima. Por eso la crema que le sirvió a tu prima, a ti no te hizo ni cosquillas.", "Casi siempre es una mezcla"),
]),
("La prueba de la lámpara", [
 (A, "Ahora te toca ser detective. Necesitas un espejo, y una lámpara. Primera prueba: mírate con la luz desde arriba. Ahora ponte la luz de frente. ¿La ojera casi desapareció? Entonces era, sobre todo, una sombra.", "Prueba 1: mueve la luz"),
 (A, "Segunda prueba. Con un dedo limpio, estira muy suave la piel hacia la mejilla. Muy suave, que ya sabemos lo fina que es. Si la mancha marrón se queda igual, apunta a pigmento. Si se ve más morada, apunta a los vasos. Y si se aclara, apunta a la sombra.", "Prueba 2: estira suave"),
 (T, "Me estiré, y me boté encima.", ""),
 (A, "Es una versión casera de lo que hacen los dermatólogos en la consulta. Te da una pista, no un diagnóstico. Pero ya sabes más de tus ojeras que esta mañana frente al espejo.", "Es una pista"),
]),
("¿Y los remedios?", [
 (A, "¿Y qué hacemos con ellas? Empecemos por el clásico: el pepino. Funciona un poquito para la hinchazón… pero no por ser pepino. Funciona por estar frío. El frío encoge los vasos por un rato. Una cuchara de la nevera hace lo mismo.", "No es el pepino, es el frío"),
 (T, "Y la cuchara no se desperdicia en la ensalada.", ""),
 (A, "Ahora tú, cuarto sospechoso. ¿El café? Muchas cremas para los ojos llevan cafeína. Pero cuando compararon un gel con cafeína contra el mismo gel sin cafeína, en treinta y cuatro personas con ojos hinchados, casi no hubo diferencia. Los autores creen que, de nuevo, lo que ayudaba era el frío.", "Cafeína: casi empate"),
 (T, "Me siento usado.", ""),
 (A, "Quedas en libertad, Tinto. Lo que sí tiene sentido depende del sospechoso. Si es pigmento: protector solar, gafas de sol, y no frotarte. Si es alergia: tratar la alergia. Si es sombra, ninguna crema rellena un valle.", "Depende del tipo"),
 (A, "¿Y el maquillaje? Ahí también gana la óptica. En la rueda de colores, el naranja queda justo enfrente del azul. Si los mezclas, se apagan. Por eso, para una ojera azulada, mucha gente pone primero un corrector color durazno, y encima, el tono de su piel. La ojera sigue ahí. Pero la pintaste del color contrario, y el ojo ya no la encuentra. ¿Y la sombra? A una sombra le puedes pintar lo que quieras… y sigue siendo sombra.", "Naranja apaga azul"),
 (T, "Yo con durazno. Lo que me faltaba.", ""),
 (A, "¿Y cuándo consultar? Las ojeras casi nunca son una enfermedad. Pero si aparecen en un solo ojo y van empeorando, o si hay dolor o mucha hinchazón, que te vea un médico.", "¿Un solo ojo? Consulta"),
]),
("Veredicto", [
 (A, "Veredicto final. Tus ojeras son una piel finísima, sangre roja que parece azul, un poco de tinte natural, y una sombra. Todo eso, heredado de alguien que seguramente te quería mucho.", "Veredicto"),
 (T, "Eso fue casi tierno. Qué asco.", ""),
 (A, "La próxima vez que alguien te diga: uy, qué cara de cansado… tú le contestas: no es cansancio, es óptica.", "No es cansancio, es óptica"),
 (A, "Cuéntame en los comentarios: ¿la tuya es azul, marrón, o sombra? Haz la prueba de la lámpara y me dices. Y suscríbete, que aquí investigamos hasta lo que ves en el espejo.", "¿Azul, marrón o sombra?"),
 (T, "La mía es café.", ""),
]),
]
FUENTES = [
 ("Causas y tipos de ojeras: vasos, pigmento, sombra, herencia y alergia", "Sarkar y otros, 2016", "https://pmc.ncbi.nlm.nih.gov/articles/PMC4756872"),
 ("Grosor de la piel en 28 zonas del cuerpo", "Skin thickness of Korean adults", "https://www.bohrium.com/paper-details/skin-thickness-of-korean-adults/812427631789080577-6650"),
 ("Por qué las venas se ven azules", "Applied Optics, 1996", "https://opg.optica.org/abstract.cfm?URI=ao-35-7-1151"),
 ("10 personas, 31 horas sin dormir y 40 jueces", "Sundelin y otros, 2013", "https://pubmed.ncbi.nlm.nih.gov/23997369/"),
 ("181 personas: una noche sin dormir no cambió las ojeras", "Holding y otros, 2019", "https://pubmed.ncbi.nlm.nih.gov/31006920/"),
 ("Ojeras y alergia en niños", "Chen y otros, 2009", "https://pubmed.ncbi.nlm.nih.gov/19281911/"),
 ("Ojeras en 495 mujeres de Brasil: pesa la familia", "Anais Brasileiros de Dermatologia", "https://www.scielo.br/j/abd/a/rrLcpX7PrGCK56fPZz8dXgH/?lang=en"),
 ("Gel con cafeína contra gel sin cafeína, 34 personas (dato tomado de un resumen)", "Boonme y otros, 2011", "https://us.typology.com/library/what-are-the-benefits-of-caffeine-in-eye-care-products"),
 ("Prueba de estirar el párpado", "PubMed Central", "https://pmc.ncbi.nlm.nih.gov/articles/PMC3969674"),
 ("Siete horas de sueño o más para adultos", "AASM", "https://aasm.org/advocacy/position-statements/adult-sleep-duration-health-advisory/"),
 ("Frío, causas y cuándo consultar", "Mayo Clinic", "https://www.mayoclinic.org/symptoms/dark-circles-under-eyes/basics/when-to-see-doctor/sym-20050624"),
]
mmss = lambda s: f"{int(s // 60)}:{int(s % 60):02d}"
if __name__ == "__main__" or True:
    t, n, pal, cuerpo, caps = 0.0, 0, {A: 0, T: 0}, [], []
    for titulo, esc in CAP:
        caps.append(f"{mmss(t)} {titulo}"); cuerpo.append(f"\n## {mmss(t)} · {titulo}\n")
        for q, nar, tx in esc:
            n += 1; w = len(nar.split()); pal[q] += w
            cuerpo.append(f"**{n}. {q}** ({mmss(t)})  \n{nar}\n" + (f"\n> **En pantalla:** {tx}\n" if tx else "")); t += w / RITMO + PAUSA
    cab = f"# {TITULO}\n\n**Canal:** Ajolulu, video 4 (largo) · **Formato:** horizontal, YouTube · **Duración estimada:** {mmss(t)} · **Palabras:** {sum(pal.values())}  \n**Voces:** Ajolulu narra ({pal[A]} palabras); Tinto interrumpe ({pal[T]} palabras)\n\n## Capítulos\n\n"
    pie = "\n## Fuentes\n\n" + "\n".join(f"- {a}: " + (f"[{b}]({c})" if c else b) for a, b, c in FUENTES) + "\n"
    Path(__file__).with_name("guion.md").write_text(cab + "\n".join(f"- {c}" for c in caps) + "\n" + "\n".join(cuerpo) + pie)
    print(mmss(t), n, "escenas", pal); print("\n".join(caps))
