import type { Subject } from "@/lib/types";
import { INGLES_EXTRA_TOPICS } from "./ingles-extra";

export const ingles: Subject = {
  id: "ingles",
  name: "Inglés técnico",
  tagline: "Leer manuales y papers sin miedo",
  accent: "#3E7F9A",
  icon: "languages",
  topics: [
    {
      id: "ing-vocab",
      title: "Technical vocabulary",
      summary: "Las 100 palabras que más aparecen en manuales de ingeniería.",
      difficulty: 1,
      minutes: 15,
      theory: [
        "Aprende familias de palabras: measure (medir), measurement (medición), measurable (medible).",
        "Falsos amigos: «actually» = en realidad (no «actualmente»), «carpet» = alfombra, «assist» = ayudar.",
        "Unidades en inglés: «inch» (pulgada), «foot» (pie), «pound» (libra), «gauge» (calibre).",
      ],
      videos: [{ title: "Vocabulario técnico para ingenieros", channel: "Inglés para Ingenieros", duration: "10:30", query: "vocabulario ingles tecnico ingenieria" }],
      exercises: [
        {
          id: "voc-1",
          type: "choice",
          prompt: "«Tighten the bolt» significa…",
          options: [
            { text: "Afloja el perno", why: "Aflojar es «loosen»." },
            { text: "Aprieta el perno", correct: true, why: "Tighten = apretar (de «tight», ajustado)." },
            { text: "Retira el perno", why: "Retirar sería «remove»." },
          ],
        },
      ],
    },
    {
      id: "ing-present",
      title: "Present simple for processes",
      summary: "Describir cómo funciona un sistema.",
      difficulty: 1,
      minutes: 15,
      theory: [
        "Los procesos y verdades generales usan present simple: «The pump moves water».",
        "Tercera persona singular agrega -s: «The motor converts energy».",
      ],
      videos: [{ title: "Present simple técnico", channel: "Inglés para Ingenieros", duration: "7:45", query: "present simple ingles tecnico procesos" }],
      exercises: [
        {
          id: "pre-1",
          type: "choice",
          prompt: "Completa: «The sensor ___ the temperature.»",
          options: [
            { text: "measure", why: "Falta la -s de tercera persona singular." },
            { text: "measures", correct: true, why: "«The sensor» = it → measures." },
            { text: "measuring", why: "Necesitas un verbo conjugado, no un gerundio solo." },
          ],
        },
      ],
    },
    {
      id: "ing-pasiva",
      title: "Passive voice",
      summary: "La voz pasiva domina los textos técnicos.",
      difficulty: 2,
      hard: true,
      minutes: 25,
      theory: [
        "Estructura: sujeto + be + participio. «The samples were heated to 200 °C».",
        "Se usa cuando importa el proceso, no quién lo hace — por eso es tan común en informes y papers.",
      ],
      deep: {
        origin: "Se forma moviendo el objeto de la oración activa al lugar del sujeto y usando «be» para conservar el tiempo verbal.",
        why: "En ciencia el foco es el resultado reproducible: no importa quién calentó la muestra sino a qué temperatura.",
        useFor: "Leer y escribir informes de laboratorio, especificaciones, normas y papers.",
      },
      videos: [{ title: "Voz pasiva en textos técnicos", channel: "Inglés para Ingenieros", duration: "11:00", query: "voz pasiva ingles tecnico" }],
      exercises: [
        {
          id: "pas-1",
          type: "choice",
          prompt: "Pasa a pasiva: «Engineers test the bridge.»",
          options: [
            { text: "The bridge is tested by engineers.", correct: true, why: "be (is, presente) + participio (tested)." },
            { text: "The bridge tested engineers.", why: "Invertiste el sentido: ahora el puente prueba a los ingenieros." },
            { text: "The bridge was test by engineers.", why: "Cambió el tiempo (was) y falta el participio (tested)." },
          ],
        },
      ],
    },
    {
      id: "ing-manuales",
      title: "Reading technical manuals",
      summary: "Estrategias para leer datasheets y manuales rápidamente.",
      difficulty: 2,
      minutes: 20,
      theory: [
        "Skimming: lee títulos, tablas y negritas primero para ubicar la sección.",
        "En datasheets busca: «Absolute Maximum Ratings», «Electrical Characteristics», «Pin Configuration».",
      ],
      videos: [{ title: "Cómo leer un datasheet", channel: "Inglés para Ingenieros", duration: "13:20", query: "como leer un datasheet" }],
      exercises: [
        {
          id: "man-1",
          type: "choice",
          prompt: "«Absolute Maximum Ratings» indica…",
          options: [
            { text: "Los valores recomendados de operación", why: "Esos están en «Recommended Operating Conditions»." },
            { text: "Límites que no debes superar o el componente se daña", correct: true, why: "Son límites de destrucción, no de uso normal." },
          ],
        },
      ],
    },
    {
      id: "ing-comparatives",
      title: "Comparatives in specifications",
      summary: "Comparar equipos en inglés: bigger than, the most efficient, as … as.",
      difficulty: 2,
      minutes: 20,
      theory: [
        "Adjetivos cortos: + er … than (faster than, lighter than). Superlativo: the + est (the fastest).",
        "Adjetivos largos: more … than (more efficient than) y the most … (the most efficient).",
        "Igualdad: as … as (as powerful as). Irregulares: good → better → the best; bad → worse → the worst.",
      ],
      videos: [{ title: "Comparativos y superlativos", channel: "Inglés para Ingenieros", duration: "9:50", query: "comparativos superlativos ingles explicacion" }],
      exercises: [
        {
          id: "cmp-1",
          type: "choice",
          prompt: "Motor A: 2 kW. Motor B: 3 kW. «Motor B is ___ Motor A.»",
          options: [
            { text: "more powerful than", correct: true, why: "«Powerful» es largo: more … than." },
            { text: "powerfuller than", why: "Los adjetivos largos no llevan -er." },
            { text: "the most powerful", why: "El superlativo compara con todo un grupo, no con uno." },
          ],
        },
        {
          id: "cmp-2",
          type: "choice",
          prompt: "Completa: «This cable is ___ (light) than copper.»",
          options: [
            { text: "lighter", correct: true, why: "Adjetivo corto: light + er." },
            { text: "more light", why: "Con adjetivos cortos se usa -er." },
            { text: "lightest", why: "Eso es superlativo y necesitaría «the»." },
          ],
        },
      ],
    },
    ...INGLES_EXTRA_TOPICS,
  ],
};

