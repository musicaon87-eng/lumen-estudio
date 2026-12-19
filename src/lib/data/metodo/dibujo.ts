import type { TopicMethod } from "./tipos";

export const METODO_DIBUJO: Record<string, TopicMethod> = {
  "dib-lineas": {
    terms: [
      { term: "Línea continua gruesa", def: "Representa aristas y contornos visibles de la pieza. Es la línea principal del plano y la que primero se lee." },
      { term: "Línea discontinua", def: "Trazos cortos y separados que representan aristas ocultas: existen en la pieza, pero no se ven desde esa vista." },
      { term: "Línea de trazo y punto fina", def: "Se usa para ejes de simetría, centros de circunferencias y trayectorias. Debe sobresalir un poco del contorno." },
      { term: "Línea continua fina", def: "Se usa para líneas de cota, líneas auxiliares de cota, rayados de cortes y líneas de construcción." },
      { term: "Grosor de línea", def: "La norma usa al menos dos grosores en proporción 2:1, por ejemplo 0,5 mm para las gruesas y 0,25 mm para las finas." },
    ],
    keys: ["visible", "oculta", "eje", "cota", "discontinua", "aristas"],
    questions: [
      "¿Por qué la línea continua gruesa es la más importante del plano?",
      "Si una arista existe pero no la veo, ¿por qué no la borro en lugar de dibujarla discontinua?",
      "¿Cómo sé dónde poner un eje de trazo y punto en una pieza?",
      "¿Por qué las cotas y los rayados van con línea fina y no gruesa?",
    ],
    challenge: "Una pieza tiene un agujero pasante que no se ve desde el alzado. ¿Con qué tipo de línea dibujas el contorno del agujero en esa vista y con cuál su eje?",
    challengeAnswer: "El contorno del agujero con línea discontinua (arista oculta) y su eje con línea fina de trazo y punto.",
    move: "Toma una caja o un libro y míralo de frente. Señala con el dedo las aristas que ves (línea continua gruesa) y luego toca por detrás las que existen pero no ves (serían discontinuas). Por último, pasa el dedo por el centro imaginario de la caja: ese sería el eje.",
    draw: "En una hoja, dibuja un rectángulo de 60 × 40 mm con línea gruesa y un agujero oculto en su centro: dos líneas discontinuas paralelas separadas 10 mm. Añade el eje del agujero con trazo y punto fino, sobresaliendo 3 mm del contorno, y una cota del ancho con línea fina.",
  },

  "dib-hexagono": {
    terms: [
      { term: "Hexágono regular", def: "Polígono de seis lados iguales y seis ángulos interiores iguales de 120°." },
      { term: "Polígono inscrito", def: "Polígono cuyos vértices están todos sobre una circunferencia, que lo rodea por completo." },
      { term: "Radio", def: "Distancia del centro a cualquier punto de la circunferencia. En el hexágono inscrito coincide con la longitud del lado." },
      { term: "Ángulo central", def: "Ángulo con vértice en el centro formado por dos vértices consecutivos. En el hexágono vale 360° / 6 = 60°." },
      { term: "Triángulo equilátero", def: "Triángulo de tres lados iguales y ángulos de 60°. El hexágono regular se descompone en seis de ellos." },
    ],
    keys: ["compás", "lado", "radio", "inscrito", "circunferencia", "vértices"],
    questions: [
      "¿Qué significa que el hexágono esté inscrito en la circunferencia?",
      "¿Por qué el lado del hexágono mide exactamente lo mismo que el radio?",
      "¿De dónde sale la fórmula del área con √3?",
      "¿Qué pasa si muevo la abertura del compás mientras construyo?",
    ],
    challenge: "Construyes un hexágono regular inscrito en una circunferencia de radio 30 mm. ¿Cuánto mide su perímetro y, aproximadamente, su área?",
    challengeAnswer: "Perímetro = 6 · 30 = 180 mm. Área = (3√3/2) · 30² ≈ 2,598 · 900 ≈ 2338 mm².",
    move: "Busca seis monedas iguales y colócalas alrededor de una séptima igual, todas tocándose. Verás que encajan exactamente: los centros de las seis forman un hexágono regular cuyo lado es igual a la distancia al centro, igual que el radio.",
    draw: "Con el compás traza una circunferencia de radio 40 mm. Sin cambiar la abertura, apoya el compás en un punto de la circunferencia y marca arcos sucesivos alrededor: obtendrás seis puntos. Únelos con regla y comprueba con la regla que cada lado mide 40 mm.",
  },

  "dib-proyecciones": {
    terms: [
      { term: "Alzado", def: "Vista frontal de la pieza. Es la vista principal y se elige la que mejor muestra su forma." },
      { term: "Planta", def: "Vista desde arriba. En el sistema europeo se dibuja debajo del alzado y comparte con él el ancho." },
      { term: "Perfil izquierdo", def: "Vista desde la izquierda de la pieza. En el sistema europeo se coloca a la derecha del alzado." },
      { term: "Proyección ortogonal", def: "Representación obtenida con rayos perpendiculares al plano de proyección; conserva las medidas paralelas a ese plano." },
      { term: "Sistema europeo (ISO-E)", def: "Método de primer diedro: el objeto queda entre el observador y el plano. Planta abajo, perfil izquierdo a la derecha." },
      { term: "Línea a 45°", def: "Recta auxiliar que permite trasladar la profundidad de la planta al perfil sin volver a medir." },
    ],
    keys: ["alzado", "planta", "perfil", "vistas", "europeo", "vidrio"],
    questions: [
      "¿Por qué se usa la idea de una caja de vidrio para explicar las vistas?",
      "¿Por qué en el sistema europeo la planta va debajo y no arriba del alzado?",
      "¿Qué medida comparten el alzado y la planta, y cuál el alzado y el perfil?",
      "¿Para qué sirve la línea a 45° entre la planta y el perfil?",
    ],
    challenge: "Una pieza en forma de bloque mide 40 mm de ancho, 30 mm de alto y 20 mm de profundidad. ¿Qué dos medidas ves en la planta y cuáles en el perfil?",
    challengeAnswer: "Planta: ancho × profundidad (40 × 20). Perfil: profundidad × alto (20 × 30).",
    move: "Toma una taza o una caja pequeña y ponla sobre la mesa. Mírala con un ojo cerrado exactamente de frente (alzado), luego agáchate o súbete para verla justo desde arriba (planta) y después desde su izquierda (perfil). Nota qué medidas se repiten entre una vista y otra.",
    draw: "Dibuja las tres vistas en sistema europeo de un bloque en L (por ejemplo 50 × 30 × 20 mm con un escalón de 25 × 15 mm). Coloca la planta debajo del alzado, el perfil izquierdo a su derecha, y traslada la profundidad con una línea a 45°.",
  },

  "dib-acotacion": {
    terms: [
      { term: "Línea auxiliar de cota", def: "Línea fina que sale de la pieza, perpendicular a lo que se mide, y sobrepasa la línea de cota unos 2 mm." },
      { term: "Línea de cota", def: "Línea fina paralela a la dimensión medida, con flechas (o trazos oblicuos) en sus extremos tocando las auxiliares." },
      { term: "Cifra de cota", def: "Número que indica la medida real en milímetros. Se escribe encima de la línea de cota y legible desde abajo o la derecha." },
      { term: "Símbolo Ø", def: "Precede a la cifra para indicar un diámetro, por ejemplo Ø20 para un agujero de 20 mm." },
      { term: "Símbolo R", def: "Precede a la cifra para indicar un radio, por ejemplo R5 para un redondeo de 5 mm de radio." },
    ],
    keys: ["cota", "auxiliares", "flechas", "cifra", "milímetros", "medidas"],
    questions: [
      "¿Cuáles son las partes de una cota y para qué sirve cada una?",
      "¿Por qué no se escribe «mm» al lado de las cifras?",
      "¿Qué pasa si repito la misma medida en dos vistas distintas?",
      "¿Por qué los agujeros se acotan desde sus ejes y no desde sus bordes?",
    ],
    why: {
      origin: "La acotación normalizada (ISO 129) nació en la industria para que cualquier taller pudiera fabricar una pieza leyendo solo el plano, sin hablar con quien lo dibujó.",
      why: "Funciona porque cada medida aparece una sola vez, en milímetros y con símbolos únicos (Ø, R), así nadie interpreta dos valores distintos para la misma dimensión.",
      useFor: "Sirve para fabricar, controlar calidad y presupuestar piezas: el operario mide y mecaniza directamente a partir de las cotas.",
    },
    challenge: "Tienes que acotar un agujero de 12 mm de diámetro y una esquina redondeada de 5 mm de radio. ¿Qué escribes en cada cota y desde dónde se sitúa el agujero?",
    challengeAnswer: "Ø12 para el agujero y R5 para el redondeo. La posición del agujero se acota desde su eje (centro).",
    move: "Toma un objeto rectangular (un celular o un libro) y mide con la regla su ancho y su alto. Dilo en voz alta solo en milímetros, sin decir «mm», y señala con los dedos dónde irían las dos líneas auxiliares y la línea de cota de cada medida.",
    draw: "Dibuja una placa de 80 × 50 mm con un agujero de Ø10 cuyo centro está a 20 mm del borde izquierdo y a 25 mm del inferior. Acótala completa: ancho, alto, diámetro del agujero y su posición desde el eje, sin repetir ninguna medida.",
  },

  "dib-isometrico": {
    terms: [
      { term: "Perspectiva isométrica", def: "Representación en 3D donde los tres ejes forman 120° entre sí y se reducen por igual." },
      { term: "Ejes isométricos", def: "Un eje vertical (alto) y dos a 30° de la horizontal (ancho y profundidad)." },
      { term: "Dibujo isométrico simplificado", def: "Se dibujan las medidas reales sobre los ejes, sin aplicar el coeficiente de reducción de 0,816." },
      { term: "Líneas isométricas", def: "Líneas paralelas a alguno de los tres ejes. Solo sobre ellas se pueden llevar medidas reales." },
      { term: "Elipse isométrica", def: "Forma que adopta una circunferencia en una cara isométrica; se suele trazar como óvalo de cuatro centros." },
    ],
    keys: ["ejes", "vertical", "horizontal", "profundidad", "escala", "simplificado"],
    questions: [
      "¿Por qué los ejes tienen que formar 120° entre sí?",
      "¿Qué significa dibujar a escala real en el isométrico simplificado?",
      "Si una arista no es paralela a ningún eje, ¿cómo la mido?",
      "¿Por qué en isométrico no se dibujan las aristas ocultas?",
    ],
    challenge: "En un dibujo isométrico simplificado, ¿qué ángulo forman con la horizontal los ejes de ancho y profundidad, y cuánto mide en el papel una arista real de 50 mm paralela a un eje?",
    challengeAnswer: "Forman 30° con la horizontal, y la arista se dibuja de 50 mm (medida real, sin reducción).",
    move: "Pon una caja sobre la mesa y gírala hasta tener una esquina vertical justo delante de ti. Mírala un poco desde arriba, de modo que veas tres caras a la vez (la de arriba y dos laterales): desde la esquina más cercana, las dos aristas de la base suben inclinadas hacia los lados, como los ejes a 30°.",
    draw: "Con escuadra y cartabón (el de 30°), dibuja en isométrico un cubo de 40 mm y luego recórtale una esquina de 20 × 20 × 20 mm. Lleva todas las medidas sobre los ejes y no dibujes aristas ocultas.",
  },

  "dib-cortes": {
    terms: [
      { term: "Corte", def: "Representación en la que un plano imaginario atraviesa la pieza, se retira la parte delantera y se dibuja lo que queda detrás." },
      { term: "Sección", def: "Dibujo solo de la superficie que toca el plano de corte, sin lo que hay detrás de él." },
      { term: "Plano de corte", def: "Plano imaginario que corta la pieza; se indica con trazo y punto fino, extremos gruesos, flechas y letras (A–A)." },
      { term: "Rayado", def: "Líneas finas a 45°, paralelas y equidistantes que marcan las superficies macizas cortadas." },
      { term: "Hueco", def: "Zona vacía de la pieza, como un agujero o una ranura. Al cortarla no se raya porque allí no hay material." },
    ],
    keys: ["interior", "plano", "corte", "rayan", "huecos", "equidistantes"],
    questions: [
      "¿Por qué es mejor hacer un corte que llenar la vista de líneas discontinuas?",
      "¿Qué se raya y qué se deja en blanco al cortar una pieza?",
      "¿Cómo se indica en otra vista por dónde pasa el plano de corte?",
      "¿Cuál es la diferencia entre un corte y una sección?",
    ],
    challenge: "Cortas por la mitad un tubo de pared gruesa con el plano A–A. En el dibujo del corte, ¿qué zonas rayas, con qué inclinación, y qué pasa con el hueco central?",
    challengeAnswer: "Se rayan solo las dos paredes macizas, con líneas finas a 45° paralelas y equidistantes; el hueco central no se raya.",
    move: "Corta por la mitad una fruta o un pan (con cuidado y ayuda si hace falta) o imagina cortar una goma de borrar. Observa la cara cortada: lo macizo es lo que rayarías y los huecos quedarían en blanco. Señala con el dedo la dirección en la que mirarías (las flechas del plano A–A).",
    draw: "Dibuja el alzado de una arandela (diámetro exterior 40 mm, agujero de Ø16, espesor 6 mm) en corte A–A. Raya con línea fina a 45° solo el material, deja el agujero sin rayar e indica el plano de corte en la planta con trazo y punto, flechas y letras.",
  },

  "dib-escalas": {
    terms: [
      { term: "Escala", def: "Relación entre la medida en el dibujo y la medida real: escala = dibujo / realidad." },
      { term: "Escala de reducción", def: "El dibujo es más pequeño que la pieza, por ejemplo 1:2 o 1:5. Se usa en piezas grandes." },
      { term: "Escala de ampliación", def: "El dibujo es más grande que la pieza, por ejemplo 2:1 o 5:1. Se usa en piezas pequeñas." },
      { term: "Formatos serie A", def: "Hojas con lados en proporción 1 : √2. El A4 mide 210 × 297 mm y el A3, 297 × 420 mm." },
      { term: "Cajetín", def: "Bloque de títulos en la esquina inferior derecha de la lámina con título, nombre, fecha y escala." },
      { term: "Recuadro", def: "Marco de la lámina a 20 mm del borde izquierdo (para archivar) y a 10 mm de los demás bordes." },
    ],
    keys: ["escala", "formatos", "proporción", "reducción", "ampliación", "medidas"],
    questions: [
      "¿Por qué al doblar una hoja A3 por la mitad obtengo un A4 con la misma forma?",
      "¿Cómo sé si una escala es de reducción o de ampliación?",
      "¿Por qué el recuadro deja más margen en el borde izquierdo?",
      "Si dibujo a 1:2, ¿las cotas llevan la medida del papel o la real?",
    ],
    challenge: "Una pieza de 300 mm se dibuja a escala 1:5. ¿Cuánto mide en el papel? Y si otra pieza mide 25 mm en un dibujo a escala 2:1, ¿cuánto mide en realidad?",
    challengeAnswer: "300 / 5 = 60 mm en el papel. 25 / 2 = 12,5 mm de medida real.",
    move: "Toma una hoja A4 y dóblala por la mitad: tendrás un A5 con la misma forma. Mide con la regla el lado largo y el corto de cada una y divide: en ambas obtendrás cerca de 1,41, que es √2.",
    draw: "Mide tu escritorio o una puerta y dibuja su contorno en una hoja A4 a una escala normalizada que quepa (por ejemplo 1:10 o 1:20). Traza el recuadro (20 mm a la izquierda, 10 mm en los demás bordes), escribe las cotas con la medida real y anota la escala en un cajetín.",
  },

  "dib-construcciones": {
    terms: [
      { term: "Mediatriz", def: "Recta perpendicular a un segmento que pasa por su punto medio. Todos sus puntos equidistan de los extremos." },
      { term: "Bisectriz", def: "Recta que divide un ángulo en dos ángulos iguales. Sus puntos equidistan de los dos lados del ángulo." },
      { term: "Perpendicular", def: "Recta que forma 90° con otra. Se construye con compás como mediatriz de dos puntos simétricos." },
      { term: "Teorema de Tales", def: "Rectas paralelas que cortan dos rectas secantes determinan segmentos proporcionales en ambas." },
      { term: "Semirrecta auxiliar", def: "Recta trazada desde un extremo del segmento, con cualquier ángulo, donde se marcan las n partes iguales." },
    ],
    keys: ["mediatriz", "bisectriz", "perpendiculares", "segmento", "compás", "arcos"],
    questions: [
      "¿Por qué los arcos de la mediatriz deben tener radio mayor que la mitad del segmento?",
      "¿Cómo puedo estar seguro de que la bisectriz divide el ángulo en dos partes iguales?",
      "¿Por qué la perpendicular por un punto es en realidad una mediatriz?",
      "¿Por qué las paralelas del teorema de Tales dividen el segmento en partes iguales?",
    ],
    challenge: "Quieres trazar la mediatriz de un segmento de 70 mm. ¿Qué radio deben superar los arcos? Y si divides ese segmento en 5 partes iguales con Tales, ¿cuánto mide cada parte?",
    challengeAnswer: "Los arcos deben tener radio mayor que 35 mm. Cada parte mide 70 / 5 = 14 mm.",
    move: "Toma una tira de papel, marca sus extremos y dóblala de modo que un extremo caiga justo sobre el otro. El pliegue es la mediatriz. Luego dobla una esquina de una hoja llevando un lado sobre el otro: ese pliegue es la bisectriz del ángulo recto.",
    draw: "Con regla y compás, traza un segmento de 80 mm y su mediatriz; dibuja un ángulo de 70° y su bisectriz; por último, divide otro segmento de 65 mm en 5 partes iguales con el teorema de Tales. Deja visibles los arcos de construcción con línea fina.",
  },

  "dib-tangencias": {
    terms: [
      { term: "Tangente", def: "Recta que toca a una circunferencia en un solo punto T y es perpendicular al radio en ese punto." },
      { term: "Punto de tangencia", def: "Punto donde se tocan dos elementos tangentes. Entre circunferencias está sobre la recta que une los centros." },
      { term: "Tangencia exterior", def: "Dos circunferencias se tocan por fuera: la distancia entre centros es R₁ + R₂." },
      { term: "Tangencia interior", def: "Una circunferencia toca a otra por dentro: la distancia entre centros es |R₁ − R₂|." },
      { term: "Enlace", def: "Unión suave de rectas o curvas con un arco tangente a ambas, sin escalones ni ángulos." },
    ],
    keys: ["tangente", "radio", "perpendicular", "centros", "exteriores", "redondeos"],
    questions: [
      "¿Por qué la tangente es siempre perpendicular al radio en el punto T?",
      "¿Cómo sé si dos circunferencias son tangentes exteriores o interiores?",
      "¿Por qué el centro del arco de enlace está a distancia R de las dos rectas?",
      "¿Por qué hay que hallar los puntos de tangencia antes de trazar el arco?",
    ],
    challenge: "Dos circunferencias tienen radios de 20 mm y 12 mm. ¿A qué distancia deben estar sus centros para ser tangentes exteriores? ¿Y para ser tangentes interiores?",
    challengeAnswer: "Exteriores: 20 + 12 = 32 mm. Interiores: 20 − 12 = 8 mm.",
    move: "Haz rodar una moneda alrededor de otra igual sin que se separen. Fíjate en que el punto de contacto siempre está en la línea que une los dos centros. Luego apoya una regla sobre la moneda: solo la toca en un punto, y el radio hacia ese punto forma 90° con la regla.",
    draw: "Dibuja dos rectas que formen 90° y enlázalas con un arco de R15. Traza dos paralelas a 15 mm para hallar el centro, baja perpendiculares para marcar T₁ y T₂, traza el arco entre ellos y repasa las rectas solo hasta esos puntos.",
  },

  "dib-poligonos": {
    terms: [
      { term: "Polígono regular", def: "Polígono con todos sus lados iguales y todos sus ángulos interiores iguales." },
      { term: "Ángulo central", def: "Ángulo en el centro entre dos vértices consecutivos: 360° / n." },
      { term: "Ángulo interior", def: "Ángulo entre dos lados consecutivos del polígono: (n − 2) · 180° / n." },
      { term: "Lado del polígono inscrito", def: "En una circunferencia de radio R mide 2R · sen(180° / n)." },
      { term: "Pentágono", def: "Polígono de cinco lados. Regular, tiene ángulo central de 72° e interior de 108°." },
      { term: "Octógono", def: "Polígono de ocho lados. Regular, tiene ángulo central de 45° e interior de 135°." },
    ],
    keys: ["pentágono", "octógono", "inscrito", "regular", "central", "interior"],
    questions: [
      "¿Por qué los vértices de un polígono regular inscrito dividen la circunferencia en arcos iguales?",
      "¿De dónde salen las fórmulas del ángulo central y del ángulo interior?",
      "¿Por qué la construcción del pentágono con el punto M y el punto N da el lado exacto?",
      "¿Por qué el octógono sale de un cuadrado con arcos de radio igual a la mitad de la diagonal?",
    ],
    challenge: "Para un pentágono regular, calcula el ángulo central y el ángulo interior. ¿Cuánto vale su lado si está inscrito en una circunferencia de R = 50 mm?",
    challengeAnswer: "Ángulo central = 360° / 5 = 72°. Ángulo interior = 3 · 180° / 5 = 108°. Lado = 2 · 50 · sen 36° ≈ 58,8 mm.",
    move: "Busca una tapa redonda o un plato y marca con lápiz en su borde cinco puntos «a ojo» igual de separados. Luego mide con una tira de papel la distancia entre puntos vecinos: si no son iguales, el pentágono no es regular. Corrige hasta que coincidan.",
    draw: "Con compás, traza una circunferencia de R40 y construye el pentágono inscrito exacto (mediatriz del radio OA → M, arco de centro M y radio MC → N, lado CN). Al lado, dibuja un cuadrado de 60 mm y obtén el octógono con arcos desde cada esquina.",
  },

  "dib-caballera": {
    terms: [
      { term: "Perspectiva caballera", def: "Perspectiva oblicua: la cara frontal en verdadera magnitud y la profundidad en un eje oblicuo, reducida." },
      { term: "Verdadera magnitud", def: "Medidas y ángulos reales, sin deformación. En la caballera la tiene la cara paralela al plano del dibujo." },
      { term: "Eje oblicuo", def: "Eje de profundidad, trazado normalmente a 45° (también 30° o 60°) con la horizontal." },
      { term: "Coeficiente de reducción", def: "Factor que acorta las medidas de profundidad, habitualmente 0,5; también 2/3 o 3/4." },
      { term: "Cota real", def: "La cota siempre indica la medida real de la pieza, aunque en el dibujo la profundidad mida menos." },
    ],
    keys: ["frente", "magnitud", "profundidad", "oblicuas", "circunferencias", "paralelas"],
    questions: [
      "¿Por qué conviene poner de frente la cara que tiene circunferencias?",
      "¿Por qué todas las aristas de profundidad van paralelas y con el mismo ángulo?",
      "¿Qué pasaría si no reduzco la profundidad?",
      "Si en el dibujo mide 30 mm, ¿por qué la cota dice 60?",
    ],
    challenge: "Dibujas en caballera un cubo de 40 mm de arista con coeficiente de reducción 0,5 y eje a 45°. ¿Cuánto miden en el papel las aristas del frente y las de profundidad? ¿Qué cota pones en la profundidad?",
    challengeAnswer: "Frente: 40 × 40 mm en verdadera magnitud. Profundidad: 40 · 0,5 = 20 mm en el papel. La cota de profundidad dice 40.",
    move: "Pon una caja de frente a ti, a la altura de los ojos, y luego muévete un poco hacia un lado y hacia arriba. Fíjate en que la cara frontal casi no cambia, mientras que las aristas de profundidad aparecen inclinadas y se ven más cortas: es la idea de la caballera.",
    draw: "Dibuja en caballera (45°, coeficiente 0,5) un bloque de 60 × 40 mm de frente y 60 mm de profundidad, con un agujero circular de Ø20 en la cara frontal. Traza el agujero como circunferencia real y acota la profundidad con su medida real (60).",
  },
};
