import type { DrawEl, Drawing, LineStyle } from "./drawings";

/**
 * Dibujos de los temas nuevos de Dibujo Técnico.
 * Convención de claves:
 *  - `<topicId>`        → ejercicio básico del tema (p. ej. "dib-escalas")
 *  - `<topicId>-reto`   → reto avanzado del tema
 * Usa el tipo Drawing de ./drawings (campos nuevos opcionales: unitsPerMm, level, brief y, por paso, why, tools, points).
 * Importa solo tipos desde ./drawings (sin valores) para no crear dependencias circulares.
 */

// helpers (coordenadas en unidades del dibujo) ---------------------------------
const r2 = (n: number) => Math.round(n * 100) / 100;
const L = (x1: number, y1: number, x2: number, y2: number, style: LineStyle, arrows = false): DrawEl => ({
  kind: "path",
  d: `M ${r2(x1)} ${r2(y1)} L ${r2(x2)} ${r2(y2)}`,
  style,
  arrows,
});
const C = (cx: number, cy: number, r: number, style: LineStyle): DrawEl => ({
  kind: "path",
  d: `M ${r2(cx - r)} ${r2(cy)} A ${r2(r)} ${r2(r)} 0 1 1 ${r2(cx + r)} ${r2(cy)} A ${r2(r)} ${r2(r)} 0 1 1 ${r2(cx - r)} ${r2(cy)}`,
  style,
});
const P = (d: string, style: LineStyle): DrawEl => ({ kind: "path", d, style });
const T = (x: number, y: number, text: string, opts: { size?: number; anchor?: "start" | "middle" | "end"; color?: "accent" | "dim" | "lavender" } = {}): DrawEl => ({
  kind: "text",
  x: r2(x),
  y: r2(y),
  text,
  ...opts,
});
/** Arco de centro (cx,cy) y radio r entre los ángulos a0→a1 (grados, sentido de la pantalla: y hacia abajo). */
const ARC = (cx: number, cy: number, r: number, a0: number, a1: number, style: LineStyle): DrawEl => {
  const p = (a: number) => [cx + r * Math.cos((a * Math.PI) / 180), cy + r * Math.sin((a * Math.PI) / 180)];
  const [x0, y0] = p(a0);
  const [x1, y1] = p(a1);
  const large = Math.abs(a1 - a0) > 180 ? 1 : 0;
  const sweep = a1 > a0 ? 1 : 0;
  return P(`M ${r2(x0)} ${r2(y0)} A ${r2(r)} ${r2(r)} 0 ${large} ${sweep} ${r2(x1)} ${r2(y1)}`, style);
};
const poly = (pts: number[][], close = true) => pts.map(([x, y], i) => `${i ? "L" : "M"} ${r2(x)} ${r2(y)}`).join(" ") + (close ? " Z" : "");
const rect = (x: number, y: number, w: number, h: number) => poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]]);

/* ------------------------------------------------------------------------- */
/* Escalas y formatos (1 unidad = 1 mm del papel)                             */
/* ------------------------------------------------------------------------- */
// Hoja A4 horizontal 297 × 210 colocada en (10,10).
const SX = 10;
const SY = 10;
const FRAME = { x: SX + 20, y: SY + 10, w: 297 - 30, h: 210 - 20 }; // recuadro
const CAJ = { x: SX + 297 - 10 - 120, y: SY + 210 - 10 - 30, w: 120, h: 30 }; // cajetín 120 × 30

const sheetBase: DrawEl[] = [P(rect(SX, SY, 297, 210), "construction"), P(rect(FRAME.x, FRAME.y, FRAME.w, FRAME.h), "visible")];
const cajetin = (escala: string): DrawEl[] => [
  P(rect(CAJ.x, CAJ.y, CAJ.w, CAJ.h), "visible"),
  L(CAJ.x, CAJ.y + 15, CAJ.x + CAJ.w, CAJ.y + 15, "visible"),
  L(CAJ.x + 60, CAJ.y + 15, CAJ.x + 60, CAJ.y + 30, "visible"),
  T(CAJ.x + 60, CAJ.y + 10, "PLACA DE ANCLAJE", { anchor: "middle", size: 6 }),
  T(CAJ.x + 4, CAJ.y + 25, "Nombre · Fecha", { size: 4.5, color: "dim" }),
  T(CAJ.x + 64, CAJ.y + 25, `Escala ${escala}`, { size: 5, color: "accent" }),
];

const ESCALAS: Drawing = {
  id: "dib-escalas",
  title: "Lámina A4: recuadro y cajetín",
  viewBox: "0 0 320 268",
  unitsPerMm: 1,
  level: "basico",
  brief: "Prepara una lámina A4 horizontal (297 × 210 mm) como pide la norma: recuadro con margen de 20 mm a la izquierda y 10 mm en el resto, cajetín de 120 × 30 mm y marcas de centrado. Es el «marco» de todos tus planos.",
  steps: [
    {
      title: "La hoja A4 horizontal",
      explanation: "Coloca la hoja apaisada y fíjala con cinta en las esquinas. El contorno fino representa el borde del papel.",
      measure: "297 × 210 mm",
      why: "Horizontal porque casi todas las piezas son más anchas que altas; así aprovechas mejor el espacio.",
      tool: "Regla",
      tools: ["regla"],
      elements: [P(rect(SX, SY, 297, 210), "construction"), T(SX + 148.5, SY + 222, "A4 · 297 × 210", { anchor: "middle", size: 6, color: "dim" })],
    },
    {
      title: "Recuadro (margen)",
      explanation: "Traza el recuadro con línea gruesa: 20 mm desde el borde izquierdo y 10 mm desde los otros tres. Mide con la regla desde cada borde y une con la escuadra para que las esquinas queden a 90°.",
      measure: "Izquierda 20 mm · arriba, derecha y abajo 10 mm",
      why: "Los 20 mm de la izquierda quedan libres para perforar o encuadernar sin tapar el dibujo. Los 10 mm de los demás bordes protegen el dibujo de roces y de la fotocopiadora.",
      tool: "Regla · escuadra · portaminas 0.5",
      tools: ["regla", "escuadra"],
      elements: [
        P(rect(FRAME.x, FRAME.y, FRAME.w, FRAME.h), "visible"),
        L(SX, SY + 120, FRAME.x, SY + 120, "dim", true),
        T(SX + 10, SY + 116, "20", { anchor: "middle", size: 5, color: "lavender" }),
        L(SX + 200, SY, SX + 200, FRAME.y, "dim", true),
        T(SX + 204, SY + 7, "10", { size: 5, color: "lavender" }),
      ],
    },
    {
      title: "Cajetín 120 × 30",
      explanation: "En la esquina inferior derecha, apoyado en el recuadro, dibuja un rectángulo de 120 × 30 mm. Divídelo con una horizontal a 15 mm y una vertical a 60 mm del borde izquierdo del cajetín.",
      measure: "120 × 30 mm · divisiones a 15 y 60 mm",
      why: "Abajo a la derecha porque al doblar o archivar la lámina es lo primero que se ve. 120 mm de ancho es suficiente para los datos y queda por debajo del máximo de 180 mm de la norma.",
      tool: "Regla · escuadra",
      tools: ["regla", "escuadra"],
      elements: [P(rect(CAJ.x, CAJ.y, CAJ.w, CAJ.h), "visible"), L(CAJ.x, CAJ.y + 15, CAJ.x + CAJ.w, CAJ.y + 15, "visible"), L(CAJ.x + 60, CAJ.y + 15, CAJ.x + 60, CAJ.y + 30, "visible")],
    },
    {
      title: "Rotula el cajetín",
      explanation: "Escribe el título con letras de 5 mm y el resto (nombre, fecha, escala) con letras de 3,5 mm, en mayúsculas normalizadas.",
      measure: "Título 5 mm · datos 3,5 mm",
      why: "Son alturas normalizadas de rotulación (2,5 · 3,5 · 5 · 7 mm): el título destaca y los datos se leen sin ocupar demasiado.",
      tool: "Portaminas 0.3 · plantilla de letras",
      tools: ["regla"],
      elements: [T(CAJ.x + 60, CAJ.y + 10, "MI PRIMERA LÁMINA", { anchor: "middle", size: 6 }), T(CAJ.x + 4, CAJ.y + 25, "Nombre · Fecha", { size: 4.5, color: "dim" }), T(CAJ.x + 64, CAJ.y + 25, "Escala 1:1", { size: 5, color: "accent" })],
    },
    {
      title: "Marcas de centrado",
      explanation: "En la mitad de cada lado de la hoja traza una marca corta que entre 5 mm dentro del recuadro.",
      measure: "En x = 148,5 mm y en y = 105 mm",
      why: "Marcan el centro de la hoja para alinearla al fotocopiar, escanear o doblar; 148,5 y 105 son la mitad de 297 y 210.",
      tool: "Regla",
      tools: ["regla"],
      elements: [
        L(SX + 148.5, SY, SX + 148.5, FRAME.y + 5, "visible"),
        L(SX + 148.5, SY + 210, SX + 148.5, FRAME.y + FRAME.h - 5, "visible"),
        L(SX, SY + 105, FRAME.x + 5, SY + 105, "visible"),
        L(SX + 297, SY + 105, FRAME.x + FRAME.w - 5, SY + 105, "visible"),
      ],
    },
  ],
};

