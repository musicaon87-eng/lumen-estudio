import type { TopicExtras } from "@/lib/types";
import { F, arrow, axes, box, plot, txt } from "./helpers";

export const INGLES: Record<string, TopicExtras> = {
  "ing-vocab": {
    example: {
      title: "Instrucciones de una máquina importada",
      situation: "La etiqueta de un torno dice: «Tighten the bolt before measuring the gauge». ¿Qué tienes que hacer?",
      steps: ["Tighten = apretar (de «tight», ajustado).", "Bolt = perno.", "Before measuring = antes de medir.", "Gauge = calibre / indicador."],
      result: "«Aprieta el perno antes de medir con el calibre». Con unas pocas palabras clave entiendes la instrucción.",
    },
    lesson: [
      { title: "Familias de palabras", keywords: ["measure", "measurement", "measurable"], say: "Aprende palabras por familias: measure es medir, measurement es la medición y measurable, que se puede medir.", clear: true, els: [box(110, 70, 100, 34, "measure · medir", "accent"), arrow(140, 106, 80, 138, "dim"), arrow(180, 106, 240, 138, "dim"), box(15, 140, 130, 34, "measurement · medición", "sky"), box(175, 140, 135, 34, "measurable · medible", "lavender")] },
      { title: "Falsos amigos", keywords: ["actually", "assist", "carpet"], say: "Cuidado con los falsos amigos: actually significa en realidad, no actualmente; assist es ayudar, no asistir.", clear: true, els: [F(["actually", "terra", "≠ actualmente"], " = ", ["en realidad", "accent"]), box(30, 95, 120, 40, "assist → ayudar", "sky"), box(170, 95, 120, 40, "carpet → alfombra", "lavender")] },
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
      { title: "Procesos en presente", keywords: ["present simple", "verdades generales"], say: "Para describir cómo funciona algo, siempre, usamos el presente simple.", clear: true, els: [F(["The sensor", "sky", "sujeto"], " ", ["measures", "accent", "verbo + s"], " ", ["the temperature", "lavender", "objeto"])] },
      { title: "La -s de tercera persona", keywords: ["he/she/it + s"], say: "Si el sujeto es una cosa, it, el verbo lleva una s al final: converts, moves, controls.", els: [box(30, 100, 115, 45, "I convert", "dim"), arrow(150, 122, 170, 122, "dim"), box(175, 100, 115, 45, "it converts", "accent")] },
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
      { title: "Activa → pasiva", keywords: ["objeto pasa a sujeto"], say: "En la voz pasiva, lo que recibe la acción pasa al principio de la oración. Quién la hizo pierde importancia.", clear: true, els: [box(20, 80, 120, 36, "Engineers test", "sky"), box(150, 80, 150, 36, "the bridge", "accent"), { t: "path", d: "M 225 118 Q 215 155 144 155", c: "accent", w: 2 }, box(20, 138, 120, 34, "The bridge", "accent")] },
      { title: "La fórmula", keywords: ["be + participio"], say: "La estructura es: sujeto, verbo be en el tiempo correcto, y el participio del verbo principal.", els: [F(["The bridge", "accent", "sujeto"], " ", ["is", "terra", "be (presente)"], " ", ["tested", "sky", "participio"], " ", ["by engineers", "dim", "opcional"])] },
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
      { title: "Skimming", keywords: ["títulos", "tablas", "negritas"], say: "No leas palabra por palabra. Primero recorre títulos, tablas y negritas para ubicar la sección que necesitas.", clear: true, els: [{ t: "rect", x: 100, y: 65, w: 120, h: 112, c: "dim", r: 4 }, ...[0, 1, 2, 3].map((i) => ({ t: "rect" as const, x: 110, y: 75 + i * 25, w: 70, h: 8, c: "accent" as const, fill: true, r: 2 })), ...[0, 1, 2, 3].map((i) => ({ t: "line" as const, x1: 110, y1: 89 + i * 25, x2: 210, y2: 89 + i * 25, c: "dim" as const }))] },
      { title: "Secciones clave", keywords: ["Absolute Maximum Ratings", "Pin Configuration"], say: "En un datasheet busca: los límites absolutos, que no debes superar; las condiciones recomendadas; y la configuración de pines.", clear: true, els: [box(10, 90, 95, 55, "Max Ratings: no superar", "terra"), box(112, 90, 95, 55, "Operating: uso normal", "accent"), box(214, 90, 98, 55, "Pinout: qué es cada pin", "sky")] },
    ],
  },
};

const SC = { ox: 50, oy: 170, sx: 22, sy: 9 };

