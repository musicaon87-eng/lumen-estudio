import type { TopicExtras } from "@/lib/types";
import { F, P, arrow, axes, box, plot, txt, type Scale } from "./helpers";

const S1: Scale = { ox: 40, oy: 170, sx: 50, sy: 16 };
const S2: Scale = { ox: 50, oy: 170, sx: 40, sy: 11 };
const S3: Scale = { ox: 50, oy: 170, sx: 70, sy: 18 };

export const CALCULO: Record<string, TopicExtras> = {
  "calc-limites": {
    example: {
      title: "El sensor que marca «error»",
      situation: "Un sensor de caudal calcula Q(x) = (x² − 4)/(x − 2) litros por segundo. Justo cuando x = 2 la pantalla muestra «error» porque divide 0 entre 0. ¿Qué valor real debería mostrar?",
      steps: ["Sustituir x = 2 da 0/0: es una indeterminación, no un resultado.", "Factorizar el numerador: x² − 4 = (x − 2)(x + 2).", "Cancelar (x − 2), que es válido porque x solo se acerca a 2: Q(x) = x + 2.", "Evaluar ahora: 2 + 2 = 4."],
      result: "El caudal real es 4 L/s. El límite «rellena el hueco» que deja la fórmula.",
    },
    lesson: [
      { title: "¿Qué es un límite?", keywords: ["acercarse", "tender a"], say: "Un límite pregunta a qué valor se acerca una función cuando x se acerca a un punto, aunque nunca lleguemos exactamente a él.", clear: true, els: [...axes(S1, 260, 105), plot((x) => x + 2, 0, 4.4, S1), { t: "circle", cx: P(S1, 2, 4)[0], cy: P(S1, 2, 4)[1], r: 4.5, c: "terra", hollow: true, label: "¿f(2)?" }] },
      { title: "Desde la izquierda y la derecha", keywords: ["límite lateral", "izquierda", "derecha"], say: "Si nos acercamos por la izquierda, con 1,9, la función da 3,9. Por la derecha, con 2,1, da 4,1. Ambos lados apuntan al mismo número: 4.", els: [arrow(...P(S1, 1.2, 3.2), P(S1, 1.85, 3.85)[0], P(S1, 1.85, 3.85)[1], "accent"), arrow(...P(S1, 2.8, 4.8), P(S1, 2.15, 4.15)[0], P(S1, 2.15, 4.15)[1], "lavender"), txt(95, 150, "x = 1,9 → 3,9", "accent", 10), txt(225, 82, "x = 2,1 → 4,1", "lavender", 10), { t: "line", x1: S1.ox, y1: P(S1, 0, 4)[1], x2: P(S1, 2, 4)[0], y2: P(S1, 0, 4)[1], c: "terra", dash: true }, txt(32, P(S1, 0, 4)[1] + 4, "4", "terra", 11, "end")] },
      { links: [{ part: 0, graph: "las dos flechas que se acercan al punto hueco: el límite es hacia dónde apuntan, no lo que pasa justo en x = 2." }, { part: 1, graph: "la flecha que llega desde la derecha (x = 2,1) y la que llega desde la izquierda (x = 1,9): x se acerca a 2 sin tocarlo." }, { part: 2, graph: "la curva: cada punto es un valor de la función." }, { part: 4, graph: "la línea punteada a la altura 4 y el punto hueco: ese es el valor al que se acercan ambos lados." }], title: "Cómo se escribe", keywords: ["lím", "x → 2", "valor límite"], say: "Se escribe así: límite cuando x tiende a 2 de la función. Cada parte tiene un significado: lo que buscamos, hacia dónde va x, la función y el valor al que se acerca.", els: [F(["lím", "accent", "lo que buscamos"], ["x→2", "lavender", "x se acerca a 2"], ["(x²−4)/(x−2)", "sky", "la función"], " = ", ["4", "terra", "valor al que tiende"])] },
      { title: "Si da 0/0, simplifica", keywords: ["indeterminación", "factorizar", "cancelar"], say: "Si al sustituir sale cero entre cero, no es el final: factoriza, cancela el factor que se repite y vuelve a sustituir.", els: [F(["(x−2)", "terra", "se cancela"], ["(x+2)", "accent", "factor que queda"], " / ", ["(x−2)", "terra", "se cancela"], " = ", ["x+2", "sky", "sustituye x=2"], " → 4")] },
    ],
  },

  "calc-derivadas": {
    example: {
      title: "La velocidad que marca el velocímetro",
      situation: "Un auto avanza según s(t) = t² metros. El velocímetro no muestra la velocidad promedio del viaje, sino la de este instante. ¿Qué marca en t = 3 s?",
      steps: ["Velocidad promedio entre 3 y 3 + h: [s(3 + h) − s(3)]/h.", "Desarrollar: [(9 + 6h + h²) − 9]/h = 6 + h.", "Hacer el intervalo cada vez más corto: h → 0.", "El resultado se estabiliza en 6."],
      result: "El velocímetro marca 6 m/s. Eso es exactamente la derivada s′(3).",
    },
    lesson: [
      { title: "Pendiente entre dos puntos", keywords: ["secante", "Δy/Δx"], say: "Tomamos dos puntos de la curva y los unimos con una recta: la secante. Su pendiente es cuánto sube dividido entre cuánto avanza.", clear: true, els: [...axes(S2, 240, 100), plot((x) => x * x, 0, 3, S2), { t: "circle", cx: P(S2, 1.5, 2.25)[0], cy: P(S2, 1.5, 2.25)[1], r: 4, c: "accent", label: "x" }, { t: "circle", cx: P(S2, 2.8, 7.84)[0], cy: P(S2, 2.8, 7.84)[1], r: 4, c: "lavender", label: "x + h" }, { t: "line", x1: P(S2, 1, 2.25 - 1.5 * 4.3)[0], y1: P(S2, 1, 2.25 - 0.5 * 4.3)[1], x2: P(S2, 3.1, 7.84 + 0.3 * 4.3)[0], y2: P(S2, 3.1, 7.84 + 0.3 * 4.3)[1], c: "lavender", dash: true }, { t: "line", x1: P(S2, 1.5, 2.25)[0], y1: P(S2, 1.5, 2.25)[1], x2: P(S2, 2.8, 2.25)[0], y2: P(S2, 2.8, 2.25)[1], c: "dim", label: "h" }, { t: "line", x1: P(S2, 2.8, 2.25)[0], y1: P(S2, 2.8, 2.25)[1], x2: P(S2, 2.8, 7.84)[0], y2: P(S2, 2.8, 7.84)[1], c: "dim", label: "" }, txt(P(S2, 2.8, 5)[0] + 16, P(S2, 2.8, 5)[1], "Δy", "dim", 11)] },
      { links: [{ part: 0, graph: "el tramo vertical Δy: cuánto sube la curva entre los dos puntos." }, { part: 2, graph: "el tramo horizontal h: cuánto avanzamos en x entre los dos puntos." }], title: "De dónde sale la fórmula", keywords: ["cociente incremental"], say: "Esa pendiente es f de x más h, menos f de x, dividido entre h. Arriba está lo que sube la función; abajo, lo que avanzamos.", els: [F(["f(x+h) − f(x)", "lavender", "lo que sube (Δy)"], " / ", ["h", "accent", "lo que avanzo (Δx)"])] },
      { title: "Acercar h a cero", keywords: ["límite", "h → 0", "tangente"], say: "Ahora acercamos el segundo punto al primero. Al hacer h cada vez más pequeño, la secante se convierte en la recta tangente.", els: [{ t: "line", x1: P(S2, 0.6, 0)[0], y1: P(S2, 0.6, 2.25 - 0.9 * 3)[1], x2: P(S2, 2.8, 0)[0], y2: P(S2, 2.8, 2.25 + 1.3 * 3)[1], c: "accent", w: 2.4 }, txt(250, 150, "tangente", "accent", 11)] },
      { links: [{ part: 0, graph: "la recta tangente que toca la curva en un solo punto: su inclinación es la derivada." }, { part: 2, graph: "el segundo punto acercándose al primero hasta casi tocarlo." }, { part: 3, graph: "la recta secante punteada que une los dos puntos; al encoger h se convierte en la tangente." }], title: "La derivada", keywords: ["f′(x)", "pendiente instantánea"], say: "La derivada es el límite de ese cociente cuando h tiende a cero: la pendiente exacta en un punto, es decir, la rapidez del cambio en ese instante.", els: [F(["f′(x)", "accent", "pendiente en un punto"], " = ", ["lím h→0", "terra", "h se hace muy pequeño"], ["[f(x+h) − f(x)] / h", "lavender", "pendiente de la secante"])] },
    ],
  },

  "calc-reglas": {
    example: {
      title: "Costo de fabricar piezas",
      situation: "Fabricar x piezas cuesta C(x) = 4x³ + 20 pesos. ¿Cuánto aumenta el costo al fabricar una pieza más cuando ya llevas 10? (costo marginal)",
      steps: ["El costo marginal es la derivada C′(x).", "Regla de la potencia en 4x³: baja el 3 y resta 1 al exponente → 12x².", "La constante 20 no cambia: su derivada es 0.", "Evaluar en x = 10: 12 · 100 = 1200."],
      result: "La pieza número 11 cuesta aproximadamente 1200 pesos extra.",
    },
    lesson: [
      { title: "Regla de la potencia", keywords: ["exponente baja", "resta 1"], say: "Para derivar x a la n, el exponente baja a multiplicar y luego se le resta uno.", clear: true, els: [F(["xⁿ", "sky", "función"], " → ", ["n", "terra", "el exponente baja"], ["·", "dim"], ["xⁿ⁻¹", "accent", "exponente menos 1"]), box(40, 95, 90, 40, "x³", "sky"), arrow(135, 115, 185, 115, "terra", "derivar"), box(190, 95, 90, 40, "3x²", "accent")] },
      { title: "Constantes", keywords: ["constante = 0", "factor constante"], say: "Una constante sola no cambia, así que su derivada es cero. Y un número que multiplica se queda multiplicando.", els: [F(["d/dx", "dim", "derivar"], "(", ["4", "lavender", "se queda"], ["x³", "sky"], " + ", ["20", "terra", "se vuelve 0"], ") = ", ["12x²", "accent", "resultado"])] },
      { title: "Regla de la cadena", keywords: ["de afuera hacia adentro"], say: "Si hay una función dentro de otra, deriva la de afuera dejando la de adentro igual, y multiplica por la derivada de la de adentro.", clear: true, els: [F(["sen", "sky", "afuera"], "(", ["3x", "terra", "adentro"], ")′ = ", ["cos(3x)", "sky", "derivada de afuera"], " · ", ["3", "terra", "derivada de adentro"]), { t: "circle", cx: 160, cy: 125, r: 42, c: "sky", fill: true, label: "" }, { t: "circle", cx: 160, cy: 125, r: 20, c: "terra", fill: true }, txt(160, 129, "3x", "terra", 11), txt(160, 96, "sen( )", "sky", 11)] },
    ],
  },

  "calc-integrales": {
    example: {
      title: "Energía que consume un motor",
      situation: "Un motor consume una potencia P(t) = 3t² kilowatts durante 2 horas (aumenta al calentarse). ¿Cuánta energía gastó?",
      steps: ["La energía es el área bajo la curva de potencia: E = ∫ P(t) dt.", "Antiderivada de 3t²: t³.", "Evaluar entre 0 y 2: 2³ − 0³ = 8.", "Unidades: kW × h = kWh."],
      result: "El motor consumió 8 kWh. Sumar rectángulos de potencia × tiempo es exactamente lo que hace la integral.",
    },
    lesson: [
      { title: "El área bajo la curva", keywords: ["área", "de a hasta b"], say: "Queremos el área entre la curva y el eje x, desde a hasta b. Como la curva no es recta, no hay una fórmula de geometría directa.", clear: true, els: [...axes(S3, 245, 105), plot((x) => 0.5 * x * x + 0.5, 0, 3.2, S3), { t: "path", d: `M ${P(S3, 0, 0).join(" ")} ${Array.from({ length: 31 }, (_, i) => `L ${P(S3, i * 0.1, 0.5 * (i * 0.1) ** 2 + 0.5).join(" ")}`).join(" ")} L ${P(S3, 3, 0).join(" ")} Z`, c: "accent", fill: true }, txt(P(S3, 0, 0)[0], 178, "a", "dim", 10), txt(P(S3, 3, 0)[0], 178, "b", "dim", 10)] },
      { title: "Cortar en rectángulos", keywords: ["suma de Riemann", "Δx"], say: "La cortamos en franjas delgadas de ancho delta x. Cada franja es casi un rectángulo de altura f de x. Sumamos todas sus áreas.", clear: true, els: [...axes(S3, 245, 105), plot((x) => 0.5 * x * x + 0.5, 0, 3.2, S3), ...[0, 0.5, 1, 1.5, 2, 2.5].map((x) => ({ t: "rect" as const, x: P(S3, x, 0)[0], y: P(S3, x, 0.5 * (x + 0.25) ** 2 + 0.5)[1], w: 0.5 * S3.sx, h: (0.5 * (x + 0.25) ** 2 + 0.5) * S3.sy, c: "gold" as const, fill: true, r: 1 })), txt(P(S3, 1.25, 0)[0], 178, "Δx", "gold", 10)] },
      { links: [{ part: 0, graph: "sumar todos los rectángulos dorados que rellenan el área." }, { part: 1, graph: "las marcas a y b del eje x: dónde empieza y dónde termina el área." }, { part: 2, graph: "la curva: da la altura de cada rectángulo." }, { part: 3, graph: "el ancho Δx de cada franja, que se hace muy pequeño." }], title: "La fórmula y sus partes", keywords: ["∫", "f(x)", "dx"], say: "La S alargada significa suma. f de x es la altura de cada rectángulo y dx su ancho infinitamente pequeño.", els: [F(["∫", "gold", "suma (S alargada)"], ["ₐᵇ", "dim", "desde a hasta b"], ["f(x)", "sky", "altura"], ["dx", "terra", "ancho muy pequeño"])] },
      { title: "El atajo: Teorema Fundamental", keywords: ["antiderivada", "F(b) − F(a)"], say: "En vez de sumar infinitos rectángulos, buscamos una antiderivada F y restamos F de b menos F de a.", els: [F(["∫ₐᵇ f(x)dx", "gold", "área"], " = ", ["F(b)", "accent", "antiderivada en b"], " − ", ["F(a)", "lavender", "antiderivada en a"])] },
    ],
  },

  "calc-aplicaciones": {
    example: {
      title: "La caja con más volumen",
      situation: "Tienes una lámina de 12 × 12 cm. Cortas un cuadrado de lado x en cada esquina y doblas para hacer una caja sin tapa. ¿Qué x da el mayor volumen?",
      steps: ["Volumen: V(x) = x(12 − 2x)².", "Derivar: V′(x) = (12 − 2x)(12 − 6x).", "Igualar a cero: x = 6 (no sirve, no queda caja) o x = 2.", "Comprobar: V(2) = 2 · 8² = 128 cm³, mayor que valores vecinos."],
      result: "Hay que cortar cuadrados de 2 cm: la caja tendrá 128 cm³, el máximo posible.",
    },
    lesson: [
      { title: "Buscar la cima", keywords: ["máximo", "pendiente cero"], say: "En la cima de una curva la recta tangente queda horizontal: la derivada vale cero. Ahí están los máximos y mínimos.", clear: true, els: [...axes({ ox: 40, oy: 170, sx: 40, sy: 1 }, 250, 105), plot((x) => x * (6 - x) * 11, 0, 6, { ox: 40, oy: 170, sx: 40, sy: 1 }), { t: "line", x1: 120, y1: 71, x2: 200, y2: 71, c: "accent", w: 2.2, label: "f′ = 0" }, { t: "circle", cx: 160, cy: 71, r: 4.5, c: "terra" }] },
      { title: "Receta en 3 pasos", keywords: ["modelar", "derivar", "comprobar"], say: "Primero escribe lo que quieres optimizar con una sola variable. Luego deriva e iguala a cero. Por último comprueba que sea máximo o mínimo.", clear: true, els: [box(15, 90, 90, 50, "1. Modelar", "sky"), arrow(108, 115, 122, 115), box(125, 90, 90, 50, "2. f′(x) = 0", "accent"), arrow(218, 115, 232, 115), box(235, 90, 75, 50, "3. Comprobar", "terra")] },
      { title: "¿Máximo o mínimo?", keywords: ["f″ < 0 máximo", "f″ > 0 mínimo"], say: "La segunda derivada lo decide: si es negativa la curva es una montaña, es un máximo; si es positiva es un valle, un mínimo.", els: [F(["f″ < 0", "terra", "montaña → máximo"], "   ", ["f″ > 0", "accent", "valle → mínimo"])] },
    ],
  },
};
