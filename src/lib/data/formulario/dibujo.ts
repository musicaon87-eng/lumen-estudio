import type { TopicFormulario } from "./tipos";

const TITULOS = { formulas: "Relaciones y reglas", constants: "Valores de referencia", units: "Normas y medidas" };

/** Formulario de Dibujo técnico: relaciones geométricas, valores normalizados y convenciones de cada tema. */
export const FORMULARIO_DIBUJO: Record<string, TopicFormulario> = {
  "dib-lineas": {
    titles: TITULOS,
    formulas: [
      { f: "Continua gruesa → contornos y aristas visibles", name: "La línea principal del plano", vars: "Es la que se ve primero: la forma de la pieza" },
      { f: "Discontinua (trazos cortos) → aristas ocultas", name: "Lo que existe pero no se ve desde esa vista" },
      { f: "Trazo y punto fina → ejes de simetría y centros", name: "Ejes de agujeros, cilindros y piezas simétricas", vars: "Sobresalen 2–4 mm del contorno; al cruzarse se cortan los trazos largos" },
      { f: "Continua fina → cotas, auxiliares de cota, rayados y construcción", name: "Información auxiliar" },
      { f: "e_gruesa = 2 · e_fina", name: "Relación de espesores", vars: "e: espesor de línea (mm) · ej.: 0,5 y 0,25" },
      { f: "n.º de ciclos = L / (trazo + hueco)", name: "Ritmo de una línea discontinua o de trazo y punto", vars: "L: longitud de la línea (mm) · ciclo de trazo y punto = trazo + hueco + punto + hueco" },
      { f: "Prioridad: visible > oculta > eje > cota", name: "Qué línea se dibuja si dos coinciden" },
    ],
    constants: [
      { name: "Serie ISO de espesores (razón √2)", value: "0,13 · 0,18 · 0,25 · 0,35 · 0,5 · 0,7 · 1 · 1,4 · 2 mm" },
      { name: "Grupo habitual en A4/A3", value: "Gruesa 0,5 mm · fina 0,25 mm" },
      { name: "Lápices", value: "Gruesa: HB o B · fina: H o 2H" },
      { name: "Discontinua típica", value: "Trazos de 3–5 mm y huecos de 1–2 mm" },
    ],
    units: [
      { mag: "Norma", unit: "ISO 128", note: "Tipos y espesores de línea" },
      { mag: "Recuadro de la lámina", unit: "20 mm a la izquierda · 10 mm en el resto" },
      { mag: "Medidas", unit: "mm", note: "Todo el plano se trabaja en milímetros" },
    ],
    tips: [
      "Si confundes oculta con visible, el taller fabrica otra pieza: revisa cada arista.",
      "Las cotas nunca van con línea gruesa: se confundirían con el contorno.",
      "Mantén el mismo largo de trazo y de hueco en toda la línea para que se lea limpia.",
    ],
  },

  "dib-hexagono": {
    titles: TITULOS,
    formulas: [
      { f: "lado = R", name: "Hexágono inscrito: el lado es igual al radio", vars: "R: radio de la circunferencia (mm) · se marca con el compás sin cambiar la abertura" },
      { f: "a = (√3 / 2) · l", name: "Apotema", vars: "a: apotema (mm) · l: lado (mm)" },
      { f: "s = 2a = √3 · l  ·  e = 2l", name: "Medida entre caras y entre vértices", vars: "s: entre caras (llave de una tuerca) · e: entre vértices (mm)" },
      { f: "A = (3√3 / 2) · l²", name: "Área", vars: "A: área (mm²) · equivale a 6 triángulos equiláteros de lado l" },
      { f: "Central = 60°  ·  interior = 120°  ·  suma = 720°", name: "Ángulos del hexágono regular" },
      { f: "Circunscrito: l = 2r / √3", name: "Hexágono alrededor de una circunferencia", vars: "r: radio de la circunferencia tangente a los lados = apotema" },
      { f: "Diagonal corta = √3 · l  ·  larga = 2l", name: "Diagonales", vars: "Total de diagonales: 9" },
    ],
    constants: [
      { name: "√3", value: "≈ 1,732" },
      { name: "√3 / 2", value: "≈ 0,866" },
      { name: "3√3 / 2", value: "≈ 2,598" },
      { name: "Entre vértices / entre caras", value: "2 / √3 ≈ 1,155" },
    ],
    units: [
      { mag: "Diámetro", unit: "Ø", note: "Radio = Ø / 2: con Ø 60 el lado es 30" },
      { mag: "Áreas", unit: "mm²", note: "1 cm² = 100 mm²" },
    ],
    tips: [
      "El error típico es usar el diámetro como lado: el lado es el radio.",
      "Uniendo vértices alternos sale un triángulo equilátero de lado √3 · l.",
      "Para un dodecágono, traza las mediatrices de los lados del hexágono hasta la circunferencia.",
    ],
  },

  "dib-proyecciones": {
    titles: TITULOS,
    formulas: [
      { f: "Alzado: ancho × alto", name: "Vista frontal" },
      { f: "Planta: ancho × profundidad", name: "Vista desde arriba" },
      { f: "Perfil: profundidad × alto", name: "Vista lateral" },
      { f: "Alzado ↔ planta: ancho · alzado ↔ perfil: alto · planta ↔ perfil: profundidad", name: "Alineación entre vistas", vars: "La profundidad se traslada de planta a perfil con una línea a 45°" },
      { f: "Europeo (ISO-E): planta debajo · perfil izquierdo a la derecha", name: "Posición de las vistas" },
      { f: "Americano (ISO-A): planta encima · perfil izquierdo a la izquierda", name: "Posición de las vistas en el otro sistema" },
      { f: "V_prisma = a · b · h  ·  V_pirámide = (1/3) · A_base · h", name: "Volúmenes para comprobar la pieza", vars: "a, b, h: medidas (mm) · A_base (mm²)" },
    ],
    constants: [
      { name: "Línea de traslado planta → perfil", value: "45°" },
      { name: "Vistas necesarias", value: "Pieza de revolución: 1–2 · prismática: normalmente 3" },
      { name: "Separación usual entre vistas", value: "15–20 mm" },
    ],
    units: [
      { mag: "Aristas ocultas", unit: "Línea discontinua" },
      { mag: "Ejes y centros", unit: "Trazo y punto fina" },
      { mag: "Medidas", unit: "mm", note: "Volúmenes en mm³" },
    ],
    tips: [
      "Antes de dibujar, decide qué cara será el alzado: la que más información muestre.",
      "Un agujero vertical se ve como círculo en la planta y como dos discontinuas en el alzado.",
      "Comprueba que cada punto de una vista tiene su correspondiente en las otras dos.",
    ],
  },

  "dib-acotacion": {
    titles: TITULOS,
    formulas: [
      { f: "Cota = línea de cota + auxiliares + cifra", name: "Elementos de una cota", vars: "La cifra va encima de la línea, legible desde abajo o desde la derecha" },
      { f: "Cifra de cota = medida REAL", name: "Con cualquier escala se escribe la medida de la pieza" },
      { f: "p = (L − 2m) / (n − 1)", name: "Paso entre n agujeros equidistantes en línea", vars: "L: largo (mm) · m: distancia del borde al primer y último centro (mm)" },
      { f: "c = 2R · sen(180° / n)", name: "Distancia entre agujeros sobre una circunferencia de centros", vars: "R: radio del círculo de centros (mm) · n: número de agujeros" },
      { f: "X = total − Σ parciales", name: "Cota que falta en una cadena" },
      { f: "Chaflán c × 45°: hipotenusa = c · √2", name: "Chaflán a 45°", vars: "c: cateto (mm)" },
      { f: "tan α = altura / base", name: "Ángulo de una cuña o inclinación", vars: "Ranura en V de ancho w y ángulo β: profundidad = (w/2) / tan(β/2)" },
    ],
    constants: [
      { name: "Contorno → primera línea de cota", value: "≈ 10 mm" },
      { name: "Entre líneas de cota paralelas", value: "≈ 7 mm" },
      { name: "Auxiliares", value: "Separadas ≈ 1 mm del contorno; sobresalen ≈ 2 mm de la línea de cota" },
      { name: "Redondeo R en una esquina", value: "Lado recto que queda = lado − R" },
    ],
    units: [
      { mag: "Unidad", unit: "mm sin escribir «mm»", note: "Se escribe 80, no 80 mm" },
      { mag: "Diámetro", unit: "Ø", note: "Ø30" },
      { mag: "Radio", unit: "R", note: "R15" },
      { mag: "Ángulos", unit: "°", note: "Chaflán: 5 × 45°" },
    ],
    tips: [
      "Cada medida se indica una sola vez.",
      "Acota en paralelo (desde un mismo origen) para no acumular errores; en serie se suman las tolerancias.",
      "Los agujeros se ubican desde sus ejes, no desde su borde.",
      "Orden: medidas generales → posiciones → detalles; al final revisa que no falte ni sobre ninguna.",
    ],
  },

  "dib-isometrico": {
    titles: TITULOS,
    formulas: [
      { f: "Ejes a 120° entre sí: uno vertical y dos a 30° de la horizontal", name: "Ejes isométricos", vars: "Desde la horizontal (antihorario): 90°, 30° y 150°" },
      { f: "Simplificado: medida en eje = medida real", name: "Dibujo isométrico (el que se usa en clase)" },
      { f: "Exacto: medida = real × 0,816", name: "Perspectiva isométrica verdadera", vars: "0,816 = cos 35,26° = √(2/3)" },
      { f: "X = (x − y) · cos 30°  ·  Y = z + (x + y) · sen 30°", name: "Punto (x, y, z) en el papel", vars: "x: eje a 30° derecha · y: eje a 30° izquierda · z: vertical (mm)" },
      { f: "Ancho = (a + b) · cos 30°  ·  alto = h + (a + b) · sen 30°", name: "Tamaño total de un prisma a × b × h", vars: "a, b: medidas de la base · h: altura (mm)" },
      { f: "Elipse (simplificado): eje mayor ≈ 1,22 · D · menor ≈ 0,71 · D", name: "Circunferencia de diámetro D en una cara", vars: "Se traza con el método de los cuatro centros dentro del rombo de lado D" },
      { f: "Rombo de una cara de lado l: diagonales 2l · cos 30° y 2l · sen 30°", name: "Cara cuadrada vista en isométrico" },
    ],
    constants: [
      { name: "cos 30°", value: "≈ 0,866" },
      { name: "sen 30°", value: "0,5" },
      { name: "Coeficiente isométrico exacto", value: "≈ 0,816" },
      { name: "Escuadra que se usa", value: "30°–60°" },
    ],
    units: [
      { mag: "Medidas", unit: "mm sobre los ejes", note: "Las líneas no paralelas a los ejes no se miden: se unen sus extremos" },
      { mag: "Aristas ocultas", unit: "No se dibujan" },
    ],
    tips: [
      "Primero dibuja la caja que envuelve la pieza y después recorta muescas y chaflanes.",
      "No confundas: isométrico 30°; caballera 45°.",
      "Las aristas paralelas en la pieza siguen paralelas en el dibujo.",
      "El eje mayor de cada elipse es perpendicular al eje del cilindro.",
    ],
  },

  "dib-cortes": {
    titles: TITULOS,
    formulas: [
      { f: "Material cortado → rayado a 45° · hueco → sin rayar", name: "Qué se raya", vars: "Rayado con línea continua fina, paralela y equidistante" },
      { f: "Plano de corte: trazo y punto con extremos gruesos + flechas + letras (A–A)", name: "Cómo se indica el corte en otra vista" },
      { f: "e = (D − d) / 2", name: "Espesor de pared de un tubo cortado por su eje", vars: "D: diámetro exterior · d: diámetro interior (mm)" },
      { f: "A_rayada = A_total − A_huecos", name: "Área rayada", vars: "Suma de los rectángulos de material (mm²)" },
      { f: "c = 2 · √(R² − h²)", name: "Cuerda: ancho cortado por un plano a distancia h del eje", vars: "R: radio (mm) · h: distancia del plano al eje (mm)" },
      { f: "Plano oblicuo a un cilindro: elipse con semiejes r y r / cos φ", name: "Sección oblicua", vars: "φ: inclinación del plano respecto a la base · a 45°: r · √2" },
    ],
    constants: [
      { name: "Ángulo del rayado", value: "45° (respecto a la horizontal o al eje)" },
      { name: "Separación del rayado", value: "2–4 mm, constante en toda la pieza" },
      { name: "Piezas ensambladas", value: "Rayado a 45° y 135° o con distinto espaciado" },
    ],
    units: [
      { mag: "Sin rayar (corte longitudinal)", unit: "Nervios, ejes macizos, tornillos, pasadores" },
      { mag: "Medio corte", unit: "Mitad exterior + mitad interior", note: "Piezas simétricas de revolución" },
      { mag: "Corte parcial", unit: "Límite con línea fina a mano alzada" },
      { mag: "Sección", unit: "Solo lo que toca el plano", note: "El corte muestra además lo que hay detrás" },
    ],
    tips: [
      "Imagina el plano, retira la parte de delante y dibuja lo que queda con línea visible.",
      "Usa el mismo ángulo y la misma separación de rayado en toda una pieza.",
      "Los agujeros cortados se ven como huecos sin rayar entre dos zonas rayadas.",
    ],
  },

  "dib-escalas": {
    titles: TITULOS,
    formulas: [
      { f: "medida en el plano = medida real × E", name: "Escala", vars: "E = dibujo : realidad · 1:5 → E = 1/5 · 2:1 → E = 2" },
      { f: "medida real = medida en el plano / E", name: "Despeje para leer un plano" },
      { f: "E = medida en el plano / medida real", name: "Hallar la escala usada" },
      { f: "área real = área en el plano / E²", name: "Las áreas cambian con el cuadrado", vars: "1:50 → factor de área 2500" },
      { f: "A(n+1) = A(n) doblada por la mitad", name: "Formatos de la serie A", vars: "Lados en proporción 1 : √2" },
      { f: "Apaisado: útil = (largo − 30) × (corto − 20)", name: "Área útil dentro del recuadro", vars: "Recuadro a 20 mm del borde izquierdo y a 10 mm del resto (mm)" },
    ],
    constants: [
      { name: "Reducción normalizada", value: "1:2 · 1:5 · 1:10 · 1:20 · 1:50 · 1:100…" },
      { name: "Ampliación normalizada", value: "2:1 · 5:1 · 10:1" },
      { name: "A4 · A3 · A2 · A1 · A0", value: "210 × 297 · 297 × 420 · 420 × 594 · 594 × 841 · 841 × 1189 mm" },
      { name: "Área útil A4 apaisado · A3 apaisado", value: "267 × 190 · 390 × 277 mm" },
      { name: "√2 (factor A4 → A3)", value: "≈ 1,414 (141 %)" },
    ],
    units: [
      { mag: "Cotas", unit: "Medida real en mm", note: "Aunque el dibujo esté a otra escala" },
      { mag: "Escala", unit: "En el cajetín", note: "Se escribe una sola vez" },
      { mag: "Cajetín", unit: "Esquina inferior derecha" },
      { mag: "Conversiones", unit: "1 m = 1000 mm · 1 km = 10⁶ mm" },
    ],
    tips: [
      "En reducción el dibujo es más pequeño: divides; en ampliación es más grande: multiplicas.",
      "Elige la escala normalizada MÁS GRANDE que quepa, dejando espacio para cotas.",
      "Pasa todo a mm antes de aplicar la escala.",
    ],
  },

  "dib-construcciones": {
    titles: TITULOS,
    formulas: [
      { f: "PA = PB", name: "Mediatriz: cada punto está a igual distancia de A y B", vars: "Abertura del compás > AB / 2" },
      { f: "parte = L / n", name: "División en n partes iguales (Tales)", vars: "L: longitud del segmento (mm) · n: partes · en la auxiliar se marcan n tramos iguales cualesquiera" },
      { f: "L · a / (a + b)  y  L · b / (a + b)", name: "Dividir en partes proporcionales a a y b", vars: "L: segmento (mm)" },
      { f: "x = √(a · b)", name: "Media proporcional (teorema de la altura)", vars: "Cuadrado de igual área que un rectángulo a × b" },
      { f: "h = (√3 / 2) · l", name: "Altura del triángulo equilátero", vars: "Radio inscrito = (√3 / 6) · l" },
      { f: "r = Área / s  ·  Área = √(s(s − a)(s − b)(s − c))", name: "Radio inscrito con Herón", vars: "s = (a + b + c) / 2 (semiperímetro)" },
      { f: "G = ((x₁ + x₂ + x₃) / 3, (y₁ + y₂ + y₃) / 3)", name: "Baricentro" },
      { f: "Mayor = L / φ ≈ 0,618 · L", name: "Sección áurea (media y extrema razón)" },
    ],
    constants: [
      { name: "φ (proporción áurea)", value: "≈ 1,618" },
      { name: "√2 · √3 · √5", value: "≈ 1,414 · 1,732 · 2,236" },
      { name: "Ángulos con compás", value: "60° (equilátero) → 30° → 15°; 90° → 45°" },
      { name: "Triángulo rectángulo", value: "Circunradio = hipotenusa / 2" },
    ],
    units: [
      { mag: "Instrumentos", unit: "Regla sin graduar y compás", note: "El resultado es exacto sin medir" },
      { mag: "Puntos notables", unit: "Circuncentro: mediatrices · incentro: bisectrices · baricentro: medianas · ortocentro: alturas" },
    ],
    tips: [
      "Con el compás abierto justo a la mitad los arcos solo se tocan: ábrelo más.",
      "Tales sirve aunque la división no sea exacta: no necesitas medir 18,57 mm.",
      "Deja visibles los arcos de construcción con línea fina.",
    ],
  },

  "dib-tangencias": {
    titles: TITULOS,
    formulas: [
      { f: "Tangente ⟂ radio en T", name: "Recta tangente", vars: "Forman 90° en el punto de tangencia T" },
      { f: "d = R₁ + R₂", name: "Circunferencias tangentes exteriores", vars: "d: distancia entre centros (mm)" },
      { f: "d = |R₁ − R₂|", name: "Circunferencias tangentes interiores" },
      { f: "PT = √(d² − R²)", name: "Tangente desde un punto exterior", vars: "d: distancia del punto P al centro · R: radio" },
      { f: "Exterior: √(d² − (R₁ − R₂)²)  ·  interior: √(d² − (R₁ + R₂)²)", name: "Tangentes comunes a dos circunferencias", vars: "d: distancia entre centros (mm)" },
      { f: "VT = R / tan(α / 2)  ·  VO = R / sen(α / 2)", name: "Enlace de radio R entre dos rectas que forman α", vars: "V: vértice · T: punto de tangencia · O: centro del arco" },
      { f: "Centro del enlace: a R + R₁ de O₁ (por fuera) o a R − R₁ (por dentro)", name: "Enlace de arco con circunferencias" },
      { f: "L_arco = R · θ (θ en rad)  ·  θ = 180° − α", name: "Longitud del arco de enlace entre dos rectas" },
    ],
    constants: [
      { name: "Grados a radianes", value: "θ (rad) = θ (°) · π / 180" },
      { name: "π", value: "≈ 3,1416" },
      { name: "Desde un punto exterior", value: "Se pueden trazar 2 tangentes" },
    ],
    units: [
      { mag: "Radios", unit: "R", note: "R25" },
      { mag: "Ángulos", unit: "° (rad en las fórmulas de arco)" },
      { mag: "Correa abierta", unit: "L = 2√(d² − (R − r)²) + π(R + r) + 2(R − r) · asen((R − r)/d)" },
    ],
    tips: [
      "Orden: centro → puntos de tangencia → arco → repasar las rectas hasta T.",
      "El punto de tangencia de dos circunferencias está sobre la recta que une sus centros.",
      "En enlaces exteriores se suman radios; en interiores se restan.",
    ],
  },

  "dib-poligonos": {
    titles: TITULOS,
    formulas: [
      { f: "ángulo central = 360° / n", name: "Ángulo central", vars: "n: número de lados" },
      { f: "ángulo interior = 180° · (n − 2) / n", name: "Ángulo interior", vars: "Suma de ángulos interiores = 180° · (n − 2)" },
      { f: "l = 2R · sen(180° / n)", name: "Lado del polígono inscrito", vars: "R: radio de la circunferencia (mm)" },
      { f: "a = R · cos(180° / n)", name: "Apotema" },
      { f: "A = perímetro · a / 2", name: "Área de un polígono regular" },
      { f: "diagonales = n · (n − 3) / 2", name: "Número de diagonales" },
      { f: "Octógono en cuadrado de lado a: l = a · (√2 − 1)", name: "Octógono a partir de un cuadrado", vars: "Cateto recortado en cada esquina = a · (2 − √2) / 2" },
      { f: "Pentágono: diagonal = l · φ", name: "Relación áurea del pentágono" },
    ],
    constants: [
      { name: "Pentágono", value: "central 72° · interior 108° · l ≈ 1,176 · R" },
      { name: "Octógono", value: "central 45° · interior 135° · l ≈ 0,765 · R" },
      { name: "Triángulo · cuadrado inscritos", value: "l = R · √3 · l = R · √2" },
      { name: "Decágono", value: "l = R / φ ≈ 0,618 · R" },
      { name: "φ · √2 − 1", value: "≈ 1,618 · ≈ 0,414" },
    ],
    units: [
      { mag: "Ángulos", unit: "°", note: "Usa la calculadora en modo grados (DEG)" },
      { mag: "Diámetro", unit: "Ø", note: "R = Ø / 2" },
      { mag: "Áreas", unit: "mm²" },
    ],
    tips: [
      "No confundas el ángulo central (360°/n) con el interior: en el octógono son 45° y 135°.",
      "Un polígono regular tiene n ejes de simetría.",
      "Con el ángulo interior puedes hallar n: n = 360° / (180° − interior).",
    ],
  },

  "dib-caballera": {
    titles: TITULOS,
    formulas: [
      { f: "Cara frontal en verdadera magnitud", name: "Medidas y ángulos reales en el frente", vars: "Las circunferencias del frente siguen siendo circunferencias" },
      { f: "profundidad dibujada = profundidad real × k", name: "Coeficiente de reducción", vars: "k: coeficiente (0,5 habitual)" },
      { f: "Δx = p · k · cos α  ·  Δy = p · k · sen α", name: "Desplazamiento en el papel", vars: "p: profundidad real (mm) · α: ángulo de fuga · a 45°: Δx = Δy" },
      { f: "X = x + p · k · cos α  ·  Y = y + p · k · sen α", name: "Coordenadas de un punto (x, y, p)", vars: "Origen en el vértice frontal inferior izquierdo" },
      { f: "Ancho = a + p · k · cos α  ·  alto = h + p · k · sen α", name: "Tamaño total del dibujo de un prisma a × h × p" },
    ],
    constants: [
      { name: "Ángulos de fuga", value: "45° (habitual) · 30° · 60°" },
      { name: "Coeficientes", value: "0,5 (habitual) · 2/3 · 3/4" },
      { name: "cos 45° = sen 45°", value: "≈ 0,7071" },
      { name: "cos 30° · sen 30°", value: "≈ 0,866 · 0,5" },
    ],
    units: [
      { mag: "Cotas", unit: "Medida real", note: "Se escribe 60 aunque en el papel midas 30" },
      { mag: "Aristas ocultas", unit: "No se dibujan" },
      { mag: "Círculos en caras superior o lateral", unit: "Elipses (u óvalos)" },
    ],
    tips: [
      "Pon en el frente la cara con más detalles (círculos, curvas) o la más larga.",
      "El largo sobre la línea a 45° no es el desplazamiento horizontal: multiplícalo por cos 45°.",
      "Todas las fugas son paralelas: usa una sola escuadra para todas.",
    ],
  },
};