// Reto: placa de 400 × 240 mm con agujeros, a escala 1:2.
const PL = { w: 200, h: 120 }; // 400 × 240 a 1:2
const PCX = FRAME.x + (FRAME.w - 0) / 2; // centro horizontal del área útil
const PCY = FRAME.y + (CAJ.y - FRAME.y) / 2; // centro vertical sobre el cajetín
const PX = PCX - PL.w / 2;
const PY = PCY - PL.h / 2;

const ESCALAS_RETO: Drawing = {
  id: "dib-escalas-reto",
  title: "Reto: placa de 400 × 240 mm a escala 1:2",
  viewBox: "0 0 320 268",
  unitsPerMm: 1,
  level: "reto",
  brief: "Dibuja una placa de 400 × 240 mm con un agujero central de Ø120 y dos agujeros de Ø40 a 60 mm de los bordes. A 1:1 no cabe (400 > 267 mm útiles), así que la dibujas a 1:2: 200 × 120 mm en el papel, pero las cotas dicen las medidas reales.",
  steps: [
    {
      title: "Lámina preparada",
      explanation: "Parte de una A4 con recuadro y cajetín, como en el ejercicio básico.",
      measure: "A4 · recuadro 20/10 mm · cajetín 120 × 30",
      why: "Siempre se empieza por el formato: así sabes cuánto espacio útil tienes antes de elegir la escala.",
      tool: "Regla · escuadra",
      tools: ["regla", "escuadra"],
      elements: [...sheetBase, ...cajetin("1:2")],
    },
    {
      title: "Elige la escala",
      explanation: "El área útil mide 267 mm de ancho y unos 160 mm de alto sobre el cajetín. La placa mide 400 × 240: a 1:1 se sale; a 1:2 queda de 200 × 120 y cabe con espacio para cotas.",
      measure: "400 × 240 → 1:2 → 200 × 120 mm",
      why: "Se elige la escala normalizada más grande que quepa (1:2) para que el dibujo se lea bien; 1:5 también cabría pero quedaría diminuto.",
      tool: "Cálculo",
      tools: [],
      elements: [T(PCX, FRAME.y + 9, "400 × 240 mm  →  1:2  →  200 × 120 mm", { anchor: "middle", size: 6.5, color: "accent" })],
    },
    {
      title: "Ejes de los agujeros",
      explanation: "Traza el eje horizontal de la placa y los ejes verticales de los tres agujeros con trazo y punto: en el centro y a 30 mm (60 reales) de cada borde.",
      measure: "Ejes a 30 mm del borde en el papel (60 mm reales)",
      why: "Primero los ejes: todo lo demás se apoya en ellos. 60 mm reales del borde dejan material suficiente alrededor del agujero de Ø40.",
      tool: "Regla · escuadra",
      tools: ["regla", "escuadra"],
      points: [
        { x: PCX, y: PCY, label: "O" },
        { x: PX + 30, y: PCY, label: "O₁" },
        { x: PX + PL.w - 30, y: PCY, label: "O₂" },
      ],
      elements: [L(PX - 8, PCY, PX + PL.w + 8, PCY, "axis"), L(PCX, PY - 8, PCX, PY + PL.h + 8, "axis"), L(PX + 30, PCY - 16, PX + 30, PCY + 16, "axis"), L(PX + PL.w - 30, PCY - 16, PX + PL.w - 30, PCY + 16, "axis")],
    },
    {
      title: "Contorno de la placa",
      explanation: "Rectángulo de 200 × 120 mm centrado en los ejes, con línea continua gruesa.",
      measure: "200 × 120 mm en el papel",
      why: "400 / 2 = 200 y 240 / 2 = 120: a escala 1:2 todo se divide entre 2.",
      tool: "Regla · escuadra · portaminas 0.5",
      tools: ["regla", "escuadra"],
      elements: [P(rect(PX, PY, PL.w, PL.h), "visible")],
    },
    {
      title: "Agujeros",
      explanation: "Con el compás: agujero central de radio 30 mm (Ø120 real) y dos agujeros de radio 10 mm (Ø40 real).",
      measure: "r = 30 mm y r = 10 mm en el papel",
      why: "Ø120 real → radio 60 → a 1:2 son 30 mm. Ø40 → radio 20 → 10 mm. Mide la abertura del compás sobre la regla.",
      tool: "Compás · regla",
      tools: ["compas", "regla"],
      points: [
        { x: PCX, y: PCY, label: "O" },
        { x: PX + 30, y: PCY, label: "O₁" },
        { x: PX + PL.w - 30, y: PCY, label: "O₂" },
      ],
      elements: [C(PCX, PCY, 30, "visible"), C(PX + 30, PCY, 10, "visible"), C(PX + PL.w - 30, PCY, 10, "visible")],
    },
    {
      title: "Cotas con medidas reales",
      explanation: "Acota el ancho, el alto y los diámetros. Aunque en el papel midan la mitad, escribe 400, 240, Ø120 y Ø40.",
      measure: "Cotas: 400 · 240 · Ø120 · 2× Ø40",
      why: "Quien fabrique la pieza no debe hacer cálculos: la cota siempre dice la medida real. La escala 1:2 ya está escrita en el cajetín.",
      tool: "Regla · portaminas 0.3",
      tools: ["regla"],
      elements: [
        L(PX, PY - 3, PX, PY - 14, "construction"),
        L(PX + PL.w, PY - 3, PX + PL.w, PY - 14, "construction"),
        L(PX, PY - 10, PX + PL.w, PY - 10, "dim", true),
        T(PCX, PY - 12, "400", { anchor: "middle", size: 6, color: "lavender" }),
        L(PX - 3, PY, PX - 14, PY, "construction"),
        L(PX - 3, PY + PL.h, PX - 14, PY + PL.h, "construction"),
        L(PX - 10, PY, PX - 10, PY + PL.h, "dim", true),
        T(PX - 12, PCY + 2, "240", { anchor: "end", size: 6, color: "lavender" }),
        T(PCX + 22, PCY - 22, "Ø120", { anchor: "start", size: 6, color: "lavender" }),
        T(PX + 30, PCY + 20, "2× Ø40", { anchor: "middle", size: 5.5, color: "lavender" }),
      ],
    },
  ],
};

