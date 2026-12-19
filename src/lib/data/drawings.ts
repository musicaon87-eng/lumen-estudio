import type { DrawingId } from "@/lib/types";
import type { TrayKind } from "@/lib/mesa/instruments";

export type LineStyle = "visible" | "hidden" | "axis" | "construction" | "dim" | "accent";

export type DrawEl =
  | { kind: "path"; d: string; style: LineStyle; arrows?: boolean }
  | { kind: "text"; x: number; y: number; text: string; size?: number; anchor?: "start" | "middle" | "end"; color?: "accent" | "dim" | "lavender" };

export interface DrawStep {
  title: string;
  explanation: string;
  /** Medida exacta que se usa en este paso (texto corto: «r = 50 mm»). */
  measure?: string;
  /** Por qué esa medida (o por qué ese trazo). */
  why?: string;
  tool?: string;
  /** Instrumentos que se entregan en este paso (si falta, se deducen de `tool`). */
  tools?: TrayKind[];
  /** Puntos notables (unidades del dibujo) donde se engancha la aguja del compás. */
  points?: { x: number; y: number; label?: string }[];
  elements: DrawEl[];
}

export interface Drawing {
  /** DrawingId para los dibujos base; cualquier texto para retos y dibujos extra. */
  id: string;
  title: string;
  viewBox: string;
  steps: DrawStep[];
  /** Unidades del dibujo por milímetro real (para que la regla y el compás midan de verdad). Por defecto 2. */
  unitsPerMm?: number;
  /** "basico" | "reto" */
  level?: "basico" | "reto";
  /** Enunciado del ejercicio: qué se dibuja, con qué medidas y por qué. */
  brief?: string;
}

// helpers -------------------------------------------------------------------
const L = (x1: number, y1: number, x2: number, y2: number, style: LineStyle, arrows = false): DrawEl => ({
  kind: "path",
  d: `M ${x1} ${y1} L ${x2} ${y2}`,
  style,
  arrows,
});
const C = (cx: number, cy: number, r: number, style: LineStyle): DrawEl => ({
  kind: "path",
  d: `M ${cx - r} ${cy} A ${r} ${r} 0 1 1 ${cx + r} ${cy} A ${r} ${r} 0 1 1 ${cx - r} ${cy}`,
  style,
});
const P = (d: string, style: LineStyle): DrawEl => ({ kind: "path", d, style });
const T = (x: number, y: number, text: string, opts: Partial<Extract<DrawEl, { kind: "text" }>> = {}): DrawEl => ({
  kind: "text",
  x,
  y,
  text,
  ...opts,
});

const h = 86.6; // 100·sin60°

