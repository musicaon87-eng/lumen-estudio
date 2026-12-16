import { arcFrom } from "./geometry";
import type { TrayKind } from "./instruments";
import type { LineStyle, Pt, Shape, Tool } from "./types";

export interface ExerciseStep {
  title: string;
  text: string;
  tool: Tool;
  style: LineStyle;
  /** Figuras que debe dibujar el estudiante en este paso (se comparan con tolerancia de 2 mm). */
  targets: Shape[];
  /** Por qué se hace así (nota del paso). */
  why: string;
  /** Instrumentos del estuche que se usan en este paso. */
  uses: TrayKind[];
}

export interface Exercise {
  id: string;
  title: string;
  subtitle: string;
  /** Enunciado con las medidas exactas. */
  spec: string;
  /** Por qué esas medidas. */
  specWhy: string;
  /** Instrumentos que hay que tener a mano. */
  tools: TrayKind[];
  steps: ExerciseStep[];
}

const P = (x: number, y: number): Pt => ({ x, y });
const L = (a: Pt, b: Pt, style: LineStyle = "gruesa"): Shape => ({ kind: "line", a, b, style });
const C = (c: Pt, r: number, style: LineStyle = "fina"): Shape => ({ kind: "circle", c, r, style });
const D = (a: Pt, b: Pt): Shape => ({ kind: "dim", a, b, off: -8, style: "fina" });
const R = (a: Pt, b: Pt, style: LineStyle = "gruesa"): Shape => ({ kind: "rect", a, b, style });

/* ---------- Hexágono regular inscrito (r = 40 mm, centro en la hoja) ---------- */
const O = P(105, 74);
const r = 40;
const h = r * Math.sin(Math.PI / 3);
const A = P(O.x - r, O.y);
const B = P(O.x + r, O.y);
const V = [A, P(O.x - r / 2, O.y - h), P(O.x + r / 2, O.y - h), B, P(O.x + r / 2, O.y + h), P(O.x - r / 2, O.y + h)];

/* ---------- Cubo isométrico (arista 40 mm) ---------- */
const c30 = 40 * Math.cos(Math.PI / 6);
const I0 = P(105, 128);
const IX = P(I0.x + c30, I0.y - 20);
const IY = P(I0.x - c30, I0.y - 20);
const IZ = P(I0.x, I0.y - 40);
const IXZ = P(IX.x, IX.y - 40);
const IYZ = P(IY.x, IY.y - 40);
const ITOP = P(I0.x, I0.y - 80);

/* ---------- Pieza en L (60 × 40 × 40, escalón 30 × 20) ---------- */
const ax = 25, ay = 22; // alzado: esquina superior izquierda
const planY = 82; // planta debajo
const perX = 110; // perfil a la derecha

/* ---------- Placa 80 × 50 con agujero Ø20 ---------- */
const px = 55, py = 42; // esquina superior izquierda
const hole = P(px + 30, py + 50 - 25);