/* ------------------------------------------------------------------------- */
/* Construcciones geométricas (1 unidad = 1 mm)                               */
/* ------------------------------------------------------------------------- */
const AX = 90;
const BX = 210;
const ABY = 150;
const RC = 80; // abertura del compás
const cutH = Math.sqrt(RC * RC - 60 * 60); // altura de los cortes (≈ 52,9)

const CONSTRUCCIONES: Drawing = {
  id: "dib-construcciones",
  title: "Mediatriz de un segmento de 120 mm",
  viewBox: "0 0 300 240",
  unitsPerMm: 1,
  level: "basico",
  brief: "Traza la mediatriz de un segmento AB de 120 mm usando solo regla y compás, con una abertura de 80 mm. Encontrarás el punto medio sin medirlo.",
  steps: [
    {
      title: "Segmento AB = 120 mm",
      explanation: "Traza una recta horizontal y marca A y B a 120 mm. Repásalo con línea gruesa.",
      measure: "AB = 120 mm",
      why: "120 mm es fácil de medir con la regla y su mitad (60) es redonda, así puedes comprobar el resultado al final.",
      tool: "Regla · portaminas 0.5",
      tools: ["regla"],
      points: [
        { x: AX, y: ABY, label: "A" },
        { x: BX, y: ABY, label: "B" },
      ],
      elements: [L(AX, ABY, BX, ABY, "visible"), T(AX - 6, ABY + 4, "A", { anchor: "end", color: "accent" }), T(BX + 6, ABY + 4, "B", { color: "accent" })],
    },
    {
      title: "Arco desde A (r = 80)",
      explanation: "Abre el compás 80 mm, pincha en A y traza un arco largo que pase por encima y por debajo del segmento.",
      measure: "Abertura 80 mm",
      why: "La abertura debe ser MAYOR que la mitad (60 mm) para que los arcos se corten. Con 80 mm los cortes quedan bien separados del segmento y la recta sale precisa.",
      tool: "Compás · regla",
      tools: ["compas", "regla"],
      points: [{ x: AX, y: ABY, label: "A" }],
      elements: [ARC(AX, ABY, RC, -55, 55, "construction")],
    },
    {
      title: "Arco desde B (misma abertura)",
      explanation: "Sin tocar el compás, pincha en B y traza el arco simétrico. Los dos arcos se cortan arriba y abajo.",
      measure: "Abertura 80 mm (sin cambiarla)",
      why: "Con el mismo radio, cada corte está a 80 mm de A y a 80 mm de B: es equidistante de los dos extremos.",
      tool: "Compás",
      tools: ["compas"],
      points: [{ x: BX, y: ABY, label: "B" }],
      elements: [ARC(BX, ABY, RC, 235, 125, "construction"), T(156, ABY - cutH - 4, "P", { color: "accent" }), T(156, ABY + cutH + 10, "Q", { color: "accent" })],
    },
    {
      title: "Une los cortes",
      explanation: "Con la regla, une P y Q. Esa recta es la mediatriz: perpendicular a AB y por su punto medio M.",
      measure: "Recta PQ ⟂ AB",
      why: "Dos puntos equidistantes de A y B bastan para definir la recta de todos los puntos equidistantes.",
      tool: "Regla",
      tools: ["regla"],
      elements: [L(150, ABY - cutH - 12, 150, ABY + cutH + 12, "accent"), T(155, ABY - 4, "M", { color: "lavender" })],
    },
    {
      title: "Comprueba: AM = MB = 60",
      explanation: "Mide desde A hasta M y desde M hasta B con la regla.",
      measure: "AM = MB = 60 mm",
      why: "Si mides 60 y 60, la construcción está bien. Si no, revisa que el compás no se haya cerrado entre un arco y otro.",
      tool: "Regla",
      tools: ["regla"],
      elements: [L(AX, ABY + 18, 150, ABY + 18, "dim", true), L(150, ABY + 18, BX, ABY + 18, "dim", true), T(120, ABY + 15, "60", { anchor: "middle", color: "lavender" }), T(180, ABY + 15, "60", { anchor: "middle", color: "lavender" })],
    },
  ],
};

// Reto: Tales, dividir 130 mm en 5 partes.
const TA = { x: 50, y: 180 };
const TB = { x: TA.x + 130, y: 180 };
const TU = 20; // tramo auxiliar
const ang = (30 * Math.PI) / 180;
const tp = (k: number) => ({ x: TA.x + TU * k * Math.cos(ang), y: TA.y - TU * k * Math.sin(ang) });

