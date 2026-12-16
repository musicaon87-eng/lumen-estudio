import type { TopicExtras } from "@/lib/types";
import { F, arrow, box, fx, txt } from "./helpers";

export const QUIMICA: Record<string, TopicExtras> = {
  "qui-atomo": {
    example: {
      title: "Datación con carbono-14",
      situation: "Los arqueólogos fechan restos usando carbono-14 (Z = 6, A = 14). ¿Qué lo hace distinto del carbono-12 normal?",
      steps: ["Ambos tienen Z = 6: 6 protones, por eso los dos son carbono.", "Neutrones del C-12: 12 − 6 = 6.", "Neutrones del C-14: 14 − 6 = 8.", "Los 2 neutrones extra lo hacen inestable (radiactivo) y decae a un ritmo conocido."],
      result: "Son isótopos: mismo elemento, distinto número de neutrones. Esa diferencia permite medir la edad.",
    },
    lesson: [
      { title: "Las partes del átomo", keywords: ["protón +", "neutrón 0", "electrón −"], say: "En el núcleo están los protones, con carga positiva, y los neutrones, sin carga. Alrededor se mueven los electrones, con carga negativa.", clear: true, els: [{ t: "circle", cx: 160, cy: 122, r: 50, c: "dim", fill: true }, { t: "circle", cx: 160, cy: 122, r: 30, c: "sky", fill: true }, { t: "circle", cx: 153, cy: 117, r: 7, c: "terra", label: "" }, { t: "circle", cx: 167, cy: 127, r: 7, c: "terra" }, { t: "circle", cx: 167, cy: 115, r: 7, c: "dim" }, { t: "circle", cx: 153, cy: 129, r: 7, c: "dim" }, fx({ t: "circle", cx: 210, cy: 122, r: 5, c: "accent" }, { dy: -36, dx: -14, dur: 1.6, loop: true }), fx({ t: "circle", cx: 110, cy: 122, r: 5, c: "accent" }, { dy: 36, dx: 14, dur: 1.6, loop: true }), txt(255, 112, "electrón −", "accent", 10), txt(70, 80, "protón +", "terra", 10), txt(70, 168, "neutrón 0", "dim", 10)] },
      { title: "Z y A", keywords: ["número atómico", "número másico"], say: "Z cuenta los protones y define qué elemento es. A suma protones más neutrones. Los neutrones se obtienen restando A menos Z.", els: [box(112, 22, 96, 30, "A = 4 (p + n)", "lavender"), fx(box(8, 22, 96, 30, "Z = 2 protones", "terra"), { pulse: true, delay: 0.6 }), box(216, 22, 96, 30, "N = 4 − 2 = 2", "dim"), fx({ t: "circle", cx: 153, cy: 117, r: 9, c: "terra", hollow: true }, { pulse: true, delay: 0.9 }), fx({ t: "circle", cx: 167, cy: 127, r: 9, c: "terra", hollow: true }, { pulse: true, delay: 1.1 }), F(["A", "lavender", "protones + neutrones"], " − ", ["Z", "terra", "protones"], " = ", ["N", "dim", "neutrones"])] },
      { title: "Iones e isótopos", keywords: ["ion", "isótopo"], say: "Si cambian los electrones, tenemos un ion. Si cambian los neutrones, un isótopo. Si cambian los protones, ya es otro elemento.", clear: true, els: [fx(box(15, 90, 90, 55, "± electrones → ion", "accent"), { pulse: true, delay: 0.5 }), fx(box(115, 90, 90, 55, "± neutrones → isótopo", "dim"), { pulse: true, delay: 1.1 }), fx(box(215, 90, 95, 55, "± protones → otro elemento", "terra"), { pulse: true, delay: 1.7 })] },
    ],
  },

  "qui-tabla": {
    example: {
      title: "¿Por qué el sodio explota en agua y el neón no hace nada?",
      situation: "En el laboratorio el sodio reacciona violentamente con agua, pero el neón de los letreros no reacciona con nada. ¿La tabla periódica lo explica?",
      steps: ["El sodio está en el grupo 1: tiene 1 electrón de valencia que pierde con facilidad.", "El neón está en el grupo 18: su capa externa está llena.", "Los elementos reaccionan para quedar con la capa llena.", "El sodio «quiere» soltar su electrón; el neón ya está completo."],
      result: "La posición en la tabla predice la reactividad: grupo 1 muy reactivo, gases nobles casi inertes.",
    },
    lesson: [
      { title: "Grupos y periodos", keywords: ["columnas = grupos", "filas = periodos"], say: "Las columnas son grupos: sus elementos tienen los mismos electrones de valencia y se comportan parecido. Las filas son periodos.", clear: true, els: [...[0, 1, 2, 3, 4, 5, 6, 7].map((c) => ({ t: "rect" as const, x: 40 + c * 30, y: 70, w: 26, h: 100, c: c === 0 ? ("terra" as const) : c === 7 ? ("sky" as const) : ("dim" as const), fill: true, r: 4 })), txt(53, 64, "grupo 1", "terra", 9), txt(263, 64, "grupo 18", "sky", 9), fx({ t: "rect", x: 36, y: 102, w: 244, h: 22, c: "accent", r: 4 }, { dy: 40, dur: 2.2, loop: true }), txt(300, 117, "periodo", "accent", 9)] },
      { title: "Tendencias", keywords: ["radio atómico", "electronegatividad"], say: "El radio de los átomos crece hacia abajo y hacia la izquierda. La electronegatividad, las ganas de atraer electrones, crece hacia arriba y a la derecha. El flúor es el campeón.", clear: true, els: [fx(arrow(270, 160, 60, 160, "terra", "radio crece ←"), { growX: true, dur: 1, delay: 0.5 }), arrow(285, 165, 285, 75, "accent", ""), txt(255, 98, "electronegatividad ↑→", "accent", 10, "end"), fx({ t: "circle", cx: 270, cy: 85, r: 9, c: "accent", label: "F" }, { pulse: true, delay: 1.2 }), { t: "circle", cx: 55, cy: 140, r: 20, c: "terra", fill: true, label: "Cs" }] },
    ],
  },

  "qui-enlaces": {
    example: {
      title: "¿Por qué los cables son de cobre y no de sal?",
      situation: "La sal (NaCl) y el cobre son sólidos, pero solo el cobre conduce electricidad en un cable.",
      steps: ["NaCl: enlace iónico; sus iones están fijos en una red cristalina.", "Sin cargas libres que se muevan, el sólido no conduce.", "Cobre: enlace metálico; sus electrones forman un «mar» que se mueve libremente.", "Al aplicar voltaje, ese mar de electrones fluye: corriente."],
      result: "El tipo de enlace decide las propiedades: el metálico conduce, el iónico sólido no (pero disuelto en agua sí).",
    },
    lesson: [
      { title: "Iónico: se transfiere", keywords: ["metal + no metal", "transferencia"], say: "En el enlace iónico un metal le cede electrones a un no metal. Quedan dos iones de carga opuesta que se atraen.", clear: true, els: [{ t: "circle", cx: 90, cy: 120, r: 26, c: "terra", fill: true, label: "Na⁺" }, { t: "circle", cx: 230, cy: 120, r: 32, c: "accent", fill: true, label: "Cl⁻" }, arrow(118, 120, 196, 120, "lavender", "e⁻"), fx({ t: "circle", cx: 112, cy: 132, r: 4, c: "lavender" }, { dx: 88, dur: 1.6, loop: true, ease: "inOut" })] },
      { title: "Covalente: se comparte", keywords: ["no metales", "compartir"], say: "En el enlace covalente dos no metales comparten electrones. Si uno atrae más que el otro, el enlace es polar, como en el agua.", clear: true, els: [fx({ t: "circle", cx: 160, cy: 110, r: 28, c: "terra", fill: true, label: "O" }, { pulse: true, delay: 0.8 }), { t: "circle", cx: 112, cy: 150, r: 16, c: "sky", fill: true }, { t: "circle", cx: 208, cy: 150, r: 16, c: "sky", fill: true }, txt(112, 154, "H", "sky", 11), txt(208, 154, "H", "sky", 11), txt(160, 175, "δ− en el O · δ+ en los H", "dim", 10), fx({ t: "circle", cx: 128, cy: 136, r: 3, c: "accent" }, { dx: 8, dy: -8, dur: 0.9, loop: true }), fx({ t: "circle", cx: 192, cy: 136, r: 3, c: "accent" }, { dx: -8, dy: -8, dur: 0.9, loop: true })] },
      { title: "Metálico: mar de electrones", keywords: ["electrones libres", "conductividad"], say: "En los metales, los electrones de valencia se sueltan y forman un mar que se mueve entre los iones. Por eso conducen electricidad y calor.", clear: true, els: [...[0, 1, 2, 3].flatMap((c) => [0, 1].map((r) => ({ t: "circle" as const, cx: 80 + c * 55, cy: 100 + r * 45, r: 14, c: "sky" as const, fill: true }))), ...Array.from({ length: 10 }, (_, i) => fx({ t: "circle", cx: 70 + ((i * 37) % 190), cy: 82 + ((i * 23) % 90), r: 3, c: "accent" }, { dx: 30, dy: i % 2 ? 6 : -6, dur: 1.4, loop: true, ease: "linear", delay: i * 0.12 }))] },
    ],
  },

  "qui-estequiometria": {
    example: {
      title: "¿Cuánto oxígeno necesita el motor?",
      situation: "Un motor de prueba quema 36 g de hidrógeno: 2H₂ + O₂ → 2H₂O. ¿Cuántos gramos de agua se producen?",
      steps: ["Gramos → moles: 36 g ÷ 2 g/mol = 18 mol de H₂.", "Razón de la ecuación: 2 mol H₂ dan 2 mol H₂O, así que 18 mol H₂O.", "Moles → gramos: 18 mol × 18 g/mol.", "= 324 g de agua."],
      result: "Se producen 324 g de agua. El camino siempre es gramos → moles → moles → gramos.",
    },
    lesson: [
      { title: "El puente", keywords: ["gramos", "moles", "razón"], say: "Los gramos de sustancias distintas no se pueden comparar directamente. Por eso siempre cruzamos por los moles.", clear: true, els: [box(5, 100, 65, 40, "g de A", "sky"), fx(arrow(72, 120, 88, 120, "dim"), { growX: true, dur: 0.35, delay: 0.4 }), box(90, 100, 65, 40, "mol de A", "accent"), fx(arrow(157, 120, 173, 120, "dim"), { growX: true, dur: 0.35, delay: 0.9 }), box(175, 100, 65, 40, "mol de B", "accent"), fx(arrow(242, 120, 256, 120, "dim"), { growX: true, dur: 0.35, delay: 1.4 }), box(258, 100, 58, 40, "g de B", "terra"), txt(80, 160, "÷ M", "sky", 10), txt(165, 160, "× coeficientes", "lavender", 10), txt(248, 160, "× M", "terra", 10)] },
      { title: "Gramos a moles", keywords: ["n = m/M", "masa molar"], say: "Para pasar de gramos a moles divides entre la masa molar, que está en la tabla periódica.", els: [fx({ t: "circle", cx: 37, cy: 84, r: 8, c: "sky", label: "36 g" }, { dx: 86, dur: 2, loop: true }), fx({ t: "rect", x: 87, y: 97, w: 71, h: 46, c: "accent", r: 11 }, { pulse: true, delay: 1.4 }), txt(122, 182, "36 g ÷ 2 g/mol = 18 mol", "accent", 10), F(["n", "accent", "moles"], " = ", ["m", "sky", "gramos"], " / ", ["M", "terra", "masa molar (g/mol)"])] },
      { title: "La razón de la ecuación", keywords: ["coeficientes", "balanceada"], say: "Los números delante de cada fórmula cuentan moles. Dos de hidrógeno reaccionan con uno de oxígeno y dan dos de agua.", clear: true, els: [
          ...[46, 96].flatMap((y) => [fx({ t: "circle", cx: 40, cy: y, r: 9, c: "accent", fill: true }, { dx: 70, dur: 2.2, loop: true }), fx({ t: "circle", cx: 56, cy: y, r: 9, c: "accent", fill: true }, { dx: 70, dur: 2.2, loop: true })]),
          fx({ t: "circle", cx: 38, cy: 146, r: 12, c: "lavender", fill: true }, { dx: 70, dur: 2.2, loop: true }),
          fx({ t: "circle", cx: 60, cy: 146, r: 12, c: "lavender", fill: true }, { dx: 70, dur: 2.2, loop: true }),
          arrow(150, 96, 192, 96, "dim", "→"),
          ...[56, 126].flatMap((y) => [fx({ t: "circle", cx: 248, cy: y, r: 13, c: "terra", fill: true, label: "" }, { pulse: true, delay: 1.2 }), { t: "circle" as const, cx: 230, cy: y + 12, r: 7, c: "terra" as const, fill: true }, { t: "circle" as const, cx: 266, cy: y + 12, r: 7, c: "terra" as const, fill: true }]),
          txt(48, 176, "2 H₂ + 1 O₂", "dim", 10), txt(248, 176, "2 H₂O", "terra", 10),
          F(["2", "accent", "mol"], "H₂ + ", ["1", "lavender", "mol"], "O₂ → ", ["2", "terra", "mol"], "H₂O")] },
    ],
  },

  "qui-gases": {
    example: {
      title: "Neumáticos en un día caluroso",
      situation: "Inflas un neumático a 2,0 atm a 27 °C. Tras rodar al sol, el aire está a 57 °C (volumen casi igual). ¿Qué presión tiene?",
      steps: ["Pasar a kelvin: 27 + 273 = 300 K y 57 + 273 = 330 K.", "Volumen y moles constantes: P/T es constante.", "P₂ = P₁ · T₂/T₁ = 2,0 · 330/300.", "P₂ = 2,2 atm."],
      result: "La presión sube a 2,2 atm. Por eso se mide la presión con los neumáticos fríos.",
    },
    lesson: [
      { title: "Moléculas que chocan", keywords: ["presión", "choques"], say: "La presión de un gas son las moléculas chocando contra las paredes. Más choques, o choques más fuertes, significan más presión.", clear: true, els: [{ t: "rect", x: 90, y: 70, w: 140, h: 100, c: "sky", r: 8 }, ...Array.from({ length: 9 }, (_, i) => fx({ t: "circle", cx: 105 + ((i * 47) % 115), cy: 85 + ((i * 31) % 75), r: 4, c: "terra" }, { dx: i % 2 ? 12 : -12, dy: i % 3 ? 8 : -8, dur: 0.8, loop: true, ease: "linear", delay: i * 0.1 })), arrow(200, 120, 226, 108, "terra"), arrow(120, 150, 94, 160, "terra")] },
      { title: "La ecuación", keywords: ["PV = nRT", "kelvin"], say: "Presión por volumen es igual a moles por R por temperatura. La temperatura siempre va en kelvin.", els: [fx({ t: "rect", x: 92, y: 72, w: 136, h: 7, c: "sky", fill: true, r: 2 }, { dy: 16, dur: 1.6, loop: true }), { t: "rect", x: 256, y: 74, w: 12, h: 86, c: "lavender", r: 6 }, fx({ t: "circle", cx: 262, cy: 166, r: 9, c: "lavender", fill: true }, { pulse: true }), txt(262, 66, "T", "lavender", 11), ...[[110, 100], [150, 130], [190, 95], [130, 150]].map(([x, y], k) => fx({ t: "circle", cx: x, cy: y, r: 4, c: "terra" }, { dx: k % 2 ? -22 : 22, dy: k % 2 ? 14 : -12, dur: 0.9, loop: true, ease: "linear", delay: k * 0.2 })), F(["P", "terra", "presión (atm)"], ["V", "sky", "volumen (L)"], " = ", ["n", "accent", "moles"], ["R", "dim", "0,082"], ["T", "lavender", "temperatura (K)"])] },
      { title: "De dónde sale", keywords: ["Boyle", "Charles", "Avogadro"], say: "Junta tres leyes de laboratorio: a temperatura fija, P y V son inversos; a presión fija, V crece con T; y más moles ocupan más volumen.", clear: true, els: [box(15, 85, 92, 60, "Boyle: PV fijo", "sky"), box(114, 85, 92, 60, "Charles: V ∝ T", "terra"), box(213, 85, 92, 60, "Avogadro: V ∝ n", "accent"), fx(arrow(160, 148, 160, 172, "lavender"), { pulse: true, delay: 1 }), fx(txt(160, 178, "PV = nRT", "lavender", 11), { pulse: true, delay: 1.2 })] },
    ],
  },
};