export const DRAWINGS: Record<DrawingId, Drawing> = {
  lineas: {
    id: "lineas",
    title: "Los cuatro tipos de línea",
    viewBox: "0 0 300 260",
    unitsPerMm: 1,
    level: "basico",
    brief: "Placa de 220 × 140 mm con un agujero interior: dibujarás cada tipo de línea una vez. A escala 1:1 cabe en una A4 apaisada dejando 10 mm de margen y el cajetín.",
    steps: [
      {
        title: "Línea continua gruesa",
        explanation: "Dibuja el contorno visible de la pieza. Es la línea protagonista: presión firme, trazo continuo. Grosor típico 0.5–0.7 mm.",
        measure: "Rectángulo 220 × 140 mm · grosor 0,5 mm",
        why: "La línea gruesa es el doble de la fina (0,5 vs 0,25): así el contorno destaca sobre todo lo demás. 220 × 140 deja 10 mm de margen en la A4.",
        tool: "Portaminas 0.5 · HB",
        tools: ["regla", "escuadra"],
        elements: [P("M 40 60 L 260 60 L 260 200 L 40 200 Z", "visible"), T(150, 40, "Visible: continua gruesa", { anchor: "middle", color: "accent" })],
      },
      {
        title: "Línea discontinua",
        explanation: "Representa aristas ocultas: un agujero interior que existe pero no se ve. Trazos de ~3 mm con huecos de ~1 mm.",
        measure: "Trazo 3 mm · hueco 1 mm · a 70 mm de cada lado",
        why: "Trazos de 3 mm con huecos de 1 mm se leen como «oculta» incluso fotocopiados; más cortos parecen puntos y más largos parecen una línea rota.",
        tool: "Portaminas 0.3",
        tools: ["regla", "escuadra"],
        elements: [L(110, 60, 110, 200, "hidden"), L(190, 60, 190, 200, "hidden"), T(150, 225, "Oculta: discontinua", { anchor: "middle", color: "dim" })],
      },
      {
        title: "Línea de trazo y punto",
        explanation: "El eje de simetría del agujero. Sobresale unos 3 mm fuera del contorno para que se note que no es una arista.",
        measure: "Sobresale 3 mm por arriba y por abajo",
        why: "El eje sale 3 mm fuera de la pieza para que no se confunda con una arista; más de 5 mm ensucia la lámina.",
        tool: "Portaminas 0.3",
        tools: ["regla", "escuadra"],
        elements: [L(150, 57, 150, 203, "axis"), T(158, 250, "Eje: trazo y punto", { anchor: "middle", color: "accent" })],
      },
      {
        title: "Línea fina de cota",
        explanation: "Las cotas informan medidas sin competir con el dibujo: línea fina, flechas cerradas y la cifra encima.",
        measure: "Cota 80 · línea de cota a 30 mm del contorno",
        why: "La cota va separada del dibujo (mínimo 8–10 mm) para que la cifra no choque con las aristas; 80 es la distancia entre las dos ocultas.",
        tool: "Portaminas 0.3 · regla",
        tools: ["regla"],
        elements: [L(110, 60, 110, 25, "construction"), L(190, 60, 190, 25, "construction"), L(110, 30, 190, 30, "dim", true), T(150, 24, "80", { anchor: "middle", color: "lavender" })],
      },
    ],
  },

  hexagono: {
    id: "hexagono",
    title: "Hexágono regular inscrito (Ø 100)",
    viewBox: "0 0 300 300",
    unitsPerMm: 2,
    level: "basico",
    brief: "Hexágono inscrito en una circunferencia de Ø100 mm (r = 50). Se elige Ø100 porque es un número redondo, cabe holgado en media A4 y el lado sale exacto: 50 mm.",
    steps: [
      {
        title: "Traza los ejes",
        explanation: "Dibuja un eje horizontal y uno vertical que se crucen en el centro O. Usa línea de trazo y punto: son ejes de simetría, no aristas.",
        measure: "Ejes de 125 mm cruzados en O",
        why: "Los ejes miden algo más que el diámetro (100 mm) para que sobresalgan unos 12 mm por cada lado y se vea dónde está el centro.",
        tool: "Regla y escuadra",
        tools: ["regla", "escuadra"],
        points: [{ x: 150, y: 150, label: "O" }],
        elements: [L(25, 150, 275, 150, "axis"), L(150, 25, 150, 275, "axis"), T(158, 143, "O", { color: "accent" })],
      },
      {
        title: "Circunferencia de radio r",
        explanation: "Pincha el compás en O con abertura r = 50 mm (a escala). Esta circunferencia contendrá los seis vértices. Marca A y B donde corta al eje horizontal.",
        measure: "Abre el compás a r = 50 mm",
        why: "r = 50 porque el diámetro pedido es 100 mm. Mide la abertura sobre la regla: aguja en el 0, mina en el 5.",
        tool: "Compás",
        tools: ["compas", "regla"],
        points: [{ x: 150, y: 150, label: "O" }],
        elements: [C(150, 150, 100, "construction"), T(38, 143, "A", { color: "accent" }), T(256, 143, "B", { color: "accent" })],
      },
      {
        title: "Arcos desde A y B (¡misma abertura!)",
        explanation: "Sin cambiar la abertura del compás, pincha en A y traza un arco que corte la circunferencia en dos puntos. Repite desde B. Funciona porque el lado del hexágono es igual al radio (triángulos equiláteros).",
        measure: "Misma abertura: 50 mm",
        why: "El lado del hexágono regular es igual al radio: los seis triángulos centrales son equiláteros. Por eso no cambias el compás.",
        tool: "Compás (sin moverlo)",
        tools: ["compas"],
        points: [{ x: 50, y: 150, label: "A" }, { x: 250, y: 150, label: "B" }],
        elements: [
          P(`M 100 ${150 - h} A 100 100 0 0 1 100 ${150 + h}`, "construction"),
          P(`M 200 ${150 - h} A 100 100 0 0 0 200 ${150 + h}`, "construction"),
        ],
      },
      {
        title: "Une los seis vértices",
        explanation: "A, los dos cortes del arco de A, B y los dos cortes del arco de B son los 6 vértices. Únelos en orden con línea continua gruesa: es el contorno visible.",
        measure: "Cada lado mide 50 mm",
        why: "Comprueba con la regla que cada lado mide 50: si alguno da 49 o 51, un vértice quedó corrido.",
        tool: "Regla · portaminas 0.5",
        tools: ["regla"],
        elements: [P(`M 50 150 L 100 ${150 - h} L 200 ${150 - h} L 250 150 L 200 ${150 + h} L 100 ${150 + h} Z`, "visible")],
      },
      {
        title: "Comprueba con triángulos",
        explanation: "Une O con dos vértices consecutivos: obtienes un triángulo equilátero (60°-60°-60°). Seis de ellos forman el hexágono: por eso lado = radio.",
        measure: "Ángulo central 60°",
        why: "360° / 6 lados = 60°. Un triángulo con un ángulo de 60° y dos lados iguales (los radios) es equilátero.",
        tools: ["transportador", "regla"],
        elements: [P(`M 150 150 L 100 ${150 - h} L 200 ${150 - h} Z`, "accent"), T(150, 115, "60°", { anchor: "middle", color: "accent", size: 12 })],
      },
      {
        title: "Acota el lado",
        explanation: "Líneas auxiliares finas desde los vértices superiores y una línea de cota con flechas. La cifra va centrada encima: 50 (en mm, sin escribir la unidad).",
        measure: "Cota 50 a unos 14 mm del lado",
        why: "Se acota el lado y no el diámetro porque es la medida que se fabrica (y la que comprobaste).",
        tool: "Portaminas 0.3",
        tools: ["regla", "escuadra"],
        elements: [
          L(100, 58, 100, 30, "construction"),
          L(200, 58, 200, 30, "construction"),
          L(100, 36, 200, 36, "dim", true),
          T(150, 30, "50", { anchor: "middle", color: "lavender" }),
        ],
      },
    ],
  },

  proyecciones: {
    id: "proyecciones",
    title: "Vistas de una pieza en L (sistema europeo)",
    viewBox: "0 0 330 290",
    unitsPerMm: 2,
    level: "basico",
    brief: "Pieza en L de 60 × 40 × 40 mm con un escalón de 30 × 20. Medidas pequeñas y redondas para que las tres vistas quepan en la lámina con 20 mm entre ellas.",
    steps: [
      {
        title: "Líneas de referencia",
        explanation: "Antes de dibujar, traza líneas finas que alinean las vistas: verticales para compartir anchos (alzado ↔ planta) y horizontales para compartir alturas (alzado ↔ perfil).",
        measure: "Verticales a 0, 30 y 60 mm · horizontales a 0 y 40 mm",
        why: "Son exactamente los anchos (60, escalón a 30) y alturas (40) de la pieza: así no vuelves a medir en cada vista.",
        tool: "Escuadra y cartabón",
        tools: ["escuadra", "cartabon"],
        elements: [
          L(30, 40, 300, 40, "construction"),
          L(30, 120, 300, 120, "construction"),
          L(40, 30, 40, 255, "construction"),
          L(100, 30, 100, 255, "construction"),
          L(160, 30, 160, 255, "construction"),
        ],
      },
      {
        title: "Alzado (vista frontal)",
        explanation: "Es la vista principal: la que más información da sobre la forma. La pieza mide 60 de ancho y 40 de alto, con un escalón de 30 × 20.",
        measure: "60 × 40 · escalón 30 × 20",
        why: "El alzado muestra ancho y alto reales. El escalón empieza a 30 mm (la mitad) y baja 20 mm (la mitad de la altura).",
        tool: "Portaminas 0.5",
        tools: ["regla", "escuadra"],
        elements: [P("M 40 120 L 160 120 L 160 80 L 100 80 L 100 40 L 40 40 Z", "visible"), T(100, 140, "ALZADO", { anchor: "middle", color: "accent", size: 9 })],
      },
      {
        title: "Planta (vista superior)",
        explanation: "Mirando desde arriba ves un rectángulo de 60 × 40 (ancho × profundidad). La línea interior es la arista del escalón, visible desde arriba. En ISO-E la planta va debajo del alzado.",
        measure: "Profundidad 40 · a 20 mm debajo del alzado",
        why: "Se dejan 20 mm entre vistas para que quepan las cotas. La profundidad (40) se ve de verdad desde arriba.",
        tools: ["regla", "escuadra"],
        elements: [P("M 40 160 L 160 160 L 160 240 L 40 240 Z", "visible"), L(100, 160, 100, 240, "visible"), T(100, 258, "PLANTA", { anchor: "middle", color: "accent", size: 9 })],
      },
      {
        title: "Línea de inglete a 45°",
        explanation: "Para pasar la profundidad de la planta al perfil, prolonga las aristas de la planta hasta una recta a 45° y desde ahí sube en vertical. Así las medidas coinciden sin volver a medir.",
        measure: "Recta a 45°",
        why: "A 45° una distancia horizontal se convierte en la misma distancia vertical (tan 45° = 1): la profundidad pasa intacta.",
        tool: "Escuadra de 45°",
        tools: ["escuadra", "regla"],
        elements: [
          L(170, 130, 300, 260, "accent"),
          L(160, 160, 200, 160, "construction"),
          L(160, 240, 280, 240, "construction"),
          L(200, 160, 200, 30, "construction"),
          L(280, 240, 280, 30, "construction"),
        ],
      },
      {
        title: "Perfil izquierdo",
        explanation: "Mirando desde la izquierda ves la cara alta completa (40 × 40). La arista del escalón queda DETRÁS de esa cara: se dibuja con línea discontinua (oculta). En ISO-E va a la derecha del alzado.",
        measure: "40 × 40 · oculta a 20 mm de la base",
        why: "La arista del escalón está a 20 mm de altura y queda detrás de la cara alta: por eso es discontinua.",
        tools: ["regla", "escuadra"],
        elements: [
          P("M 200 40 L 280 40 L 280 120 L 200 120 Z", "visible"),
          L(200, 80, 280, 80, "hidden"),
          T(240, 140, "PERFIL IZQ.", { anchor: "middle", color: "accent", size: 9 }),
        ],
      },
      {
        title: "Cotas",
        explanation: "Acota cada medida una sola vez, en la vista donde mejor se entiende: ancho y alto en el alzado, profundidad en el perfil.",
        measure: "Cotas 60 · 40 · 40 a 10 mm del contorno",
        why: "Repetir una cota en dos vistas puede crear contradicciones si se corrige una sola: cada medida una vez.",
        tool: "Portaminas 0.3",
        tools: ["regla", "escuadra"],
        elements: [
          L(40, 34, 40, 18, "construction"),
          L(160, 76, 160, 18, "construction"),
          L(40, 22, 160, 22, "dim", true),
          T(100, 17, "60", { anchor: "middle", color: "lavender", size: 11 }),
          L(36, 40, 18, 40, "construction"),
          L(36, 120, 18, 120, "construction"),
          L(22, 40, 22, 120, "dim", true),
          T(14, 84, "40", { anchor: "middle", color: "lavender", size: 11 }),
          L(200, 36, 200, 18, "construction"),
          L(280, 36, 280, 18, "construction"),
          L(200, 22, 280, 22, "dim", true),
          T(240, 17, "40", { anchor: "middle", color: "lavender", size: 11 }),
        ],
      },
    ],
  },

  acotacion: {
    id: "acotacion",
    title: "Placa 80 × 50 con agujero Ø20",
    viewBox: "0 0 300 260",
    unitsPerMm: 2.5,
    level: "basico",
    brief: "Placa de 80 × 50 mm con un agujero Ø20 cuyo centro está a 30 mm del borde izquierdo y 25 mm del inferior (justo a media altura).",
    steps: [
      {
        title: "Contorno de la pieza",
        explanation: "Dibuja la placa con línea continua gruesa: 80 × 50 mm.",
        measure: "80 × 50 mm",
        why: "Son las medidas exteriores de la placa: siempre se empieza por el contorno que encierra todo.",
        tools: ["regla", "escuadra"],
        elements: [P("M 50 80 L 250 80 L 250 205 L 50 205 Z", "visible")],
      },
      {
        title: "Ejes del agujero",
        explanation: "Ubica el centro del agujero a 30 mm del borde izquierdo y a 25 mm del inferior. Traza sus ejes con trazo y punto, sobresaliendo ligeramente del círculo.",
        measure: "Centro a 30 mm del borde izquierdo y 25 mm del inferior",
        why: "25 es la mitad de 50: el agujero queda centrado en altura. 30 lo deja a 20 mm del borde del agujero al borde de la placa, suficiente para que no se rompa.",
        tools: ["regla", "escuadra"],
        points: [{ x: 125, y: 142.5, label: "C" }],
        elements: [L(90, 142.5, 170, 142.5, "axis"), L(125, 107, 125, 178, "axis")],
      },
      {
        title: "Agujero Ø20",
        explanation: "Con el compás en el cruce de ejes, abertura 10 mm (radio), traza la circunferencia con línea gruesa.",
        measure: "Abre el compás a r = 10 mm",
        why: "Ø20 significa diámetro 20: el compás se abre al radio, la mitad (10 mm).",
        tool: "Compás",
        tools: ["compas", "regla"],
        points: [{ x: 125, y: 142.5, label: "C" }],
        elements: [C(125, 142.5, 25, "visible")],
      },
      {
        title: "Líneas auxiliares de cota",
        explanation: "Prolonga con línea fina los bordes y los dos ejes del agujero: salen 2 mm separadas de la pieza y sobrepasan 2 mm la línea de cota.",
        measure: "Separación 2 mm · exceso 2 mm",
        why: "El hueco de 2 mm evita que la auxiliar parezca parte del contorno; el exceso de 2 mm marca dónde termina la cota.",
        tools: ["regla", "escuadra"],
        elements: [L(50, 76, 50, 48, "construction"), L(250, 76, 250, 48, "construction"), L(254, 80, 285, 80, "construction"), L(254, 205, 285, 205, "construction"), L(125, 209, 125, 240, "construction"), L(50, 209, 50, 240, "construction"), L(46, 142.5, 18, 142.5, "construction"), L(46, 205, 18, 205, "construction")],
      },
      {
        title: "Líneas de cota y cifras",
        explanation: "Traza las líneas de cota paralelas a la medida, con flechas en los extremos. La cifra va centrada y encima de la línea; en cotas verticales se lee desde la derecha. El agujero necesita dos cotas de posición: 30 desde el borde izquierdo y 25 desde el inferior.",
        measure: "80 · 50 · 30 · 25 · líneas de cota a 10 mm",
        why: "Las cotas se colocan a 10 mm de la pieza y entre sí, siempre fuera del dibujo cuando hay espacio.",
        tools: ["regla", "escuadra"],
        elements: [
          L(50, 55, 250, 55, "dim", true),
          T(150, 50, "80", { anchor: "middle", color: "lavender" }),
          L(278, 80, 278, 205, "dim", true),
          T(290, 146, "50", { anchor: "middle", color: "lavender" }),
          L(50, 233, 125, 233, "dim", true),
          T(88, 228, "30", { anchor: "middle", color: "lavender" }),
          L(22, 142.5, 22, 205, "dim", true),
          T(12, 177, "25", { anchor: "middle", color: "lavender" }),
        ],
      },
      {
        title: "Cota del diámetro",
        explanation: "Los diámetros se indican con Ø. Una línea de referencia inclinada apunta al círculo y la cifra se escribe horizontal.",
        measure: "Ø20",
        why: "Los agujeros se acotan por su diámetro (es el número de la broca que se usará).",
        tools: ["regla"],
        elements: [L(142.7, 124.8, 185, 100, "dim"), L(185, 100, 215, 100, "dim"), T(200, 95, "Ø20", { anchor: "middle", color: "lavender" })],
      },
    ],
  },

  isometrico: {
    id: "isometrico",
    title: "Cubo en perspectiva isométrica (arista 40)",
    viewBox: "0 0 300 280",
    unitsPerMm: 2,
    level: "basico",
    brief: "Cubo de 40 mm de arista en isométrico. 40 mm se mide igual en los tres ejes (isométrico simplificado) y el dibujo cabe en un cuadrado de 70 mm.",
    steps: [
      {
        title: "Ejes isométricos",
        explanation: "Desde un punto O traza un eje vertical y dos ejes a 30° sobre la horizontal. Entre sí forman 120°.",
        measure: "Dos ejes a 30° y uno vertical (120° entre sí)",
        why: "Con 30° los tres ejes forman 120°: ninguna cara se ve privilegiada y las tres aristas se miden igual.",
        tool: "Cartabón 30°-60° sobre la regla",
        tools: ["cartabon", "regla"],
        elements: [L(150, 230, 150, 40, "construction"), L(150, 230, 270, 160.7, "construction"), L(150, 230, 30, 160.7, "construction"), T(158, 245, "O", { color: "accent" }), T(212, 220, "30°", { color: "accent", size: 11 })],
      },
      {
        title: "Mide sobre los ejes",
        explanation: "Lleva la arista del cubo (40 mm, aquí 80 px) sobre cada eje desde O. En el isométrico simplificado se mide a escala real sobre los ejes.",
        measure: "40 mm sobre cada eje",
        why: "En el isométrico simplificado se mide la longitud real (40) sobre los ejes: es más rápido que reducir al 82 %.",
        tools: ["regla"],
        elements: [L(150, 230, 219.3, 190, "visible"), L(150, 230, 80.7, 190, "visible"), L(150, 230, 150, 150, "visible")],
      },
      {
        title: "Aristas verticales",
        explanation: "Desde los extremos de los ejes inclinados, levanta verticales de 40. Las aristas paralelas en la pieza son paralelas en el dibujo.",
        measure: "Verticales de 40 mm",
        why: "Todas las aristas verticales del cubo miden 40: en isométrico siguen siendo verticales y del mismo largo.",
        tools: ["escuadra", "regla"],
        elements: [L(219.3, 190, 219.3, 110, "visible"), L(80.7, 190, 80.7, 110, "visible")],
      },
      {
        title: "Cara superior",
        explanation: "Cierra la cara superior con paralelas a los ejes inclinados. Se forma un rombo: es un cuadrado visto en isométrico.",
        measure: "Paralelas a 30° de 40 mm",
        why: "Deslizar el cartabón sobre la regla da paralelas exactas a 30° sin medir el ángulo cada vez.",
        tools: ["cartabon", "regla"],
        elements: [L(150, 150, 219.3, 110, "visible"), L(150, 150, 80.7, 110, "visible"), L(219.3, 110, 150, 70, "visible"), L(80.7, 110, 150, 70, "visible")],
      },
      {
        title: "Resalta las caras",
        explanation: "Las aristas ocultas no se dibujan en isométrico. Puedes sombrear caras para dar volumen: cara superior clara, laterales más oscuras.",
        elements: [
          P("M 150 150 L 219.3 110 L 150 70 L 80.7 110 Z", "accent"),
        ],
      },
    ],
  },
};

