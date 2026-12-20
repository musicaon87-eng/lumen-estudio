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
      { title: "Las partes del átomo", keywords: ["protón +", "neutrón 0", "electrón −"], say: "En el núcleo están los protones, con carga positiva, y los neutrones, sin carga. Alrededor se mueven los electrones, con carga negativa.", clear: true, els: [{ t: "circle", cx: 160, cy: 122, r: 50, c: "dim", fill: true, tag: "nube de electrones", tagAt: "t" }, { t: "circle", cx: 160, cy: 122, r: 30, c: "sky", fill: true, tag: "núcleo", tagX: 160, tagY: 166 }, { t: "circle", cx: 153, cy: 115, r: 7, c: "terra" }, { t: "circle", cx: 167, cy: 115, r: 7, c: "terra", tag: "protón +", tagAt: "t" }, { t: "circle", cx: 153, cy: 129, r: 7, c: "dim" }, { t: "circle", cx: 167, cy: 129, r: 7, c: "dim", tag: "neutrón 0", tagAt: "b" }, fx({ t: "circle", cx: 200, cy: 92, r: 5, c: "accent", tag: "electrón −", tagAt: "r" }, { dy: 50, dx: 12, dur: 1.6, loop: true }), fx({ t: "circle", cx: 120, cy: 152, r: 5, c: "accent", tag: "electrón −", tagAt: "l" }, { dy: -50, dx: -12, dur: 1.6, loop: true })] },
      { title: "Z y A", keywords: ["número atómico", "número másico"], say: "Z cuenta los protones y define qué elemento es. A suma protones más neutrones. Los neutrones se obtienen restando A menos Z.", els: [box(112, 22, 96, 30, "A = 4 (p + n)", "lavender"), fx(box(8, 22, 96, 30, "Z = 2 protones", "terra"), { pulse: true, delay: 0.6 }), box(216, 22, 96, 30, "N = 4 − 2 = 2", "dim"), fx({ t: "circle", cx: 153, cy: 115, r: 9, c: "terra" }, { pulse: true, delay: 0.9 }), fx({ t: "circle", cx: 167, cy: 115, r: 9, c: "terra" }, { pulse: true, delay: 1.1 }), F(["A", "lavender", "protones + neutrones"], " − ", ["Z", "terra", "protones"], " = ", ["N", "dim", "neutrones"])] },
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
      { title: "Grupos y periodos", keywords: ["columnas = grupos", "filas = periodos"], say: "Las columnas son grupos: sus elementos tienen los mismos electrones de valencia y se comportan parecido. Las filas son periodos.", clear: true, els: [...[0, 1, 2, 3, 4, 5, 6, 7].map((c) => ({ t: "rect" as const, x: 20 + c * 26, y: 70, w: 22, h: 90, c: c === 0 ? ("terra" as const) : c === 7 ? ("sky" as const) : ("dim" as const), fill: true, r: 4, ...(c === 0 ? { tag: "grupo 1", tagAt: "t" as const } : c === 7 ? { tag: "grupo 18", tagAt: "t" as const } : {}) })), fx({ t: "rect", x: 17, y: 66, w: 28, h: 98, c: "lavender", r: 5, tag: "columna = grupo", tagX: 52, tagY: 175 }, { dx: 182, dur: 3.2, loop: true, delay: 0.6 }), fx({ t: "rect", x: 15, y: 72, w: 214, h: 18, c: "accent", r: 4, tag: "fila = periodo", tagAt: "r" }, { dy: 70, dur: 2.6, loop: true, delay: 1.2 })] },
      { title: "Tendencias", keywords: ["radio atómico", "electronegatividad"], say: "El radio de los átomos crece hacia abajo y hacia la izquierda. La electronegatividad, las ganas de atraer electrones, crece hacia arriba y a la derecha. El flúor es el campeón.", clear: true, els: [{ t: "rect", x: 50, y: 60, w: 220, h: 105, c: "dim", r: 6, tag: "tabla periódica", tagAt: "t" }, arrow(235, 152, 95, 152, "terra", "radio crece ←"), arrow(110, 128, 230, 88, "accent", "electronegatividad crece"), fx({ t: "circle", cx: 248, cy: 80, r: 10, c: "accent", fill: true, tag: "F (flúor)", tagAt: "t" }, { pulse: true, delay: 1.2 }), { t: "circle", cx: 72, cy: 150, r: 12, c: "terra", fill: true, tag: "Cs (cesio)", tagAt: "t" }] },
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
      { title: "Iónico: se transfiere", keywords: ["metal + no metal", "transferencia"], say: "En el enlace iónico un metal le cede electrones a un no metal. Quedan dos iones de carga opuesta que se atraen.", clear: true, els: [{ t: "circle", cx: 90, cy: 120, r: 26, c: "terra", fill: true, label: "Na⁺", tag: "metal: cede e⁻", tagAt: "b" }, { t: "circle", cx: 230, cy: 120, r: 32, c: "accent", fill: true, label: "Cl⁻", tag: "no metal: gana e⁻", tagAt: "b" }, arrow(118, 120, 196, 120, "lavender", "transferencia"), fx({ t: "circle", cx: 112, cy: 132, r: 4, c: "lavender", tag: "electrón", tagAt: "b" }, { dx: 88, dur: 1.6, loop: true, ease: "inOut" })] },
      { title: "Covalente: se comparte", keywords: ["no metales", "compartir"], say: "En el enlace covalente dos no metales comparten electrones. Si uno atrae más que el otro, el enlace es polar, como en el agua.", clear: true, els: [fx({ t: "circle", cx: 160, cy: 110, r: 28, c: "terra", fill: true, tag: "oxígeno δ−", tagAt: "t" }, { pulse: true, delay: 0.8 }), { t: "circle", cx: 112, cy: 150, r: 16, c: "sky", fill: true, tag: "H δ+", tagAt: "l" }, { t: "circle", cx: 208, cy: 150, r: 16, c: "sky", fill: true, tag: "H δ+", tagAt: "r" }, txt(112, 154, "H", "sky", 11), txt(208, 154, "H", "sky", 11), txt(160, 175, "el O atrae más los electrones compartidos", "dim", 10), fx({ t: "circle", cx: 128, cy: 136, r: 3, c: "accent", tag: "par e⁻", tagX: 108, tagY: 126 }, { dx: 8, dy: -8, dur: 0.9, loop: true }), fx({ t: "circle", cx: 192, cy: 136, r: 3, c: "accent", tag: "par e⁻", tagX: 212, tagY: 126 }, { dx: -8, dy: -8, dur: 0.9, loop: true })] },
      { title: "Metálico: mar de electrones", keywords: ["electrones libres", "conductividad"], say: "En los metales, los electrones de valencia se sueltan y forman un mar que se mueve entre los iones. Por eso conducen electricidad y calor.", clear: true, els: [...[0, 1, 2, 3].flatMap((c) => [0, 1].map((r) => ({ t: "circle" as const, cx: 80 + c * 55, cy: 100 + r * 45, r: 14, c: "sky" as const, fill: true, ...(c === 3 && r === 1 ? { tag: "catión metálico +", tagAt: "b" as const } : {}) }))), ...Array.from({ length: 10 }, (_, i) => fx({ t: "circle", cx: 70 + ((i * 37) % 190), cy: 82 + ((i * 23) % 90), r: 3, c: "accent", ...(i === 0 ? { tag: "mar de electrones", tagAt: "t" as const } : {}) }, { dx: 30, dy: i % 2 ? 6 : -6, dur: 1.4, loop: true, ease: "linear", delay: i * 0.12 }))] },
    ],
  },

  "qui-estequiometria": {
    example: {
      title: "¿Cuánta agua produce el motor?",
      situation: "Un motor de prueba quema 36 g de hidrógeno: 2H₂ + O₂ → 2H₂O. ¿Cuántos gramos de agua se producen?",
      steps: ["Gramos → moles: 36 g ÷ 2 g/mol = 18 mol de H₂.", "Razón de la ecuación: 2 mol H₂ dan 2 mol H₂O, así que 18 mol H₂O.", "Moles → gramos: 18 mol × 18 g/mol.", "= 324 g de agua."],
      result: "Se producen 324 g de agua. El camino siempre es gramos → moles → moles → gramos.",
    },
    lesson: [
      { title: "El puente", keywords: ["gramos", "moles", "razón"], say: "Los gramos de sustancias distintas no se pueden comparar directamente. Por eso siempre cruzamos por los moles.", clear: true, els: [box(5, 100, 65, 40, "g de A", "sky"), fx({ ...arrow(72, 120, 88, 120, "sky"), tag: "÷ M", tagX: 80, tagY: 160 }, { growX: true, dur: 0.35, delay: 0.4 }), box(90, 100, 65, 40, "mol de A", "accent"), fx({ ...arrow(157, 120, 173, 120, "lavender"), tag: "× coeficientes", tagX: 165, tagY: 160 }, { growX: true, dur: 0.35, delay: 0.9 }), box(175, 100, 65, 40, "mol de B", "accent"), fx({ ...arrow(242, 120, 256, 120, "terra"), tag: "× M", tagX: 249, tagY: 160 }, { growX: true, dur: 0.35, delay: 1.4 }), box(258, 100, 58, 40, "g de B", "terra")] },
      { title: "Gramos a moles", keywords: ["n = m/M", "masa molar"], say: "Para pasar de gramos a moles divides entre la masa molar, que está en la tabla periódica.", els: [fx({ t: "circle", cx: 37, cy: 84, r: 8, c: "sky", tag: "36 g de H₂", tagAt: "t" }, { dx: 86, dur: 2, loop: true }), { t: "rect", x: 87, y: 97, w: 71, h: 46, c: "accent", r: 11 }, txt(122, 176, "36 g ÷ 2 g/mol = 18 mol", "accent", 10), F(["n", "accent", "moles"], " = ", ["m", "sky", "gramos"], " / ", ["M", "terra", "masa molar (g/mol)"])] },
      { title: "La razón de la ecuación", keywords: ["coeficientes", "balanceada"], say: "Los números delante de cada fórmula cuentan moles. Dos de hidrógeno reaccionan con uno de oxígeno y dan dos de agua.", clear: true, els: [
          ...[46, 96].flatMap((y) => [fx({ t: "circle", cx: 40, cy: y, r: 9, c: "accent", fill: true }, { dx: 60, dur: 2.2, loop: true }), fx({ t: "circle", cx: 56, cy: y, r: 9, c: "accent", fill: true, tag: "H₂", tagAt: "r" }, { dx: 60, dur: 2.2, loop: true })]),
          fx({ t: "circle", cx: 38, cy: 146, r: 12, c: "lavender", fill: true }, { dx: 60, dur: 2.2, loop: true }),
          fx({ t: "circle", cx: 60, cy: 146, r: 12, c: "lavender", fill: true, tag: "O₂", tagAt: "r" }, { dx: 60, dur: 2.2, loop: true }),
          arrow(150, 96, 192, 96, "dim", "reaccionan"),
          ...[56, 126].flatMap((y) => [fx({ t: "circle", cx: 248, cy: y, r: 13, c: "terra", fill: true, tag: "H₂O", tagAt: "t" }, { pulse: true, delay: 1.2 }), { t: "circle" as const, cx: 230, cy: y + 12, r: 7, c: "terra" as const, fill: true }, { t: "circle" as const, cx: 266, cy: y + 12, r: 7, c: "terra" as const, fill: true }]),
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
      { title: "Moléculas que chocan", keywords: ["presión", "choques"], say: "La presión de un gas son las moléculas chocando contra las paredes. Más choques, o choques más fuertes, significan más presión.", clear: true, els: [{ t: "rect", x: 90, y: 70, w: 140, h: 100, c: "sky", r: 8, tag: "recipiente", tagAt: "t" }, ...Array.from({ length: 9 }, (_, i) => fx({ t: "circle", cx: 105 + ((i * 47) % 115), cy: 85 + ((i * 31) % 75), r: 4, c: "terra", ...(i === 0 ? { tag: "molécula", tagAt: "b" as const } : {}) }, { dx: i % 2 ? 12 : -12, dy: i % 3 ? 8 : -8, dur: 0.8, loop: true, ease: "linear", delay: i * 0.1 })), { ...arrow(200, 120, 226, 108, "terra"), tag: "choque", tagAt: "r" }, { ...arrow(120, 150, 94, 160, "terra"), tag: "choque", tagAt: "l" }] },
      { title: "La ecuación", keywords: ["PV = nRT", "kelvin"], say: "Presión por volumen es igual a moles por R por temperatura. La temperatura siempre va en kelvin.", els: [fx({ t: "rect", x: 92, y: 72, w: 136, h: 7, c: "sky", fill: true, r: 2, tag: "pistón (V)", tagAt: "l" }, { dy: 16, dur: 1.6, loop: true }), { t: "rect", x: 256, y: 74, w: 12, h: 86, c: "lavender", r: 6, tag: "termómetro", tagAt: "t" }, fx({ t: "circle", cx: 262, cy: 166, r: 9, c: "lavender", fill: true, tag: "T (K)", tagAt: "r" }, { pulse: true }), ...[[110, 100], [150, 130], [190, 95], [130, 150]].map(([x, y], k) => fx({ t: "circle", cx: x, cy: y, r: 4, c: "terra", ...(k === 0 ? { tag: "más rápida", tagAt: "b" as const } : {}) }, { dx: k % 2 ? -22 : 22, dy: k % 2 ? 14 : -12, dur: 0.9, loop: true, ease: "linear", delay: k * 0.2 })), F(["P", "terra", "presión (atm)"], ["V", "sky", "volumen (L)"], " = ", ["n", "accent", "moles"], ["R", "dim", "0,082"], ["T", "lavender", "temperatura (K)"])] },
      { title: "De dónde sale", keywords: ["Boyle", "Charles", "Avogadro"], say: "Junta tres leyes de laboratorio: a temperatura fija, P y V son inversos; a presión fija, V crece con T; y más moles ocupan más volumen.", clear: true, els: [box(15, 85, 92, 60, "Boyle: PV fijo", "sky"), box(114, 85, 92, 60, "Charles: V ∝ T", "terra"), box(213, 85, 92, 60, "Avogadro: V ∝ n", "accent"), arrow(160, 148, 160, 166, "lavender"), fx(txt(160, 178, "PV = nRT", "lavender", 11), { pulse: true, delay: 1.2 })] },
    ],
  },
};
