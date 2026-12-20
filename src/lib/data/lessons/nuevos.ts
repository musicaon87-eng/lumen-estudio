import type { SceneEl, TopicExtras } from "@/lib/types";
import { F, P, arrow, axes, box, fx, plot, txt, type Scale } from "./helpers";

const SRC: Scale = { ox: 40, oy: 165, sx: 26, sy: 14 };

/** Rayado a 45° recortado a un rectángulo (sin salirse de la pieza). */
function hatch(x0: number, x1: number, y0: number, y1: number, step = 10, c: "dim" | "lavender" = "dim"): SceneEl {
  const segs: string[] = [];
  for (let c = x0 - (y1 - y0) + step; c < x1; c += step) {
    // recta: y = y1 − (x − c), recortada a [x0,x1]×[y0,y1]
    const xa = Math.max(x0, c);
    const xb = Math.min(x1, c + (y1 - y0));
    if (xb > xa) segs.push(`M${xa} ${y1 - (xa - c)} L${xb} ${y1 - (xb - c)}`);
  }
  return { t: "path", d: segs.join(" "), c, w: 0.9 };
}

export const NUEVOS: Record<string, TopicExtras> = {
  "calc-vectores3d": {
    example: {
      title: "El cable de una antena",
      situation: "Un cable va desde la base de una antena (0, 0, 0) hasta un anclaje en (6, 2, 3) metros. ¿Cuánto cable necesitas y qué ángulo forma con el suelo?",
      steps: ["El vector del cable es v = (6, 2, 3).", "Largo: |v| = √(36 + 4 + 9) = √49 = 7 m.", "La sombra en el suelo mide √(6² + 2²) = √40 ≈ 6,32 m.", "Ángulo con el suelo: sen θ = 3/7 → θ ≈ 25,4°."],
      result: "Necesitas 7 m de cable, que sube unos 25° sobre el suelo. Es Pitágoras aplicado dos veces.",
    },
    lesson: [
      { title: "Tres ejes", keywords: ["x", "y", "z", "componentes"], say: "En el espacio usamos tres ejes perpendiculares: x, y y z. Un vector se describe con cuánto avanza en cada uno.", clear: true, els: [arrow(120, 140, 250, 140, "sky", ""), arrow(120, 140, 120, 40, "accent", ""), arrow(120, 140, 180, 110, "terra", ""), txt(258, 144, "x", "sky", 12), txt(120, 34, "z", "accent", 12), txt(190, 116, "y", "terra", 12), arrow(120, 140, 220, 70, "lavender", "v"), fx({ t: "circle", cx: 120, cy: 140, r: 4, c: "lavender", tag: "vector v", tagAt: "l" }, { dx: 100, dy: -70, dur: 2, loop: true })] },
      { title: "Componentes", keywords: ["(x, y, z)", "caja"], say: "Las componentes forman una caja: el vector va de una esquina a la esquina opuesta. Avanza x hacia la derecha, y hacia el fondo y z hacia arriba.", els: [{ t: "path", d: "M120 140 L200 140 L220 130 L220 70", c: "dim", dash: true }, fx({ t: "line", x1: 120, y1: 140, x2: 200, y2: 140, c: "sky", w: 2.5, label: "x" }, { growX: true, dur: 0.7, delay: 0.4 }), { t: "line", x1: 200, y1: 140, x2: 220, y2: 130, c: "terra", w: 2.5, tag: "y", tagAt: "r" }, fx({ t: "line", x1: 220, y1: 130, x2: 220, y2: 70, c: "accent", w: 2.5, label: "z" }, { pulse: true, delay: 1.2 })] },
      { title: "El módulo", keywords: ["Pitágoras 3D", "largo"], say: "Su largo se calcula con Pitágoras en tres dimensiones: la raíz de x al cuadrado más y al cuadrado más z al cuadrado.", els: [{ t: "line", x1: 120, y1: 140, x2: 220, y2: 130, c: "dim", dash: true }, txt(178, 152, "√(x² + y²)", "dim", 9), fx({ t: "circle", cx: 120, cy: 140, r: 5, c: "lavender", tag: "|v|", tagAt: "b" }, { dx: 100, dy: -70, dur: 2.2, loop: true }), fx({ t: "circle", cx: 220, cy: 70, r: 8, c: "lavender", hollow: true, tag: "(x, y, z)", tagAt: "r" }, { pulse: true, delay: 0.8 }), F(["|v|", "lavender", "largo del vector"], " = √(", ["x²", "sky"], " + ", ["y²", "terra"], " + ", ["z²", "accent"], ")")] },
      { title: "Producto punto", keywords: ["a·b", "ángulo", "perpendicular"], say: "El producto punto multiplica componente a componente y suma. Si da cero, los vectores son perpendiculares. Sirve para hallar el ángulo entre ellos.", clear: true, els: [arrow(100, 150, 250, 150, "sky", "a"), arrow(100, 150, 190, 70, "terra", "b"), fx({ t: "path", d: "M140 150 A40 40 0 0 0 130 124", c: "lavender", w: 2, tag: "θ", tagX: 150, tagY: 135 }, { pulse: true, delay: 1 }), fx({ t: "circle", cx: 100, cy: 150, r: 4, c: "sky", tag: "a", tagAt: "b" }, { dx: 150, dur: 2, loop: true }), F(["a·b", "lavender", "un número"], " = ", ["|a||b|", "dim", "largos"], ["cos θ", "accent", "ángulo entre ellos"])] },
    ],
  },

  "fis-termo": {
    example: {
      title: "¿Cuánto tarda el hervidor?",
      situation: "Un hervidor eléctrico de 2000 W calienta 1 kg de agua desde 20 °C. ¿Cuánto tarda en hervir? (c = 4186 J/kg·°C)",
      steps: ["Calor necesario: Q = m·c·ΔT = 1 · 4186 · 80 = 334 880 J.", "El hervidor entrega 2000 J cada segundo.", "t = Q / P = 334 880 / 2000.", "t ≈ 167 s ≈ 2 min 47 s (sin contar pérdidas)."],
      result: "Tarda casi 3 minutos en llegar a 100 °C. Para evaporarlo todo haría falta mucho más: 2,26 millones de joules.",
    },
    lesson: [
      { title: "Calor y temperatura", keywords: ["temperatura = agitación", "calor = energía que pasa"], say: "La temperatura mide qué tan agitadas están las partículas. El calor es la energía que pasa del cuerpo caliente al frío.", clear: true, els: [box(30, 80, 100, 70, "caliente", "terra"), box(190, 80, 100, 70, "frío", "sky"), arrow(132, 115, 188, 115, "terra", "Q"), fx({ t: "circle", cx: 136, cy: 128, r: 4, c: "terra", tag: "calor", tagAt: "b" }, { dx: 50, dur: 1.2, loop: true, ease: "linear" })] },
      { title: "Calentar sin cambiar de fase", keywords: ["Q = m·c·ΔT", "calor específico"], say: "Para subir la temperatura, el calor depende de la masa, del material, que es el calor específico, y de cuántos grados quieres subir.", els: [fx({ t: "rect", x: 190, y: 156, w: 100, h: 8, c: "accent", fill: true, r: 3 }, { growX: true, dur: 2.2, loop: true }), txt(240, 176, "ΔT: el frío se calienta", "accent", 9), fx({ t: "circle", cx: 240, cy: 115, r: 30, c: "sky", hollow: true, tag: "masa m", tagAt: "t" }, { pulse: true, delay: 0.5 }), txt(80, 66, "m · c: cuánto material", "lavender", 9), F(["Q", "terra", "calor (J)"], " = ", ["m", "sky", "masa"], "·", ["c", "lavender", "calor específico"], "·", ["ΔT", "accent", "cambio de temperatura"])] },
      { title: "La meseta al hervir", keywords: ["cambio de fase", "calor latente"], say: "Al llegar a cien grados el agua deja de calentarse: toda la energía se usa en convertir líquido en vapor. Por eso la gráfica queda plana.", clear: true, els: [...axes(SRC, 260, 130, "t", "T"), { t: "path", d: `M${P(SRC, 0, 1.4).join(" ")} L${P(SRC, 3.5, 7).join(" ")} L${P(SRC, 8, 7).join(" ")} L${P(SRC, 9.5, 8.6).join(" ")}`, c: "terra", w: 2.6, tag: "T del agua", tagX: 66, tagY: 92 }, { t: "line", x1: SRC.ox, y1: P(SRC, 0, 7)[1], x2: P(SRC, 3.5, 7)[0], y2: P(SRC, 0, 7)[1], c: "dim", dash: true }, txt(34, P(SRC, 0, 7)[1] + 4, "100 °C", "terra", 9, "end"), fx({ t: "circle", cx: P(SRC, 3.5, 7)[0], cy: P(SRC, 3.5, 7)[1], r: 5, c: "sky", tag: "hirviendo", tagAt: "t" }, { dx: 4.5 * SRC.sx, dur: 2.4, loop: true, ease: "linear" })] },
      { title: "Primera ley", keywords: ["ΔU = Q − W", "conservación"], say: "La primera ley es la conservación de la energía: la energía interna aumenta con el calor que entra y disminuye con el trabajo que el sistema hace, como un pistón que empuja.", clear: true, els: [{ t: "path", d: "M100 50 L100 150 L220 150 L220 50", c: "dim", w: 2.6 }, fx({ t: "rect", x: 103, y: 74, w: 114, h: 10, c: "accent", fill: true, r: 2, tag: "pistón", tagAt: "r" }, { dy: -22, dur: 1.8, loop: true }), fx(arrow(160, 70, 160, 44, "accent", "W"), { dy: -22, dur: 1.8, loop: true }), ...[[125, 120], [160, 135], [195, 108], [145, 100], [185, 128]].map(([x, y], k) => fx({ t: "circle", cx: x, cy: y, r: 4, c: "lavender", ...(k === 0 ? { tag: "partículas", tagAt: "b" as const } : {}) }, { dx: k % 2 ? -14 : 14, dy: k % 2 ? 9 : -9, dur: 0.7, loop: true, ease: "linear", delay: k * 0.12 })), fx({ ...arrow(135, 176, 135, 156, "terra", ""), tag: "Q", tagX: 122, tagY: 172 }, { pulse: true }), fx({ ...arrow(185, 176, 185, 156, "terra", ""), tag: "Q entra", tagX: 214, tagY: 172 }, { pulse: true, delay: 0.3 }), txt(240, 104, "ΔU: más agitación", "lavender", 9, "start"), F(["ΔU", "lavender", "cambio de energía interna"], " = ", ["Q", "terra", "calor que entra"], " − ", ["W", "accent", "trabajo que hace"])] },
    ],
  },

  "qui-ph": {
    example: {
      title: "¿Puedo regar las plantas con esta agua?",
      situation: "Mides el agua de lluvia de tu ciudad y tiene [H⁺] = 10⁻⁵ mol/L. Las plantas de tu jardín necesitan pH entre 6 y 7.",
      steps: ["pH = −log[H⁺] = −log(10⁻⁵).", "pH = 5: el agua es ácida.", "Está una unidad por debajo de 6: es 10 veces más ácida que lo ideal.", "Se puede corregir agregando una base suave (cal agrícola) hasta subir el pH."],
      result: "El agua tiene pH 5 (lluvia ácida leve). Hay que neutralizarla un poco antes de regar.",
    },
    lesson: [
      { title: "La escala de pH", keywords: ["0 a 14", "7 neutro"], say: "El pH va de cero a catorce. Siete es neutro, como el agua pura. Por debajo es ácido; por encima, básico.", clear: true, els: [...Array.from({ length: 15 }, (_, i) => ({ t: "rect" as const, x: 20 + i * 19, y: 90, w: 18, h: 34, c: (i < 7 ? "terra" : i === 7 ? "accent" : "lavender") as "terra" | "accent" | "lavender", fill: true, r: 3 })), txt(30, 140, "0", "dim", 10), txt(162, 140, "7", "accent", 10), txt(296, 140, "14", "dim", 10), txt(70, 80, "ácido", "terra", 11), txt(250, 80, "básico", "lavender", 11), fx({ t: "rect", x: 20 + 7 * 19 - 2, y: 87, w: 22, h: 40, c: "accent", r: 4, tag: "neutro", tagAt: "t" }, { pulse: true, delay: 0.8 })] },
      { title: "Ejemplos cotidianos", keywords: ["limón", "café", "jabón", "lejía"], say: "El limón tiene pH dos; el café, cinco; el agua, siete; el jabón, diez; y la lejía, trece.", els: [fx({ ...arrow(67, 58, 67, 86, "text", ""), tag: "medidor", tagAt: "l" }, { dx: 209, dur: 4, loop: true, ease: "linear" }), ...[[2, "terra"], [5, "terra"], [7, "accent"], [10, "lavender"], [13, "lavender"]].map(([n, c]) => ({ t: "circle" as const, cx: 29 + (n as number) * 19, cy: 131, r: 3, c: c as "terra" | "accent" | "lavender" })), txt(58, 160, "limón 2", "terra", 9), txt(124, 172, "café 5", "terra", 9), txt(162, 160, "agua 7", "accent", 9), txt(219, 172, "jabón 10", "lavender", 9), txt(276, 160, "lejía 13", "lavender", 9)] },
      { title: "La fórmula", keywords: ["−log", "logarítmica"], say: "El pH es menos el logaritmo de la concentración de iones hidrógeno. Como es logarítmico, cada unidad equivale a diez veces más o menos ácido.", clear: true, els: [F(["pH", "accent", "acidez"], " = ", ["−log", "lavender", "potencia de 10, cambiada de signo"], ["[H⁺]", "terra", "iones hidrógeno (mol/L)"]), box(40, 90, 110, 50, "pH 3", "terra"), arrow(155, 115, 175, 115, "dim", ""), fx(box(180, 90, 110, 50, "100× más ácido que pH 5", "terra"), { pulse: true, delay: 1.1 })] },
    ],
  },

  "pro-arreglos": {
    example: {
      title: "Las notas del semestre",
      situation: "Guardas tus notas en notas = [5.5, 6.0, 4.8, 6.3]. Te entregan una nueva nota (6.8) y quieres el promedio y la última nota.",
      steps: ["notas.append(6.8) → [5.5, 6.0, 4.8, 6.3, 6.8].", "len(notas) → 5.", "sum(notas) / len(notas) → 29.4 / 5 = 5.88.", "notas[-1] → 6.8 (la última)."],
      result: "Promedio 5,88 y última nota 6,8. Una lista guarda todo en orden y se recorre con índices.",
    },
    lesson: [
      { title: "Cajas numeradas", keywords: ["lista", "índice desde 0"], say: "Una lista es una fila de cajas. Cada caja tiene un número de posición, el índice, que empieza en cero.", clear: true, els: [...[5.5, 6.0, 4.8, 6.3].map((n, i) => (i === 0 ? { ...box(40, 80, 56, 44, String(n), "sky"), tag: "notas", tagAt: "l" as const } : box(40 + i * 62, 80, 56, 44, String(n), "sky"))), ...[0, 1, 2, 3].map((i) => txt(68 + i * 62, 140, `[${i}]`, "accent", 11)), fx({ ...arrow(68, 44, 68, 74, "accent", ""), tag: "índice i", tagAt: "r" }, { dx: 186, dur: 3, loop: true, ease: "linear" })] },
      { title: "Acceder y medir", keywords: ["lista[i]", "len"], say: "Con corchetes accedes a una posición. len da cuántos elementos hay; el último está en len menos uno, o en menos uno.", els: [fx(arrow(192, 44, 192, 76, "accent", "[2]"), { pulse: true }), fx(arrow(254, 44, 254, 76, "terra", "[-1]"), { pulse: true, delay: 0.5 }), fx({ t: "line", x1: 40, y1: 160, x2: 282, y2: 160, c: "lavender", w: 3, tag: "len(notas) = 4", tagX: 161, tagY: 176 }, { growX: true, dur: 1.4, loop: true }), F(["notas[2]", "accent", "tercera caja"], " = 4.8    ", ["len(notas)", "lavender", "cantidad"], " = 4    ", ["notas[-1]", "terra", "la última"], " = 6.3")] },
      { title: "Agregar y cortar", keywords: ["append", "slicing [a:b]"], say: "append agrega al final. Con dos puntos tomas un trozo: desde a hasta b, sin incluir b.", clear: true, els: [...[5.5, 6.0, 4.8, 6.3].map((n, i) => box(20 + i * 56, 80, 50, 40, String(n), i >= 1 && i < 3 ? "lavender" : "sky")), fx({ ...box(244, 80, 56, 40, "6.8", "accent"), tag: "append", tagAt: "t" }, { pulse: true, delay: 0.6 }), fx({ t: "rect", x: 72, y: 76, w: 110, h: 48, c: "lavender", r: 8, tag: "notas[1:3] → [6.0, 4.8]", tagAt: "b" }, { pulse: true, delay: 1.3 })] },
    ],
  },

  "dib-cortes": {
    example: {
      title: "La polea que tiene un agujero",
      situation: "Debes mandar a fabricar una polea con un agujero central y un canal. En la vista normal todo el interior aparece con líneas discontinuas difíciles de leer.",
      steps: ["Imagina un plano que corta la polea justo por el centro (A–A).", "Quita la mitad delantera: ahora el interior se ve.", "Raya a 45° todo el material que tocó el plano; deja sin rayar el agujero y el canal.", "Marca el plano de corte en la otra vista con trazo y punto, flechas y letras A–A."],
      result: "La vista en corte muestra el agujero y el canal con líneas visibles: el taller entiende la pieza de inmediato.",
    },
    lesson: [
      { title: "Un plano que corta", keywords: ["plano de corte", "A–A"], say: "Imagina un cuchillo plano que atraviesa la pieza. Retiramos la mitad que tapa la vista para ver el interior.", clear: true, els: [{ t: "rect", x: 70, y: 70, w: 180, h: 90, c: "sky", fill: true, r: 4, tag: "pieza", tagAt: "t" }, { t: "circle", cx: 160, cy: 115, r: 20, c: "text", hollow: true, tag: "agujero", tagAt: "b" }, fx({ t: "line", x1: 60, y1: 115, x2: 260, y2: 115, c: "gold", dash: true, w: 2, tag: "plano de corte", tagX: 212, tagY: 108 }, { growX: true, dur: 1, delay: 0.5 }), txt(50, 118, "A", "gold", 12), txt(270, 118, "A", "gold", 12)] },
      { title: "Rayado a 45°", keywords: ["material cortado", "líneas finas"], say: "Las superficies de material que tocó el plano se rayan con líneas finas a cuarenta y cinco grados. El agujero queda en blanco: ahí no hay material.", clear: true, els: [{ t: "rect", x: 70, y: 70, w: 180, h: 90, c: "text", r: 0 }, fx({ ...hatch(70, 140, 70, 160), tag: "material: rayado", tagX: 105, tagY: 174 }, { growX: true, dur: 0.8, delay: 0.4 }), fx({ ...hatch(180, 250, 70, 160), tag: "material: rayado", tagX: 215, tagY: 174 }, { growX: true, dur: 0.8, delay: 0.9 }), { t: "rect", x: 140, y: 70, w: 40, h: 90, c: "text", r: 0 }, txt(160, 60, "agujero: sin rayar", "accent", 10)] },
      { title: "Cómo se indica", keywords: ["flechas", "letras", "trazo y punto"], say: "En la otra vista se dibuja el plano con trazo y punto, extremos gruesos y flechas que indican hacia dónde se mira, con las letras A A.", clear: true, els: [{ t: "circle", cx: 90, cy: 100, r: 46, c: "sky", fill: true, tag: "otra vista", tagAt: "b" }, { t: "circle", cx: 90, cy: 100, r: 14, c: "text", hollow: true }, { t: "line", x1: 30, y1: 100, x2: 150, y2: 100, c: "gold", dash: true, w: 2, tag: "plano A–A", tagX: 90, tagY: 80 }, { t: "line", x1: 26, y1: 100, x2: 38, y2: 100, c: "gold", w: 4 }, { t: "line", x1: 142, y1: 100, x2: 154, y2: 100, c: "gold", w: 4 }, fx(arrow(30, 96, 30, 72, "gold", "A"), { pulse: true }), fx(arrow(150, 96, 150, 72, "gold", "A"), { pulse: true, delay: 0.3 }), txt(240, 48, "A–A", "gold", 12), { t: "rect", x: 190, y: 60, w: 100, h: 80, c: "text", r: 0 }, { ...hatch(190, 225, 60, 140, 10, "lavender"), tag: "rayado 45°", tagX: 196, tagY: 54 }, hatch(255, 290, 60, 140, 10, "lavender"), fx({ t: "rect", x: 225, y: 60, w: 30, h: 80, c: "accent", r: 0, tag: "hueco: sin rayar", tagAt: "b" }, { pulse: true, delay: 0.8 }), F(["A–A", "gold", "nombre del corte"], "  ·  ", ["45°", "lavender", "rayado"], "  ·  ", ["hueco", "accent", "sin rayar"])] },
    ],
  },

  "ing-comparatives": {
    example: {
      title: "Elegir el motor para un proyecto",
      situation: "Un proveedor te envía dos fichas: Motor A (2 kW, 85 %, 12 kg) y Motor B (3 kW, 92 %, 15 kg). Debes justificar tu elección en inglés.",
      steps: ["Potencia: Motor B is more powerful than Motor A.", "Eficiencia: Motor B is more efficient than Motor A.", "Peso: Motor A is lighter than Motor B.", "Conclusión: Motor B is the better option for continuous use (con dos cosas se usa «better»; «the best» es para tres o más)."],
      result: "Con comparativos y superlativos justificas una decisión técnica en pocas frases claras.",
    },
    lesson: [
      { title: "Adjetivos cortos: -er", keywords: ["faster", "lighter", "than"], say: "Con adjetivos cortos, de una sílaba, agrega e erre y usa than, que significa que. Motor A is lighter than Motor B: el motor A es más liviano que el B.", clear: true, els: [F(["Motor A", "sky"], " is ", ["lighter", "accent", "light + er"], " ", ["than", "lavender", "que"], " Motor B"), fx({ ...box(30, 40, 120, 44, "Motor A · 12 kg", "sky"), tag: "el más liviano", tagAt: "t" }, { pulse: true, delay: 1 }), { ...box(170, 40, 120, 44, "Motor B · 15 kg", "dim"), tag: "el más pesado", tagAt: "t" }, fx({ t: "rect", x: 30, y: 104, w: 96, h: 12, c: "accent", fill: true, r: 3, tag: "peso A", tagAt: "b" }, { growX: true, dur: 0.9, delay: 0.5 }), fx({ t: "rect", x: 170, y: 104, w: 120, h: 12, c: "dim", fill: true, r: 3, tag: "peso B", tagAt: "b" }, { growX: true, dur: 1.1, delay: 0.5 }), txt(78, 148, "lighter ✓", "accent", 11)] },
      { title: "Adjetivos largos: more", keywords: ["more … than", "the most"], say: "Con adjetivos largos, pon more delante: more efficient than, más eficiente que. Para el máximo de un grupo usa the most: the most efficient, el más eficiente.", clear: true, els: [fx({ ...box(30, 80, 120, 50, "more efficient", "accent"), tag: "comparativo (2 cosas)", tagAt: "t" }, { pulse: true, delay: 0.5 }), fx({ ...box(170, 80, 120, 50, "the most efficient", "lavender"), tag: "superlativo (grupo)", tagAt: "t" }, { pulse: true, delay: 1.3 })] },
      { title: "Igualdad e irregulares", keywords: ["as … as", "better", "best"], say: "Para decir que son iguales usa as, adjetivo, as: as powerful as, tan potente como. Y memoriza los irregulares: good, better, the best; bad, worse, the worst.", clear: true, els: [F(["as", "sky"], " powerful ", ["as", "sky", "igual de"]), { ...box(20, 90, 80, 44, "good", "dim"), tag: "adjetivo", tagAt: "t" }, fx(arrow(102, 112, 118, 112, "dim"), { growX: true, dur: 0.35, delay: 0.5 }), { ...box(120, 90, 80, 44, "better", "accent"), tag: "comparativo", tagAt: "t" }, fx(arrow(202, 112, 218, 112, "dim"), { growX: true, dur: 0.35, delay: 1 }), fx({ ...box(220, 90, 85, 44, "the best", "lavender"), tag: "superlativo", tagAt: "t" }, { pulse: true, delay: 1.5 })] },
    ],
  },

  "cir-rc": {
    example: {
      title: "La luz del pasillo que se apaga sola",
      situation: "Un temporizador usa un capacitor de 470 µF que se carga a través de 20 kΩ. La luz se apaga cuando el capacitor llega al 63 %. ¿Cuánto dura encendida?",
      steps: ["τ = R·C = 20 000 Ω · 470 × 10⁻⁶ F.", "τ = 9,4 s.", "El capacitor llega al 63 % justo en 1τ.", "Para alargar el tiempo, sube R o C."],
      result: "La luz dura unos 9,4 segundos. Cambiando la resistencia ajustas el tiempo sin cambiar nada más.",
    },
    lesson: [
      { title: "Dos placas que guardan carga", keywords: ["capacitor", "C = Q/V"], say: "Un capacitor son dos placas separadas por un aislante. Al conectarlo, una placa se llena de cargas positivas y la otra de negativas.", clear: true, els: [fx({ t: "rect", x: 130, y: 70, w: 10, h: 90, c: "terra", fill: true, r: 2, tag: "placa +", tagAt: "t" }, { pulse: true, delay: 0.6 }), fx({ t: "rect", x: 180, y: 70, w: 10, h: 90, c: "sky", fill: true, r: 2, tag: "placa −", tagAt: "t" }, { pulse: true, delay: 1.1 }), txt(160, 98, "aislante", "dim", 8), { t: "line", x1: 60, y1: 115, x2: 130, y2: 115, c: "dim" }, { t: "line", x1: 190, y1: 115, x2: 260, y2: 115, c: "dim" }, fx({ t: "circle", cx: 64, cy: 115, r: 3.5, c: "terra", tag: "carga +", tagAt: "t" }, { dx: 60, dur: 1.3, loop: true, ease: "linear" }), fx({ t: "circle", cx: 256, cy: 115, r: 3.5, c: "sky", tag: "carga −", tagAt: "t" }, { dx: -60, dur: 1.3, loop: true, ease: "linear" }), F(["C", "lavender", "capacidad (F)"], " = ", ["Q", "terra", "carga"], " / ", ["V", "sky", "voltaje"])] },
      { title: "Carga lenta", keywords: ["exponencial", "resistencia limita"], say: "A través de una resistencia, el capacitor no se carga de golpe: sube rápido al principio y cada vez más lento.", clear: true, els: [...axes({ ox: 40, oy: 165, sx: 40, sy: 120 }, 260, 130, "t", "V"), { ...plot((t) => 1 - Math.exp(-t), 0, 6.2, { ox: 40, oy: 165, sx: 40, sy: 120 }, "accent"), tag: "voltaje del capacitor", tagX: 178, tagY: 118 }, { t: "line", x1: 40, y1: 45, x2: 290, y2: 45, c: "dim", dash: true }, txt(294, 48, "V₀", "dim", 9, "start"), fx({ t: "line", x1: 40, y1: 165, x2: 40, y2: 40, c: "accent", dash: true, tag: "instante t", tagAt: "t" }, { dx: 248, dur: 3.2, loop: true, ease: "linear" })] },
      { title: "La constante de tiempo", keywords: ["τ = R·C", "63 %", "5τ"], say: "La constante de tiempo es R por C. En una tau llega al sesenta y tres por ciento; en cinco tau, prácticamente al cien.", els: [{ t: "line", x1: 80, y1: 165, x2: 80, y2: 165 - 0.632 * 120, c: "terra", dash: true }, fx({ t: "line", x1: 40, y1: 165 - 0.632 * 120, x2: 80, y2: 165 - 0.632 * 120, c: "terra", dash: true }, { growX: true, dur: 0.7, delay: 0.5 }), fx({ t: "circle", cx: 80, cy: 165 - 0.632 * 120, r: 5, c: "terra", tag: "1τ → 63 %", tagAt: "r" }, { pulse: true, delay: 1.1 }), txt(80, 176, "τ", "terra", 11), txt(36, 165 - 0.632 * 120 + 4, "63 %", "terra", 9, "end"), txt(240, 176, "5τ", "dim", 10), F(["τ", "terra", "constante de tiempo (s)"], " = ", ["R", "sky", "ohms"], " · ", ["C", "lavender", "faradios"])] },
    ],
  },
};