/* ======================================================================
 * Retos avanzados: un ejercicio más difícil por tema, con medidas exactas.
 * ====================================================================== */

/** Rayado a 45° (corte) dentro de un rectángulo: líneas finas separadas `gap` unidades. */
function hatch(x0: number, y0: number, x1: number, y1: number, gap: number): DrawEl {
  const segs: string[] = [];
  // rectas y = -x + c (suben hacia la derecha en pantalla)
  for (let c = x0 + y0 + gap; c < x1 + y1; c += gap) {
    const pts: { x: number; y: number }[] = [];
    const add = (x: number, y: number) => {
      if (x >= x0 - 1e-6 && x <= x1 + 1e-6 && y >= y0 - 1e-6 && y <= y1 + 1e-6) pts.push({ x, y });
    };
    add(c - y0, y0);
    add(c - y1, y1);
    add(x0, c - x0);
    add(x1, c - x1);
    if (pts.length >= 2) {
      pts.sort((a, b) => a.x - b.x);
      const a = pts[0], b = pts[pts.length - 1];
      if (Math.hypot(b.x - a.x, b.y - a.y) > 0.5) segs.push(`M ${a.x.toFixed(1)} ${a.y.toFixed(1)} L ${b.x.toFixed(1)} ${b.y.toFixed(1)}`);
    }
  }
  return P(segs.join(" "), "construction");
}

