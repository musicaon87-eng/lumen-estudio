import type { TopicExtras } from "@/lib/types";
import { F, arrow, axes, box, plot, txt, fx } from "./helpers";
import { withMotion } from "./motion";

export const INGLES: Record<string, TopicExtras> = withMotion({
  "ing-vocab": {
    example: {
      title: "Instrucciones de una máquina importada",
      situation: "La etiqueta de un torno dice: «Tighten the bolt before reading the gauge». ¿Qué tienes que hacer?",
      steps: ["Tighten = apretar (de «tight», ajustado).", "Bolt = perno.", "Before reading = antes de leer.", "Gauge = indicador / medidor (también calibre)."],
      result: "«Aprieta el perno antes de leer el indicador». Con unas pocas palabras clave entiendes la instrucción.",
    },
    lesson: [
      { title: "Familias de palabras", keywords: ["measure", "measurement", "measurable"], say: "Aprende palabras por familias. Measure es medir; measurement, con la terminación ment, es la medición; y measurable, con able, es medible. Una raíz, tres palabras.", clear: true, els: [{ ...box(110, 40, 100, 34, "measure · medir", "accent"), tag: "raíz · verbo", tagAt: "t" }, arrow(140, 76, 80, 108, "dim"), arrow(180, 76, 240, 108, "dim"), { ...box(15, 110, 130, 34, "measurement · medición", "sky"), tag: "sustantivo (-ment)", tagAt: "b" }, { ...box(175, 110, 135, 34, "measurable · medible", "lavender"), tag: "adjetivo (-able)", tagAt: "b" }] },
      { title: "Falsos amigos", keywords: ["actually", "assist", "carpet"], say: "Cuidado con los falsos amigos. Actually significa en realidad, no actualmente. Assist es ayudar, no asistir. Y carpet es alfombra, no carpeta.", clear: true, els: [F(["actually", "terra", "≠ actualmente"], " = ", ["en realidad", "accent"]), { ...box(30, 95, 120, 40, "assist → ayudar", "sky"), tag: "falso amigo", tagAt: "t" }, { ...box(170, 95, 120, 40, "carpet → alfombra", "lavender"), tag: "falso amigo", tagAt: "t" }] },
    ],
  },

  "ing-present": {
    example: {
      title: "Describir cómo funciona una bomba",
      situation: "En un informe en inglés debes explicar el funcionamiento de una bomba de agua.",
      steps: ["The motor drives the impeller. (el motor mueve el rodete)", "The impeller pushes the water. (empuja el agua)", "The valve controls the flow. (controla el caudal)", "Cada verbo lleva -s porque el sujeto es «it»."],
      result: "Present simple + sujeto en tercera persona con -s: el formato estándar para describir procesos.",
    },
    lesson: [
      { title: "Procesos en presente", keywords: ["present simple", "verdades generales"], say: "Para explicar cómo funciona un sistema usamos el present simple, porque el proceso se repite cada vez. The sensor measures the temperature: el sensor mide la temperatura.", clear: true, els: [fx({ t: "circle", cx: 58, cy: 96, r: 20, c: "sky", fill: true, label: "The sensor", tag: "sujeto", tagAt: "b" }, { pulse: true, delay: 1.6 }), arrow(84, 96, 196, 96, "accent", "measures"), { t: "circle", cx: 86, cy: 96, r: 3.5, c: "accent", tag: "verbo", tagAt: "b", fx: { dx: 100, dur: 1.4, ease: "linear", loop: true, delay: 0.6 } }, { t: "rect", x: 222, y: 52, w: 18, h: 78, c: "lavender", r: 9 }, fx({ t: "rect", x: 226, y: 80, w: 10, h: 46, c: "terra", fill: true, r: 5, tag: "sube", tagAt: "r" }, { dy: -14, dur: 1.8, loop: true, delay: 0.8 }), { t: "circle", cx: 231, cy: 136, r: 12, c: "lavender", fill: true, tag: "objeto", tagAt: "r" }, txt(231, 40, "the temperature", "lavender", 10), txt(160, 172, "siempre, como un hecho: present simple", "dim", 10), F(["The sensor", "sky", "sujeto"], " ", ["measures", "accent", "verbo + s"], " ", ["the temperature", "lavender", "objeto"])] },
      { title: "La -s de tercera persona", keywords: ["he/she/it + s"], say: "Si el sujeto es una sola cosa, es decir it, el verbo lleva s al final. I convert, sin s; it converts, con s. The motor converts energy: el motor convierte energía.", els: [{ ...box(30, 100, 115, 45, "I convert", "dim"), tag: "sin -s", tagAt: "t" }, arrow(150, 122, 170, 122, "dim"), { ...box(175, 100, 115, 45, "it converts", "accent"), tag: "it → verbo + s", tagAt: "t" }] },
    ],
  },

  "ing-pasiva": {
    example: {
      title: "Informe de laboratorio",
      situation: "En tu informe escribiste: «We heated the samples to 200 °C». Tu profesor pide usar voz pasiva, como en los papers.",
      steps: ["Identificar el objeto: the samples.", "Ponerlo como sujeto: The samples …", "Agregar be en el mismo tiempo (pasado, plural): were.", "Agregar el participio: heated → «The samples were heated to 200 °C»."],
      result: "La pasiva pone el foco en lo que se hizo, no en quién lo hizo: ideal para informes técnicos.",
    },
    lesson: [
      { title: "Activa → pasiva", keywords: ["objeto pasa a sujeto"], say: "En la voz pasiva, lo que recibe la acción pasa al principio. Engineers test the bridge, los ingenieros prueban el puente, se convierte en the bridge is tested, el puente es probado. Quién lo hizo pierde importancia.", clear: true, els: [{ ...box(20, 80, 120, 36, "Engineers test", "sky"), tag: "sujeto + verbo", tagAt: "t" }, { ...box(150, 80, 150, 36, "the bridge", "accent"), tag: "objeto", tagAt: "t" }, { t: "path", d: "M 225 118 Q 215 155 148 155", c: "accent", w: 2, tag: "pasa adelante", tagX: 266, tagY: 150 }, { ...box(20, 138, 120, 34, "The bridge", "accent"), tag: "nuevo sujeto", tagAt: "t" }] },
      { title: "La fórmula", keywords: ["be + participio"], say: "La fórmula es: sujeto, más be en el tiempo correcto, más el participio. The bridge, is, tested. Mira cómo the bridge pasa al frente; si quieres decir quién lo hizo, va al final con by: by engineers.", clear: true, els: [txt(160, 24, "Activa: Engineers test the bridge.", "dim", 11), fx({ ...box(210, 80, 92, 30, "The bridge", "accent"), tag: "sujeto", tagAt: "b" }, { dx: -192, dur: 1.4, delay: 0.3 }), fx({ ...box(116, 80, 34, 30, "is", "terra"), tag: "be", tagAt: "t" }, { growX: true, dur: 0.5, delay: 1.7 }), fx({ ...box(156, 80, 76, 30, "tested", "sky"), tag: "participio", tagAt: "t" }, { growX: true, dur: 0.5, delay: 2.1 }), fx({ ...box(18, 132, 108, 30, "by engineers", "dim"), tag: "quién (opcional)", tagAt: "b" }, { dx: 176, dur: 1.4, delay: 0.3 }), F(["The bridge", "accent", "sujeto"], " ", ["is", "terra", "be (presente)"], " ", ["tested", "sky", "participio"], " ", ["by engineers", "dim", "opcional"])] },
    ],
  },

  "ing-manuales": {
    example: {
      title: "¿Puedo conectar este sensor a 5 V?",
      situation: "Tienes el datasheet de un sensor en inglés de 30 páginas y solo necesitas saber si soporta 5 voltios.",
      steps: ["Skimming: buscar títulos, no leer todo.", "Ir a «Absolute Maximum Ratings»: Supply voltage max 6 V (límite de daño).", "Ir a «Recommended Operating Conditions»: 2,7 V – 5,5 V.", "5 V está dentro del rango recomendado."],
      result: "Sí puedes usarlo a 5 V. Sabiendo dónde mirar, lo resuelves en dos minutos.",
    },
    lesson: [
      { title: "Skimming", keywords: ["títulos", "tablas", "negritas"], say: "No leas un datasheet palabra por palabra. Primero recorre títulos, tablas y negritas para encontrar la sección; después busca solo el dato que necesitas.", clear: true, els: [{ t: "rect", x: 100, y: 65, w: 120, h: 112, c: "dim", r: 4, tag: "datasheet", tagAt: "t" }, ...[0, 1, 2, 3].map((i) => ({ t: "rect" as const, x: 110, y: 75 + i * 25, w: 70, h: 8, c: "accent" as const, fill: true, r: 2, ...(i === 0 ? { tag: "títulos", tagAt: "l" as const } : {}) })), ...[0, 1, 2, 3].map((i) => ({ t: "line" as const, x1: 110, y1: 89 + i * 25, x2: 210, y2: 89 + i * 25, c: "dim" as const })), { t: "rect", x: 104, y: 71, w: 112, h: 16, c: "sky", r: 4, tag: "👁 tu vista rápida", tagAt: "r", fx: { dy: 75, dur: 2.4, ease: "linear", loop: true, delay: 0.6 } }] },
      { title: "Secciones clave", keywords: ["Absolute Maximum Ratings", "Pin Configuration"], say: "Tres secciones clave. Absolute Maximum Ratings: límites que nunca debes superar. Recommended Operating Conditions: el rango de uso normal. Pin Configuration: qué hace cada pin.", clear: true, els: [{ ...box(10, 90, 95, 55, "Max Ratings: no superar", "terra"), tag: "Absolute Maximum", tagAt: "t" }, { ...box(112, 90, 95, 55, "Operating: uso normal", "accent"), tag: "Recommended", tagAt: "t" }, { ...box(214, 90, 98, 55, "Pinout: qué es cada pin", "sky"), tag: "Pin Configuration", tagAt: "t" }] },
    ],
  },
});