export const circuitos: Subject = {
  id: "circuitos",
  name: "Circuitos",
  tagline: "Electrones con propósito",
  accent: "#6E7F3E",
  icon: "cpu",
  topics: [
    {
      id: "cir-magnitudes",
      title: "Magnitudes eléctricas",
      summary: "Voltaje, corriente, resistencia y potencia.",
      difficulty: 1,
      minutes: 20,
      theory: [
        "Voltaje (V, volt): «empuje» o diferencia de energía por carga entre dos puntos.",
        "Corriente (I, ampere): cantidad de carga que pasa por segundo.",
        "Resistencia (R, ohm): oposición al paso de corriente. Potencia P = V·I (watt).",
      ],
      videos: [{ title: "Voltaje, corriente y resistencia con la analogía del agua", channel: "Electrónica Fácil", duration: "9:40", query: "voltaje corriente resistencia analogia agua" }],
      exercises: [
        {
          id: "mag-1",
          type: "numeric",
          prompt: "Una lámpara de 12 V consume 2 A. ¿Potencia (W)?",
          answer: 24,
          unit: "W",
          hint: "P = V·I.",
          why: "P = 12 × 2 = 24 W.",
          commonMistakes: [{ value: 6, why: "Dividiste V/I: eso da la resistencia (Ω), no la potencia." }],
        },
      ],
    },
    {
      id: "cir-ohm",
      title: "Ley de Ohm",
      summary: "La relación lineal entre voltaje, corriente y resistencia.",
      difficulty: 2,
      minutes: 25,
      visual: "ohm",
      keyFormula: "V = I · R",
      theory: [
        "En un conductor óhmico, la corriente es proporcional al voltaje aplicado: V = I·R.",
        "Despejes: I = V/R, R = V/I. Usa el triángulo V sobre I·R para recordarlos.",
      ],
      deep: {
        origin: "Georg Ohm midió (1827) que, para un mismo alambre, duplicar el voltaje duplicaba la corriente. La razón V/I era constante: la llamó resistencia.",
        why: "Los electrones chocan con los átomos del material. Más voltaje = más empuje = más carga por segundo. Más resistencia = más choques = menos corriente. Prueba los controles: duplica V y mira cómo se duplica la velocidad de las cargas.",
        useFor: "Elegir la resistencia de un LED, dimensionar cables y fusibles, detectar fallas midiendo voltajes.",
      },
      videos: [{ title: "Ley de Ohm con ejemplos", channel: "Electrónica Fácil", duration: "11:05", query: "ley de ohm ejercicios resueltos" }],
      exercises: [
        {
          id: "ohm-1",
          type: "numeric",
          prompt: "Una resistencia de 220 Ω tiene 11 V. ¿Corriente en mA?",
          answer: 50,
          unit: "mA",
          hint: "I = V/R en amperes; luego ×1000.",
          why: "I = 11/220 = 0.05 A = 50 mA.",
          commonMistakes: [
            { value: 0.05, why: "Ese es el valor en amperes: la pregunta pide miliamperes (×1000)." },
            { value: 2420, why: "Multiplicaste V·R; la corriente es V/R." },
          ],
        },
      ],
    },
    {
      id: "cir-serie-paralelo",
      title: "Serie y paralelo",
      summary: "Cómo se combinan resistencias.",
      difficulty: 3,
      hard: true,
      minutes: 30,
      visual: "serie-paralelo",
      keyFormula: "Serie: R = R₁ + R₂  ·  Paralelo: 1/R = 1/R₁ + 1/R₂",
      theory: [
        "En serie la corriente es la misma y los voltajes se reparten. R_eq = R₁ + R₂ + …",
        "En paralelo el voltaje es el mismo y las corrientes se reparten. 1/R_eq = 1/R₁ + 1/R₂ + …",
        "En paralelo, R_eq siempre es menor que la resistencia más pequeña.",
      ],
      deep: {
        origin: "Serie: la carga atraviesa ambas resistencias, así que los «obstáculos» se suman. Paralelo: abres más caminos; las conductancias (1/R) se suman.",
        why: "Paralelo es como abrir más carriles en una autopista: cada carril extra deja pasar más tráfico, así que la resistencia total baja.",
        useFor: "Instalaciones domésticas (todo en paralelo para tener 220 V en cada enchufe), divisores de voltaje, tiras LED.",
      },
      videos: [{ title: "Serie vs paralelo, de una vez", channel: "Electrónica Fácil", duration: "12:30", query: "resistencias en serie y paralelo explicacion" }],
      exercises: [
        {
          id: "sp-1",
          type: "numeric",
          prompt: "Dos resistencias de 100 Ω en paralelo. ¿R equivalente (Ω)?",
          answer: 50,
          unit: "Ω",
          hint: "Iguales en paralelo: R/n.",
          why: "1/R = 1/100 + 1/100 = 2/100 → R = 50 Ω. Dos caminos iguales: la mitad de resistencia.",
          commonMistakes: [{ value: 200, why: "200 Ω sería en serie. En paralelo la resistencia baja." }],
        },
      ],
    },
    {
      id: "cir-kirchhoff",
      title: "Leyes de Kirchhoff",
      summary: "Nodos y mallas: resolver cualquier circuito.",
      difficulty: 3,
      hard: true,
      minutes: 40,
      keyFormula: "ΣI_entra = ΣI_sale  ·  ΣV_malla = 0",
      theory: [
        "Ley de nodos (LCK): la corriente que entra a un nodo es igual a la que sale.",
        "Ley de mallas (LVK): la suma de voltajes en un recorrido cerrado es cero (las subidas, como una batería de − a +, van con signo +; las caídas en resistencias, con signo −).",
      ],
      deep: {
        origin: "LCK viene de la conservación de la carga (no se crea ni se acumula en un cable). LVK viene de la conservación de la energía.",
        why: "Si das una vuelta completa y vuelves al mismo punto, regresas al mismo potencial, así que lo que subiste en la batería lo bajaste en las resistencias.",
        useFor: "Análisis de cualquier circuito real, simuladores como SPICE, diseño de redes de distribución.",
      },
      videos: [{ title: "Kirchhoff paso a paso", channel: "Electrónica Fácil", duration: "16:10", query: "leyes de kirchhoff ejercicios mallas nodos" }],
      exercises: [
        {
          id: "kir-1",
          type: "numeric",
          prompt: "A un nodo entran 3 A y 2 A; sale una corriente I₁ = 1 A y otra I₂. ¿I₂ (A)?",
          answer: 4,
          unit: "A",
          hint: "Entra = sale.",
          why: "3 + 2 = 1 + I₂ → I₂ = 4 A.",
        },
      ],
    },
    {
      id: "cir-rc",
      title: "Capacitores y circuito RC",
      summary: "Cómo se carga un capacitor y qué es la constante de tiempo τ.",
      difficulty: 3,
      hard: true,
      minutes: 35,
      keyFormula: "C = Q/V  ·  τ = R·C  ·  V(t) = V₀(1 − e^(−t/τ))",
      theory: [
        "Un capacitor guarda carga entre dos placas separadas por un aislante. Su capacidad C = Q/V se mide en faradios (en la práctica µF o nF).",
        "En un circuito RC, el capacitor no se carga de golpe: la resistencia limita la corriente. El voltaje sube rápido al principio y cada vez más lento.",
        "La constante de tiempo τ = R·C dice qué tan rápido: en 1τ llega al 63 % de la tensión de la fuente y en 5τ se considera cargado (99 %).",
      ],
      deep: {
        origin: "La corriente que entra al capacitor es I = (V₀ − V)/R: depende de cuánto le falta por cargarse. Esa «velocidad proporcional a lo que falta» produce una curva exponencial, como un estanque que se llena desde otro más alto: el agua entra cada vez más lento a medida que los niveles se igualan.",
        why: "Al principio el capacitor está vacío y la corriente es máxima; a medida que se llena, su voltaje se opone al de la fuente y la corriente cae. Por eso nunca llega exactamente al 100 %, solo se acerca.",
        useFor: "Temporizadores (el 555), filtros de audio, el flash de una cámara, eliminar rebotes de pulsadores y suavizar fuentes de alimentación.",
        formula: "τ = R·C → 63 % en 1τ, 99 % en 5τ",
      },
      videos: [{ title: "Carga y descarga de un capacitor", channel: "Electrónica Fácil", duration: "13:15", query: "circuito RC carga descarga capacitor constante de tiempo" }],
      exercises: [
        {
          id: "rc-1",
          type: "numeric",
          prompt: "R = 10 kΩ y C = 100 µF. ¿Cuánto vale τ en segundos?",
          answer: 1,
          unit: "s",
          hint: "τ = R·C = 10 000 · 0,0001.",
          why: "τ = 10 000 Ω · 100 × 10⁻⁶ F = 1 s.",
          commonMistakes: [{ value: 1000, why: "No pasaste µF a faradios (100 µF = 0,0001 F)." }],
        },
        {
          id: "rc-2",
          type: "choice",
          prompt: "Con una fuente de 10 V, ¿qué voltaje tiene el capacitor después de 1τ?",
          options: [
            { text: "10 V", why: "Solo se acerca a 10 V después de unos 5τ." },
            { text: "6,3 V", correct: true, why: "En una constante de tiempo llega al 63 %." },
            { text: "5 V", why: "El 50 % se alcanza antes de 1τ (≈ 0,69τ)." },
          ],
        },
      ],
    },
  ],
};