// Pentágono inscrito en r = 100 u (50 mm), centro (150,150)
const pv = [-90, -18, 54, 126, 198].map((a) => ({ x: +(150 + 100 * Math.cos((a * Math.PI) / 180)).toFixed(1), y: +(150 + 100 * Math.sin((a * Math.PI) / 180)).toFixed(1) }));
const MT = Math.hypot(50, 100); // 111,8 u
const N = { x: +(200 - MT).toFixed(1), y: 150 };

// Isométrico: P(x,y,z) en mm → unidades (2 u/mm), origen (150,240).
// Vista desde delante-derecha-arriba: x (ancho, medido desde el borde DERECHO de la pieza) va hacia la izquierda; y (profundidad) hacia la derecha.
const iso = (x: number, y: number, z: number) => ({ x: +(150 - (x - y) * 0.866 * 2).toFixed(1), y: +(240 - (x + y) * 0.5 * 2 - z * 2).toFixed(1) });
const isoPath = (pts: [number, number, number][], close = true) =>
  pts.map(([x, y, z], i) => `${i ? "L" : "M"} ${iso(x, y, z).x} ${iso(x, y, z).y}`).join(" ") + (close ? " Z" : "");

export const RETOS: Record<DrawingId, Drawing> = {
  lineas: {
    id: "lineas-reto",
    title: "Reto: bloque con agujero ciego",
    viewBox: "0 0 300 220",
    unitsPerMm: 2,
    level: "reto",
    brief: "Alzado de un bloque de 100 × 50 mm con un agujero ciego Ø20 de 30 mm de profundidad, taladrado desde la izquierda. Usarás las cuatro líneas a la vez: contorno, ocultas, eje y cotas.",
    steps: [
      {
        title: "Contorno del bloque",
        explanation: "Dibuja el rectángulo exterior con línea continua gruesa.",
        measure: "100 × 50 mm",
        why: "Es la silueta que se ve: siempre la primera y la más marcada (0,5 mm).",
        tools: ["regla", "escuadra"],
        elements: [P("M 50 50 L 250 50 L 250 150 L 50 150 Z", "visible")],
      },
      {
        title: "Eje del agujero",
        explanation: "El agujero está centrado en altura: traza su eje horizontal a 25 mm del borde inferior, con trazo y punto, saliendo 3 mm por la izquierda.",
        measure: "Eje a 25 mm de la base · 42 mm de largo",
        why: "25 = 50 / 2, centrado. El eje va de 3 mm fuera del bloque hasta 39 mm de profundidad: cubre los 30 del agujero, los 6 de la punta de la broca y sobresale 3 mm más.",
        tools: ["regla", "escuadra"],
        elements: [L(44, 100, 128, 100, "axis")],
      },
      {
        title: "Paredes del agujero (ocultas)",
        explanation: "El agujero no se ve desde delante: sus paredes van con línea discontinua a 10 mm por encima y por debajo del eje, desde el borde izquierdo hasta 30 mm de profundidad.",
        measure: "±10 mm del eje · 30 mm de largo",
        why: "Ø20 → radio 10. La profundidad útil del agujero ciego es 30 mm.",
        tools: ["regla", "escuadra"],
        elements: [L(50, 80, 110, 80, "hidden"), L(50, 120, 110, 120, "hidden")],
      },
      {
        title: "Punta de la broca (118°)",
        explanation: "Un agujero ciego termina en cono porque la broca es puntiaguda. Une los extremos de las ocultas con la punta, 6 mm más adentro sobre el eje.",
        measure: "Cono de 118° · punta a 6 mm",
        why: "Las brocas estándar tienen 118°: con radio 10, la punta queda a 10 / tan 59° ≈ 6 mm.",
        tools: ["transportador", "regla"],
        elements: [P("M 110 80 L 122 100 L 110 120", "hidden")],
      },
      {
        title: "Cotas",
        explanation: "Acota largo y alto del bloque, el diámetro y la profundidad del agujero. La profundidad se mide hasta donde termina la parte cilíndrica (sin la punta).",
        measure: "100 · 50 · Ø20 · 30",
        why: "La profundidad útil (30) es la que importa para el tornillo que entrará; la punta es consecuencia de la broca.",
        tools: ["regla", "escuadra"],
        elements: [
          L(50, 46, 50, 22, "construction"), L(250, 46, 250, 22, "construction"), L(50, 28, 250, 28, "dim", true), T(150, 22, "100", { anchor: "middle", color: "lavender" }),
          L(254, 50, 282, 50, "construction"), L(254, 150, 282, 150, "construction"), L(276, 50, 276, 150, "dim", true), T(288, 104, "50", { anchor: "middle", color: "lavender" }),
          L(50, 154, 50, 186, "construction"), L(110, 124, 110, 186, "construction"), L(50, 180, 110, 180, "dim", true), T(80, 174, "30", { anchor: "middle", color: "lavender" }),
          L(46, 80, 16, 80, "construction"), L(46, 120, 16, 120, "construction"), L(20, 80, 20, 120, "dim", true), T(12, 104, "Ø20", { anchor: "middle", color: "lavender", size: 9 }),
        ],
      },
    ],
  },

  hexagono: {
    id: "hexagono-reto",
    title: "Reto: pentágono regular inscrito (Ø 100)",
    viewBox: "0 0 300 300",
    unitsPerMm: 2,
    level: "reto",
    brief: "Pentágono regular en una circunferencia de Ø100 mm. A diferencia del hexágono, el lado no es igual al radio: lo obtendrás con la construcción de la sección áurea (lado = 58,8 mm).",
    steps: [
      {
        title: "Ejes y circunferencia",
        explanation: "Traza los ejes cruzados en O y la circunferencia de radio 50 mm. Marca T arriba (eje vertical) y A a la derecha (eje horizontal).",
        measure: "r = 50 mm",
        why: "Ø100 como en el hexágono, para que puedas comparar: aquí el lado será 58,8, no 50.",
        tools: ["regla", "escuadra", "compas"],
        points: [{ x: 150, y: 150, label: "O" }],
        elements: [L(25, 150, 275, 150, "axis"), L(150, 25, 150, 275, "axis"), C(150, 150, 100, "construction"), T(156, 44, "T", { color: "accent" }), T(256, 143, "A", { color: "accent" }), T(158, 143, "O", { color: "accent" })],
      },
      {
        title: "Punto medio M del radio OA",
        explanation: "Traza la mediatriz de OA: con el compás abierto a más de la mitad (40 mm), arcos desde O y desde A; la recta que une sus cortes pasa por M.",
        measure: "Compás a 40 mm · M a 25 mm de O",
        why: "Cualquier abertura mayor que 25 mm (la mitad de OA) sirve; 40 mm da cortes claros. M queda a 25 mm de O.",
        tools: ["compas", "regla"],
        points: [{ x: 150, y: 150, label: "O" }, { x: 250, y: 150, label: "A" }],
        elements: [
          P("M 190 80.7 A 80 80 0 0 1 190 219.3", "construction"),
          P("M 210 80.7 A 80 80 0 0 0 210 219.3", "construction"),
          L(200, 80, 200, 220, "construction"),
          T(205, 165, "M", { color: "accent" }),
        ],
      },
      {
        title: "Arco desde M hasta T → punto N",
        explanation: "Pincha en M, abre hasta T y traza un arco que corte el eje horizontal a la izquierda de O: ese corte es N.",
        measure: "Abertura MT = 55,9 mm",
        why: "MT = √(25² + 50²) = 55,9 mm. Esta construcción reproduce la proporción áurea que tiene el pentágono.",
        tools: ["compas"],
        points: [{ x: 200, y: 150, label: "M" }, { x: 150, y: 50, label: "T" }],
        elements: [P(`M 150 50 A ${MT.toFixed(1)} ${MT.toFixed(1)} 0 0 0 ${N.x} 150`, "construction"), T(N.x - 4, 165, "N", { color: "accent" })],
      },
      {
        title: "El lado es TN",
        explanation: "Abre el compás de T a N: esa es la longitud del lado. Desde T marca arcos sobre la circunferencia y sigue saltando de vértice en vértice.",
        measure: "Lado TN = 58,8 mm",
        why: "Para r = 50, el lado del pentágono regular es 2 · 50 · sen 36° = 58,8 mm. La construcción lo da sin calculadora.",
        tools: ["compas"],
        points: [{ x: 150, y: 50, label: "T" }],
        elements: [L(150, 50, N.x, 150, "accent"), ...pv.slice(1).map((v) => C(v.x, v.y, 2.5, "accent"))],
      },
      {
        title: "Une los cinco vértices",
        explanation: "Une los vértices en orden con línea gruesa. Comprueba con la regla: los cinco lados deben medir 58,8 mm (±0,5).",
        measure: "5 lados de 58,8 mm",
        why: "Si un lado sale distinto es porque el compás se abrió o cerró al saltar: repásalo desde T por el otro lado.",
        tools: ["regla"],
        elements: [P(`M ${pv.map((v) => `${v.x} ${v.y}`).join(" L ")} Z`, "visible")],
      },
      {
        title: "Ángulo central y cota",
        explanation: "Une O con dos vértices vecinos: el ángulo central es 72°. Acota un lado (58,8).",
        measure: "72° · cota 58,8",
        why: "360° / 5 = 72°. Se acota el lado porque es la medida que se comprueba en la pieza.",
        tools: ["transportador", "regla"],
        elements: [
          P(`M 150 150 L ${pv[0].x} ${pv[0].y} L ${pv[1].x} ${pv[1].y} Z`, "accent"),
          T(170, 118, "72°", { color: "accent", size: 11 }),
          L(pv[2].x, pv[2].y + 4, pv[2].x, 272, "construction"),
          L(pv[3].x, pv[3].y + 4, pv[3].x, 272, "construction"),
          L(pv[3].x, 266, pv[2].x, 266, "dim", true),
          T(150, 260, "58,8", { anchor: "middle", color: "lavender" }),
        ],
      },
    ],
  },

  proyecciones: {
    id: "proyecciones-reto",
    title: "Reto: pieza en L con agujero Ø16",
    viewBox: "0 0 330 290",
    unitsPerMm: 2,
    level: "reto",
    brief: "La misma pieza en L (60 × 40 × 40, escalón 30 × 20) con un agujero vertical Ø16 pasante en la parte baja, centrado a 45 mm del borde izquierdo. El agujero se ve en planta y aparece como oculto en alzado y perfil.",
    steps: [
      {
        title: "Referencias e inglete",
        explanation: "Líneas finas que comparten anchos y alturas entre vistas, y la recta a 45° para pasar profundidades al perfil.",
        measure: "Verticales a 0, 30, 37, 45, 53 y 60 mm",
        why: "Además de los bordes, necesitas el eje del agujero (45) y sus paredes (45 ± 8).",
        tools: ["escuadra", "cartabon", "regla"],
        elements: [
          L(30, 40, 300, 40, "construction"), L(30, 80, 300, 80, "construction"), L(30, 120, 300, 120, "construction"),
          L(40, 30, 40, 255, "construction"), L(100, 30, 100, 255, "construction"), L(160, 30, 160, 255, "construction"),
          L(114, 70, 114, 250, "construction"), L(146, 70, 146, 250, "construction"),
          L(170, 130, 300, 260, "accent"),
        ],
      },
      {
        title: "Alzado",
        explanation: "Contorno de la L como en el ejercicio básico.",
        measure: "60 × 40 · escalón 30 × 20",
        why: "El alzado es la vista que más dice de la forma: va primero.",
        tools: ["regla", "escuadra"],
        elements: [P("M 40 120 L 160 120 L 160 80 L 100 80 L 100 40 L 40 40 Z", "visible")],
      },
      {
        title: "Planta con el agujero",
        explanation: "Desde arriba el agujero se ve completo: una circunferencia de radio 8 mm con centro a 45 mm del borde izquierdo y a 20 mm del borde delantero. Dibuja también sus ejes.",
        measure: "Centro (45, 20) · r = 8 mm",
        why: "20 = mitad de la profundidad (40): el agujero está centrado. Ø16 → radio 8.",
        tools: ["compas", "regla", "escuadra"],
        points: [{ x: 130, y: 200, label: "C" }],
        elements: [P("M 40 160 L 160 160 L 160 240 L 40 240 Z", "visible"), L(100, 160, 100, 240, "visible"), C(130, 200, 16, "visible"), L(108, 200, 152, 200, "axis"), L(130, 178, 130, 222, "axis")],
      },
      {
        title: "Agujero oculto en el alzado",
        explanation: "En el alzado el agujero atraviesa la parte baja (20 mm): paredes ocultas a 37 y 53 mm, de la cara superior baja hasta la base. Añade su eje.",
        measure: "Ocultas a 45 ± 8 mm · 20 mm de alto",
        why: "Las paredes del agujero están dentro del material: no se ven desde delante, por eso discontinuas.",
        tools: ["regla", "escuadra"],
        elements: [L(114, 80, 114, 120, "hidden"), L(146, 80, 146, 120, "hidden"), L(130, 72, 130, 128, "axis")],
      },
      {
        title: "Perfil izquierdo",
        explanation: "Cara alta 40 × 40, la arista oculta del escalón a 20 mm y las paredes ocultas del agujero, que en el perfil están a 12 y 28 mm de profundidad.",
        measure: "Ocultas a 20 ± 8 mm (profundidad)",
        why: "La profundidad del centro (20) pasa por el inglete a 45°; ±8 por el radio.",
        tools: ["regla", "escuadra"],
        elements: [P("M 200 40 L 280 40 L 280 120 L 200 120 Z", "visible"), L(200, 80, 280, 80, "hidden"), L(224, 80, 224, 120, "hidden"), L(256, 80, 256, 120, "hidden"), L(240, 72, 240, 128, "axis")],
      },
      {
        title: "Cotas",
        explanation: "Acota 60, 40 y 40 como antes, más la posición del agujero (45 desde la izquierda, en la planta) y su diámetro.",
        measure: "60 · 40 · 40 · 45 · Ø16",
        why: "La posición y el diámetro se acotan en la planta, donde el agujero se ve como circunferencia (verdadera forma).",
        tools: ["regla", "escuadra"],
        elements: [
          L(40, 34, 40, 18, "construction"), L(160, 76, 160, 18, "construction"), L(40, 22, 160, 22, "dim", true), T(100, 17, "60", { anchor: "middle", color: "lavender", size: 11 }),
          L(36, 40, 18, 40, "construction"), L(36, 120, 18, 120, "construction"), L(22, 40, 22, 120, "dim", true), T(14, 84, "40", { anchor: "middle", color: "lavender", size: 11 }),
          L(200, 36, 200, 18, "construction"), L(280, 36, 280, 18, "construction"), L(200, 22, 280, 22, "dim", true), T(240, 17, "40", { anchor: "middle", color: "lavender", size: 11 }),
          L(40, 244, 40, 272, "construction"), L(130, 222, 130, 272, "construction"), L(40, 266, 130, 266, "dim", true), T(85, 261, "45", { anchor: "middle", color: "lavender", size: 11 }),
          L(141.3, 188.7, 170, 170, "dim"), L(170, 170, 192, 170, "dim"), T(182, 165, "Ø16", { anchor: "middle", color: "lavender", size: 11 }),
        ],
      },
    ],
  },

  acotacion: {
    id: "acotacion-reto",
    title: "Reto: placa 100 × 60 con dos agujeros y chaflán",
    viewBox: "0 0 320 270",
    unitsPerMm: 2.5,
    level: "reto",
    brief: "Placa de 100 × 60 mm con dos agujeros Ø12 a 20 mm de cada extremo y a media altura, y un chaflán de 10 × 45° en la esquina superior derecha. Acotarás en paralelo desde el borde izquierdo (una sola referencia).",
    steps: [
      {
        title: "Contorno con chaflán",
        explanation: "Rectángulo de 100 × 60 con la esquina superior derecha cortada a 45°: el corte empieza 10 mm antes de la esquina en ambos lados.",
        measure: "100 × 60 · chaflán 10 × 45°",
        why: "Un chaflán quita una arista viva (que corta o se golpea). 10 × 45° significa 10 mm en cada lado, a 45°.",
        tools: ["regla", "escuadra"],
        elements: [P("M 35 80 L 260 80 L 285 105 L 285 230 L 35 230 Z", "visible")],
      },
      {
        title: "Ejes de los agujeros",
        explanation: "Los centros están a 20 mm de cada extremo (x = 20 y x = 80) y a 30 mm de altura. Traza sus ejes.",
        measure: "Centros a 20 y 80 mm · altura 30 mm",
        why: "20 mm al borde deja material suficiente (20 − 6 = 14 mm de pared). 30 = mitad de 60: centrados en altura.",
        tools: ["regla", "escuadra"],
        points: [{ x: 85, y: 155, label: "C1" }, { x: 235, y: 155, label: "C2" }],
        elements: [L(60, 155, 260, 155, "axis"), L(85, 130, 85, 180, "axis"), L(235, 130, 235, 180, "axis")],
      },
      {
        title: "Agujeros Ø12",
        explanation: "Compás a 6 mm desde cada centro.",
        measure: "r = 6 mm",
        why: "Ø12 es un agujero de paso para tornillo M10 (holgura de 1 mm por lado).",
        tools: ["compas", "regla"],
        points: [{ x: 85, y: 155, label: "C1" }, { x: 235, y: 155, label: "C2" }],
        elements: [C(85, 155, 15, "visible"), C(235, 155, 15, "visible")],
      },
      {
        title: "Cotas en paralelo",
        explanation: "Todas las cotas horizontales parten del borde izquierdo (la referencia): 20, 80 y 100, escalonadas de la más corta (cerca de la pieza) a la más larga, a la misma distancia entre sí.",
        measure: "Líneas de cota a 4 mm entre sí (en una lámina real, 7–8 mm)",
        why: "En paralelo los errores no se acumulan: cada medida se toma desde la misma referencia.",
        tools: ["regla", "escuadra"],
        elements: [
          L(35, 234, 35, 266, "construction"), L(85, 172, 85, 246, "construction"), L(235, 172, 235, 266, "construction"), L(285, 234, 285, 266, "construction"),
          L(35, 242, 85, 242, "dim", true), T(60, 237, "20", { anchor: "middle", color: "lavender" }),
          L(35, 252, 235, 252, "dim", true), T(150, 247, "80", { anchor: "middle", color: "lavender" }),
          L(35, 262, 285, 262, "dim", true), T(260, 257, "100", { anchor: "middle", color: "lavender" }),
        ],
      },
      {
        title: "Altura, agujeros y chaflán",
        explanation: "Acota la altura (60) y la de los ejes (30) a la izquierda, los dos agujeros con una sola cota «2× Ø12» y el chaflán con «10 × 45°».",
        measure: "60 · 30 · 2× Ø12 · 10 × 45°",
        why: "«2×» evita repetir la misma cota. El chaflán se acota con una sola indicación porque los dos catetos son iguales.",
        tools: ["regla", "escuadra"],
        elements: [
          L(31, 80, 8, 80, "construction"), L(31, 230, 8, 230, "construction"), L(70, 155, 18, 155, "construction"),
          L(12, 80, 12, 230, "dim", true), T(6, 158, "60", { anchor: "middle", color: "lavender" }),
          L(22, 155, 22, 230, "dim", true), T(28, 196, "30", { anchor: "middle", color: "lavender", size: 11 }),
          L(245.6, 144.4, 262, 122, "dim"), L(262, 122, 298, 122, "dim"), T(280, 117, "2× Ø12", { anchor: "middle", color: "lavender", size: 11 }),
          L(272.5, 92.5, 290, 66, "dim"), L(290, 66, 316, 66, "dim"), T(296, 60, "10 × 45°", { anchor: "middle", color: "lavender", size: 11 }),
        ],
      },
    ],
  },

  isometrico: {
    id: "isometrico-reto",
    title: "Reto: pieza en L en isométrico",
    viewBox: "0 0 300 270",
    unitsPerMm: 2,
    level: "reto",
    brief: "La pieza en L de las vistas (60 × 40 × 40, escalón de 30 × 20) en isométrico. Se encaja primero en un prisma de 60 × 40 × 40 y luego se «talla» el escalón.",
    steps: [
      {
        title: "Ejes isométricos",
        explanation: "Desde O (la esquina delantera derecha de la base): un eje vertical y dos a 30° (ancho hacia la izquierda, profundidad hacia la derecha).",
        measure: "30° · 30° · vertical",
        why: "Los mismos ejes del cubo: el cartabón apoyado en la regla da los 30°.",
        tools: ["cartabon", "regla"],
        elements: [L(150, 240, 150, 50, "construction"), L(150, 240, 30, 170.7, "construction"), L(150, 240, 260, 176.5, "construction"), T(156, 256, "O", { color: "accent" })],
      },
      {
        title: "Prisma envolvente 60 × 40 × 40",
        explanation: "Dibuja con línea fina la caja que contiene la pieza: 60 en el eje izquierdo (ancho), 40 en el derecho (profundidad) y 40 de alto.",
        measure: "60 · 40 · 40 mm",
        why: "Encajar en un prisma asegura que las proporciones son correctas antes de dibujar detalles.",
        tools: ["regla", "cartabon"],
        elements: [
          P(isoPath([[0, 0, 0], [60, 0, 0], [60, 40, 0], [0, 40, 0]]), "construction"),
          P(isoPath([[0, 0, 40], [60, 0, 40], [60, 40, 40], [0, 40, 40]]), "construction"),
          P(`M ${iso(0, 0, 0).x} ${iso(0, 0, 0).y} L ${iso(0, 0, 40).x} ${iso(0, 0, 40).y} M ${iso(60, 0, 0).x} ${iso(60, 0, 0).y} L ${iso(60, 0, 40).x} ${iso(60, 0, 40).y} M ${iso(0, 40, 0).x} ${iso(0, 40, 0).y} L ${iso(0, 40, 40).x} ${iso(0, 40, 40).y}`, "construction"),
        ],
      },
      {
        title: "Marca el escalón",
        explanation: "Como en el alzado, la mitad derecha de la pieza (los 30 mm del ancho que arrancan en O) es la parte baja: 20 mm. Marca 30 sobre el eje de ancho y 20 de altura, y traza el corte con paralelas a los ejes.",
        measure: "30 mm de ancho · 20 mm de alto",
        why: "Son las medidas del escalón en el alzado (30 × 20): en isométrico se llevan igual sobre los ejes.",
        tools: ["regla", "escuadra"],
        elements: [
          P(isoPath([[0, 0, 20], [30, 0, 20], [30, 40, 20], [0, 40, 20]]), "accent"),
          P(isoPath([[30, 0, 20], [30, 0, 40], [30, 40, 40], [30, 40, 20]]), "accent"),
        ],
      },
      {
        title: "Contorno visible",
        explanation: "Repasa con línea gruesa solo lo que se ve: cara derecha baja, frente en L, techo bajo, el escalón y el techo alto. Las aristas de la cara izquierda y de la base que quedan detrás no se repasan.",
        measure: "Solo aristas visibles",
        why: "En isométrico no se dibujan ocultas: la caja fina de construcción queda debajo y luego se borra.",
        tools: ["regla"],
        elements: [
          P(isoPath([[0, 0, 0], [60, 0, 0], [60, 0, 40], [30, 0, 40], [30, 0, 20], [0, 0, 20]]), "visible"),
          P(isoPath([[0, 0, 0], [0, 40, 0], [0, 40, 20], [0, 0, 20]]), "visible"),
          P(isoPath([[0, 40, 20], [30, 40, 20], [30, 40, 40], [60, 40, 40], [60, 0, 40]], false), "visible"),
          P(`M ${iso(30, 0, 20).x} ${iso(30, 0, 20).y} L ${iso(30, 40, 20).x} ${iso(30, 40, 20).y} M ${iso(30, 0, 40).x} ${iso(30, 0, 40).y} L ${iso(30, 40, 40).x} ${iso(30, 40, 40).y}`, "visible"),
        ],
      },
      {
        title: "Cotas isométricas",
        explanation: "Las cotas van paralelas a los ejes: 60 y 30 sobre el ancho, 40 en profundidad, 40 y 20 en altura.",
        measure: "60 · 30 · 40 · 40 · 20",
        why: "En isométrico la línea de cota es paralela a la arista que mide, nunca horizontal.",
        tools: ["regla", "cartabon"],
        elements: [
          P(`M ${iso(0, -8, 0).x} ${iso(0, -8, 0).y} L ${iso(60, -8, 0).x} ${iso(60, -8, 0).y}`, "dim"),
          T(iso(30, -12, 0).x, iso(30, -12, 0).y + 6, "60", { anchor: "middle", color: "lavender", size: 11 }),
          P(`M ${iso(-8, 0, 0).x} ${iso(-8, 0, 0).y} L ${iso(-8, 40, 0).x} ${iso(-8, 40, 0).y}`, "dim"),
          T(iso(-12, 20, 0).x + 4, iso(-12, 20, 0).y + 8, "40", { anchor: "middle", color: "lavender", size: 11 }),
          P(`M ${iso(68, 0, 0).x} ${iso(68, 0, 0).y} L ${iso(68, 0, 40).x} ${iso(68, 0, 40).y}`, "dim"),
          T(iso(68, 0, 20).x - 10, iso(68, 0, 20).y, "40", { anchor: "middle", color: "lavender", size: 11 }),
          P(`M ${iso(0, -8, 20).x} ${iso(0, -8, 20).y} L ${iso(30, -8, 20).x} ${iso(30, -8, 20).y}`, "dim"),
          T(iso(15, -12, 20).x, iso(15, -12, 20).y - 2, "30", { anchor: "middle", color: "lavender", size: 10 }),
        ],
      },
    ],
  },
};