const CONSTRUCCIONES_RETO: Drawing = {
  id: "dib-construcciones-reto",
  title: "Reto: dividir 130 mm en 5 partes iguales (Tales)",
  viewBox: "0 0 260 220",
  unitsPerMm: 1,
  level: "reto",
  brief: "Divide un segmento AB de 130 mm en 5 partes iguales sin medir 26 mm: usarás una semirrecta auxiliar a 30°, cinco tramos de 20 mm y paralelas (teorema de Tales).",
  steps: [
    {
      title: "Segmento AB = 130 mm",
      explanation: "Traza AB de 130 mm con línea gruesa.",
      measure: "AB = 130 mm",
      why: "130 / 5 = 26 mm: con la regla es fácil equivocarse por medio milímetro en cada tramo y acumular error; Tales lo reparte exacto.",
      tool: "Regla",
      tools: ["regla"],
      points: [
        { x: TA.x, y: TA.y, label: "A" },
        { x: TB.x, y: TB.y, label: "B" },
      ],
      elements: [L(TA.x, TA.y, TB.x, TB.y, "visible"), T(TA.x - 5, TA.y + 4, "A", { anchor: "end", color: "accent" }), T(TB.x + 5, TB.y + 4, "B", { color: "accent" })],
    },
    {
      title: "Semirrecta auxiliar a 30°",
      explanation: "Desde A traza una línea fina a 30° con el cartabón apoyado en la regla.",
      measure: "30° respecto a AB · unos 130 mm de largo",
      why: "30° es el ángulo del cartabón y deja la auxiliar ni muy cerrada (cortes imprecisos) ni muy abierta (las paralelas serían largas).",
      tool: "Cartabón · regla",
      tools: ["cartabon", "regla"],
      elements: [L(TA.x, TA.y, TA.x + 135 * Math.cos(ang), TA.y - 135 * Math.sin(ang), "construction"), T(TA.x + 26, TA.y - 4, "30°", { size: 7, color: "dim" })],
    },
    {
      title: "Cinco tramos de 20 mm",
      explanation: "Abre el compás 20 mm y, desde A, marca 5 tramos consecutivos sobre la auxiliar: 1, 2, 3, 4 y 5.",
      measure: "5 × 20 mm = 100 mm",
      why: "El tamaño del tramo no importa, solo que sean IGUALES. 20 mm es un número cómodo y los 5 tramos caben en la auxiliar.",
      tool: "Compás · regla",
      tools: ["compas", "regla"],
      points: [1, 2, 3, 4, 5].map((k) => ({ ...tp(k), label: String(k) })),
      elements: [1, 2, 3, 4, 5].flatMap((k) => {
        const p = tp(k);
        return [C(p.x, p.y, 1.6, "accent"), T(p.x - 3, p.y - 5, String(k), { anchor: "end", size: 7, color: "accent" })];
      }),
    },
    {
      title: "Une 5 con B",
      explanation: "Con la regla, une la marca 5 con el extremo B.",
      measure: "Recta 5–B",
      why: "Esta recta fija la dirección de todas las paralelas: es la que «transporta» la división de la auxiliar al segmento.",
      tool: "Regla",
      tools: ["regla"],
      elements: [L(tp(5).x, tp(5).y, TB.x, TB.y, "accent")],
    },
    {
      title: "Paralelas por 1, 2, 3 y 4",
      explanation: "Apoya la escuadra en la recta 5–B y la regla debajo; desliza la escuadra hasta cada marca y traza la paralela hasta AB.",
      measure: "4 paralelas a 5–B",
      why: "Por el teorema de Tales, las paralelas cortan AB en tramos proporcionales a los de la auxiliar: como allí son iguales, aquí también.",
      tool: "Escuadra · regla (deslizando)",
      tools: ["escuadra", "regla"],
      elements: [1, 2, 3, 4].map((k) => L(tp(k).x, tp(k).y, TA.x + 26 * k, TA.y, "construction")),
    },
    {
      title: "Resultado: 5 × 26 mm",
      explanation: "Marca los cortes sobre AB y comprueba con la regla: cada parte mide 26 mm.",
      measure: "130 / 5 = 26 mm",
      why: "Comprobar al final te dice si deslizaste bien la escuadra: un error se nota como una parte más larga que las demás.",
      tool: "Regla",
      tools: ["regla"],
      elements: [
        ...[1, 2, 3, 4].map((k) => L(TA.x + 26 * k, TA.y - 4, TA.x + 26 * k, TA.y + 4, "visible")),
        L(TA.x, TA.y + 14, TA.x + 26, TA.y + 14, "dim", true),
        T(TA.x + 13, TA.y + 11, "26", { anchor: "middle", size: 7, color: "lavender" }),
      ],
    },
  ],
};

/* ------------------------------------------------------------------------- */
/* Tangencias (básico 1 u = 1 mm; reto 1,5 u = 1 mm)                          */
/* ------------------------------------------------------------------------- */
const TO = { x: 140, y: 135 };
const TR = 50;
const TT = { x: TO.x + TR * Math.cos(-Math.PI / 4), y: TO.y + TR * Math.sin(-Math.PI / 4) };
const td = { x: Math.SQRT1_2, y: Math.SQRT1_2 }; // dirección de la tangente
const rd = { x: -Math.SQRT1_2, y: Math.SQRT1_2 }; // de T hacia O

const TANGENCIAS: Drawing = {
  id: "dib-tangencias",
  title: "Recta tangente por un punto T",
  viewBox: "0 0 300 240",
  unitsPerMm: 1,
  level: "basico",
  brief: "Dibuja una circunferencia de R 50 mm y la recta tangente en un punto T situado a 45°. Comprobarás que la tangente es perpendicular al radio.",
  steps: [
    {
      title: "Ejes y circunferencia R 50",
      explanation: "Traza los ejes con trazo y punto y, desde el centro O, la circunferencia de radio 50 mm.",
      measure: "R = 50 mm",
      why: "R 50 da un círculo grande y fácil de medir; los 45° caen en un punto cómodo para trazar con la escuadra.",
      tool: "Compás · regla",
      tools: ["compas", "regla"],
      points: [{ x: TO.x, y: TO.y, label: "O" }],
      elements: [L(TO.x - 65, TO.y, TO.x + 65, TO.y, "axis"), L(TO.x, TO.y - 65, TO.x, TO.y + 65, "axis"), C(TO.x, TO.y, TR, "visible"), T(TO.x - 6, TO.y + 10, "O", { color: "accent" })],
    },
    {
      title: "Punto T y radio OT",
      explanation: "Con la escuadra de 45° apoyada en el eje horizontal, traza el radio que sale de O a 45° hacia arriba a la derecha. Donde corta la circunferencia está T.",
      measure: "Radio a 45°",
      why: "45° se traza directo con la escuadra, sin transportador, y deja T lejos de los ejes.",
      tool: "Escuadra 45° · regla",
      tools: ["escuadra", "regla"],
      points: [{ x: TT.x, y: TT.y, label: "T" }],
      elements: [L(TO.x, TO.y, TT.x, TT.y, "construction"), C(TT.x, TT.y, 1.8, "accent"), T(TT.x + 5, TT.y - 4, "T", { color: "accent" })],
    },
    {
      title: "Perpendicular al radio en T",
      explanation: "Apoya un cateto de la escuadra sobre el radio OT y desliza la regla; con el otro cateto traza la recta que pasa por T.",
      measure: "90° con OT",
      why: "La tangente siempre forma 90° con el radio en el punto de contacto: por eso basta una escuadra.",
      tool: "Escuadra · regla",
      tools: ["escuadra", "regla"],
      elements: [L(TT.x - 85 * td.x, TT.y - 85 * td.y, TT.x + 75 * td.x, TT.y + 75 * td.y, "visible")],
    },
    {
      title: "Marca el ángulo recto",
      explanation: "Dibuja el pequeño cuadrado del ángulo recto en T para dejar claro que es perpendicular.",
      measure: "Lado del símbolo: 8 mm",
      why: "El símbolo de 90° le dice al lector que el ángulo es exacto y no aproximado.",
      tool: "Portaminas 0.3",
      tools: ["regla"],
      elements: [
        P(
          `M ${r2(TT.x + 8 * rd.x)} ${r2(TT.y + 8 * rd.y)} L ${r2(TT.x + 8 * rd.x + 8 * td.x)} ${r2(TT.y + 8 * rd.y + 8 * td.y)} L ${r2(TT.x + 8 * td.x)} ${r2(TT.y + 8 * td.y)}`,
          "accent",
        ),
        T(TT.x + 14, TT.y + 22, "90°", { color: "accent" }),
      ],
    },
  ],
};

// Reto: enlace exterior de dos circunferencias (R25 y R15, centros a 90) con arco R40.
const U = 1.5;
const O1 = { x: 70, y: 175 };
const O2 = { x: O1.x + 90 * U, y: O1.y };
const R1 = 25;
const R2 = 15;
const RE = 40;
const d1 = R1 + RE; // 65
const d2 = R2 + RE; // 55
const ex = (d1 * d1 - d2 * d2 + 90 * 90) / (2 * 90); // ≈ 51,67 mm
const ey = Math.sqrt(d1 * d1 - ex * ex); // ≈ 39,44 mm
const O3 = { x: O1.x + ex * U, y: O1.y - ey * U };
const T1 = { x: O1.x + ((O3.x - O1.x) * R1) / d1, y: O1.y + ((O3.y - O1.y) * R1) / d1 };
const T2 = { x: O2.x + ((O3.x - O2.x) * R2) / d2, y: O2.y + ((O3.y - O2.y) * R2) / d2 };
const deg = (p: { x: number; y: number }, c: { x: number; y: number }) => (Math.atan2(p.y - c.y, p.x - c.x) * 180) / Math.PI;