export const EXERCISES: Exercise[] = [
  {
    id: "libre",
    title: "Hoja libre",
    subtitle: "Dibuja lo que quieras con todas las herramientas.",
    spec: "Hoja A5 apaisada de 210 × 148 mm a escala 1:1: cada milímetro de la hoja es un milímetro real.",
    specWhy: "Trabajar a 1:1 te deja medir directamente con la regla y el compás, sin hacer cuentas de escala.",
    tools: ["regla", "escuadra", "cartabon", "transportador", "compas", "portaminas", "goma"],
    steps: [],
  },
  {
    id: "lineas",
    title: "Tipos de línea",
    subtitle: "Visible, oculta, eje y cota (ISO 128)",
    spec: "Pieza de 130 × 70 mm con un agujero pasante de 50 mm de ancho centrado; esquina superior izquierda en (40, 40) mm.",
    specWhy: "130 × 70 queda centrada en el área útil de la A5 (195 × 138 mm) y deja 30 mm arriba para la cota sin tocar el cajetín. 40 + 50 + 40 = 130: el agujero queda centrado y sus paredes de 40 mm se miden enteras en la regla.",
    tools: ["regla", "escuadra", "portaminas", "goma"],
    steps: [
      { title: "Contorno visible", text: "Dibuja el contorno de 130 × 70 mm con «Continua gruesa»: apoya la regla y traza los 4 lados (o usa Rectángulo). Esquina superior izquierda en (40, 40).", why: "El contorno es lo que se ve de la pieza: va con la línea más gruesa para que destaque. Empezar a 40 mm del borde deja sitio para la cota de arriba.", uses: ["regla", "portaminas"], tool: "rect", style: "gruesa", targets: [R(P(40, 40), P(170, 110))] },
      { title: "Aristas ocultas", text: "Marca en la regla 40 mm y 90 mm desde el borde izquierdo y, con la escuadra apoyada en la regla, traza las dos aristas verticales con «Discontinua».", why: "El agujero existe pero queda dentro de la pieza: el ojo no lo ve, por eso va en discontinua. La escuadra sobre la regla garantiza que las verticales salgan a 90° exactos.", uses: ["regla", "escuadra"], tool: "line", style: "oculta", targets: [L(P(80, 40), P(80, 110), "oculta"), L(P(130, 40), P(130, 110), "oculta")] },
      { title: "Eje de simetría", text: "Traza el eje del agujero con «Trazo y punto» a 65 mm del borde (x = 105), de y = 32 a y = 118: sobresale 8 mm por arriba y por abajo.", why: "Todo agujero lleva su eje para localizar el centro. Sobresale 8 mm para que no se confunda con una arista de la pieza.", uses: ["regla", "escuadra"], tool: "line", style: "eje", targets: [L(P(105, 32), P(105, 118), "eje")] },
      { title: "Cota del agujero", text: "Con la herramienta Cota, mide el ancho del agujero (de arista oculta a arista oculta) y colócala encima de la pieza. Debe decir 50.", why: "La cota dice la medida real aunque el plano se imprima a otra escala. Va fuera de la pieza para no ensuciar el dibujo.", uses: ["regla"], tool: "dim", style: "fina", targets: [D(P(80, 40), P(130, 40))] },
    ],
  },
  {
    id: "hexagono",
    title: "Hexágono inscrito",
    subtitle: "Circunferencia Ø80 mm · lado = radio = 40 mm",
    spec: "Hexágono regular de 40 mm de lado inscrito en una circunferencia de Ø80 mm (r = 40), con centro O en el centro de la hoja (105, 74).",
    specWhy: "Ø80 cabe con holgura en la altura útil de la A5 (138 mm) y no toca el cajetín. En un hexágono regular el lado es igual al radio: con r = 40 cada lado mide exactamente 40 mm, un número entero fácil de medir y de comprobar al acotar.",
    tools: ["regla", "escuadra", "compas", "portaminas", "goma"],
    steps: [
      { title: "Ejes de simetría", text: "Con «Trazo y punto», traza un eje horizontal de 100 mm (de x = 55 a 155) y uno vertical de 100 mm (de y = 24 a 124) que se crucen en O (105, 74). Apoya el portaminas en la regla; para el vertical, gira la regla 90° o usa la escuadra.", why: "Los ejes fijan el centro O: todo el hexágono se construye desde ahí. Miden 100 mm para que sobresalgan 10 mm de la circunferencia de Ø80.", uses: ["regla", "escuadra"], tool: "line", style: "eje", targets: [L(P(O.x - 50, O.y), P(O.x + 50, O.y), "eje"), L(P(O.x, O.y - 50), P(O.x, O.y + 50), "eje")] },
      { title: "Circunferencia de r = 40", text: "Saca el compás: arrastra sus patas hasta pinchar la aguja en O, abre la mina hasta 40 mm (míralo en la regla o en la etiqueta r = 40) y gira la cabeza una vuelta completa.", why: "En un hexágono regular el lado es igual al radio. Abrir el compás exactamente a 40 mm garantiza que los seis lados midan 40.", uses: ["compas", "regla"], tool: "circle", style: "fina", targets: [C(O, r)] },
      { title: "Arcos desde A y B", text: "Sin cambiar la abertura (40 mm), pincha la aguja en A (65, 74) y gira la cabeza para trazar un arco que corte la circunferencia arriba y abajo. Repite desde B (145, 74).", why: "No tocar la abertura asegura la misma medida en todos los lados: cada arco corta la circunferencia justo a 40 mm de A y de B, que son los vértices.", uses: ["compas"], tool: "arc", style: "fina", targets: [arcFrom(A, V[1], V[5], "fina"), arcFrom(B, V[2], V[4], "fina")] },
      { title: "Une los seis vértices", text: "Con el portaminas en «Continua gruesa», apoya la regla en cada par de vértices y une los 6 en orden. Cada lado debe medir 40 mm.", why: "Los 6 vértices ya están construidos con el compás; ahora la línea gruesa marca el contorno final que se ve.", uses: ["regla", "portaminas"], tool: "line", style: "gruesa", targets: V.map((p, i) => L(p, V[(i + 1) % 6])) },
      { title: "Acota el lado", text: "Con la herramienta Cota, marca los dos vértices superiores y luego mueve hacia arriba para colocar la cota. Debe medir 40.", why: "Acotar el lado demuestra la propiedad lado = radio = 40 mm y deja el plano listo para fabricarse.", uses: ["regla"], tool: "dim", style: "fina", targets: [D(V[1], V[2])] },
    ],
  },
  {
    id: "cubo",
    title: "Cubo isométrico",
    subtitle: "Arista 40 mm · ejes a 30°",
    spec: "Cubo de 40 mm de arista en perspectiva isométrica, con el vértice inferior O en (105, 128).",
    specWhy: "El dibujo mide 69 × 80 mm (40 de arista vertical + 2 × 20 de subida de las inclinadas). Con O a 15 mm del borde inferior del recuadro queda centrado y sin tocar el cajetín. 40 mm se mide entero en la regla sobre cada eje.",
    tools: ["regla", "cartabon", "escuadra", "portaminas", "goma"],
    steps: [
      { title: "Tres aristas desde O", text: "Apoya el cartabón en la regla para tener 30°. Desde O (105, 128) traza una arista vertical de 40 mm y dos de 40 mm inclinadas 30° sobre la horizontal, a izquierda y derecha. (Atajo: botón «Escuadra 15°».)", why: "En isométrico los tres ejes forman 120° entre sí; las aristas inclinadas van a 30° de la horizontal, justo el ángulo del cartabón apoyado en la regla.", uses: ["regla", "cartabon"], tool: "line", style: "gruesa", targets: [L(I0, IZ), L(I0, IX), L(I0, IY)] },
      { title: "Aristas verticales", text: "Desliza la escuadra sobre la regla y, desde los extremos de las aristas inclinadas, levanta verticales de 40 mm.", why: "Aristas paralelas en el cubo real siguen paralelas en el dibujo. La escuadra deslizando sobre la regla da verticales exactas sin medir el ángulo cada vez.", uses: ["escuadra", "regla"], tool: "line", style: "gruesa", targets: [L(IX, IXZ), L(IY, IYZ)] },
      { title: "Cara superior", text: "Cierra el cubo con paralelas de 40 mm a los ejes de 30°: desde lo alto de la arista vertical hacia ambos lados y luego hasta el vértice de arriba. No dibujes aristas ocultas.", why: "Cada cara de un cubo es un cuadrado; en isométrico se ve como un rombo de 40 mm de lado con lados paralelos a los ejes de 30°.", uses: ["cartabon", "regla"], tool: "line", style: "gruesa", targets: [L(IZ, IXZ), L(IZ, IYZ), L(IXZ, ITOP), L(IYZ, ITOP)] },
    ],
  },
  {
    id: "vistas",
    title: "Vistas de una pieza en L",
    subtitle: "Alzado, planta y perfil · sistema europeo",
    spec: "Pieza en L de 60 (ancho) × 40 (alto) × 40 (profundidad) mm con escalón de 30 × 20. Alzado con esquina en (25, 22); planta 20 mm debajo; perfil 25 mm a la derecha.",
    specWhy: "Las tres vistas ocupan 125 × 100 mm: caben en el recuadro de la A5 dejando 20–25 mm entre vistas para las cotas y el cajetín libre. Las medidas son múltiplos de 10 para leerlas fácil en la regla.",
    tools: ["regla", "escuadra", "cartabon", "portaminas", "goma"],
    steps: [
      {
        title: "Alzado",
        text: "Es la vista de frente. Dibuja la L con esquina superior izquierda en (25, 22): 60 mm de ancho, 40 de alto y un escalón de 30 × 20. Mide con la regla y levanta las verticales con la escuadra.",
        why: "El alzado es la vista que más informa de la forma (ahí se ve la L). Todas las demás vistas se alinean con ella.",
        uses: ["regla", "escuadra"],
        tool: "line",
        style: "gruesa",
        targets: [
          L(P(ax, ay + 40), P(ax + 60, ay + 40)),
          L(P(ax + 60, ay + 40), P(ax + 60, ay + 20)),
          L(P(ax + 60, ay + 20), P(ax + 30, ay + 20)),
          L(P(ax + 30, ay + 20), P(ax + 30, ay)),
          L(P(ax + 30, ay), P(ax, ay)),
          L(P(ax, ay), P(ax, ay + 40)),
        ],
      },
      { title: "Planta (debajo)", text: "La planta va DEBAJO del alzado, 20 mm más abajo (y = 82): rectángulo de 60 × 40 y la arista del escalón (vertical a 30 mm). Baja las aristas del alzado con la escuadra.", why: "En el sistema europeo la planta va debajo y con el mismo ancho: así las aristas se proyectan en vertical sin volver a medir.", uses: ["regla", "escuadra"], tool: "rect", style: "gruesa", targets: [R(P(ax, planY), P(ax + 60, planY + 40)), L(P(ax + 30, planY), P(ax + 30, planY + 40))] },
      { title: "Perfil izquierdo (a la derecha)", text: "El perfil va a la DERECHA del alzado, 25 mm separado (x = 110): cuadrado de 40 × 40 con la misma altura. La arista del escalón queda oculta: discontinua a 20 mm.", why: "Mirando desde la izquierda ves la cara alta completa (40 × 40); el escalón queda detrás, por eso su arista es oculta.", uses: ["regla", "escuadra", "cartabon"], tool: "rect", style: "gruesa", targets: [R(P(perX, ay), P(perX + 40, ay + 40)), L(P(perX, ay + 20), P(perX + 40, ay + 20), "oculta")] },
    ],
  },
  {
    id: "placa",
    title: "Placa acotada",
    subtitle: "80 × 50 mm con agujero Ø20",
    spec: "Placa de 80 × 50 mm con un agujero Ø20; centro del agujero a 30 mm del borde izquierdo y a 25 mm del inferior. Esquina superior izquierda en (55, 42).",
    specWhy: "Centrada en la A5 deja más de 20 mm alrededor para las cotas. 25 = 50 / 2, así el agujero queda centrado en altura; Ø20 y 30 son medidas enteras que se leen directamente en la regla.",
    tools: ["regla", "escuadra", "compas", "portaminas", "goma"],
    steps: [
      { title: "Contorno", text: "Con la regla (o Rectángulo) y línea gruesa, dibuja la placa de 80 × 50 mm con esquina en (55, 42).", why: "El contorno es la referencia de todas las demás medidas: el agujero se ubica midiendo desde sus bordes.", uses: ["regla", "escuadra", "portaminas"], tool: "rect", style: "gruesa", targets: [R(P(px, py), P(px + 80, py + 50))] },
      { title: "Ejes del agujero", text: "Mide 30 mm desde el borde izquierdo y 25 mm desde el inferior: ahí va el centro (85, 67). Traza sus dos ejes de 30 mm con trazo y punto (sobresalen 5 mm del agujero).", why: "El compás necesita un punto exacto donde pinchar: primero se ubica el centro con sus ejes.", uses: ["regla", "escuadra"], tool: "line", style: "eje", targets: [L(P(hole.x - 15, hole.y), P(hole.x + 15, hole.y), "eje"), L(P(hole.x, hole.y - 15), P(hole.x, hole.y + 15), "eje")] },
      { title: "Agujero Ø20", text: "Pincha la aguja del compás en el cruce de ejes, abre 10 mm y gira una vuelta completa con línea gruesa.", why: "Ø20 es el diámetro; el compás se abre al RADIO, que es la mitad: 10 mm.", uses: ["compas", "regla"], tool: "circle", style: "gruesa", targets: [C(hole, 10, "gruesa")] },
      { title: "Cotas", text: "Acota una sola vez cada medida: el largo (80), el alto (50) y la posición del agujero desde el borde izquierdo (30).", why: "Con estas tres cotas (más el Ø20) un taller puede fabricar la pieza; repetir medidas solo crea confusión.", uses: ["regla"], tool: "dim", style: "fina", targets: [D(P(px, py), P(px + 80, py)), D(P(px + 80, py), P(px + 80, py + 50)), D(P(px, py + 50), P(hole.x, py + 50))] },
    ],
  },
];

export const getExercise = (id: string) => EXERCISES.find((e) => e.id === id) ?? EXERCISES[0];

/** Ejercicio que corresponde a cada dibujo de los temas (DrawingId → id de ejercicio). */
export const EXERCISE_FOR_DRAWING: Record<string, string> = {
  lineas: "lineas",
  hexagono: "hexagono",
  proyecciones: "vistas",
  acotacion: "placa",
  isometrico: "cubo",
};
