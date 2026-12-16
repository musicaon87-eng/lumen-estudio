import type { TopicLab } from "./types";
import { Arrow, Box, C, Label, SOFT } from "./svg";

/* ===================== Temas nuevos de Inglés técnico ===================== */

const PP_TIME = ["yesterday", "in 2020", "last week", "already", "since 2019", "never"];
const PP_PAST = [true, true, true, false, false, false];
const PP_VERB: [string, string, string][] = [
  ["test", "tested", "tested"],
  ["send", "sent", "sent"],
  ["write", "wrote", "written"],
  ["build", "built", "built"],
];

const FU_SIT = ["Plan ya decidido", "Evidencia visible", "Decisión en el momento", "Promesa / oferta", "Opinión (I think…)"];
const FU_GOING = [true, true, false, false, false];
const FU_SENT = [
  ["We", "replace the pump in March"],
  ["It", "fail: the pressure is rising"],
  ["I", "answer the phone"],
  ["I", "send you the report today"],
  ["I think the test", "pass"],
];

const MODALS = ["must", "must not", "should", "can", "may"];
const MOD_STRENGTH = [100, 100, 65, 35, 25];
const MOD_MEAN = ["obligatorio", "prohibido", "recomendado", "es capaz / puede", "posible / podría"];
const MOD_C = ["terra", "terra", "gold", "accent", "sky"] as const;

const COND = ["Zero (siempre)", "First (probable)", "Second (imaginario)"];
const COND_CASES: { ifs: [string, string, string]; res: [string, string, string] }[] = [
  { ifs: ["the temperature rises", "the temperature rises", "the temperature rose"], res: ["the fan turns on", "the fan will turn on", "the fan would turn on"] },
  { ifs: ["you heat ice", "you heat the ice", "you heated the ice"], res: ["it melts", "it will melt", "it would melt"] },
  { ifs: ["the voltage drops", "the voltage drops", "the voltage dropped"], res: ["the system stops", "the system will stop", "the system would stop"] },
];

const PREPS = ["in", "on", "under", "next to", "between", "above"];
const PREP_ES = ["dentro de", "sobre", "debajo de", "al lado de", "entre", "encima de (sin tocar)"];

const REG = ["Formal", "Neutral", "Informal"];
const PART = ["Saludo", "Propósito", "Petición", "Cierre"];
const EMAIL: string[][] = [
  ["Dear Dr. Smith,", "I am writing to request the lab results.", "Could you please send them by Friday?", "Kind regards,"],
  ["Hello Dr. Smith,", "I'm writing about the lab results.", "Can you send them by Friday?", "Best,"],
  ["Hi!", "Just checking on the results.", "Send them asap pls", "Cheers"],
];

