import type { DrawingId } from "@/lib/types";

export type LineStyle = "visible" | "hidden" | "axis" | "construction" | "dim" | "accent";

export type DrawEl =
  | { kind: "path"; d: string; style: LineStyle; arrows?: boolean }
  | { kind: "text"; x: number; y: number; text: string; size?: number; anchor?: "start" | "middle" | "end"; color?: "accent" | "dim" | "lavender" };

export interface DrawStep {
  title: string;
  explanation: string;
  measure?: string;
  tool?: string;
  elements: DrawEl[];
}

export interface Drawing {
  id: DrawingId;
  title: string;
  viewBox: string;
  steps: DrawStep[];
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
    steps: [
      {
        title: "Línea continua gruesa",
        explanation: "Dibuja el contorno visible de la pieza. Es la línea protagonista: presión firme, trazo continuo. Grosor típico 0.5–0.7 mm.",
        measure: "Grosor 0.5 mm",
        tool: "Portaminas 0.5 · HB",
        elements: [P("M 40 60 L 260 60 L 260 200 L 40 200 Z", "visible"), T(150, 40, "Visible: continua gruesa", { anchor: "middle", color: "accent" })],
      },
      {
        title: "Línea discontinua",
        explanation: "Representa aristas ocultas: un agujero interior que existe pero no se ve. Trazos de ~3 mm con huecos de ~1 mm.",
        measure: "Trazo 3 mm · hueco 1 mm",
        tool: "Portaminas 0.3",
        elements: [L(110, 60, 110, 200, "hidden"), L(190, 60, 190, 200, "hidden"), T(150, 225, "Oculta: discontinua", { anchor: "middle", color: "dim" })],
      },
      {
        title: "Línea de trazo y punto",
        explanation: "El eje de simetría del agujero. Sobresale unos 3 mm fuera del contorno para que se note que no es una arista.",
        measure: "Sobresale 3 mm",
        tool: "Portaminas 0.3",
        elements: [L(150, 45, 150, 215, "axis"), T(158, 250, "Eje: trazo y punto", { anchor: "middle", color: "accent" })],
      },
      {
        title: "Línea fina de cota",
        explanation: "Las cotas informan medidas sin competir con el dibujo: línea fina, flechas cerradas y la cifra encima.",
        measure: "80 mm de ancho",
        tool: "Portaminas 0.3 · regla",
        elements: [L(110, 60, 110, 25, "construction"), L(190, 60, 190, 25, "construction"), L(110, 30, 190, 30, "dim", true), T(150, 24, "80", { anchor: "middle", color: "lavender" })],
      },
    ],
  },

  hexagono: {
    id: "hexagono",
    title: "Hexágono regular inscrito (Ø 100)",
    viewBox: "0 0 300 300",
    steps: [
      {
        title: "Traza los ejes",
        explanation: "Dibuja un eje horizontal y uno vertical que se crucen en el centro O. Usa línea de trazo y punto: son ejes de simetría, no aristas.",
        tool: "Regla y escuadra",
        elements: [L(25, 150, 275, 150, "axis"), L(150, 25, 150, 275, "axis"), T(158, 143, "O", { color: "accent" })],
      },
      {
        title: "Circunferencia de radio r",
        explanation: "Pincha el compás en O con abertura r = 50 mm (a escala). Esta circunferencia contendrá los seis vértices. Marca A y B donde corta al eje horizontal.",
        measure: "r = 50 mm",
        tool: "Compás",
        elements: [C(150, 150, 100, "construction"), T(38, 143, "A", { color: "accent" }), T(256, 143, "B", { color: "accent" })],
      },
      {
        title: "Arcos desde A y B (¡misma abertura!)",
        explanation: "Sin cambiar la abertura del compás, pincha en A y traza un arco que corte la circunferencia en dos puntos. Repite desde B. Funciona porque el lado del hexágono es igual al radio (triángulos equiláteros).",
        measure: "Abertura = r = 50 mm",
        tool: "Compás (sin moverlo)",
        elements: [
          P(`M 100 ${150 - h} A 100 100 0 0 1 100 ${150 + h}`, "construction"),
          P(`M 200 ${150 - h} A 100 100 0 0 0 200 ${150 + h}`, "construction"),
        ],
      },
      {
        title: "Une los seis vértices",
        explanation: "A, los dos cortes del arco de A, B y los dos cortes del arco de B son los 6 vértices. Únelos en orden con línea continua gruesa: es el contorno visible.",
        tool: "Regla · portaminas 0.5",
        elements: [P(`M 50 150 L 100 ${150 - h} L 200 ${150 - h} L 250 150 L 200 ${150 + h} L 100 ${150 + h} Z`, "visible")],
      },
      {
        title: "Comprueba con triángulos",
        explanation: "Une O con dos vértices consecutivos: obtienes un triángulo equilátero (60°-60°-60°). Seis de ellos forman el hexágono: por eso lado = radio.",
        measure: "Ángulo central 60°",
        elements: [P(`M 150 150 L 100 ${150 - h} L 200 ${150 - h} Z`, "accent"), T(150, 115, "60°", { anchor: "middle", color: "accent", size: 12 })],
      },
      {
        title: "Acota el lado",
        explanation: "Líneas auxiliares finas desde los vértices superiores y una línea de cota con flechas. La cifra va centrada encima: 50 (en mm, sin escribir la unidad).",
        measure: "Lado = 50",
        tool: "Portaminas 0.3",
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
    steps: [
      {
        title: "Líneas de referencia",
        explanation: "Antes de dibujar, traza líneas finas que alinean las vistas: verticales para compartir anchos (alzado ↔ planta) y horizontales para compartir alturas (alzado ↔ perfil).",
        tool: "Escuadra y cartabón",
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
        tool: "Portaminas 0.5",
        elements: [P("M 40 120 L 160 120 L 160 80 L 100 80 L 100 40 L 40 40 Z", "visible"), T(100, 140, "ALZADO", { anchor: "middle", color: "accent", size: 9 })],
      },
      {
        title: "Planta (vista superior)",
        explanation: "Mirando desde arriba ves un rectángulo de 60 × 40 (ancho × profundidad). La línea interior es la arista del escalón, visible desde arriba. En ISO-E la planta va debajo del alzado.",
        measure: "Profundidad 40",
        elements: [P("M 40 160 L 160 160 L 160 240 L 40 240 Z", "visible"), L(100, 160, 100, 240, "visible"), T(100, 258, "PLANTA", { anchor: "middle", color: "accent", size: 9 })],
      },
      {
        title: "Línea de inglete a 45°",
        explanation: "Para pasar la profundidad de la planta al perfil, prolonga las aristas de la planta hasta una recta a 45° y desde ahí sube en vertical. Así las medidas coinciden sin volver a medir.",
        tool: "Cartabón de 45°",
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
        measure: "40 × 40 · oculta a 20",
        elements: [
          P("M 200 40 L 280 40 L 280 120 L 200 120 Z", "visible"),
          L(200, 80, 280, 80, "hidden"),
          T(240, 140, "PERFIL IZQ.", { anchor: "middle", color: "accent", size: 9 }),
        ],
      },
      {
        title: "Cotas",
        explanation: "Acota cada medida una sola vez, en la vista donde mejor se entiende: ancho y alto en el alzado, profundidad en el perfil.",
        tool: "Portaminas 0.3",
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
    steps: [
      {
        title: "Contorno de la pieza",
        explanation: "Dibuja la placa con línea continua gruesa. Escala 1:2 en pantalla: 80 × 50 mm.",
        measure: "80 × 50",
        elements: [P("M 50 80 L 250 80 L 250 205 L 50 205 Z", "visible")],
      },
      {
        title: "Ejes del agujero",
        explanation: "Ubica el centro del agujero a 30 mm del borde izquierdo y a 25 mm del inferior. Traza sus ejes con trazo y punto, sobresaliendo ligeramente del círculo.",
        measure: "Centro (30, 25)",
        elements: [L(90, 142.5, 170, 142.5, "axis"), L(125, 107, 125, 178, "axis")],
      },
      {
        title: "Agujero Ø20",
        explanation: "Con el compás en el cruce de ejes, abertura 10 mm (radio), traza la circunferencia con línea gruesa.",
        measure: "R = 10",
        tool: "Compás",
        elements: [C(125, 142.5, 25, "visible")],
      },
      {
        title: "Líneas auxiliares de cota",
        explanation: "Prolonga con línea fina los bordes y el eje: salen 2 mm separadas de la pieza y sobrepasan 2 mm la línea de cota.",
        elements: [L(50, 76, 50, 48, "construction"), L(250, 76, 250, 48, "construction"), L(254, 80, 285, 80, "construction"), L(254, 205, 285, 205, "construction"), L(125, 209, 125, 240, "construction"), L(50, 209, 50, 240, "construction")],
      },
      {
        title: "Líneas de cota y cifras",
        explanation: "Traza las líneas de cota paralelas a la medida, con flechas en los extremos. La cifra va centrada y encima de la línea; en cotas verticales se lee desde la derecha.",
        measure: "80 · 50 · 30",
        elements: [
          L(50, 55, 250, 55, "dim", true),
          T(150, 50, "80", { anchor: "middle", color: "lavender" }),
          L(278, 80, 278, 205, "dim", true),
          T(290, 146, "50", { anchor: "middle", color: "lavender" }),
          L(50, 233, 125, 233, "dim", true),
          T(88, 228, "30", { anchor: "middle", color: "lavender" }),
        ],
      },
      {
        title: "Cota del diámetro",
        explanation: "Los diámetros se indican con Ø. Una línea de referencia inclinada apunta al círculo y la cifra se escribe horizontal.",
        measure: "Ø20",
        elements: [L(142.7, 124.8, 185, 100, "dim"), L(185, 100, 215, 100, "dim"), T(200, 95, "Ø20", { anchor: "middle", color: "lavender" })],
      },
    ],
  },

  isometrico: {
    id: "isometrico",
    title: "Cubo en perspectiva isométrica (arista 40)",
    viewBox: "0 0 300 280",
    steps: [
      {
        title: "Ejes isométricos",
        explanation: "Desde un punto O traza un eje vertical y dos ejes a 30° sobre la horizontal. Entre sí forman 120°.",
        measure: "30° · 120°",
        tool: "Escuadra 30°-60°",
        elements: [L(150, 230, 150, 40, "construction"), L(150, 230, 270, 160.7, "construction"), L(150, 230, 30, 160.7, "construction"), T(158, 245, "O", { color: "accent" }), T(212, 220, "30°", { color: "accent", size: 11 })],
      },
      {
        title: "Mide sobre los ejes",
        explanation: "Lleva la arista del cubo (40 mm, aquí 80 px) sobre cada eje desde O. En el isométrico simplificado se mide a escala real sobre los ejes.",
        measure: "40 sobre cada eje",
        elements: [L(150, 230, 219.3, 190, "visible"), L(150, 230, 80.7, 190, "visible"), L(150, 230, 150, 150, "visible")],
      },
      {
        title: "Aristas verticales",
        explanation: "Desde los extremos de los ejes inclinados, levanta verticales de 40. Las aristas paralelas en la pieza son paralelas en el dibujo.",
        elements: [L(219.3, 190, 219.3, 110, "visible"), L(80.7, 190, 80.7, 110, "visible")],
      },
      {
        title: "Cara superior",
        explanation: "Cierra la cara superior con paralelas a los ejes inclinados. Se forma un rombo: es un cuadrado visto en isométrico.",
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