/* --------------------------------------------- tema «Cortes»: básico y reto */
export const CORTES_BASICO: Drawing = {
  id: "cortes",
  title: "Corte total A-A: bloque con agujero Ø20",
  viewBox: "0 0 300 260",
  unitsPerMm: 2,
  level: "basico",
  brief: "Bloque de 80 × 40 × 40 mm con un agujero vertical Ø20 pasante en el centro. Cortarlo por el plano A-A muestra el interior: el agujero deja de ser oculto.",
  steps: [
    {
      title: "Planta y plano de corte A-A",
      explanation: "Dibuja la planta (80 × 40) con el agujero y marca el plano de corte: línea de trazo y punto por el centro, gruesa en los extremos, con flechas que indican hacia dónde se mira.",
      measure: "Planta 80 × 40 · agujero r = 10 mm",
      why: "El corte pasa por el centro del agujero (a 20 mm del borde) para mostrarlo entero.",
      tools: ["regla", "escuadra", "compas"],
      points: [{ x: 150, y: 190, label: "C" }],
      elements: [
        P("M 70 150 L 230 150 L 230 230 L 70 230 Z", "visible"),
        C(150, 190, 20, "visible"),
        L(56, 190, 244, 190, "axis"),
        L(56, 190, 56, 172, "dim", true), L(244, 190, 244, 172, "dim", true),
        T(50, 168, "A", { color: "accent" }), T(250, 168, "A", { color: "accent" }),
      ],
    },
    {
      title: "Contorno del alzado cortado",
      explanation: "Sobre la planta dibuja el alzado: rectángulo de 80 × 40. Como está cortado, las paredes del agujero son visibles (continuas).",
      measure: "80 × 40 · agujero de 20 mm de ancho",
      why: "Al quitar la mitad delantera, lo que antes era oculto queda a la vista: ya no lleva discontinuas.",
      tools: ["regla", "escuadra"],
      elements: [P("M 70 40 L 230 40 L 230 120 L 70 120 Z", "visible"), L(130, 40, 130, 120, "visible"), L(170, 40, 170, 120, "visible"), L(150, 32, 150, 128, "axis")],
    },
    {
      title: "Rayado a 45°",
      explanation: "Raya solo el material cortado (las dos partes macizas), con línea fina a 45° y separación de 3 mm. El agujero queda sin rayar porque ahí no hay material.",
      measure: "45° · cada 3 mm",
      why: "45° no se confunde con ninguna arista de la pieza; 3 mm es la separación normal para piezas de este tamaño.",
      tools: ["escuadra", "regla"],
      elements: [hatch(70, 40, 130, 120, 8.5), hatch(170, 40, 230, 120, 8.5)],
    },
    {
      title: "Designación y cotas",
      explanation: "Escribe «CORTE A-A» bajo la vista y acota el ancho (80), el alto (40) y el Ø20.",
      measure: "80 · 40 · Ø20",
      why: "La designación enlaza la vista con su plano de corte. El Ø20 se acota en el corte, donde se ve su anchura real.",
      tools: ["regla"],
      elements: [
        T(150, 140, "CORTE A-A", { anchor: "middle", color: "accent", size: 11 }),
        L(70, 36, 70, 18, "construction"), L(230, 36, 230, 18, "construction"), L(70, 24, 230, 24, "dim", true), T(150, 18, "80", { anchor: "middle", color: "lavender" }),
        L(234, 40, 262, 40, "construction"), L(234, 120, 262, 120, "construction"), L(256, 40, 256, 120, "dim", true), T(268, 84, "40", { anchor: "middle", color: "lavender" }),
        L(130, 60, 170, 60, "dim", true), T(150, 55, "Ø20", { anchor: "middle", color: "lavender", size: 11 }),
      ],
    },
  ],
};