const SC = { ox: 50, oy: 170, sx: 22, sy: 9 };

export const CIRCUITOS: Record<string, TopicExtras> = withMotion({
  "cir-magnitudes": {
    example: {
      title: "¿Cuánto gasta tu cargador?",
      situation: "Un cargador de laptop entrega 20 V y 3 A. ¿Qué potencia tiene y cuánta energía usa en 2 horas?",
      steps: ["P = V · I = 20 · 3 = 60 W.", "Energía = P · t = 60 W · 2 h.", "= 120 Wh = 0,12 kWh.", "Con un precio de 150 $/kWh: 0,12 · 150 = 18 $."],
      result: "El cargador es de 60 W y cargar 2 horas cuesta unos 18 pesos.",
    },
    lesson: [
      { title: "La analogía del agua", keywords: ["voltaje = presión", "corriente = caudal"], say: "Imagina agua en una tubería: el voltaje es la presión que empuja, la corriente es cuánta agua pasa por segundo y la resistencia es qué tan angosto es el tubo.", clear: true, els: [{ t: "rect", x: 40, y: 105, w: 240, h: 30, c: "sky", fill: true, r: 14, tag: "cable", tagAt: "l" }, fx({ ...arrow(60, 120, 120, 120, "accent"), tag: "corriente I", tagX: 90, tagY: 99 }, { dx: 150, dur: 2.4, ease: "linear", loop: true }), { t: "rect", x: 150, y: 112, w: 40, h: 16, c: "terra", fill: true, r: 4, tag: "resistencia R", tagX: 170, tagY: 149 }, txt(50, 160, "V: presión que empuja", "lavender", 10, "start")] },
      { title: "Potencia", keywords: ["P = V·I", "watts"], say: "La potencia es la energía por segundo: voltaje por corriente, en watts. Más voltaje o más corriente, y el foco brilla más.", clear: true, els: [{ t: "rect", x: 50, y: 50, w: 220, h: 100, c: "dim", r: 4 }, { ...box(30, 80, 40, 40, "V", "accent"), tag: "batería", tagAt: "b" }, fx({ t: "circle", cx: 90, cy: 50, r: 3.5, c: "sky", tag: "corriente I", tagAt: "t" }, { dx: 40, dur: 0.9, ease: "linear", loop: true }), fx({ t: "circle", cx: 140, cy: 50, r: 3.5, c: "sky" }, { dx: 40, dur: 0.9, ease: "linear", loop: true }), fx({ t: "circle", cx: 190, cy: 50, r: 3.5, c: "sky" }, { dx: 40, dur: 0.9, ease: "linear", loop: true }), fx({ t: "circle", cx: 230, cy: 50, r: 3.5, c: "sky" }, { dx: 40, dur: 0.9, ease: "linear", loop: true }), fx({ t: "circle", cx: 110, cy: 150, r: 3.5, c: "sky", tag: "I", tagAt: "b" }, { dx: -40, dur: 0.9, ease: "linear", loop: true }), fx({ t: "circle", cx: 160, cy: 150, r: 3.5, c: "sky" }, { dx: -40, dur: 0.9, ease: "linear", loop: true }), fx({ t: "circle", cx: 210, cy: 150, r: 3.5, c: "sky" }, { dx: -40, dur: 0.9, ease: "linear", loop: true }), fx({ t: "circle", cx: 250, cy: 150, r: 3.5, c: "sky" }, { dx: -40, dur: 0.9, ease: "linear", loop: true }), fx({ t: "circle", cx: 270, cy: 100, r: 16, c: "lavender", fill: true, label: "P", tag: "foco", tagAt: "r" }, { pulse: true, delay: 0.6 }), txt(205, 38, "I: carga por segundo", "sky", 10), txt(160, 172, "P = V·I: energía cada segundo", "lavender", 10), F(["P", "lavender", "potencia (W)"], " = ", ["V", "accent", "voltaje (V)"], " · ", ["I", "sky", "corriente (A)"])] },
    ],
  },

  "cir-ohm": {
    example: {
      title: "Resistencia para un LED",
      situation: "Quieres encender un LED rojo (necesita 2 V y 20 mA) con una batería de 9 V. ¿Qué resistencia pones?",
      steps: ["Voltaje que debe absorber la resistencia: 9 − 2 = 7 V.", "Corriente: 20 mA = 0,02 A.", "R = V / I = 7 / 0,02.", "R = 350 Ω → se usa el valor comercial de 390 Ω."],
      result: "Una resistencia de 390 Ω protege el LED. Sin ella se quemaría al instante.",
    },
    lesson: [
      { title: "Lineal", keywords: ["V ∝ I", "recta"], say: "Ohm midió que al duplicar el voltaje, la corriente se duplica: la gráfica voltaje contra corriente es una recta.", clear: true, els: [...axes(SC, 240, 100, "I", "V"), { ...plot((i) => 0.95 * i, 0, 10.5, SC, "accent"), tag: "recta: V ∝ I", tagX: 222, tagY: 130 }, txt(270, 72, "pendiente = R", "terra", 10)] },
      { title: "La ley", keywords: ["V = I·R"], say: "Voltaje es igual a corriente por resistencia. Con el mismo voltaje, una resistencia pequeña deja pasar mucha corriente y una grande, poca. Si conoces dos, puedes calcular la tercera.", clear: true, els: [{ t: "line", x1: 20, y1: 50, x2: 300, y2: 50, c: "dim" }, { ...box(20, 35, 40, 30, "9 V", "lavender"), tag: "fuente", tagAt: "t" }, { ...box(160, 40, 34, 20, "R", "terra"), tag: "resistencia", tagAt: "t" }, fx({ t: "circle", cx: 72, cy: 50, r: 3.5, c: "sky", tag: "I", tagAt: "b" }, { dx: 40, dur: 0.6, ease: "linear", loop: true }), fx({ t: "circle", cx: 112, cy: 50, r: 3.5, c: "sky" }, { dx: 40, dur: 0.6, ease: "linear", loop: true }), fx({ t: "circle", cx: 236, cy: 50, r: 3.5, c: "sky" }, { dx: 40, dur: 0.6, ease: "linear", loop: true }), fx({ t: "circle", cx: 266, cy: 50, r: 3.5, c: "sky" }, { dx: 40, dur: 0.6, ease: "linear", loop: true }), txt(300, 30, "R pequeña → mucha I", "sky", 9, "end"), { t: "line", x1: 20, y1: 130, x2: 300, y2: 130, c: "dim" }, { ...box(20, 115, 40, 30, "9 V", "lavender"), tag: "fuente", tagAt: "t" }, { ...box(150, 116, 66, 28, "R grande", "terra"), tag: "resistencia", tagAt: "t" }, fx({ t: "circle", cx: 72, cy: 130, r: 3.5, c: "sky", tag: "I", tagAt: "b" }, { dx: 40, dur: 1.8, ease: "linear", loop: true }), fx({ t: "circle", cx: 112, cy: 130, r: 3.5, c: "sky" }, { dx: 40, dur: 1.8, ease: "linear", loop: true }), fx({ t: "circle", cx: 236, cy: 130, r: 3.5, c: "sky" }, { dx: 40, dur: 1.8, ease: "linear", loop: true }), fx({ t: "circle", cx: 266, cy: 130, r: 3.5, c: "sky" }, { dx: 40, dur: 1.8, ease: "linear", loop: true }), txt(300, 105, "R grande → poca I", "terra", 9, "end"), F(["V", "lavender", "voltaje (V)"], " = ", ["I", "sky", "corriente (A)"], " · ", ["R", "terra", "resistencia (Ω)"])] },
      { title: "El triángulo", keywords: ["tapar la que buscas"], say: "Truco: en el triángulo, V arriba, I y R abajo. Tapa la que buscas y lo que queda es la fórmula.", clear: true, els: [{ t: "path", d: "M160 70 L230 170 L90 170 Z", c: "lavender", fill: true, tag: "triángulo de Ohm", tagX: 160, tagY: 60 }, { t: "line", x1: 115, y1: 130, x2: 205, y2: 130, c: "lavender" }, { t: "line", x1: 160, y1: 130, x2: 160, y2: 170, c: "lavender" }, fx(txt(160, 115, "V", "lavender", 16), { pulse: true, delay: 0.8 }), fx(txt(132, 158, "I", "sky", 15), { pulse: true, delay: 1.4 }), fx(txt(188, 158, "R", "terra", 15), { pulse: true, delay: 2 })] },
    ],
  },

  "cir-serie-paralelo": {
    example: {
      title: "Luces del árbol de Navidad",
      situation: "¿Por qué en algunas guirnaldas viejas, si se quema un foco, se apagan todos, y en la casa si se quema una ampolleta las demás siguen?",
      steps: ["Guirnalda antigua: focos en serie, un solo camino para la corriente.", "Si un foco se abre, el camino se corta y todo se apaga.", "Casa: lámparas en paralelo, cada una con su propio camino.", "Si una falla, las demás siguen recibiendo 220 V."],
      result: "Serie = un camino (todo o nada). Paralelo = caminos independientes. Por eso las casas se cablean en paralelo.",
    },
    lesson: [
      { title: "Serie: un solo camino", keywords: ["misma corriente", "R se suman"], say: "En serie la corriente pasa por todas las resistencias una tras otra. Los obstáculos se suman.", clear: true, els: [{ t: "line", x1: 20, y1: 120, x2: 70, y2: 120, c: "dim" }, { ...box(70, 105, 60, 30, "R₁", "terra"), tag: "resistencia 1", tagAt: "t" }, { t: "line", x1: 130, y1: 120, x2: 180, y2: 120, c: "dim" }, { ...box(180, 105, 60, 30, "R₂", "terra"), tag: "resistencia 2", tagAt: "t" }, { t: "line", x1: 240, y1: 120, x2: 300, y2: 120, c: "dim" }, { ...arrow(30, 150, 290, 150, "accent", "la misma I por todo"), tag: "I", tagAt: "r" }] },
      { title: "Paralelo: varios caminos", keywords: ["mismo voltaje", "1/R se suman"], say: "En paralelo la corriente se reparte entre varios caminos. Cada camino extra deja pasar más corriente, así que la resistencia total baja.", clear: true, els: [{ t: "path", d: "M20 120 L80 120 L80 85 L130 85 M80 120 L80 155 L130 155 M190 85 L240 85 L240 155 L190 155 M240 120 L300 120", c: "dim", w: 1.6 }, { t: "circle", cx: 80, cy: 120, r: 3.5, c: "text", tag: "nodo", tagX: 63, tagY: 113 }, { t: "circle", cx: 240, cy: 120, r: 3.5, c: "text", tag: "nodo", tagX: 257, tagY: 113 }, { ...box(130, 72, 60, 26, "R₁", "terra"), tag: "rama 1", tagAt: "t" }, { ...box(130, 142, 60, 26, "R₂", "terra"), tag: "rama 2", tagX: 160, tagY: 178 }, txt(160, 124, "mismo V", "lavender", 10)] },
      { title: "Las fórmulas", keywords: ["serie", "paralelo"], say: "En serie, la equivalente es la suma: la corriente cruza las dos. En paralelo, se reparte por dos caminos; se suman los inversos y con dos iguales la equivalente es la mitad.", clear: true, els: [{ t: "line", x1: 14, y1: 90, x2: 150, y2: 90, c: "dim" }, box(32, 80, 40, 20, "R₁", "terra"), box(92, 80, 40, 20, "R₂", "terra"), fx({ t: "circle", cx: 18, cy: 90, r: 3.5, c: "terra", tag: "corriente I", tagX: 18, tagY: 74 }, { dx: 128, dur: 2.2, ease: "linear", loop: true }), txt(82, 124, "serie: un camino", "terra", 10), { t: "path", d: "M170 90 L192 90 L192 62 L282 62 L282 90 L306 90 M192 90 L192 118 L282 118 L282 90", c: "dim", w: 1.6 }, box(222, 52, 32, 20, "R₁", "accent"), box(222, 108, 32, 20, "R₂", "accent"), fx({ t: "circle", cx: 196, cy: 62, r: 3.5, c: "accent", tag: "I₁", tagX: 196, tagY: 47 }, { dx: 82, dur: 1.4, ease: "linear", loop: true }), fx({ t: "circle", cx: 196, cy: 118, r: 3.5, c: "accent", tag: "I₂", tagX: 196, tagY: 140 }, { dx: 82, dur: 1.4, ease: "linear", loop: true, delay: 0.7 }), txt(238, 170, "paralelo: se reparte", "accent", 10), F(["R = R₁ + R₂", "terra", "serie"], "     ", ["1/R = 1/R₁ + 1/R₂", "accent", "paralelo"])] },
    ],
  },

  "cir-kirchhoff": {
    example: {
      title: "Revisar una instalación",
      situation: "En un tablero, por un cable entran 15 A a una unión. Salen dos circuitos: el de la cocina lleva 9 A. ¿Cuánto lleva el del baño?",
      steps: ["Ley de nodos: lo que entra es igual a lo que sale.", "15 = 9 + I_baño.", "I_baño = 6 A.", "Comprobar que el cable del baño soporte al menos 6 A."],
      result: "El circuito del baño lleva 6 A. Kirchhoff permite encontrar corrientes que no puedes medir directamente.",
    },
    lesson: [
      { title: "Ley de nodos", keywords: ["entra = sale", "conservación de carga"], say: "En un nodo, la corriente que entra es igual a la que sale. La carga no se crea ni se acumula en un cable.", clear: true, els: [{ t: "circle", cx: 160, cy: 120, r: 7, c: "text", tag: "nodo", tagAt: "t" }, { ...arrow(60, 120, 150, 120, "accent", "15 A"), tag: "entra", tagX: 105, tagY: 136 }, { ...arrow(167, 116, 255, 75, "sky", "9 A"), tag: "sale", tagAt: "r" }, { ...arrow(167, 124, 255, 165, "terra", "¿?"), tag: "sale", tagAt: "r" }] },
      { title: "Ley de mallas", keywords: ["vuelta cerrada", "suma de V = 0"], say: "Si recorres una vuelta cerrada del circuito, lo que subes de voltaje en la batería lo bajas en las resistencias: la suma da cero.", clear: true, els: [{ t: "rect", x: 80, y: 75, w: 160, h: 95, c: "dim", r: 4 }, { ...box(60, 105, 40, 36, "+9V", "lavender"), tag: "batería", tagAt: "l" }, { ...box(140, 62, 40, 26, "−4V", "terra"), tag: "R₁", tagAt: "t" }, { ...box(220, 105, 40, 36, "−5V", "terra"), tag: "R₂", tagAt: "r" }, { t: "path", d: "M 120 140 A 40 30 0 1 1 200 140", c: "lavender", w: 1.6, dash: true, tag: "vuelta (malla)", tagX: 160, tagY: 132 }] },
      { title: "En fórmulas", keywords: ["ΣI", "ΣV"], say: "Nodos: la suma de corrientes que entran es igual a la que sale. Mallas: la suma de voltajes en una vuelta es cero.", clear: true, els: [{ t: "circle", cx: 82, cy: 90, r: 6, c: "text", tag: "nodo", tagX: 76, tagY: 74 }, arrow(14, 90, 75, 90, "accent", "15 A"), arrow(88, 85, 146, 52, "accent", "9 A"), arrow(88, 95, 146, 128, "accent", "6 A"), fx({ t: "circle", cx: 18, cy: 90, r: 3.5, c: "accent", tag: "I", tagAt: "b" }, { dx: 52, dur: 0.9, ease: "linear", loop: true }), fx({ t: "circle", cx: 92, cy: 82, r: 3.5, c: "accent", tag: "I₁", tagAt: "r" }, { dx: 46, dy: -26, dur: 0.9, ease: "linear", loop: true, delay: 0.45 }), fx({ t: "circle", cx: 92, cy: 98, r: 3.5, c: "accent", tag: "I₂", tagAt: "l" }, { dx: 46, dy: 26, dur: 0.9, ease: "linear", loop: true, delay: 0.45 }), txt(82, 160, "15 = 9 + 6", "accent", 11), { t: "rect", x: 186, y: 48, w: 112, h: 84, c: "lavender", r: 4 }, { ...box(174, 74, 26, 32, "+9", "lavender"), tag: "batería", tagAt: "l" }, { ...box(226, 38, 30, 20, "−4", "terra"), tag: "R₁", tagAt: "r" }, { ...box(286, 74, 26, 32, "−5", "terra"), tag: "R₂", tagAt: "b" }, fx({ t: "circle", cx: 196, cy: 132, r: 4, c: "lavender", tag: "recorrido", tagAt: "b" }, { dx: 92, dur: 1.6, ease: "linear", loop: true }), txt(242, 160, "+9 − 4 − 5 = 0", "lavender", 11), F(["ΣI entra = ΣI sale", "accent", "nodos"], "     ", ["ΣV = 0", "lavender", "mallas"])] },
    ],
  },
});