export const INGLES_EXTRA_LABS: Record<string, TopicLab> = {
  "ing-past-perfect": {
    title: "¿Past simple o present perfect?",
    hint: "Elige la expresión de tiempo y el verbo: la oración se arma sola.",
    vars: [
      { key: "t", label: "Expresión de tiempo", min: 0, max: PP_TIME.length - 1, step: 1, value: 0, options: PP_TIME, c: "sky" },
      { key: "v", label: "Verbo", min: 0, max: PP_VERB.length - 1, step: 1, value: 0, options: PP_VERB.map((x) => x[0]), c: "accent" },
    ],
    formula: (v) => {
      const past = PP_PAST[v.t];
      const verb = PP_VERB[v.v];
      const t = PP_TIME[v.t];
      if (past) return [{ s: "We " }, { s: verb[1], c: "accent", label: "past simple" }, { s: " it " }, { s: t, c: "sky", label: "fecha concreta" }];
      if (t === "already") return [{ s: "We " }, { s: "have already", c: "lavender", label: "have + pista" }, { s: " " }, { s: verb[2], c: "accent", label: "participio" }, { s: " it" }];
      if (t === "never") return [{ s: "We " }, { s: "have never", c: "lavender", label: "have + pista" }, { s: " " }, { s: verb[2], c: "accent", label: "participio" }, { s: " it" }];
      return [{ s: "We " }, { s: "have", c: "lavender", label: "auxiliar" }, { s: " " }, { s: verb[2], c: "accent", label: "participio" }, { s: " it " }, { s: t, c: "sky", label: "hasta ahora" }];
    },
    outputs: (v) => [{ label: "Tiempo verbal", value: PP_PAST[v.t] ? "Past simple" : "Present perfect", c: PP_PAST[v.t] ? "sky" : "lavender" }],
    render: (v) => {
      const past = PP_PAST[v.t];
      const xPoint = [90, 60, 110, 0, 60, 0][v.t];
      return (
        <g>
          <line x1={20} y1={110} x2={300} y2={110} stroke={C.dim} strokeWidth={1.5} markerEnd="url(#lab-ar-dim)" />
          <Label x={40} y={130} s="past" c="dim" />
          <circle cx={240} cy={110} r={6} fill={C.terra} />
          <Label x={240} y={130} s="now" c="terra" bold />
          {past ? (
            <g>
              <circle cx={xPoint} cy={110} r={8} fill={C.sky} />
              <Label x={xPoint} y={92} s={PP_TIME[v.t]} c="sky" bold size={11} />
              <rect x={xPoint - 22} y={140} width={44} height={22} rx={6} fill={SOFT.sky} stroke={C.sky} />
              <Label x={xPoint} y={155} s="cerrado" c="sky" size={9} />
            </g>
          ) : v.t === 4 ? (
            <g>
              <rect x={60} y={102} width={180} height={16} rx={8} fill={SOFT.lavender} stroke={C.lavender} />
              <Label x={150} y={92} s="since 2019 → hasta hoy" c="lavender" bold size={11} />
            </g>
          ) : (
            <g>
              <path d="M 80 110 Q 160 50 234 104" stroke={C.lavender} strokeWidth={2.5} fill="none" strokeDasharray="5 4" markerEnd="url(#lab-ar-lavender)" />
              <Label x={160} y={62} s={v.t === 3 ? "ya está hecho: importa HOY" : "nunca, hasta hoy"} c="lavender" bold size={11} />
              <Label x={80} y={98} s="¿cuándo? no importa" c="dim" size={9} />
            </g>
          )}
          <rect x={20} y={14} width={280} height={30} rx={15} fill={C.surface} stroke={C.line} />
          <Label x={160} y={34} s={past ? `We ${PP_VERB[v.v][1]} it ${PP_TIME[v.t]}.` : v.t === 3 ? `We have already ${PP_VERB[v.v][2]} it.` : v.t === 5 ? `We have never ${PP_VERB[v.v][2]} it.` : `We have ${PP_VERB[v.v][2]} it since 2019.`} c="text" bold size={12} />
        </g>
      );
    },
    insight: (v) => (PP_PAST[v.t] ? `«${PP_TIME[v.t]}» marca un momento cerrado del pasado: past simple (${PP_VERB[v.v][1]}).` : `«${PP_TIME[v.t]}» conecta el pasado con el presente: have + participio (${PP_VERB[v.v][2]}).`),
    look: (v) => [
      { x: 26, y: 26, text: "La oración que se forma con tus elecciones.", c: "text" },
      { x: 236, y: 96, text: "«Now»: el momento en que hablas.", c: "terra" },
      PP_PAST[v.t]
        ? { x: [90, 60, 110][v.t] ?? 90, y: 150, text: "Punto cerrado en el pasado → past simple.", c: "sky" }
        : { x: 160, y: 76, text: "Conexión con el presente → present perfect.", c: "lavender" },
    ],
    challenges: [
      { text: "Arma una oración en present perfect con «already».", check: (v) => v.t === 3, solution: { t: 3 }, hint: "Busca la palabra «already» en la expresión de tiempo." },
      { text: "Arma «We wrote it in 2020».", check: (v) => v.t === 1 && v.v === 2, solution: { t: 1, v: 2 } },
    ],
    key: (v) => (PP_PAST[v.t] ? "Si dices CUÁNDO, usa past simple." : "Si no dices cuándo (o sigue hasta hoy), usa have + participio."),
  },

  "ing-future": {
    title: "¿Will o going to?",
    hint: "Elige la situación y mira qué forma de futuro corresponde.",
    vars: [{ key: "s", label: "Situación", min: 0, max: FU_SIT.length - 1, step: 1, value: 0, options: FU_SIT, c: "sky" }],
    formula: (v) => {
      const going = FU_GOING[v.s];
      const [subj, rest] = FU_SENT[v.s];
      const aux = going ? (subj === "We" ? "are going to" : subj === "It" ? "is going to" : "am going to") : "will";
      return [{ s: subj + " " }, { s: aux, c: going ? "accent" : "terra", label: going ? "plan / evidencia" : "decisión / opinión" }, { s: " " }, { s: rest, c: "sky", label: "verbo base + resto" }];
    },
    outputs: (v) => [{ label: "Forma", value: FU_GOING[v.s] ? "going to" : "will", c: FU_GOING[v.s] ? "accent" : "terra" }],
    render: (v) => {
      const going = FU_GOING[v.s];
      return (
        <g>
          <line x1={20} y1={120} x2={300} y2={120} stroke={C.dim} strokeWidth={1.5} markerEnd="url(#lab-ar-dim)" />
          <circle cx={110} cy={120} r={6} fill={C.terra} />
          <Label x={110} y={140} s="now" c="terra" bold />
          <Label x={270} y={140} s="future" c="dim" />
          {going ? (
            <g>
              <rect x={30} y={60} width={70} height={36} rx={8} fill={SOFT.accent} stroke={C.accent} />
              <Label x={65} y={82} s={v.s === 0 ? "plan" : "evidencia"} c="accent" bold />
              <Arrow x1={70} y1={98} x2={250} y2={112} c="accent" w={2.4} />
              <Label x={180} y={92} s="ya venía decidido" c="accent" size={10} />
            </g>
          ) : (
            <g>
              <circle cx={110} cy={78} r={22} fill={SOFT.terra} stroke={C.terra} />
              <Label x={110} y={82} s="¡ahora!" c="terra" bold size={11} />
              <Arrow x1={130} y1={92} x2={250} y2={112} c="terra" w={2.4} />
              <Label x={200} y={88} s="decido / prometo / opino" c="terra" size={10} />
            </g>
          )}
          <rect x={20} y={14} width={280} height={30} rx={15} fill={C.surface} stroke={C.line} />
          <Label x={160} y={34} s={FU_SIT[v.s]} c="text" bold size={12} />
        </g>
      );
    },
    insight: (v) => (FU_GOING[v.s] ? "Going to: la decisión se tomó ANTES de hablar o ya se ven las pruebas." : "Will: decides o prometes en este momento, o das tu opinión."),
    look: (v) => [
      { x: 106, y: 108, text: "Ahora: el momento en que hablas.", c: "terra" },
      FU_GOING[v.s] ? { x: 36, y: 64, text: "El plan o la evidencia existían antes.", c: "accent" } : { x: 92, y: 62, text: "La decisión nace en este instante.", c: "terra" },
    ],
    challenges: [
      { text: "Busca una situación que pida «will».", check: (v) => !FU_GOING[v.s], solution: { s: 2 } },
      { text: "Muestra el caso de evidencia visible.", check: (v) => v.s === 1, solution: { s: 1 } },
    ],
    key: (v) => (FU_GOING[v.s] ? "Plan ya decidido o evidencia → am/is/are going to." : "Decisión del momento, promesa u opinión → will."),
  },

  "ing-modals": {
    title: "La fuerza de los modales",
    hint: "Elige el modal y mira cuán fuerte es la regla.",
    vars: [{ key: "m", label: "Modal", min: 0, max: MODALS.length - 1, step: 1, value: 0, options: MODALS, c: "terra" }],
    formula: (v) => [{ s: "Operators " }, { s: MODALS[v.m], c: MOD_C[v.m], label: MOD_MEAN[v.m] }, { s: " " }, { s: "wear", c: "sky", label: "verbo base" }, { s: " goggles." }],
    outputs: (v) => [{ label: "Significa", value: MOD_MEAN[v.m], c: MOD_C[v.m] }],
    render: (v) => {
      const pct = MOD_STRENGTH[v.m];
      const c = MOD_C[v.m];
      return (
        <g>
          <Label x={160} y={30} s="¿Qué tan fuerte es la regla?" c="dim" size={11} />
          <rect x={30} y={50} width={260} height={22} rx={11} fill={C.faint} />
          <rect x={30} y={50} width={(260 * pct) / 100} height={22} rx={11} fill={C[c]} opacity={0.85} />
          <Label x={36} y={92} s="posible" c="dim" size={9} anchor="start" />
          <Label x={160} y={92} s="recomendado" c="dim" size={9} />
          <Label x={286} y={92} s="obligatorio" c="dim" size={9} anchor="end" />
          <Box x={60} y={110} w={200} h={44} c={c} label={`${MODALS[v.m]} = ${MOD_MEAN[v.m]}`} size={13} />
          {v.m === 1 && <Label x={160} y={170} s="must not = prohibido (no es «no es necesario»)" c="terra" size={10} bold />}
        </g>
      );
    },
    insight: (v) => `«${MODALS[v.m]}» = ${MOD_MEAN[v.m]}. Después del modal, el verbo va en forma base: «${MODALS[v.m]} wear», nunca «${MODALS[v.m]} to wear».`,
    look: (v) => [
      { x: 30 + (260 * MOD_STRENGTH[v.m]) / 100 - 6, y: 61, text: "Hasta aquí llega la fuerza de este modal.", c: MOD_C[v.m] },
      { x: 66, y: 116, text: "Su significado en español.", c: MOD_C[v.m] },
    ],
    challenges: [
      { text: "Elige el modal de una PROHIBICIÓN.", check: (v) => v.m === 1, solution: { m: 1 } },
      { text: "Elige el modal de una simple recomendación.", check: (v) => v.m === 2, solution: { m: 2 } },
    ],
    key: (v) => (v.m <= 1 ? "Must / must not: es una regla, no una sugerencia." : v.m === 2 ? "Should: buena práctica recomendada." : "Can / may: solo capacidad o posibilidad."),
  },

  "ing-conditionals": {
    title: "Arma el condicional",
    hint: "Cambia el tipo de condicional y el caso: mira cómo cambian los tiempos verbales.",
    vars: [
      { key: "k", label: "Tipo", min: 0, max: 2, step: 1, value: 1, options: COND, c: "accent" },
      { key: "c", label: "Caso", min: 0, max: COND_CASES.length - 1, step: 1, value: 0, options: ["ventilador", "hielo", "voltaje"], c: "sky" },
    ],
    formula: (v) => {
      const cs = COND_CASES[v.c];
      return [{ s: "If " }, { s: cs.ifs[v.k], c: "sky", label: v.k === 2 ? "past" : "present" }, { s: ", " }, { s: cs.res[v.k], c: v.k === 2 ? "lavender" : "accent", label: ["present", "will + verbo", "would + verbo"][v.k] }];
    },
    outputs: (v) => [{ label: "Qué tan real es", value: ["Siempre pasa", "Puede pasar de verdad", "Imaginario / improbable"][v.k], c: ["accent", "sky", "lavender"][v.k] as "accent" | "sky" | "lavender" }],
    render: (v) => {
      const cs = COND_CASES[v.c];
      const resC = v.k === 2 ? "lavender" : "accent";
      return (
        <g>
          <Box x={12} y={30} w={140} h={56} c="sky" label={`If ${cs.ifs[v.k]}`} size={10} />
          <Arrow x1={156} y1={58} x2={170} y2={58} c="dim" w={2} />
          <Box x={172} y={30} w={136} h={56} c={resC} label={cs.res[v.k]} size={10} />
          <Label x={82} y={102} s="condición" c="sky" size={10} />
          <Label x={240} y={102} s="resultado" c={resC} size={10} />
          {/* escala de realidad */}
          <rect x={30} y={130} width={260} height={14} rx={7} fill={C.faint} />
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={50 + i * 110} cy={137} r={i === v.k ? 10 : 6} fill={i === v.k ? C[["accent", "sky", "lavender"][i] as "accent"] : C.line} />
          ))}
          <Label x={50} y={164} s="siempre" c="dim" size={9} />
          <Label x={160} y={164} s="probable" c="dim" size={9} />
          <Label x={270} y={164} s="imaginario" c="dim" size={9} />
        </g>
      );
    },
    insight: (v) => ["Zero: hechos que siempre ocurren. Presente en las dos partes.", "First: algo que de verdad puede pasar. If + presente, will + verbo.", "Second: situación imaginaria. If + pasado, would + verbo (el pasado aquí no habla del pasado)."][v.k],
    look: (v) => [
      { x: 18, y: 34, text: "La condición (con if).", c: "sky" },
      { x: 178, y: 34, text: "El resultado: aquí va will o would.", c: v.k === 2 ? "lavender" : "accent" },
      { x: 50 + v.k * 110, y: 122, text: "Qué tan real es la situación.", c: "dim" },
    ],
    challenges: [
      { text: "Muestra un hecho científico que siempre pasa (hielo).", check: (v) => v.k === 0 && v.c === 1, solution: { k: 0, c: 1 } },
      { text: "Arma un condicional imaginario sobre el voltaje.", check: (v) => v.k === 2 && v.c === 2, solution: { k: 2, c: 2 } },
    ],
    key: (v) => ["Tipo 0 → present + present.", "Tipo 1 → if + present, will + verbo. Nunca will después de if.", "Tipo 2 → if + past, would + verbo."][v.k],
  },

  "ing-prepositions": {
    title: "¿Dónde está el sensor?",
    hint: "Elige la preposición y mira dónde queda el sensor respecto a la caja.",
    vars: [{ key: "p", label: "Preposición", min: 0, max: PREPS.length - 1, step: 1, value: 0, options: PREPS, c: "accent" }],
    formula: (v) => [{ s: "The sensor is " }, { s: PREPS[v.p], c: "accent", label: PREP_ES[v.p] }, { s: " " }, { s: v.p === 4 ? "the two boxes" : "the box", c: "sky", label: "referencia" }],
    render: (v) => {
      const pos: [number, number][] = [
        [150, 102],
        [150, 64],
        [150, 160],
        [222, 102],
        [160, 102],
        [150, 36],
      ];
      const [x, y] = pos[v.p];
      const two = v.p === 4;
      return (
        <g>
          {two ? (
            <g>
              <rect x={60} y={76} width={60} height={56} rx={6} fill={SOFT.sky} stroke={C.sky} strokeWidth={2} />
              <rect x={200} y={76} width={60} height={56} rx={6} fill={SOFT.sky} stroke={C.sky} strokeWidth={2} />
            </g>
          ) : (
            <rect x={110} y={76} width={80} height={66} rx={6} fill={SOFT.sky} stroke={C.sky} strokeWidth={2} />
          )}
          <line x1={20} y1={172} x2={300} y2={172} stroke={C.line} />
          <circle cx={x} cy={y} r={11} fill={C.accent} stroke={C.surface} strokeWidth={2} />
          <circle cx={x} cy={y} r={4} fill={C.surface} />
          <Label x={290} y={24} s={`${PREPS[v.p]} = ${PREP_ES[v.p]}`} c="accent" bold size={12} anchor="end" />
        </g>
      );
    },
    insight: (v) => `«${PREPS[v.p]}» = ${PREP_ES[v.p]}. Para el tiempo: at + hora, on + día, in + mes o año.`,
    look: (v) => [
      { x: v.p === 4 ? 66 : 116, y: 80, text: "La caja de referencia.", c: "sky" },
      { x: [150, 150, 150, 222, 160, 150][v.p] + 16, y: [102, 64, 160, 102, 102, 36][v.p], text: "El sensor: su posición depende de la preposición.", c: "accent" },
    ],
    challenges: [
      { text: "Pon el sensor ENTRE dos cajas.", check: (v) => v.p === 4, solution: { p: 4 } },
      { text: "Pon el sensor sobre la caja, tocándola.", check: (v) => v.p === 1, solution: { p: 1 }, hint: "Sobre una superficie, tocando → on. Encima sin tocar → above." },
    ],
    key: (v) => (v.p === 1 || v.p === 5 ? "On toca la superficie; above está encima sin tocar." : "At = punto, on = superficie, in = dentro."),
  },

  "ing-emails": {
    title: "El tono de tu correo",
    hint: "Cambia el registro y la parte del correo: mira cómo cambia el tono.",
    vars: [
      { key: "r", label: "Registro", min: 0, max: 2, step: 1, value: 0, options: REG, c: "accent" },
      { key: "p", label: "Parte", min: 0, max: 3, step: 1, value: 1, options: PART, c: "sky" },
    ],
    formula: (v) => [{ s: PART[v.p] + ": ", c: "sky", label: "parte" }, { s: EMAIL[v.r][v.p], c: v.r === 2 ? "terra" : "accent", label: REG[v.r] }],
    outputs: (v) => [{ label: "¿Sirve para un profesor o cliente?", value: v.r === 0 ? "Sí, ideal" : v.r === 1 ? "Aceptable si ya se conocen" : "No: demasiado informal", c: v.r === 0 ? "accent" : v.r === 1 ? "gold" : "terra" }],
    render: (v) => {
      const c = v.r === 2 ? "terra" : "accent";
      return (
        <g>
          <rect x={40} y={8} width={240} height={164} rx={10} fill={C.surface} stroke={C.line} />
          <rect x={40} y={8} width={240} height={22} rx={10} fill={SOFT.sky} />
          <Label x={52} y={23} s="Subject: Lab results – Group 3" c="sky" size={9} anchor="start" bold />
          {EMAIL[v.r].map((line, i) => (
            <g key={i}>
              {i === v.p && <rect x={46} y={40 + i * 32} width={228} height={26} rx={6} fill={SOFT[c]} stroke={C[c]} />}
              <Label x={54} y={57 + i * 32} s={line} c={i === v.p ? c : "dim"} size={10} anchor="start" bold={i === v.p} />
            </g>
          ))}
        </g>
      );
    },
    insight: (v) => (v.r === 0 ? "Formal: frases completas, sin contracciones y con peticiones corteses (Could you please…)." : v.r === 1 ? "Neutral: aceptable con alguien que ya conoces; usa contracciones (I'm)." : "Informal: abreviaturas (asap, pls) y órdenes directas: evítalo con profesores y clientes."),
    look: (v) => [
      { x: 48, y: 18, text: "Asunto: concreto, dice de qué trata.", c: "sky" },
      { x: 50, y: 46 + v.p * 32, text: "La parte que estás mirando.", c: v.r === 2 ? "terra" : "accent" },
    ],
    challenges: [
      { text: "Muestra la petición en registro formal.", check: (v) => v.r === 0 && v.p === 2, solution: { r: 0, p: 2 } },
      { text: "Encuentra el cierre que NO usarías con un cliente.", check: (v) => v.r === 2 && v.p === 3, solution: { r: 2, p: 3 } },
    ],
    key: (v) => (v.r === 0 ? "Con profesores y clientes: registro formal." : "Ajusta el registro a quién le escribes."),
  },
};