export const CORTES_RETO: Drawing = {
  id: "cortes-reto",
  title: "Reto: medio corte de un casquillo con brida",
  viewBox: "0 0 300 230",
  unitsPerMm: 2,
  level: "reto",
  brief: "Casquillo con brida: brida Ø80 × 10 mm, cuerpo Ø50 × 30 mm y agujero pasante Ø30. Al ser simétrico se usa medio corte: la mitad izquierda se ve por fuera y la derecha cortada.",
  steps: [
    {
      title: "Eje de simetría",
      explanation: "Traza el eje vertical de la pieza. Todo se dibuja a partir de él: 40 mm a cada lado para la brida, 25 para el cuerpo, 15 para el agujero.",
      measure: "Eje de 48 mm",
      why: "Una pieza de revolución se dibuja desde su eje: las medidas son radios (mitad de cada diámetro).",
      tools: ["regla", "escuadra"],
      elements: [L(150, 92, 150, 188, "axis")],
    },
    {
      title: "Contorno exterior",
      explanation: "Brida de 80 × 10 abajo y cuerpo de 50 × 30 encima, ambos centrados en el eje.",
      measure: "Brida Ø80 × 10 · cuerpo Ø50 × 30",
      why: "Radios 40 y 25 desde el eje; la altura total es 40 (10 + 30).",
      tools: ["regla", "escuadra"],
      elements: [P("M 70 180 L 230 180 L 230 160 L 200 160 L 200 100 L 100 100 L 100 160 L 70 160 Z", "visible")],
    },
    {
      title: "Mitad derecha cortada: el agujero",
      explanation: "Solo en la mitad derecha se ve el agujero: su pared es una línea continua a 15 mm del eje, de arriba abajo. En la mitad izquierda no se dibuja (en medio corte no se ponen ocultas).",
      measure: "Pared del agujero a 15 mm del eje",
      why: "Ø30 → radio 15. En la mitad exterior las ocultas sobran: la otra mitad ya muestra el interior.",
      tools: ["regla", "escuadra"],
      elements: [L(180, 100, 180, 180, "visible"), L(150, 100, 180, 100, "visible"), L(150, 180, 180, 180, "visible")],
    },
    {
      title: "Rayado del material",
      explanation: "Raya a 45° solo el material cortado de la mitad derecha: la pared del cuerpo y la brida.",
      measure: "45° · cada 3 mm",
      why: "El agujero (de 150 a 180) no se raya: allí no hay material.",
      tools: ["escuadra", "regla"],
      elements: [hatch(180, 100, 200, 160, 8.5), hatch(180, 160, 230, 180, 8.5)],
    },
    {
      title: "Cotas de diámetros",
      explanation: "Acota Ø80, Ø50 y Ø30. En medio corte la línea de cota del diámetro interior lleva una sola flecha y pasa el eje.",
      measure: "Ø80 · Ø50 · Ø30 · 10 · 40",
      why: "Se acotan diámetros (lo que se mide con el calibre), no radios.",
      tools: ["regla", "escuadra"],
      elements: [
        L(70, 184, 70, 214, "construction"), L(230, 184, 230, 214, "construction"), L(70, 208, 230, 208, "dim", true), T(150, 203, "Ø80", { anchor: "middle", color: "lavender" }),
        L(100, 96, 100, 66, "construction"), L(200, 96, 200, 66, "construction"), L(100, 72, 200, 72, "dim", true), T(150, 67, "Ø50", { anchor: "middle", color: "lavender" }),
        L(140, 120, 180, 120, "dim", true), T(196, 116, "Ø30", { anchor: "middle", color: "lavender", size: 11 }),
        L(234, 160, 262, 160, "construction"), L(256, 160, 256, 180, "dim", true), T(268, 174, "10", { anchor: "middle", color: "lavender", size: 11 }),
        L(204, 100, 282, 100, "construction"), L(278, 100, 278, 180, "dim", true), T(290, 143, "40", { anchor: "middle", color: "lavender", size: 11 }),
      ],
    },
  ],
};