export const CIRCUITOS: Record<string, TopicExtras> = {
  "cir-magnitudes": {
    example: {
      title: "¿Cuánto gasta tu cargador?",
      situation: "Un cargador de laptop entrega 20 V y 3 A. ¿Qué potencia tiene y cuánta energía usa en 2 horas?",
      steps: ["P = V · I = 20 · 3 = 60 W.", "Energía = P · t = 60 W · 2 h.", "= 120 Wh = 0,12 kWh.", "Con un precio de 150 $/kWh: 0,12 · 150 = 18 $."],
      result: "El cargador es de 60 W y cargar 2 horas cuesta unos 18 pesos.",
    },
    lesson: [
      { title: "La analogía del agua", keywords: ["voltaje = presión", "corriente = caudal"], say: "Imagina agua en una tubería: el voltaje es la presión que empuja, la corriente es cuánta agua pasa por segundo y la resistencia es qué tan angosto es el tubo.", clear: true, els: [{ t: "rect", x: 40, y: 105, w: 240, h: 30, c: "sky", fill: true, r: 14 }, arrow(60, 120, 120, 120, "accent", "I"), { t: "rect", x: 150, y: 112, w: 40, h: 16, c: "terra", fill: true, r: 4 }, txt(170, 100, "R", "terra", 11), txt(50, 160, "V: presión que empuja", "lavender", 10, "start")] },
      { title: "Potencia", keywords: ["P = V·I", "watts"], say: "La potencia es la energía por segundo: voltaje por corriente, en watts.", els: [F(["P", "lavender", "potencia (W)"], " = ", ["V", "accent", "voltaje (V)"], " · ", ["I", "sky", "corriente (A)"])] },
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
      { title: "Lineal", keywords: ["V ∝ I", "recta"], say: "Ohm midió que al duplicar el voltaje, la corriente se duplica: la gráfica voltaje contra corriente es una recta.", clear: true, els: [...axes(SC, 240, 100, "I", "V"), plot((i) => 0.95 * i, 0, 10.5, SC, "accent"), txt(270, 75, "pendiente = R", "accent", 10)] },
      { title: "La ley", keywords: ["V = I·R"], say: "Voltaje es igual a corriente por resistencia. Si conoces dos, puedes calcular la tercera.", els: [F(["V", "lavender", "voltaje (V)"], " = ", ["I", "sky", "corriente (A)"], " · ", ["R", "terra", "resistencia (Ω)"])] },
      { title: "El triángulo", keywords: ["tapar la que buscas"], say: "Truco: en el triángulo, V arriba, I y R abajo. Tapa la que buscas y lo que queda es la fórmula.", clear: true, els: [{ t: "path", d: "M160 70 L230 170 L90 170 Z", c: "lavender", fill: true }, { t: "line", x1: 115, y1: 130, x2: 205, y2: 130, c: "lavender" }, { t: "line", x1: 160, y1: 130, x2: 160, y2: 170, c: "lavender" }, txt(160, 115, "V", "lavender", 16), txt(132, 158, "I", "sky", 15), txt(188, 158, "R", "terra", 15)] },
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
      { title: "Serie: un solo camino", keywords: ["misma corriente", "R se suman"], say: "En serie la corriente pasa por todas las resistencias una tras otra. Los obstáculos se suman.", clear: true, els: [{ t: "line", x1: 20, y1: 120, x2: 70, y2: 120, c: "dim" }, box(70, 105, 60, 30, "R₁", "terra"), { t: "line", x1: 130, y1: 120, x2: 180, y2: 120, c: "dim" }, box(180, 105, 60, 30, "R₂", "terra"), { t: "line", x1: 240, y1: 120, x2: 300, y2: 120, c: "dim" }, arrow(30, 150, 290, 150, "accent", "la misma I por todo")] },
      { title: "Paralelo: varios caminos", keywords: ["mismo voltaje", "1/R se suman"], say: "En paralelo la corriente se reparte entre varios caminos. Cada camino extra deja pasar más corriente, así que la resistencia total baja.", clear: true, els: [{ t: "path", d: "M20 120 L80 120 L80 85 L130 85 M80 120 L80 155 L130 155 M190 85 L240 85 L240 155 L190 155 M240 120 L300 120", c: "dim", w: 1.6 }, box(130, 72, 60, 26, "R₁", "terra"), box(130, 142, 60, 26, "R₂", "terra"), txt(160, 124, "mismo V", "lavender", 10)] },
      { title: "Las fórmulas", keywords: ["serie", "paralelo"], say: "En serie, la equivalente es la suma. En paralelo, se suman los inversos; con dos iguales, la equivalente es la mitad.", els: [F(["R = R₁ + R₂", "terra", "serie"], "     ", ["1/R = 1/R₁ + 1/R₂", "accent", "paralelo"])] },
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
      { title: "Ley de nodos", keywords: ["entra = sale", "conservación de carga"], say: "En un nodo, la corriente que entra es igual a la que sale. La carga no se crea ni se acumula en un cable.", clear: true, els: [{ t: "circle", cx: 160, cy: 120, r: 7, c: "text" }, arrow(60, 120, 150, 120, "accent", "15 A"), arrow(167, 116, 255, 75, "sky", "9 A"), arrow(167, 124, 255, 165, "terra", "¿?")] },
      { title: "Ley de mallas", keywords: ["vuelta cerrada", "suma de V = 0"], say: "Si recorres una vuelta cerrada del circuito, lo que subes de voltaje en la batería lo bajas en las resistencias: la suma da cero.", clear: true, els: [{ t: "rect", x: 80, y: 75, w: 160, h: 95, c: "dim", r: 4 }, box(60, 105, 40, 36, "+9V", "accent"), box(140, 62, 40, 26, "−4V", "terra"), box(220, 105, 40, 36, "−5V", "terra"), { t: "path", d: "M 120 140 A 40 30 0 1 1 200 140", c: "lavender", w: 1.6, dash: true }] },
      { title: "En fórmulas", keywords: ["ΣI", "ΣV"], say: "Nodos: la suma de corrientes que entran es igual a la que sale. Mallas: la suma de voltajes en una vuelta es cero.", els: [F(["ΣI entra = ΣI sale", "accent", "nodos"], "     ", ["ΣV = 0", "lavender", "mallas"])] },
    ],
  },
};