const TANGENCIAS_RETO: Drawing = {
  id: "dib-tangencias-reto",
  title: "Reto: enlace exterior de dos circunferencias",
  viewBox: "0 0 300 240",
  unitsPerMm: U,
  level: "reto",
  brief: "Dos circunferencias de R 25 y R 15 mm tienen sus centros a 90 mm. Únelas por arriba con un arco de R 40 mm tangente a las dos, como el perfil de una biela.",
  steps: [
    {
      title: "Centros O₁ y O₂ a 90 mm",
      explanation: "Traza el eje horizontal y marca O₁ y O₂ separados 90 mm. Dibuja sus ejes verticales.",
      measure: "O₁O₂ = 90 mm",
      why: "90 mm deja un hueco de 50 mm entre las circunferencias (90 − 25 − 15): el arco de enlace tiene espacio para curvarse con suavidad.",
      tool: "Regla · escuadra",
      tools: ["regla", "escuadra"],
      points: [
        { x: O1.x, y: O1.y, label: "O₁" },
        { x: O2.x, y: O2.y, label: "O₂" },
      ],
      elements: [
        L(O1.x - 45, O1.y, O2.x + 35, O2.y, "axis"),
        L(O1.x, O1.y - 45, O1.x, O1.y + 45, "axis"),
        L(O2.x, O2.y - 30, O2.x, O2.y + 30, "axis"),
        T(O1.x - 4, O1.y + 12, "O₁", { anchor: "end", color: "accent" }),
        T(O2.x + 4, O2.y + 12, "O₂", { color: "accent" }),
        L(O1.x, O1.y + 52, O2.x, O2.y + 52, "dim", true),
        T((O1.x + O2.x) / 2, O1.y + 49, "90", { anchor: "middle", color: "lavender" }),
      ],
    },
    {
      title: "Circunferencias R 25 y R 15",
      explanation: "Con el compás, traza la circunferencia de R 25 en O₁ y la de R 15 en O₂.",
      measure: "R₁ = 25 mm · R₂ = 15 mm",
      why: "Son los dos ojos de la pieza (por ejemplo, los agujeros de una biela con su material alrededor).",
      tool: "Compás · regla",
      tools: ["compas", "regla"],
      points: [
        { x: O1.x, y: O1.y, label: "O₁" },
        { x: O2.x, y: O2.y, label: "O₂" },
      ],
      elements: [C(O1.x, O1.y, R1 * U, "visible"), C(O2.x, O2.y, R2 * U, "visible")],
    },
    {
      title: "Lugar del centro: arcos R 65 y R 55",
      explanation: "Abre el compás a 65 mm (25 + 40) y traza un arco desde O₁; luego a 55 mm (15 + 40) desde O₂. Donde se cortan está O₃, el centro del enlace.",
      measure: "R 65 desde O₁ · R 55 desde O₂",
      why: "Para ser tangente por fuera, el centro del arco debe estar a la suma de radios de cada centro: 25 + 40 = 65 y 15 + 40 = 55.",
      tool: "Compás · regla",
      tools: ["compas", "regla"],
      points: [
        { x: O1.x, y: O1.y, label: "O₁" },
        { x: O2.x, y: O2.y, label: "O₂" },
      ],
      elements: [ARC(O1.x, O1.y, d1 * U, deg(O3, O1) - 14, deg(O3, O1) + 14, "construction"), ARC(O2.x, O2.y, d2 * U, deg(O3, O2) - 14, deg(O3, O2) + 14, "construction"), C(O3.x, O3.y, 1.8, "accent"), T(O3.x, O3.y - 7, "O₃", { anchor: "middle", color: "accent" })],
    },
    {
      title: "Puntos de tangencia T₁ y T₂",
      explanation: "Une O₃ con O₁ y con O₂ (línea fina). Donde esas rectas cortan las circunferencias están T₁ y T₂.",
      measure: "T₁ sobre O₃O₁ · T₂ sobre O₃O₂",
      why: "En dos curvas tangentes, los centros y el punto de contacto están siempre alineados.",
      tool: "Regla",
      tools: ["regla"],
      points: [
        { x: T1.x, y: T1.y, label: "T₁" },
        { x: T2.x, y: T2.y, label: "T₂" },
      ],
      elements: [L(O3.x, O3.y, O1.x, O1.y, "construction"), L(O3.x, O3.y, O2.x, O2.y, "construction"), C(T1.x, T1.y, 1.8, "accent"), C(T2.x, T2.y, 1.8, "accent"), T(T1.x - 5, T1.y - 3, "T₁", { anchor: "end", color: "accent" }), T(T2.x + 5, T2.y - 3, "T₂", { color: "accent" })],
    },
    {
      title: "Arco de enlace R 40",
      explanation: "Con el compás abierto a 40 mm y la aguja en O₃, traza el arco SOLO desde T₁ hasta T₂ con línea gruesa.",
      measure: "R = 40 mm",
      why: "R 40 es mayor que la mitad del hueco (50 / 2 = 25 mm); con un radio menor el arco no podría tocar las dos circunferencias.",
      tool: "Compás",
      tools: ["compas", "regla"],
      points: [{ x: O3.x, y: O3.y, label: "O₃" }],
      elements: [P(`M ${r2(T1.x)} ${r2(T1.y)} A ${r2(RE * U)} ${r2(RE * U)} 0 0 0 ${r2(T2.x)} ${r2(T2.y)}`, "visible"), T(O3.x + 6, O3.y + 26, "R40", { color: "lavender" })],
    },
    {
      title: "Cotas de radios",
      explanation: "Acota los tres radios y la distancia entre centros.",
      measure: "R25 · R15 · R40 · 90",
      why: "Con estas cuatro medidas cualquiera puede reconstruir el perfil; las construcciones auxiliares no se acotan.",
      tool: "Portaminas 0.3",
      tools: ["regla"],
      elements: [T(O1.x - R1 * U - 2, O1.y - R1 * U + 4, "R25", { anchor: "end", color: "lavender" }), T(O2.x + R2 * U + 3, O2.y - R2 * U, "R15", { color: "lavender" })],
    },
  ],
};

/* ------------------------------------------------------------------------- */
/* Polígonos regulares (2 u = 1 mm)                                           */
/* ------------------------------------------------------------------------- */
const PO = { x: 150, y: 135 };
const PR = 80; // R 40 mm
const PC = { x: PO.x, y: PO.y - PR };
const PM = { x: PO.x + PR / 2, y: PO.y };
const PMC = Math.hypot(PC.x - PM.x, PC.y - PM.y);
const PN = { x: PM.x - PMC, y: PO.y };
const pent = [-90, -18, 54, 126, 198].map((a) => [PO.x + PR * Math.cos((a * Math.PI) / 180), PO.y + PR * Math.sin((a * Math.PI) / 180)]);

