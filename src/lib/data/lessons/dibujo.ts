import type { TopicExtras } from "@/lib/types";
import { F, arrow, txt, fx } from "./helpers";
import { withMotion } from "./motion";

const h = 34.6; // 40·sen60°

export const DIBUJO: Record<string, TopicExtras> = withMotion({
  "dib-lineas": {
    example: {
      title: "Leer el plano de una tapa de motor",
      situation: "Te entregan el plano de una tapa con un agujero interno que no se ve desde fuera. ¿Cómo sabes dónde está y qué medir?",
      steps: ["Las líneas gruesas continuas son el contorno exterior visible.", "Las líneas discontinuas muestran el agujero oculto dentro de la pieza.", "La línea de trazo y punto marca el eje: el centro del agujero.", "Las líneas finas con flechas y números son las cotas: las medidas."],
      result: "Con solo 4 tipos de línea sabes forma, partes ocultas, centros y medidas. Así se lee cualquier plano de taller.",
    },
    lesson: [
      { title: "Continua gruesa", keywords: ["visible", "contorno"], say: "La línea continua gruesa dibuja lo que se ve: el contorno de la pieza. Es la más importante del plano.", clear: true, els: [{ t: "rect", x: 70, y: 70, w: 180, h: 95, c: "text", r: 0, fx: { growX: true, dur: 1.2 }, tag: "visible: continua gruesa", tagAt: "t" }] },
      { title: "Discontinua", keywords: ["oculta"], say: "La línea discontinua muestra aristas que existen pero están ocultas detrás de la superficie, como un agujero interior.", els: [{ t: "line", x1: 130, y1: 70, x2: 130, y2: 165, c: "dim", dash: true }, { t: "line", x1: 190, y1: 70, x2: 190, y2: 165, c: "dim", dash: true }, txt(160, 178, "oculta: discontinua", "dim", 10), ...[130, 190].map((x) => ({ t: "circle" as const, cx: x, cy: 72, r: 3, c: "dim" as const, tag: "oculta", tagAt: (x === 130 ? "l" : "r") as "l" | "r", fx: { dy: 90, dur: 1.8, ease: "linear" as const, loop: true, delay: 0.6 } }))] },
      { title: "Trazo y punto", keywords: ["eje", "centro"], say: "La línea de trazo y punto, fina, marca ejes de simetría y centros. Sobresale un poco del contorno.", els: [{ t: "path", d: "M160 64 L160 70 M160 74 L160 76 M160 80 L160 100 M160 104 L160 106 M160 110 L160 130 M160 134 L160 136 M160 140 L160 160 M160 164 L160 166 M160 170 L160 178", c: "gold", w: 1.2, tag: "trazo y punto", tagX: 285, tagY: 125 }, { t: "circle", cx: 160, cy: 66, r: 3, c: "gold", tag: "eje", tagAt: "r", fx: { dy: 108, dur: 2, ease: "linear", loop: true, delay: 0.8 } }] },
    ],
  },

  "dib-hexagono": {
    example: {
      title: "Dibujar una tuerca M20",
      situation: "En un plano necesitas dibujar la vista frontal de una tuerca hexagonal. El fabricante indica que el círculo que pasa por sus esquinas mide Ø 34,6 mm.",
      steps: ["Radio = 34,6 / 2 = 17,3 mm.", "Trazar ejes y una circunferencia de r = 17,3 mm.", "Con el compás abierto también en 17,3 mm, marcar 6 puntos sobre la circunferencia.", "Unir los puntos: el lado de la tuerca mide 17,3 mm."],
      result: "Hexágono perfecto sin transportador: el lado siempre es igual al radio.",
    },
    lesson: [
      { title: "Circunferencia y ejes", keywords: ["centro O", "radio r"], say: "Partimos de dos ejes perpendiculares y una circunferencia de radio r con centro en O.", clear: true, els: [{ t: "line", x1: 95, y1: 120, x2: 225, y2: 120, c: "gold", dash: true, tag: "ejes", tagAt: "r" }, { t: "line", x1: 160, y1: 62, x2: 160, y2: 178, c: "gold", dash: true }, { t: "circle", cx: 160, cy: 120, r: 40, c: "sky", fill: true, tag: "circunferencia", tagX: 95, tagY: 72 }, { t: "line", x1: 160, y1: 120, x2: 200, y2: 120, c: "terra", label: "r" }, txt(152, 133, "O", "text", 10)] },
      { title: "Seis triángulos", keywords: ["360° / 6 = 60°", "equilátero"], say: "Divide la vuelta completa en seis: cada ángulo central mide 60 grados. Con dos lados iguales al radio y 60 grados, el triángulo es equilátero.", els: [{ t: "path", d: `M160 120 L140 ${120 - h} L180 ${120 - h} Z`, c: "accent", fill: true, fx: { pulse: true, delay: 1 }, tag: "triángulo equilátero", tagX: 248, tagY: 90 }, txt(160, 100, "60°", "accent", 10)] },
      { title: "Por eso lado = radio", keywords: ["lado = r", "compás fijo"], say: "Si el triángulo es equilátero, sus tres lados miden r. Por eso basta con el compás sin cambiar la abertura para marcar los seis vértices.", els: [F(["lado", "accent", "del hexágono"], " = ", ["r", "terra", "radio"]), { t: "path", d: `M120 120 L140 ${120 - h} L180 ${120 - h} L200 120 L180 ${120 + h} L140 ${120 + h} Z`, c: "text", w: 2.4, tag: "hexágono: lado = r", tagX: 252, tagY: 150 }, ...[[120, 120], [140, 120 - h], [180, 120 - h], [200, 120], [180, 120 + h], [140, 120 + h]].map(([cx, cy], i) => ({ t: "circle" as const, cx, cy, r: 3.2, c: "accent" as const, tag: String(i + 1), tagAt: (["l", "t", "t", "r", "b", "b"] as const)[i], fx: { pulse: true, delay: 0.8 + i * 0.25 } }))] },
      { title: "Área", keywords: ["6 triángulos", "(3√3/2)·r²"], say: "El área del hexágono es seis veces el área de un triángulo equilátero de lado r.", clear: true, els: [{ t: "path", d: "M95 100 L47.0 100.0 L71.0 58.4 Z", c: "accent", fill: true }, fx({ t: "path", d: "M95 100 L71.0 58.4 L119.0 58.4 Z", c: "sky", fill: true, tag: "1 triángulo", tagX: 95, tagY: 50 }, { dx: 150, dur: 1.4, delay: 0.6, loop: true }), { t: "path", d: "M95 100 L119.0 58.4 L143.0 100.0 Z", c: "accent", fill: true }, { t: "path", d: "M95 100 L143.0 100.0 L119.0 141.6 Z", c: "accent", fill: true }, { t: "path", d: "M95 100 L119.0 141.6 L71.0 141.6 Z", c: "accent", fill: true }, { t: "path", d: "M95 100 L71.0 141.6 L47.0 100.0 Z", c: "accent", fill: true }, { t: "path", d: "M47.0 100.0 L71.0 58.4 L119.0 58.4 L143.0 100.0 L119.0 141.6 L71.0 141.6 Z", c: "lavender", w: 2.4, tag: "hexágono", tagX: 30, tagY: 60 }, fx(txt(250, 28, "× 6 triángulos", "accent", 11), { pulse: true, delay: 1.2 }), txt(250, 150, "(√3/4)·r² cada uno", "sky", 10), txt(95, 168, "A", "lavender", 13), F(["A", "lavender"], " = ", ["6", "accent", "triángulos"], " · ", ["(√3/4)·r²", "sky", "área de cada uno"])] },
    ],
  },

  "dib-proyecciones": {
    example: {
      title: "Pedir una pieza al taller",
      situation: "Diseñaste un soporte en L y el tornero necesita fabricarlo. No puede medir sobre una foto en perspectiva.",
      steps: ["Dibujar el alzado (vista frontal): muestra la forma en L.", "Debajo, la planta (vista desde arriba): muestra el ancho y la profundidad.", "A la derecha, el perfil izquierdo: muestra el alto y la profundidad.", "Acotar cada medida una sola vez."],
      result: "Con tres vistas alineadas el taller conoce todas las medidas reales y puede fabricar la pieza.",
    },
    lesson: [
      { title: "La caja de vidrio", keywords: ["proyectar", "perpendicular"], say: "Imagina la pieza dentro de una caja de vidrio. Desde cada cara la miramos de frente y calcamos lo que vemos: eso es una vista.", clear: true, els: [{ t: "path", d: "M 110 95 L 190 95 L 230 70 L 150 70 Z", c: "sky", fill: true }, { t: "path", d: "M 110 95 L 110 170 L 190 170 L 190 95 Z", c: "sky", fill: true, tag: "caja de vidrio", tagX: 190, tagY: 62, fx: { pulse: true, delay: 1.2 } }, { t: "path", d: "M 190 95 L 230 70 L 230 145 L 190 170 Z", c: "sky", fill: true }, arrow(50, 132, 105, 132, "accent", "alzado"), { ...arrow(270, 80, 225, 95, "terra", ""), tag: "otra vista", tagX: 285, tagY: 72 }] },
      { title: "Sistema europeo", keywords: ["planta abajo", "perfil a la derecha"], say: "En el sistema europeo, la planta va debajo del alzado y el perfil izquierdo va a la derecha del alzado.", clear: true, els: [{ t: "path", d: "M 60 120 L 140 120 L 140 98 L 100 98 L 100 70 L 60 70 Z", c: "text", w: 2 }, fx(txt(100, 62, "ALZADO", "accent", 9), { pulse: true, delay: 0.8 }), { t: "rect", x: 60, y: 135, w: 80, h: 38, c: "text", r: 0 }, { t: "line", x1: 100, y1: 135, x2: 100, y2: 173, c: "text" }, fx(txt(160, 158, "PLANTA", "terra", 9), { pulse: true, delay: 1.3 }), { t: "rect", x: 175, y: 70, w: 50, h: 50, c: "text", r: 0 }, { t: "line", x1: 175, y1: 98, x2: 225, y2: 98, c: "dim", dash: true, tag: "oculta", tagAt: "r" }, fx(txt(200, 62, "PERFIL", "lavender", 9), { pulse: true, delay: 1.8 })] },
      { title: "Qué comparte cada vista", keywords: ["ancho", "alto", "profundidad"], say: "Alzado y planta comparten el ancho. Alzado y perfil comparten el alto. Planta y perfil comparten la profundidad, que se traslada con una línea a 45 grados.", els: [{ t: "line", x1: 60, y1: 128, x2: 60, y2: 178, c: "accent", dash: true, tag: "ancho", tagX: 100, tagY: 179 }, { t: "line", x1: 140, y1: 128, x2: 140, y2: 178, c: "accent", dash: true }, { t: "line", x1: 145, y1: 70, x2: 260, y2: 70, c: "lavender", dash: true, fx: { growX: true, dur: 0.8, delay: 0.4 }, tag: "alto", tagX: 278, tagY: 98 }, { t: "line", x1: 145, y1: 120, x2: 260, y2: 120, c: "lavender", dash: true, fx: { growX: true, dur: 0.8, delay: 0.6 } }, { t: "line", x1: 160, y1: 130, x2: 215, y2: 178, c: "gold", fx: { growX: true, dur: 0.8, delay: 1.2 }, tag: "línea a 45°", tagX: 258, tagY: 165 }] },
    ],
  },

  "dib-acotacion": {
    example: {
      title: "Placa para fijar un sensor",
      situation: "Necesitas mandar a cortar una placa de 80 × 50 mm con un agujero de Ø 20 para un sensor, centrado a 30 mm del borde izquierdo.",
      steps: ["Acotar el largo total: 80.", "Acotar el alto total: 50.", "Acotar la posición del agujero desde su eje: 30 desde el borde izquierdo y 25 desde abajo.", "Indicar el diámetro con el símbolo: Ø20."],
      result: "Cuatro cotas, cada medida una sola vez, sin «mm» (es la unidad por defecto). El taller no tiene que adivinar nada.",
    },
    lesson: [
      { title: "Partes de una cota", keywords: ["auxiliar", "línea de cota", "cifra"], say: "Una cota tiene líneas auxiliares que salen de la pieza, una línea de cota con flechas y la cifra encima.", clear: true, els: [{ t: "rect", x: 80, y: 110, w: 160, h: 60, c: "text", r: 0 }, { t: "line", x1: 80, y1: 106, x2: 80, y2: 72, c: "dim", tag: "auxiliar", tagAt: "l" }, { t: "line", x1: 240, y1: 106, x2: 240, y2: 72, c: "dim" }, fx(arrow(82, 80, 160, 80, "lavender"), { growX: true, dur: 0.7, delay: 0.5 }), fx({ ...arrow(160, 80, 238, 80, "lavender"), tag: "línea de cota", tagAt: "r" }, { growX: true, dur: 0.7, delay: 0.5 }), fx(txt(160, 74, "80", "lavender", 12), { pulse: true, delay: 1.4 }), txt(172, 72, "cifra", "lavender", 9, "start")] },
      { title: "Diámetros y radios", keywords: ["Ø diámetro", "R radio"], say: "Los diámetros se indican con el símbolo Ø y los radios con la letra R. Los agujeros se ubican desde su eje.", els: [{ t: "circle", cx: 128, cy: 140, r: 14, c: "text", hollow: true, tag: "agujero", tagAt: "b" }, { t: "line", x1: 138, y1: 130, x2: 175, y2: 110, c: "lavender", fx: { growX: true, dur: 0.6, delay: 0.5 } }, fx(txt(190, 108, "Ø20", "lavender", 11), { pulse: true, delay: 1.2 })] },
      { title: "Reglas de oro", keywords: ["una sola vez", "mm por defecto"], say: "Cada medida se escribe una sola vez, en la vista donde mejor se entiende, y en milímetros sin escribir la unidad.", clear: true, els: [{ t: "rect", x: 40, y: 96, w: 160, h: 62, c: "text", r: 0 }, { t: "line", x1: 40, y1: 92, x2: 40, y2: 62, c: "dim", tag: "auxiliar", tagAt: "t" }, { t: "line", x1: 200, y1: 92, x2: 200, y2: 62, c: "dim" }, fx(arrow(120, 70, 42, 70, "lavender"), { growX: true, dur: 0.6 }), fx({ ...arrow(120, 70, 198, 70, "lavender"), tag: "cota", tagAt: "r" }, { growX: true, dur: 0.6 }), txt(112, 64, "80", "lavender", 12), txt(140, 64, "mm", "dim", 9), fx({ t: "line", x1: 130, y1: 61, x2: 152, y2: 61, c: "dim", w: 2 }, { growX: true, dur: 0.4, delay: 1.2 }), { t: "circle", cx: 150, cy: 127, r: 13, c: "text", hollow: true, tag: "agujero", tagAt: "l" }, { t: "line", x1: 160, y1: 118, x2: 222, y2: 96, c: "accent" }, fx(txt(246, 99, "Ø20", "accent", 12), { pulse: true, delay: 1.4 }), { t: "rect", x: 232, y: 128, w: 70, h: 34, c: "text", r: 0 }, txt(267, 122, "80", "terra", 10), fx({ t: "line", x1: 256, y1: 119, x2: 278, y2: 119, c: "terra", w: 2 }, { growX: true, dur: 0.4, delay: 1.8 }), txt(267, 176, "no repetir", "terra", 9), F(["80", "lavender", "sin «mm»"], "  ·  ", ["Ø20", "accent", "símbolo antes"], "  ·  ", ["1 vez", "terra", "sin repetir"])] },
    ],
  },

  "dib-isometrico": {
    example: {
      title: "Boceto rápido para un manual de montaje",
      situation: "Debes mostrar en un manual cómo se ve una caja de 40 × 40 × 40 mm en 3D, para que cualquiera la reconozca.",
      steps: ["Trazar el eje vertical y dos ejes a 30° de la horizontal.", "Medir 40 mm sobre cada eje desde el punto de origen.", "Levantar verticales y trazar paralelas a los ejes inclinados.", "Cerrar la cara superior y no dibujar aristas ocultas."],
      result: "Un cubo en isométrico, con medidas reales sobre los ejes. Ideal para manuales y bocetos.",
    },
    lesson: [
      { title: "Tres ejes a 120°", keywords: ["vertical", "30°", "120°"], say: "En isométrico usamos tres ejes: uno vertical y dos inclinados 30 grados sobre la horizontal. Entre ellos forman 120 grados.", clear: true, els: [{ ...arrow(160, 165, 160, 70, "accent", ""), tag: "alto", tagAt: "t" }, { ...arrow(160, 165, 250, 113, "sky", ""), tag: "ancho", tagAt: "r" }, { ...arrow(160, 165, 70, 113, "terra", ""), tag: "fondo", tagAt: "l" }, fx(txt(205, 160, "30°", "dim", 10), { pulse: true, delay: 1.2 })] },
      { title: "Medir sobre los ejes", keywords: ["medida real", "paralelas"], say: "Las medidas se llevan sobre los ejes a escala real. Las aristas paralelas de la pieza siguen siendo paralelas en el dibujo.", els: [{ t: "path", d: "M160 170 L205 144 L205 104 L160 130 Z", c: "sky", fill: true, tag: "cara de ancho", tagX: 252, tagY: 140, fx: { growX: true, dur: 0.7, delay: 0.3 } }, { t: "path", d: "M160 170 L115 144 L115 104 L160 130 Z", c: "terra", fill: true, tag: "cara de fondo", tagX: 68, tagY: 140, fx: { growX: true, dur: 0.7, delay: 0.8 } }, { t: "path", d: "M160 130 L205 104 L160 78 L115 104 Z", c: "accent", fill: true, tag: "cara superior", tagX: 160, tagY: 107, fx: { pulse: true, delay: 1.6 } }] },
      { title: "¿Por qué 120°?", keywords: ["isométrico = igual medida", "360° / 3"], say: "Si miras un cubo justo por su diagonal, las tres caras se inclinan igual y los ejes se reparten la vuelta: 360 entre 3, 120 grados.", clear: true, els: [{ t: "circle", cx: 160, cy: 100, r: 62, c: "dim", hollow: true }, fx({ t: "line", x1: 104, y1: 100, x2: 216, y2: 100, c: "dim", dash: true, tag: "horizontal", tagAt: "r" }, { spin: 360, dur: 4, ease: "linear", loop: true }), { ...arrow(160, 100, 160, 44, "accent"), tag: "eje", tagAt: "t" }, arrow(160, 100, 208, 128, "accent"), arrow(160, 100, 112, 128, "accent"), fx({ t: "path", d: "M160 80 A20 20 0 0 1 177.3 110", c: "terra", w: 2 }, { pulse: false }), { t: "path", d: "M177.3 110 A20 20 0 0 1 142.7 110", c: "terra", w: 2 }, { t: "path", d: "M142.7 110 A20 20 0 0 1 160 80", c: "terra", w: 2 }, fx(txt(192, 86, "120°", "terra", 9), { pulse: true, delay: 1 }), fx(txt(160, 146, "120°", "terra", 9), { pulse: true, delay: 1.4 }), fx(txt(128, 86, "120°", "terra", 9), { pulse: true, delay: 1.8 }), txt(268, 40, "3 ejes", "accent", 11), txt(268, 160, "360° la vuelta", "dim", 10), F(["360°", "dim", "vuelta completa"], " / ", ["3", "accent", "ejes"], " = ", ["120°", "terra", "entre ejes"])] },
    ],
  },
});
