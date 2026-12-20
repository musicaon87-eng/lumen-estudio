import type { SceneEl, TopicExtras } from "@/lib/types";
import { F, arrow, box, txt, fx } from "./helpers";
import { withMotion } from "./motion";

/** Línea de tiempo simple: eje con «past» y «now». */
const timeline = (y = 120): SceneEl[] => [
  { t: "line", x1: 20, y1: y, x2: 300, y2: y, c: "dim", arrow: true },
  txt(40, y + 18, "past", "dim", 11),
  { t: "circle", cx: 230, cy: y, r: 5, c: "terra" },
  txt(230, y + 18, "now", "terra", 11),
];

/** Ejemplos prácticos + lecciones animadas de los temas nuevos de Inglés. */
export const INGLES_EXTRA: Record<string, TopicExtras> = withMotion({
  "ing-past-perfect": {
    example: {
      title: "Reporte de avance para el cliente",
      situation: "Debes escribir al cliente qué se hizo en el proyecto: la instalación fue el lunes, y las pruebas ya están terminadas pero no importa cuándo.",
      steps: [
        "Con fecha → past simple: «We installed the sensors on Monday.»",
        "Resultado que importa hoy, sin fecha → present perfect: «We have completed all the tests.»",
        "Algo que sigue → present perfect + since: «The system has worked without errors since Tuesday.»",
        "Revisa: ninguna frase con have lleva fecha concreta.",
      ],
      result: "«We installed the sensors on Monday. We have completed all the tests, and the system has worked without errors since Tuesday.»",
    },
    lesson: [
      { title: "Pasado con fecha", keywords: ["past simple", "yesterday", "in 2020"], say: "Cuando dices cuándo pasó algo, usa past simple: la acción queda encerrada en ese momento. We tested it yesterday: lo probamos ayer.", clear: true, els: [...timeline(), { t: "circle", cx: 90, cy: 120, r: 7, c: "sky", fill: true, tag: "yesterday (fecha)", tagAt: "t" }, F(["We", "text"], " ", ["tested", "sky", "past simple"], " ", ["it yesterday", "sky", "fecha"])] },
      { title: "Pasado que importa ahora", keywords: ["have + participio", "resultado actual"], say: "El present perfect, have más participio, une el pasado con el ahora. We have tested it: ya está probado. No importa cuándo pasó; importa el resultado de hoy.", clear: true, els: [...timeline(), { t: "path", d: "M 90 120 Q 160 70 226 116", c: "accent", w: 2.5, tag: "pasado → hoy", tagX: 160, tagY: 113 }, txt(160, 76, "¿cuándo? no importa", "accent", 11), F(["We", "text"], " ", ["have tested", "accent", "present perfect"], " ", ["it", "text"])] },
      { title: "Palabras pista", keywords: ["already", "since", "for", "ago"], say: "Las palabras pista te dicen qué tiempo usar. Yesterday, ago o in 2020 piden past simple. Already, yet, since y for, cuando algo sigue hasta hoy, van con present perfect.", clear: true, els: [{ ...box(18, 60, 135, 46, "yesterday · ago · in 2020", "sky"), tag: "hay fecha", tagAt: "t" }, txt(85, 124, "→ past simple", "sky", 12), { ...box(167, 60, 135, 46, "already · since · for · yet", "accent"), tag: "llega hasta hoy", tagAt: "t" }, txt(235, 124, "→ present perfect", "accent", 12)] },
    ],
  },

  "ing-future": {
    example: {
      title: "Reunión de planificación",
      situation: "En una reunión, el cronograma ya dice que la bomba se cambia en marzo. Además, alguien pregunta quién envía el acta y tú decides hacerlo.",
      steps: [
        "Plan ya decidido → going to: «We are going to replace the pump in March.»",
        "Decisión en el momento → will: «I will send the minutes after the meeting.»",
        "Opinión → will: «I think the new pump will save energy.»",
      ],
      result: "Usas going to para lo que ya estaba planeado y will para lo que decides o prometes ahí mismo.",
    },
    lesson: [
      { title: "Going to: el plan", keywords: ["plan decidido", "evidencia"], say: "Going to es para un plan ya decidido o cuando ves pruebas de que algo va a pasar. We are going to replace the pump: vamos a cambiar la bomba. No olvides el verbo be: are.", clear: true, els: [...timeline(130), { ...box(240, 60, 70, 40, "March", "accent"), tag: "plan decidido", tagAt: "t" }, arrow(232, 128, 268, 102, "accent"), F(["We", "text"], " ", ["are going to", "accent", "plan"], " ", ["replace", "sky", "verbo base"], " the pump")] },
      { title: "Will: la decisión", keywords: ["decisión al momento", "promesa"], say: "Will es para lo que decides en el momento, una promesa o una opinión. I will send it now: lo envío ahora. Después de will, el verbo va sin to.", clear: true, els: [{ t: "circle", cx: 160, cy: 110, r: 26, c: "terra", fill: true, tag: "decisión del momento", tagAt: "b" }, txt(160, 115, "¡ahora!", "terra", 12), F(["I", "text"], " ", ["will", "terra", "decisión"], " ", ["send", "sky", "verbo base"], " it now")] },
    ],
  },

  "ing-modals": {
    example: {
      title: "Etiqueta de seguridad de un torno",
      situation: "Debes traducir y entender la etiqueta: «Operators must wear goggles. Gloves should not be used near rotating parts. The machine may start automatically.»",
      steps: [
        "must wear → deben usar (obligatorio).",
        "should not be used → no deberían usarse (recomendación fuerte).",
        "may start → puede arrancar (posibilidad: ¡cuidado!).",
      ],
      result: "Gafas obligatorias, guantes desaconsejados cerca de piezas que giran, y atención: la máquina podría arrancar sola.",
    },
    lesson: [
      { title: "Escala de fuerza", keywords: ["must", "should", "can / may"], say: "Los modales son una escala de fuerza. Must obliga, must not prohíbe, should recomienda, y can o may solo dicen que algo es posible.", clear: true, els: [{ ...box(20, 70, 90, 50, "must · obligatorio", "terra"), tag: "fuerte", tagAt: "t" }, { ...box(118, 70, 90, 50, "should · recomendado", "gold"), tag: "media", tagAt: "t" }, { ...box(216, 70, 90, 50, "can / may · posible", "accent"), tag: "suave", tagAt: "t" }, arrow(30, 140, 290, 140, "dim", "menos fuerte →")] },
      { title: "Siempre verbo base", keywords: ["sin to", "sin -s"], say: "Después de un modal, el verbo va en forma base: sin to y sin s. The robot can lift 20 kilos: el robot puede levantar 20 kilos. Nunca can to lift ni cans lift.", clear: true, els: [F(["The robot", "text"], " ", ["can", "accent", "modal"], " ", ["lift", "sky", "verbo base"], " 20 kg"), { ...box(40, 100, 110, 40, "can to lift ✗", "terra"), tag: "sobra «to»", tagAt: "t" }, { ...box(170, 100, 110, 40, "cans lift ✗", "terra"), tag: "sobra la -s", tagAt: "t" }] },
    ],
  },

  "ing-conditionals": {
    example: {
      title: "Describir las alarmas de un sistema",
      situation: "Escribes el manual de un sistema de refrigeración y debes explicar qué pasa en distintos casos.",
      steps: [
        "Hecho físico (siempre): «If water reaches 0 °C, it freezes.» → zero conditional.",
        "Caso real posible: «If the temperature exceeds 8 °C, the alarm will sound.» → first conditional.",
        "Propuesta hipotética: «If we installed a second compressor, the system would be more reliable.» → second conditional.",
      ],
      result: "Cada tipo de condicional le dice al lector qué tan real es la situación: siempre, probable o imaginaria.",
    },
    lesson: [
      { title: "Condición → resultado", keywords: ["if clause", "main clause"], say: "Un condicional tiene dos partes: la condición, con if, y el resultado. If the voltage drops, the system will stop: si el voltaje baja, el sistema se detendrá.", clear: true, els: [{ ...box(15, 75, 140, 50, "If the voltage drops…", "sky"), tag: "condición (if clause)", tagAt: "t" }, arrow(158, 100, 170, 100, "dim"), { ...box(172, 75, 135, 50, "…the system will stop", "accent"), tag: "resultado", tagAt: "t" }] },
      { title: "Tres niveles de realidad", keywords: ["0 siempre", "1 probable", "2 imaginario"], say: "Tipo cero: siempre pasa; presente y presente. Tipo uno: puede pasar de verdad; presente y will. Tipo dos: es imaginario; pasado y would.", clear: true, els: [{ ...box(12, 60, 96, 70, "0 · present + present", "accent"), tag: "siempre pasa", tagAt: "t" }, { ...box(112, 60, 96, 70, "1 · present + will", "sky"), tag: "puede pasar", tagAt: "t" }, { ...box(212, 60, 96, 70, "2 · past + would", "lavender"), tag: "imaginario", tagAt: "t" }, txt(160, 152, "cuanto más «pasado» el verbo, más imaginario", "dim", 11)] },
      { title: "Sin will en el if", keywords: ["If it rains", "no: If it will rain"], say: "Error muy común: nunca pongas will en la parte del if. Se dice if it rains, we will cancel: si llueve, cancelaremos. No if it will rain.", clear: true, els: [{ ...box(14, 40, 122, 34, "If it rains,", "sky"), tag: "condición", tagAt: "b" }, fx(arrow(140, 57, 160, 57, "dim"), { growX: true, dur: 0.4, delay: 0.8 }), fx({ ...box(162, 40, 144, 34, "we will cancel", "accent"), tag: "resultado", tagAt: "b" }, { growX: true, dur: 0.6, delay: 1 }), ...[40, 64, 88].map((x, i) => fx({ t: "circle" as const, cx: x, cy: 20, r: 2.5, c: "sky" as const, ...(i === 2 ? { tag: "rain", tagAt: "r" as const } : {}) }, { dy: 14, dur: 0.8, ease: "linear" as const, loop: true, delay: i * 0.25 })), { ...box(14, 112, 150, 34, "If it will rain…", "terra"), tag: "error: will tras if", tagAt: "t" }, fx({ t: "line", x1: 20, y1: 129, x2: 158, y2: 129, c: "terra", w: 2.5 }, { growX: true, dur: 0.6, delay: 1.8 }), txt(238, 134, "✗ se dice «If it rains»", "terra", 10), F(["If", "text"], " ", ["it rains", "sky", "present"], ", we ", ["will cancel", "accent", "will + verbo"])] },
    ],
  },

  "ing-prepositions": {
    example: {
      title: "Ubicar componentes en un tablero",
      situation: "Debes explicar por correo dónde está cada componente del tablero eléctrico y cuándo será la inspección.",
      steps: [
        "«The breaker is on the left side of the panel.» (sobre un lado)",
        "«The fuses are in the grey box, between the relay and the terminal block.»",
        "«The inspection is on Monday at 9:00, in the main building.»",
        "«The inspection will be short; however, the panel must be off. Therefore, please disconnect it before 8:30.»",
      ],
      result: "Con in/on/at y dos conectores (however, therefore) el mensaje queda claro y ordenado.",
    },
    lesson: [
      { title: "Punto, superficie, recipiente", keywords: ["at", "on", "in"], say: "At es un punto, on es una superficie e in es algo que contiene. At the station, en la estación; on the table, sobre la mesa; in the box, dentro de la caja.", clear: true, els: [{ t: "circle", cx: 55, cy: 100, r: 6, c: "terra", fill: true, tag: "at", tagAt: "t" }, txt(55, 140, "at · punto", "terra", 12), { t: "line", x1: 115, y1: 112, x2: 195, y2: 112, c: "sky", w: 4 }, { t: "circle", cx: 155, cy: 103, r: 7, c: "sky", fill: true, tag: "on", tagAt: "t" }, txt(155, 140, "on · superficie", "sky", 12), { t: "rect", x: 225, y: 75, w: 60, h: 45, c: "accent", r: 6 }, { t: "circle", cx: 255, cy: 102, r: 7, c: "accent", fill: true, tag: "in", tagAt: "t" }, txt(255, 140, "in · dentro", "accent", 12)] },
      { title: "Lo mismo con el tiempo", keywords: ["at 9:00", "on Monday", "in May"], say: "Con el tiempo es igual. At nine: la hora es un punto. On Monday: el día es una superficie. In May: el mes es un período que contiene días.", clear: true, els: [{ ...box(18, 75, 88, 50, "at 9:00", "terra"), tag: "hora = punto", tagAt: "t" }, { ...box(116, 75, 88, 50, "on Monday", "sky"), tag: "día = superficie", tagAt: "t" }, { ...box(214, 75, 88, 50, "in May · in 2025", "accent"), tag: "período = dentro", tagAt: "t" }] },
      { title: "Conectores", keywords: ["because", "therefore", "however"], say: "Los conectores ordenan las ideas: because da la causa, therefore la consecuencia y however un contraste. The test failed; therefore, we repeated it: la prueba falló; por lo tanto, la repetimos.", clear: true, els: [{ ...box(18, 70, 88, 50, "because · causa", "sky"), tag: "porque", tagAt: "t" }, { ...box(116, 70, 88, 50, "therefore · consecuencia", "accent"), tag: "por lo tanto", tagAt: "t" }, { ...box(214, 70, 88, 50, "however · contraste", "terra"), tag: "sin embargo", tagAt: "t" }] },
    ],
  },

  "ing-emails": {
    example: {
      title: "Pedir una cotización a un proveedor",
      situation: "Necesitas el precio de 10 sensores de presión a un proveedor de Alemania que no conoces.",
      steps: [
        "Subject: «Quotation request – 10 pressure sensors (PS-200)».",
        "Dear Mr. Weber,",
        "I am writing to request a quotation for 10 PS-200 pressure sensors.",
        "Could you please confirm the price, the delivery time and the shipping cost to Chile?",
        "Please find attached our technical requirements. Kind regards, Ana Pérez — Universidad …",
      ],
      result: "Un correo corto, formal y con una petición concreta: el proveedor sabe exactamente qué responder.",
    },
    lesson: [
      { title: "Las partes de un correo", keywords: ["Subject", "Greeting", "Purpose", "Request", "Closing"], say: "Un correo profesional tiene seis partes en orden: asunto, saludo, propósito, detalles, petición y cierre. Empieza con Dear y termina con Kind regards y tu nombre.", clear: true, els: [{ t: "rect", x: 70, y: 40, w: 180, h: 135, c: "dim", r: 8 }, { ...box(80, 48, 160, 20, "Subject", "terra"), tag: "asunto", tagX: 283, tagY: 61.5 }, { ...box(80, 74, 160, 20, "Dear …,", "sky"), tag: "saludo", tagX: 283, tagY: 87.5 }, { ...box(80, 100, 160, 20, "I am writing to…", "accent"), tag: "propósito", tagX: 283, tagY: 113.5 }, { ...box(80, 126, 160, 20, "Could you please…?", "lavender"), tag: "petición", tagX: 283, tagY: 139.5 }, { ...box(80, 150, 160, 20, "Kind regards,", "sky"), tag: "cierre", tagX: 283, tagY: 163.5 }] },
      { title: "Cortesía indirecta", keywords: ["Could you…?", "I would appreciate…"], say: "En inglés profesional se pide con cortesía. En vez de send me the file, que suena a orden, escribe could you please send me the file: ¿podría enviarme el archivo?", clear: true, els: [{ ...box(20, 75, 130, 50, "Send me the file ✗", "terra"), tag: "orden directa", tagAt: "t" }, arrow(155, 100, 170, 100, "dim"), { ...box(172, 75, 135, 50, "Could you please send…? ✓", "accent"), tag: "petición cortés", tagAt: "t" }] },
    ],
  },
});