const POLIGONOS: Drawing = {
  id: "dib-poligonos",
  title: "Pentágono inscrito en Ø 80",
  viewBox: "0 0 300 260",
  unitsPerMm: 2,
  level: "basico",
  brief: "Construye un pentágono regular inscrito en una circunferencia de Ø 80 mm (R 40) con el método exacto de la mediatriz del radio. El lado saldrá ≈ 47 mm.",
  steps: [
    {
      title: "Ejes y circunferencia R 40",
      explanation: "Traza los ejes y, desde O, la circunferencia de R 40 mm. Marca C (arriba) y A (derecha).",
      measure: "R = 40 mm (Ø 80)",
      why: "Ø 80 cabe holgado en media lámina y el lado (≈ 47 mm) es lo bastante grande para medirlo con la regla.",
      tool: "Compás · regla",
      tools: ["compas", "regla"],
      points: [{ x: PO.x, y: PO.y, label: "O" }],
      elements: [L(PO.x - 100, PO.y, PO.x + 100, PO.y, "axis"), L(PO.x, PO.y - 100, PO.x, PO.y + 100, "axis"), C(PO.x, PO.y, PR, "construction"), T(PC.x + 5, PC.y - 4, "C", { color: "accent" }), T(PO.x + PR + 4, PO.y - 4, "A", { color: "accent" }), T(PO.x - 5, PO.y + 12, "O", { anchor: "end", color: "accent" })],
    },
    {
      title: "Mediatriz del radio OA → M",
      explanation: "Con abertura de 25 mm traza arcos desde O y desde A; une los cortes. Donde la mediatriz corta OA está M, a 20 mm de O.",
      measure: "Abertura 25 mm · OM = 20 mm",
      why: "25 mm es mayor que la mitad de OA (20 mm), así los arcos se cortan. M es el punto medio del radio.",
      tool: "Compás · regla",
      tools: ["compas", "regla"],
      points: [
        { x: PO.x, y: PO.y, label: "O" },
        { x: PO.x + PR, y: PO.y, label: "A" },
      ],
      elements: [ARC(PO.x, PO.y, 50, -45, -30, "construction"), ARC(PO.x, PO.y, 50, 30, 45, "construction"), ARC(PO.x + PR, PO.y, 50, 225, 210, "construction"), ARC(PO.x + PR, PO.y, 50, 150, 135, "construction"), L(PM.x, PO.y - 38, PM.x, PO.y + 38, "construction"), C(PM.x, PM.y, 1.8, "accent"), T(PM.x + 4, PM.y + 12, "M", { color: "accent" })],
    },
    {
      title: "Arco de centro M y radio MC → N",
      explanation: "Pincha en M, abre hasta C y traza el arco hasta cortar el eje horizontal a la izquierda: ese punto es N.",
      measure: "MC ≈ 44,7 mm",
      why: "MC = √(20² + 40²) ≈ 44,7 mm. Esta distancia construye la proporción áurea del pentágono: no hace falta medirla, la copia el compás.",
      tool: "Compás",
      tools: ["compas"],
      points: [
        { x: PM.x, y: PM.y, label: "M" },
        { x: PC.x, y: PC.y, label: "C" },
      ],
      elements: [P(`M ${r2(PC.x)} ${r2(PC.y)} A ${r2(PMC)} ${r2(PMC)} 0 0 0 ${r2(PN.x)} ${r2(PN.y)}`, "construction"), C(PN.x, PN.y, 1.8, "accent"), T(PN.x - 4, PN.y + 12, "N", { anchor: "end", color: "accent" })],
    },
    {
      title: "CN es el lado",
      explanation: "Une C con N: ese segmento es el lado del pentágono.",
      measure: "Lado ≈ 47,0 mm",
      why: "Lado = 2 · R · sen 36° = 2 · 40 · 0,588 ≈ 47,0 mm. Si mides algo muy distinto, revisa M.",
      tool: "Regla",
      tools: ["regla"],
      elements: [L(PC.x, PC.y, PN.x, PN.y, "accent")],
    },
    {
      title: "Lleva el lado 5 veces",
      explanation: "Abre el compás a CN y, desde C, marca vértices sucesivos sobre la circunferencia. Une los 5 con línea gruesa.",
      measure: "Abertura = CN ≈ 47 mm",
      why: "Copiar el lado con el compás evita sumar errores de regla; si el quinto arco cae justo en C, el pentágono es exacto.",
      tool: "Compás · regla · portaminas 0.5",
      tools: ["compas", "regla"],
      points: pent.map(([x, y]) => ({ x, y })),
      elements: [P(poly(pent), "visible")],
    },
    {
      title: "Acota",
      explanation: "Acota el diámetro de la circunferencia y el ángulo central (72°).",
      measure: "Ø80 · 72°",
      why: "Con Ø80 y el número de lados la pieza queda definida; el lado es una medida derivada.",
      tool: "Portaminas 0.3",
      tools: ["regla"],
      elements: [T(PO.x + 58, PO.y + 82, "Ø80", { color: "lavender" }), T(PO.x + 12, PO.y - 24, "72°", { color: "lavender" })],
    },
  ],
};

// Reto: octógono desde un cuadrado de 80 mm.
const SQ = { x: 70, y: 50, a: 160 }; // 80 mm a 2 u/mm
const HD = (SQ.a * Math.SQRT2) / 2; // media diagonal
const oct = [
  [SQ.x + SQ.a - HD, SQ.y],
  [SQ.x + HD, SQ.y],
  [SQ.x + SQ.a, SQ.y + SQ.a - HD],
  [SQ.x + SQ.a, SQ.y + HD],
  [SQ.x + HD, SQ.y + SQ.a],
  [SQ.x + SQ.a - HD, SQ.y + SQ.a],
  [SQ.x, SQ.y + HD],
  [SQ.x, SQ.y + SQ.a - HD],
];

