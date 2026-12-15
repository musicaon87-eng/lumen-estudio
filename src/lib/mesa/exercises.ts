import { arcFrom } from "./geometry";
import type { LineStyle, Pt, Shape, Tool } from "./types";

export interface ExerciseStep {
  title: string;
  text: string;
  tool: Tool;
  style: LineStyle;
  /** Figuras que debe dibujar el estudiante en este paso (se comparan con tolerancia de 2 mm). */
  targets: Shape[];
}

export interface Exercise {
  id: string;
  title: string;
  subtitle: string;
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
    steps: [],
  },
  {
    id: "lineas",
    title: "Tipos de línea",
    subtitle: "Visible, oculta, eje y cota (ISO 128)",
    steps: [
      { title: "Contorno visible", text: "Con Rectángulo y «Continua gruesa», dibuja el contorno de una pieza de 130 × 70 mm. Es lo que se ve: la línea más importante del plano.", tool: "rect", style: "gruesa", targets: [R(P(40, 40), P(170, 110))] },
      { title: "Aristas ocultas", text: "Dentro hay un agujero pasante que no se ve. Dibuja sus dos aristas verticales (a 40 mm y a 90 mm del borde izquierdo) con línea «Discontinua».", tool: "line", style: "oculta", targets: [L(P(80, 40), P(80, 110), "oculta"), L(P(130, 40), P(130, 110), "oculta")] },
      { title: "Eje de simetría", text: "Marca el eje del agujero con «Trazo y punto», justo en el centro (a 65 mm), sobresaliendo unos 8 mm por arriba y por abajo.", tool: "line", style: "eje", targets: [L(P(105, 32), P(105, 118), "eje")] },
      { title: "Cota del agujero", text: "Con la herramienta Cota, mide el ancho del agujero (de arista oculta a arista oculta) y colócala encima de la pieza. Debe decir 50.", tool: "dim", style: "fina", targets: [D(P(80, 40), P(130, 40))] },
    ],
  },
  {
    id: "hexagono",
    title: "Hexágono inscrito",
    subtitle: "Circunferencia r = 40 mm · lado = radio",
    steps: [
      { title: "Ejes de simetría", text: "Con la herramienta Línea y el tipo «Trazo y punto», dibuja un eje horizontal y uno vertical que se crucen en el centro O de la hoja.", tool: "line", style: "eje", targets: [L(P(O.x - 50, O.y), P(O.x + 50, O.y), "eje"), L(P(O.x, O.y - 50), P(O.x, O.y + 50), "eje")] },
      { title: "Circunferencia de r = 40", text: "Elige el Compás, pincha en el centro O y abre hasta 40 mm. Esta circunferencia contendrá los 6 vértices.", tool: "circle", style: "fina", targets: [C(O, r)] },
      { title: "Arcos desde A y B", text: "Sin cambiar la abertura (40 mm), pincha el compás en A (izquierda) y traza un arco que corte la circunferencia arriba y abajo. Repite desde B. Puedes usar Arco o Compás.", tool: "arc", style: "fina", targets: [arcFrom(A, V[1], V[5], "fina"), arcFrom(B, V[2], V[4], "fina")] },
      { title: "Une los seis vértices", text: "Con Línea y «Continua gruesa», une en orden los 6 vértices (A, cortes del arco de A, B, cortes del arco de B). Los puntos se enganchan solos a las intersecciones.", tool: "line", style: "gruesa", targets: V.map((p, i) => L(p, V[(i + 1) % 6])) },
      { title: "Acota el lado", text: "Con la herramienta Cota, marca los dos vértices superiores y luego mueve hacia arriba para colocar la cota. Debe medir 40.", tool: "dim", style: "fina", targets: [D(V[1], V[2])] },
    ],
  },
  {
    id: "cubo",
    title: "Cubo isométrico",
    subtitle: "Arista 40 mm · ejes a 30°",
    steps: [
      { title: "Tres aristas desde O", text: "Activa la Escuadra (ángulos de 15°). Desde el punto O dibuja una arista vertical de 40 mm y dos aristas de 40 mm inclinadas 30° sobre la horizontal, a izquierda y derecha.", tool: "line", style: "gruesa", targets: [L(I0, IZ), L(I0, IX), L(I0, IY)] },
      { title: "Aristas verticales", text: "Desde los extremos de las aristas inclinadas, levanta verticales de 40 mm.", tool: "line", style: "gruesa", targets: [L(IX, IXZ), L(IY, IYZ)] },
      { title: "Cara superior", text: "Cierra el cubo con paralelas a los ejes inclinados: del vértice superior de la arista vertical hacia ambos lados, y luego hasta el vértice de arriba. No dibujes aristas ocultas.", tool: "line", style: "gruesa", targets: [L(IZ, IXZ), L(IZ, IYZ), L(IXZ, ITOP), L(IYZ, ITOP)] },
    ],
  },
  {
    id: "vistas",
    title: "Vistas de una pieza en L",
    subtitle: "Alzado, planta y perfil · sistema europeo",
    steps: [
      {
        title: "Alzado",
        text: "Es la vista de frente. Dibuja la L: 60 mm de ancho, 40 de alto y un escalón de 30 × 20. Usa la cuadrícula de 5 mm para medir.",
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
      { title: "Planta (debajo)", text: "En el sistema europeo la planta va DEBAJO del alzado, con el mismo ancho. Dibuja un rectángulo de 60 × 40 y la arista del escalón (línea vertical a 30 mm).", tool: "rect", style: "gruesa", targets: [R(P(ax, planY), P(ax + 60, planY + 40)), L(P(ax + 30, planY), P(ax + 30, planY + 40))] },
      { title: "Perfil izquierdo (a la derecha)", text: "El perfil izquierdo va a la DERECHA del alzado, con la misma altura: un cuadrado de 40 × 40. La arista del escalón queda oculta: dibújala con línea discontinua a 20 mm.", tool: "rect", style: "gruesa", targets: [R(P(perX, ay), P(perX + 40, ay + 40)), L(P(perX, ay + 20), P(perX + 40, ay + 20), "oculta")] },
    ],
  },
  {
    id: "placa",
    title: "Placa acotada",
    subtitle: "80 × 50 mm con agujero Ø20",
    steps: [
      { title: "Contorno", text: "Con Rectángulo y línea gruesa, dibuja la placa de 80 × 50 mm.", tool: "rect", style: "gruesa", targets: [R(P(px, py), P(px + 80, py + 50))] },
      { title: "Ejes del agujero", text: "El centro del agujero está a 30 mm del borde izquierdo y a 25 mm del borde inferior. Traza sus dos ejes con trazo y punto (que sobresalgan unos 5 mm del agujero).", tool: "line", style: "eje", targets: [L(P(hole.x - 15, hole.y), P(hole.x + 15, hole.y), "eje"), L(P(hole.x, hole.y - 15), P(hole.x, hole.y + 15), "eje")] },
      { title: "Agujero Ø20", text: "Con el Compás en el cruce de ejes, abre 10 mm (radio) y traza el agujero con línea gruesa.", tool: "circle", style: "gruesa", targets: [C(hole, 10, "gruesa")] },
      { title: "Cotas", text: "Acota una sola vez cada medida: el largo (80), el alto (50) y la posición del agujero desde el borde izquierdo (30).", tool: "dim", style: "fina", targets: [D(P(px, py), P(px + 80, py)), D(P(px + 80, py), P(px + 80, py + 50)), D(P(px, py + 50), P(hole.x, py + 50))] },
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
