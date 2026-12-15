import type { TopicExtras } from "@/lib/types";
import { F, arrow, txt } from "./helpers";

const h = 34.6; // 40·sen60°

export const DIBUJO: Record<string, TopicExtras> = {
  "dib-lineas": {
    example: {
      title: "Leer el plano de una tapa de motor",
      situation: "Te entregan el plano de una tapa con un agujero interno que no se ve desde fuera. ¿Cómo sabes dónde está y qué medir?",
      steps: ["Las líneas gruesas continuas son el contorno exterior visible.", "Las líneas discontinuas muestran el agujero oculto dentro de la pieza.", "La línea de trazo y punto marca el eje: el centro del agujero.", "Las líneas finas con flechas y números son las cotas: las medidas."],
      result: "Con solo 4 tipos de línea sabes forma, partes ocultas, centros y medidas. Así se lee cualquier plano de taller.",
    },
    lesson: [
      { title: "Continua gruesa", keywords: ["visible", "contorno"], say: "La línea continua gruesa dibuja lo que se ve: el contorno de la pieza. Es la más importante del plano.", clear: true, els: [{ t: "rect", x: 70, y: 70, w: 180, h: 95, c: "text", r: 0 }, txt(160, 62, "visible: continua gruesa", "text", 10)] },
      { title: "Discontinua", keywords: ["oculta"], say: "La línea discontinua muestra aristas que existen pero están ocultas detrás de la superficie, como un agujero interior.", els: [{ t: "line", x1: 130, y1: 70, x2: 130, y2: 165, c: "dim", dash: true }, { t: "line", x1: 190, y1: 70, x2: 190, y2: 165, c: "dim", dash: true }, txt(160, 178, "oculta: discontinua", "dim", 10)] },
      { title: "Trazo y punto", keywords: ["eje", "centro"], say: "La línea de trazo y punto, fina, marca ejes de simetría y centros. Sobresale un poco del contorno.", els: [{ t: "path", d: "M160 64 L160 70 M160 74 L160 76 M160 80 L160 100 M160 104 L160 106 M160 110 L160 130 M160 134 L160 136 M160 140 L160 160 M160 164 L160 166 M160 170 L160 178", c: "gold", w: 1.2 }, txt(285, 125, "eje", "gold", 11)] },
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
      { title: "Circunferencia y ejes", keywords: ["centro O", "radio r"], say: "Partimos de dos ejes perpendiculares y una circunferencia de radio r con centro en O.", clear: true, els: [{ t: "line", x1: 95, y1: 120, x2: 225, y2: 120, c: "gold", dash: true }, { t: "line", x1: 160, y1: 62, x2: 160, y2: 178, c: "gold", dash: true }, { t: "circle", cx: 160, cy: 120, r: 40, c: "sky", fill: true }, { t: "line", x1: 160, y1: 120, x2: 200, y2: 120, c: "terra", label: "r" }, txt(152, 133, "O", "text", 10)] },
      { title: "Seis triángulos", keywords: ["360° / 6 = 60°", "equilátero"], say: "Divide la vuelta completa en seis: cada ángulo central mide 60 grados. Con dos lados iguales al radio y 60 grados, el triángulo es equilátero.", els: [{ t: "path", d: `M160 120 L140 ${120 - h} L180 ${120 - h} Z`, c: "accent", fill: true }, txt(160, 100, "60°", "accent", 10)] },
      { title: "Por eso lado = radio", keywords: ["lado = r", "compás fijo"], say: "Si el triángulo es equilátero, sus tres lados miden r. Por eso basta con el compás sin cambiar la abertura para marcar los seis vértices.", els: [F(["lado", "accent", "del hexágono"], " = ", ["r", "terra", "radio"]), { t: "path", d: `M120 120 L140 ${120 - h} L180 ${120 - h} L200 120 L180 ${120 + h} L140 ${120 + h} Z`, c: "text", w: 2.4 }] },
      { title: "Área", keywords: ["6 triángulos", "(3√3/2)·r²"], say: "El área del hexágono es seis veces el área de un triángulo equilátero de lado r.", els: [F(["A", "lavender"], " = ", ["6", "accent", "triángulos"], " · ", ["(√3/4)·r²", "sky", "área de cada uno"])] },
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
      { title: "La caja de vidrio", keywords: ["proyectar", "perpendicular"], say: "Imagina la pieza dentro de una caja de vidrio. Desde cada cara la miramos de frente y calcamos lo que vemos: eso es una vista.", clear: true, els: [{ t: "path", d: "M 110 95 L 190 95 L 230 70 L 150 70 Z", c: "sky", fill: true }, { t: "path", d: "M 110 95 L 110 170 L 190 170 L 190 95 Z", c: "sky", fill: true }, { t: "path", d: "M 190 95 L 230 70 L 230 145 L 190 170 Z", c: "sky", fill: true }, arrow(50, 132, 105, 132, "accent", "alzado"), arrow(270, 80, 225, 95, "terra", "")] },
      { title: "Sistema europeo", keywords: ["planta abajo", "perfil a la derecha"], say: "En el sistema europeo, la planta va debajo del alzado y el perfil izquierdo va a la derecha del alzado.", clear: true, els: [{ t: "path", d: "M 60 120 L 140 120 L 140 98 L 100 98 L 100 70 L 60 70 Z", c: "text", w: 2 }, txt(100, 62, "ALZADO", "accent", 9), { t: "rect", x: 60, y: 135, w: 80, h: 38, c: "text", r: 0 }, { t: "line", x1: 100, y1: 135, x2: 100, y2: 173, c: "text" }, txt(160, 158, "PLANTA", "terra", 9), { t: "rect", x: 175, y: 70, w: 50, h: 50, c: "text", r: 0 }, { t: "line", x1: 175, y1: 98, x2: 225, y2: 98, c: "dim", dash: true }, txt(200, 62, "PERFIL", "lavender", 9)] },
      { title: "Qué comparte cada vista", keywords: ["ancho", "alto", "profundidad"], say: "Alzado y planta comparten el ancho. Alzado y perfil comparten el alto. Planta y perfil comparten la profundidad, que se traslada con una línea a 45 grados.", els: [{ t: "line", x1: 60, y1: 128, x2: 60, y2: 178, c: "accent", dash: true }, { t: "line", x1: 140, y1: 128, x2: 140, y2: 178, c: "accent", dash: true }, { t: "line", x1: 145, y1: 70, x2: 260, y2: 70, c: "lavender", dash: true }, { t: "line", x1: 145, y1: 120, x2: 260, y2: 120, c: "lavender", dash: true }, { t: "line", x1: 160, y1: 130, x2: 215, y2: 178, c: "gold" }, txt(250, 165, "45°", "gold", 10)] },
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
      { title: "Partes de una cota", keywords: ["auxiliar", "línea de cota", "cifra"], say: "Una cota tiene líneas auxiliares que salen de la pieza, una línea de cota con flechas y la cifra encima.", clear: true, els: [{ t: "rect", x: 80, y: 110, w: 160, h: 60, c: "text", r: 0 }, { t: "line", x1: 80, y1: 106, x2: 80, y2: 72, c: "dim" }, { t: "line", x1: 240, y1: 106, x2: 240, y2: 72, c: "dim" }, arrow(160, 80, 82, 80, "lavender"), arrow(160, 80, 238, 80, "lavender"), txt(160, 74, "80", "lavender", 12), txt(45, 92, "auxiliar", "dim", 9), txt(290, 84, "línea de cota", "lavender", 9)] },
      { title: "Diámetros y radios", keywords: ["Ø diámetro", "R radio"], say: "Los diámetros se indican con el símbolo Ø y los radios con la letra R. Los agujeros se ubican desde su eje.", els: [{ t: "circle", cx: 128, cy: 140, r: 14, c: "text", hollow: true }, { t: "line", x1: 138, y1: 130, x2: 175, y2: 110, c: "lavender" }, txt(190, 108, "Ø20", "lavender", 11)] },
      { title: "Reglas de oro", keywords: ["una sola vez", "mm por defecto"], say: "Cada medida se escribe una sola vez, en la vista donde mejor se entiende, y en milímetros sin escribir la unidad.", els: [F(["80", "lavender", "sin «mm»"], "  ·  ", ["Ø20", "accent", "símbolo antes"], "  ·  ", ["1 vez", "terra", "sin repetir"])] },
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
      { title: "Tres ejes a 120°", keywords: ["vertical", "30°", "120°"], say: "En isométrico usamos tres ejes: uno vertical y dos inclinados 30 grados sobre la horizontal. Entre ellos forman 120 grados.", clear: true, els: [arrow(160, 165, 160, 70, "accent", ""), arrow(160, 165, 250, 113, "sky", ""), arrow(160, 165, 70, 113, "terra", ""), txt(160, 64, "alto", "accent", 10), txt(268, 112, "ancho", "sky", 10), txt(50, 112, "fondo", "terra", 10), txt(205, 160, "30°", "dim", 10)] },
      { title: "Medir sobre los ejes", keywords: ["medida real", "paralelas"], say: "Las medidas se llevan sobre los ejes a escala real. Las aristas paralelas de la pieza siguen siendo paralelas en el dibujo.", els: [{ t: "path", d: "M160 170 L205 144 L205 104 L160 130 Z", c: "sky", fill: true }, { t: "path", d: "M160 170 L115 144 L115 104 L160 130 Z", c: "terra", fill: true }, { t: "path", d: "M160 130 L205 104 L160 78 L115 104 Z", c: "accent", fill: true }] },
      { title: "¿Por qué 120°?", keywords: ["isométrico = igual medida", "360° / 3"], say: "Si miras un cubo justo por su diagonal, las tres caras se inclinan igual y los ejes se reparten la vuelta: 360 entre 3, 120 grados.", els: [F(["360°", "dim", "vuelta completa"], " / ", ["3", "accent", "ejes"], " = ", ["120°", "terra", "entre ejes"])] },
    ],
  },
};