const POLIGONOS_RETO: Drawing = {
  id: "dib-poligonos-reto",
  title: "Reto: octógono desde un cuadrado de 80 mm",
  viewBox: "0 0 300 260",
  unitsPerMm: 2,
  level: "reto",
  brief: "Partiendo de un cuadrado de 80 mm (como una barra cuadrada que vas a mecanizar), construye el octógono regular recortando las esquinas con arcos. El lado debe salir 80 · (√2 − 1) ≈ 33,1 mm.",
  steps: [
    {
      title: "Cuadrado de 80 mm y diagonales",
      explanation: "Dibuja el cuadrado de 80 × 80 mm con línea fina y traza sus dos diagonales: se cortan en el centro O.",
      measure: "80 × 80 mm",
      why: "80 mm es la sección de la barra; las diagonales dan el centro y la distancia esquina-centro, que es el radio de los arcos.",
      tool: "Regla · escuadra",
      tools: ["regla", "escuadra"],
      points: [
        { x: SQ.x, y: SQ.y },
        { x: SQ.x + SQ.a, y: SQ.y },
        { x: SQ.x + SQ.a, y: SQ.y + SQ.a },
        { x: SQ.x, y: SQ.y + SQ.a },
      ],
      elements: [P(rect(SQ.x, SQ.y, SQ.a, SQ.a), "construction"), L(SQ.x, SQ.y, SQ.x + SQ.a, SQ.y + SQ.a, "construction"), L(SQ.x + SQ.a, SQ.y, SQ.x, SQ.y + SQ.a, "construction")],
    },
    {
      title: "Arcos desde las esquinas superiores",
      explanation: "Abre el compás desde una esquina hasta O (media diagonal ≈ 56,6 mm). Traza el arco desde cada esquina de arriba hasta que corte los dos lados.",
      measure: "Radio = media diagonal ≈ 56,6 mm",
      why: "40 · √2 ≈ 56,6 mm. El arco que pasa por O corta cada lado a 56,6 mm de su esquina, es decir, a 80 − 56,6 = 23,4 mm de la esquina vecina: esos 23,4 mm son lo que se recorta en cada esquina.",
      tool: "Compás",
      tools: ["compas", "regla"],
      points: [
        { x: SQ.x, y: SQ.y },
        { x: SQ.x + SQ.a, y: SQ.y },
      ],
      elements: [ARC(SQ.x, SQ.y, HD, 0, 90, "construction"), ARC(SQ.x + SQ.a, SQ.y, HD, 180, 90, "construction")],
    },
    {
      title: "Arcos desde las esquinas inferiores",
      explanation: "Repite con las dos esquinas de abajo sin cambiar la abertura.",
      measure: "Misma abertura ≈ 56,6 mm",
      why: "Las cuatro esquinas son iguales: con la misma abertura los ocho cortes quedan simétricos.",
      tool: "Compás",
      tools: ["compas"],
      points: [
        { x: SQ.x + SQ.a, y: SQ.y + SQ.a },
        { x: SQ.x, y: SQ.y + SQ.a },
      ],
      elements: [ARC(SQ.x + SQ.a, SQ.y + SQ.a, HD, 270, 180, "construction"), ARC(SQ.x, SQ.y + SQ.a, HD, 270, 360, "construction")],
    },
    {
      title: "Une los 8 puntos",
      explanation: "Los cortes de los arcos con los lados son los 8 vértices. Únelos en orden con línea gruesa.",
      measure: "Lado ≈ 33,1 mm",
      why: "Los lados rectos quedan de 80 − 2 · 23,43 ≈ 33,1 mm y los inclinados también: 23,43 · √2 ≈ 33,1. Por eso el octógono es regular.",
      tool: "Regla · portaminas 0.5",
      tools: ["regla"],
      points: oct.map(([x, y]) => ({ x, y })),
      elements: [P(poly(oct), "visible")],
    },
    {
      title: "Comprueba y acota",
      explanation: "Mide un lado recto y uno inclinado: deben medir lo mismo. Acota el ancho entre caras (80) y el lado.",
      measure: "80 entre caras · lado 33,1",
      why: "«Entre caras» (80) es la medida que usa el taller para elegir la llave o la barra; el lado sirve para comprobar.",
      tool: "Regla",
      tools: ["regla"],
      elements: [
        L(SQ.x, SQ.y + SQ.a + 6, SQ.x, SQ.y + SQ.a + 20, "construction"),
        L(SQ.x + SQ.a, SQ.y + SQ.a + 6, SQ.x + SQ.a, SQ.y + SQ.a + 20, "construction"),
        L(SQ.x, SQ.y + SQ.a + 16, SQ.x + SQ.a, SQ.y + SQ.a + 16, "dim", true),
        T(SQ.x + SQ.a / 2, SQ.y + SQ.a + 13, "80", { anchor: "middle", color: "lavender" }),
        L(oct[0][0], SQ.y - 12, oct[1][0], SQ.y - 12, "dim", true),
        T((oct[0][0] + oct[1][0]) / 2, SQ.y - 15, "33,1", { anchor: "middle", color: "lavender" }),
      ],
    },
  ],
};

/* ------------------------------------------------------------------------- */
/* Perspectiva caballera (2 u = 1 mm)                                         */
/* ------------------------------------------------------------------------- */
const DP = 30 * 2; // 60 mm de profundidad × 0,5 → 30 mm → 60 u
const DX = DP * Math.SQRT1_2;
const DY = -DP * Math.SQRT1_2;
const back = (p: number[]) => [p[0] + DX, p[1] + DY];
const CF = [
  [60, 220],
  [180, 220],
  [180, 100],
  [60, 100],
];
const CB = CF.map(back);

const CABALLERA: Drawing = {
  id: "dib-caballera",
  title: "Cubo de 60 mm en caballera",
  viewBox: "0 0 300 260",
  unitsPerMm: 2,
  level: "basico",
  brief: "Dibuja un cubo de 60 mm en perspectiva caballera con fugas a 45° y coeficiente de reducción 0,5: la profundidad de 60 mm se dibuja de 30 mm.",
  steps: [
    {
      title: "Cara frontal 60 × 60",
      explanation: "Dibuja el cuadrado frontal con sus medidas reales y línea gruesa.",
      measure: "60 × 60 mm",
      why: "En caballera la cara frontal está en verdadera magnitud: se dibuja tal cual mide.",
      tool: "Regla · escuadra",
      tools: ["regla", "escuadra"],
      points: CF.map(([x, y]) => ({ x, y })),
      elements: [P(poly(CF), "visible")],
    },
    {
      title: "Fugas a 45°",
      explanation: "Desde los vértices superiores y el inferior derecho, traza líneas finas a 45° con la escuadra apoyada en la regla.",
      measure: "45° respecto a la horizontal",
      why: "45° es el ángulo de la escuadra: todas las fugas salen paralelas sin transportador.",
      tool: "Escuadra 45° · regla",
      tools: ["escuadra", "regla"],
      elements: [CF[3], CF[2], CF[1]].map(([x, y]) => L(x, y, x + 90 * Math.SQRT1_2, y - 90 * Math.SQRT1_2, "construction")),
    },
    {
      title: "Profundidad 60 × 0,5 = 30 mm",
      explanation: "Sobre cada fuga mide 30 mm y une los puntos: aristas posteriores visibles con línea gruesa.",
      measure: "30 mm sobre la fuga",
      why: "Con coeficiente 0,5 el cubo se ve proporcionado; con la profundidad completa (60) parecería un prisma alargado.",
      tool: "Regla",
      tools: ["regla"],
      points: CB.map(([x, y]) => ({ x, y })),
      elements: [L(CF[3][0], CF[3][1], CB[3][0], CB[3][1], "visible"), L(CF[2][0], CF[2][1], CB[2][0], CB[2][1], "visible"), L(CF[1][0], CF[1][1], CB[1][0], CB[1][1], "visible"), L(CB[3][0], CB[3][1], CB[2][0], CB[2][1], "visible"), L(CB[2][0], CB[2][1], CB[1][0], CB[1][1], "visible")],
    },
    {
      title: "Aristas ocultas (opcional)",
      explanation: "Las tres aristas que llegan al vértice posterior inferior izquierdo no se ven: si las dibujas, que sean discontinuas.",
      measure: "Trazo 3 mm · hueco 1 mm",
      why: "En perspectiva normalmente se omiten las ocultas; dibujarlas ayuda a entender el volumen mientras aprendes.",
      tool: "Portaminas 0.3",
      tools: ["regla"],
      elements: [L(CF[0][0], CF[0][1], CB[0][0], CB[0][1], "hidden"), L(CB[0][0], CB[0][1], CB[1][0], CB[1][1], "hidden"), L(CB[0][0], CB[0][1], CB[3][0], CB[3][1], "hidden")],
    },
    {
      title: "Cotas reales",
      explanation: "Acota ancho, alto y profundidad con la medida REAL: 60, 60 y 60.",
      measure: "60 · 60 · 60",
      why: "Aunque la profundidad mida 30 mm en el papel, la pieza tiene 60: la cota siempre dice la verdad.",
      tool: "Portaminas 0.3",
      tools: ["regla"],
      elements: [
        L(CF[0][0], CF[0][1] + 6, CF[0][0], CF[0][1] + 22, "construction"),
        L(CF[1][0], CF[1][1] + 6, CF[1][0], CF[1][1] + 22, "construction"),
        L(CF[0][0], CF[0][1] + 18, CF[1][0], CF[1][1] + 18, "dim", true),
        T((CF[0][0] + CF[1][0]) / 2, CF[0][1] + 15, "60", { anchor: "middle", color: "lavender" }),
        L(CF[0][0] - 6, CF[0][1], CF[0][0] - 22, CF[0][1], "construction"),
        L(CF[3][0] - 6, CF[3][1], CF[3][0] - 22, CF[3][1], "construction"),
        L(CF[0][0] - 18, CF[0][1], CF[3][0] - 18, CF[3][1], "dim", true),
        T(CF[0][0] - 22, (CF[0][1] + CF[3][1]) / 2, "60", { anchor: "end", color: "lavender" }),
        T(CF[1][0] + DX / 2 + 8, CF[1][1] + DY / 2 + 4, "60", { color: "lavender" }),
      ],
    },
  ],
};

// Reto: bloque en L con agujero Ø16.
const LF = [
  [40, 230],
  [200, 230],
  [200, 170],
  [120, 170],
  [120, 110],
  [40, 110],
];
const LB = LF.map(back);
const HOLE = { x: 80, y: 150, r: 16 };

const CABALLERA_RETO: Drawing = {
  id: "dib-caballera-reto",
  title: "Reto: bloque en L con agujero Ø 16",
  viewBox: "0 0 300 260",
  unitsPerMm: 2,
  level: "reto",
  brief: "Bloque en L de 80 mm de ancho, 60 de alto y 60 de fondo, con un escalón de 40 × 30 mm y un agujero pasante de Ø 16 en la columna izquierda. Caballera a 45°, coeficiente 0,5.",
  steps: [
    {
      title: "Frente en L (verdadera magnitud)",
      explanation: "Dibuja el perfil frontal en L: 80 de ancho, 60 de alto y un escalón de 40 × 30 arriba a la derecha.",
      measure: "80 × 60 · escalón 40 × 30",
      why: "El frente lleva la forma característica de la pieza: en caballera se elige así para que se vea sin deformar.",
      tool: "Regla · escuadra",
      tools: ["regla", "escuadra"],
      points: LF.map(([x, y]) => ({ x, y })),
      elements: [P(poly(LF), "visible")],
    },
    {
      title: "Fugas a 45°",
      explanation: "Desde los cinco vértices visibles (todos menos el inferior izquierdo) traza fugas finas a 45°.",
      measure: "45°",
      why: "Todas paralelas: es la regla de oro de la caballera.",
      tool: "Escuadra 45° · regla",
      tools: ["escuadra", "regla"],
      elements: [LF[5], LF[4], LF[3], LF[2], LF[1]].map(([x, y]) => L(x, y, x + 80 * Math.SQRT1_2, y - 80 * Math.SQRT1_2, "construction")),
    },
    {
      title: "Profundidad 30 mm y aristas posteriores",
      explanation: "Mide 30 mm (60 × 0,5) sobre cada fuga y une los puntos con línea gruesa: arista superior trasera, cara del escalón y arista derecha.",
      measure: "60 × 0,5 = 30 mm",
      why: "El mismo coeficiente en todas las fugas mantiene la pieza proporcionada.",
      tool: "Regla",
      tools: ["regla"],
      points: LB.map(([x, y]) => ({ x, y })),
      elements: [
        L(LF[5][0], LF[5][1], LB[5][0], LB[5][1], "visible"),
        L(LF[4][0], LF[4][1], LB[4][0], LB[4][1], "visible"),
        L(LF[3][0], LF[3][1], LB[3][0], LB[3][1], "visible"),
        L(LF[2][0], LF[2][1], LB[2][0], LB[2][1], "visible"),
        L(LF[1][0], LF[1][1], LB[1][0], LB[1][1], "visible"),
        L(LB[5][0], LB[5][1], LB[4][0], LB[4][1], "visible"),
        L(LB[4][0], LB[4][1], LB[3][0], LB[3][1], "visible"),
        L(LB[3][0], LB[3][1], LB[2][0], LB[2][1], "visible"),
        L(LB[2][0], LB[2][1], LB[1][0], LB[1][1], "visible"),
      ],
    },
    {
      title: "Agujero Ø 16 en el frente",
      explanation: "Traza los ejes del agujero a 20 mm del borde izquierdo y a 40 mm de la base, y dibuja un círculo real de Ø 16 con el compás.",
      measure: "Centro a 20 y 40 mm · r = 8 mm",
      why: "Centrado en la columna de 40 mm (20 mm de cada lado) y con 12 mm de material por encima. En caballera el círculo frontal se dibuja redondo, ¡sin elipses!",
      tool: "Compás · regla",
      tools: ["compas", "regla"],
      points: [{ x: HOLE.x, y: HOLE.y, label: "centro" }],
      elements: [L(HOLE.x - 24, HOLE.y, HOLE.x + 24, HOLE.y, "axis"), L(HOLE.x, HOLE.y - 24, HOLE.x, HOLE.y + 24, "axis"), C(HOLE.x, HOLE.y, HOLE.r, "visible"), C(HOLE.x + DX, HOLE.y + DY, HOLE.r, "hidden")],
    },
    {
      title: "Cotas reales",
      explanation: "Acota ancho total, alto, escalón, fondo y diámetro con las medidas reales.",
      measure: "80 · 60 · 40 · 30 · 60 · Ø16",
      why: "La profundidad dibujada mide 30 mm pero la cota dice 60: el lector no tiene que adivinar el coeficiente.",
      tool: "Portaminas 0.3",
      tools: ["regla"],
      elements: [
        L(LF[0][0], LF[0][1] + 14, LF[1][0], LF[1][1] + 14, "dim", true),
        T((LF[0][0] + LF[1][0]) / 2, LF[0][1] + 11, "80", { anchor: "middle", color: "lavender" }),
        L(LF[0][0] - 14, LF[0][1], LF[5][0] - 14, LF[5][1], "dim", true),
        T(LF[0][0] - 18, (LF[0][1] + LF[5][1]) / 2, "60", { anchor: "end", color: "lavender" }),
        T(LF[1][0] + DX / 2 + 8, LF[1][1] + DY / 2 + 6, "60", { color: "lavender" }),
        T(HOLE.x + 18, HOLE.y + 30, "Ø16", { color: "lavender" }),
      ],
    },
  ],
};

export const DRAWINGS_EXTRA: Record<string, Drawing> = {
  "dib-escalas": ESCALAS,
  "dib-escalas-reto": ESCALAS_RETO,
  "dib-construcciones": CONSTRUCCIONES,
  "dib-construcciones-reto": CONSTRUCCIONES_RETO,
  "dib-tangencias": TANGENCIAS,
  "dib-tangencias-reto": TANGENCIAS_RETO,
  "dib-poligonos": POLIGONOS,
  "dib-poligonos-reto": POLIGONOS_RETO,
  "dib-caballera": CABALLERA,
  "dib-caballera-reto": CABALLERA_RETO,
};
