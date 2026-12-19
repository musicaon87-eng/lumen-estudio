import type { SymKey } from "@/components/taller/diagramas/SymbolLib";

export type Pt = [number, number];

export interface IcBox {
  w: number;
  h: number;
  title: string;
  pins: { x: number; y: number; t: string; tx: number; ty: number; anchor?: "start" | "middle" | "end" }[];
}

export interface DPart {
  id: string;
  k: SymKey | "ic";
  x: number;
  y: number;
  rot?: number;
  scale?: number;
  ref: string;
  value?: string;
  name: string;
  /** Qué es. */
  what: string;
  /** Qué hace en ESTE circuito. */
  does: string;
  /** Cálculo o dato numérico. */
  calc?: string;
  /** Posición de la etiqueta (si no, se calcula). */
  lx?: number;
  ly?: number;
  anchor?: "start" | "middle" | "end";
  /** Caminos de corriente a los que pertenece. */
  paths?: string[];
  ic?: IcBox;
}

export interface DWire {
  pts: Pt[];
  paths?: string[];
}

export interface DPathInfo {
  id: string;
  label: string;
}

export interface DStep {
  text: string;
  hl: string[];
  /** Puntos a señalar con un anillo (cruces, nodos). */
  mark?: Pt[];
}

export interface DQuiz {
  q: string;
  options: string[];
  answer: number;
  why: string;
}

export interface DMode {
  id: string;
  label: string;
  /** Partes encendidas / interruptores cerrados. */
  on: string[];
  paths: string[];
  text: string;
  danger?: boolean;
}

export interface DLogic {
  inputs: { id: string; label: string }[];
  /** Devuelve qué caminos están en 1 y si la salida está activa. */
  evaluate: (v: Record<string, boolean>) => { paths: string[]; out: boolean };
  outPart: string;
  table: { cols: string[]; rows: (0 | 1)[][] };
}

export interface DCircuit {
  id: string;
  title: string;
  tag: string;
  summary: string;
  w: number;
  h: number;
  parts: DPart[];
  wires: DWire[];
  dots: Pt[];
  crossings?: Pt[];
  paths: DPathInfo[];
  steps: DStep[];
  quiz: DQuiz[];
  modes?: DMode[];
  logic?: DLogic;
  /** LED que parpadea solo (astable). */
  blink?: string;
  extra?: "rc";
}

const R = (o: Omit<DPart, "k" | "name" | "what"> & Partial<Pick<DPart, "name" | "what">>): DPart => ({
  k: "resistencia",
  name: "Resistencia",
  what: "Limita la corriente; la caída de tensión en ella es V = I·R.",
  ...o,
});

const BAT = (o: Omit<DPart, "k" | "name" | "what" | "ref"> & { ref?: string }): DPart => ({
  k: "bateria",
  name: "Batería",
  ref: "V1",
  what: "Fuente de continua: la raya larga es el polo +.",
  lx: 22,
  anchor: "end",
  ...o,
});

export const CIRCUITS: DCircuit[] = [
  {
    id: "divisor",
    title: "Divisor de tensión",
    tag: "Básico",
    summary: "Dos resistencias en serie reparten la tensión. En el punto medio sacas una tensión menor: Vout = V·R2/(R1+R2).",
    w: 340,
    h: 245,
    parts: [
      BAT({ id: "V1", x: 40, y: 120, rot: 90, value: "9 V", does: "Empuja la corriente por R1 y R2.", calc: "Total: 9 V repartidos entre R1 y R2.", paths: ["loop"] }),
      R({ id: "R1", ref: "R1", x: 220, y: 90, rot: 90, value: "10 kΩ", does: "Se queda con una parte de la tensión (la de arriba).", calc: "I = 9 V / 20 kΩ = 0,45 mA · V(R1) = 4,5 V", paths: ["loop"] }),
      R({ id: "R2", ref: "R2", x: 220, y: 170, rot: 90, value: "10 kΩ", does: "Su tensión es la que sale por Vout.", calc: "V(R2) = 0,45 mA × 10 kΩ = 4,5 V", paths: ["loop"] }),
      { id: "GND", k: "tierra", ref: "GND", name: "Tierra", x: 130, y: 231, lx: 146, ly: 232, anchor: "start", what: "Referencia de 0 V.", does: "Todas las tensiones (como Vout) se miden respecto a este punto.", paths: ["loop"] },
      { id: "OUT", k: "terminal", ref: "Vout", value: "4,5 V", name: "Terminal de salida", x: 300, y: 130, lx: 300, ly: 114, anchor: "middle", what: "Un punto donde conectas otra cosa (un sensor, un microcontrolador…).", does: "Entrega la tensión del nodo entre R1 y R2.", calc: "Vout = 9 × 10k/(10k+10k) = 4,5 V", paths: ["out"] },
    ],
    wires: [
      { pts: [[40, 90], [40, 60], [220, 60]], paths: ["loop"] },
      { pts: [[220, 120], [220, 140]], paths: ["loop"] },
      { pts: [[220, 200], [220, 215], [40, 215], [40, 150]], paths: ["loop"] },
      { pts: [[220, 130], [296, 130]], paths: ["out"] },
    ],
    dots: [[220, 130]],
    paths: [
      { id: "loop", label: "Corriente: + → R1 → R2 → −" },
      { id: "out", label: "Salida: toma la tensión del punto medio" },
    ],
    steps: [
      { text: "Empieza por la fuente: V1 da 9 V. La raya larga del símbolo es el +.", hl: ["V1"] },
      { text: "Sigue el cable desde el +: pasa por R1 y luego por R2, una detrás de otra. Eso es estar EN SERIE: la misma corriente pasa por las dos.", hl: ["R1", "R2"] },
      { text: "Entre R1 y R2 hay un punto negro: es un NODO, una conexión real. De ahí sale el cable hacia Vout.", hl: ["OUT"], mark: [[220, 130]] },
      { text: "R2 vuelve al − y a tierra: el circuito se cierra. Vout se mide entre el nodo y tierra.", hl: ["GND", "R2"] },
    ],
    quiz: [
      { q: "Si R1 = R2 y V1 = 9 V, ¿cuánto vale Vout?", options: ["9 V", "4,5 V", "0 V", "18 V"], answer: 1, why: "Con resistencias iguales la tensión se reparte a la mitad." },
      { q: "¿Qué indica el punto negro en el nodo de salida?", options: ["Una conexión eléctrica", "Un componente", "Que ahí hay tierra"], answer: 0, why: "Un punto sobre una unión de cables = están conectados." },
      { q: "Si R2 sube a 20 kΩ (R1 sigue en 10 kΩ), Vout…", options: ["sube a 6 V", "baja a 3 V", "no cambia"], answer: 0, why: "Vout = 9 × 20/(10+20) = 6 V: la resistencia más grande se queda con más tensión." },
    ],
  },
  {
    id: "rectificador",
    title: "Puente rectificador con filtro",
    tag: "Fuentes",
    summary: "Convierte alterna en continua: los 4 diodos dejan pasar cada semiciclo siempre en el mismo sentido por la carga, y el capacitor rellena los huecos.",
    w: 380,
    h: 255,
    parts: [
      { id: "V1", k: "fuente-ac", ref: "V1", value: "12 V~", name: "Fuente alterna", x: 40, y: 130, rot: 90, lx: 22, anchor: "end", what: "Tensión que cambia de polaridad 60 veces por segundo (50 en algunos países).", does: "Alimenta el puente; a veces arriba es +, a veces abajo.", calc: "12 V eficaces → pico ≈ 12 × 1,41 ≈ 17 V", paths: ["pos", "neg"] },
      { id: "D1", k: "diodo", ref: "D1", name: "Diodo 1N4007", x: 200, y: 100, rot: 45, scale: 1.414, lx: 214, ly: 92, anchor: "start", what: "Deja pasar corriente solo del ánodo (triángulo) al cátodo (barra).", does: "Conduce en el semiciclo en que arriba es +.", paths: ["pos"] },
      { id: "D2", k: "diodo", ref: "D2", name: "Diodo 1N4007", x: 200, y: 160, rot: -45, scale: 1.414, lx: 214, ly: 178, anchor: "start", what: "Deja pasar corriente solo del ánodo al cátodo.", does: "Conduce en el semiciclo en que abajo es +.", paths: ["neg"] },
      { id: "D3", k: "diodo", ref: "D3", name: "Diodo 1N4007", x: 140, y: 100, rot: -45, scale: 1.414, lx: 126, ly: 92, anchor: "end", what: "Deja pasar corriente solo del ánodo al cátodo.", does: "Devuelve la corriente a la fuente cuando abajo es +.", paths: ["neg"] },
      { id: "D4", k: "diodo", ref: "D4", name: "Diodo 1N4007", x: 140, y: 160, rot: 45, scale: 1.414, lx: 126, ly: 178, anchor: "end", what: "Deja pasar corriente solo del ánodo al cátodo.", does: "Devuelve la corriente a la fuente cuando arriba es +.", paths: ["pos"] },
      { id: "C1", k: "capacitor-pol", ref: "C1", value: "1000 µF", name: "Capacitor electrolítico", x: 280, y: 150, rot: 90, lx: 262, ly: 150, anchor: "end", what: "Guarda carga. Tiene polaridad: el + arriba.", does: "Se carga en cada pico y suelta carga entre picos: la salida queda casi plana.", calc: "Sin C1: pulsos de 0 a ≈ 15,6 V (17 V menos 0,7 V de cada uno de los 2 diodos que conducen). Con C1: ≈ 15 V casi planos, con un pequeño rizado.", paths: ["filtro"] },
      R({ id: "RL", ref: "RL", value: "Carga", x: 330, y: 150, rot: 90, name: "Carga", what: "Lo que alimentas (un circuito, un LED con resistencia…).", does: "Recibe corriente siempre en el mismo sentido: de arriba hacia abajo.", paths: ["pos", "neg"] }),
      { id: "GND", k: "tierra", ref: "GND", name: "Tierra", x: 200, y: 246, lx: 214, ly: 248, anchor: "start", what: "Referencia de 0 V.", does: "Es el − de la salida continua.", paths: ["pos", "neg"] },
    ],
    wires: [
      { pts: [[40, 100], [40, 50], [170, 50], [170, 70]], paths: ["pos", "neg"] },
      { pts: [[40, 160], [40, 210], [170, 210], [170, 190]], paths: ["pos", "neg"] },
      { pts: [[230, 130], [250, 130], [250, 105], [330, 105], [330, 120]], paths: ["pos", "neg"] },
      { pts: [[280, 105], [280, 120]], paths: ["filtro"] },
      { pts: [[110, 130], [90, 130], [90, 230], [330, 230], [330, 180]], paths: ["pos", "neg"] },
      { pts: [[280, 230], [280, 180]], paths: ["filtro"] },
    ],
    dots: [[280, 105], [280, 230]],
    crossings: [[90, 210]],
    paths: [
      { id: "pos", label: "Semiciclo con arriba +: V1 → D1 → carga → D4 → V1" },
      { id: "neg", label: "Semiciclo con abajo +: V1 → D2 → carga → D3 → V1" },
      { id: "filtro", label: "Filtro: C1 en paralelo con la carga" },
    ],
    modes: [
      { id: "pos", label: "Semiciclo +", on: ["D1", "D4"], paths: ["pos"], text: "Arriba es +: conducen D1 y D4. La corriente baja por la carga." },
      { id: "neg", label: "Semiciclo −", on: ["D2", "D3"], paths: ["neg"], text: "Abajo es +: conducen D2 y D3. ¡La corriente baja por la carga en el MISMO sentido!" },
    ],
    steps: [
      { text: "V1 es alterna (el círculo con la onda): su polaridad cambia todo el tiempo.", hl: ["V1"] },
      { text: "Los 4 diodos forman un rombo: es el PUENTE RECTIFICADOR. Todas las barras (cátodos) de D1 y D2 apuntan al nodo de la derecha: ahí siempre sale el +.", hl: ["D1", "D2", "D3", "D4"] },
      { text: "Mira el cruce a la izquierda: el cable del − pasa por encima del cable de abajo SIN punto. Eso significa que NO están conectados.", hl: [], mark: [[90, 210]] },
      { text: "C1 está en paralelo con la carga (ambos entre + y −). Sus dos uniones tienen punto: sí están conectados.", hl: ["C1", "RL"], mark: [[280, 105], [280, 230]] },
    ],
    quiz: [
      { q: "En cada semiciclo, ¿cuántos diodos conducen a la vez?", options: ["1", "2", "4"], answer: 1, why: "Uno lleva la corriente a la carga y otro la devuelve: siempre dos." },
      { q: "El cruce sin punto de la izquierda significa…", options: ["que los cables están unidos", "que NO están unidos", "que hay un componente oculto"], answer: 1, why: "Sin punto, los cables solo se cruzan en el dibujo." },
      { q: "¿Para qué sirve C1?", options: ["Para suavizar la tensión", "Para subir la frecuencia", "Para invertir la polaridad"], answer: 0, why: "Se carga en los picos y alimenta la carga en los valles." },
    ],
  },
  {
    id: "regulador",
    title: "Fuente regulada con 7805",
    tag: "Fuentes",
    summary: "El 7805 recibe entre 7 y 25 V y entrega 5 V fijos. Los capacitores a la entrada y a la salida evitan que oscile.",
    w: 380,
    h: 250,
    parts: [
      BAT({ id: "V1", x: 40, y: 130, rot: 90, value: "9 V", does: "Da la tensión de entrada (debe ser al menos ~7 V).", paths: ["main"] }),
      { id: "C1", k: "capacitor", ref: "C1", value: "330 nF", name: "Capacitor de entrada", x: 110, y: 150, rot: 90, what: "Capacitor cerámico, sin polaridad.", does: "Filtra ruidos que llegan por la entrada.", paths: ["c"] },
      {
        id: "U1",
        k: "ic",
        ref: "U1",
        value: "7805",
        name: "Regulador 7805",
        x: 190,
        y: 100,
        lx: 190,
        ly: 72,
        anchor: "middle",
        what: "Integrado de 3 patas: 1 IN, 2 GND, 3 OUT.",
        does: "Baja los 9 V a 5 V exactos, aunque la entrada o la carga cambien.",
        calc: "Calor: (9 − 5) V × 0,2 A = 0,8 W → con más corriente necesita disipador.",
        paths: ["main", "gnd"],
        ic: {
          w: 60,
          h: 40,
          title: "",
          pins: [
            { x: 160, y: 100, t: "IN 1", tx: 163, ty: 103, anchor: "start" },
            { x: 220, y: 100, t: "3 OUT", tx: 217, ty: 103, anchor: "end" },
            { x: 190, y: 120, t: "2 GND", tx: 190, ty: 116, anchor: "middle" },
          ],
        },
      },
      { id: "C2", k: "capacitor", ref: "C2", value: "100 nF", name: "Capacitor de salida", x: 270, y: 150, rot: 90, what: "Capacitor cerámico.", does: "Estabiliza la salida ante cambios rápidos de la carga.", paths: ["c"] },
      R({ id: "RL", ref: "RL", value: "5 V", x: 340, y: 150, rot: 90, name: "Carga", what: "El circuito que necesita 5 V (por ejemplo un Arduino).", does: "Recibe 5 V estables.", calc: "Si toma 200 mA: P = 5 V × 0,2 A = 1 W", paths: ["main"] }),
      { id: "GND", k: "tierra", ref: "GND", name: "Tierra", x: 190, y: 226, lx: 204, ly: 230, anchor: "start", what: "Referencia de 0 V.", does: "Une el − de la batería, la pata 2 del 7805 y la carga.", paths: ["gnd"] },
    ],
    wires: [
      { pts: [[40, 100], [40, 80], [140, 80], [140, 100], [160, 100]], paths: ["main"] },
      { pts: [[110, 120], [110, 80]], paths: ["c"] },
      { pts: [[220, 100], [240, 100], [240, 80], [340, 80], [340, 120]], paths: ["main"] },
      { pts: [[270, 120], [270, 80]], paths: ["c"] },
      { pts: [[40, 160], [40, 210], [340, 210], [340, 180]], paths: ["main", "gnd"] },
      { pts: [[110, 180], [110, 210]], paths: ["c"] },
      { pts: [[270, 180], [270, 210]], paths: ["c"] },
      { pts: [[190, 120], [190, 210]], paths: ["gnd"] },
    ],
    dots: [[110, 80], [270, 80], [110, 210], [270, 210], [190, 210]],
    paths: [
      { id: "main", label: "9 V entran por IN; 5 V salen por OUT hacia la carga" },
      { id: "c", label: "Capacitores de desacople (cerca de las patas)" },
      { id: "gnd", label: "Pata GND: la referencia común" },
    ],
    steps: [
      { text: "Los integrados se dibujan como bloques: lee el nombre (7805) y los nombres o números de las patas.", hl: ["U1"] },
      { text: "Sigue la entrada: + de la batería → pata 1 (IN). C1 está entre la entrada y tierra.", hl: ["V1", "C1"] },
      { text: "La salida (pata 3, OUT) va a la carga. C2 cuida esa salida.", hl: ["RL", "C2"] },
      { text: "La pata 2 (GND) baja a tierra. El riel de abajo con varios puntos es un solo nodo: 0 V.", hl: ["GND"], mark: [[190, 210]] },
    ],
    quiz: [
      { q: "¿Qué tensión recibe la carga?", options: ["9 V", "5 V", "4 V"], answer: 1, why: "El 78«05» entrega 5 V: los dos últimos dígitos son la tensión." },
      { q: "La pata 2 del 7805 se conecta a…", options: ["tierra (GND)", "la entrada", "la salida"], answer: 0, why: "En el 78xx: 1 IN, 2 GND, 3 OUT." },
      { q: "Con 12 V de entrada y 0,5 A de carga, ¿cuánto calor disipa?", options: ["3,5 W", "0,5 W", "6 W"], answer: 0, why: "(12 − 5) × 0,5 = 3,5 W: necesita disipador." },
    ],
  },
  {
    id: "rele",
    title: "Transistor como interruptor con relé",
    tag: "Control",
    summary: "Una señal pequeña (5 V, pocos mA) enciende el transistor, que energiza la bobina del relé; el contacto del relé maneja un circuito separado de 220 V.",
    w: 430,
    h: 255,
    parts: [
      BAT({ id: "V1", x: 40, y: 140, rot: 90, value: "12 V", does: "Alimenta la bobina del relé.", paths: ["coil"] }),
      { id: "IN", k: "terminal", ref: "Señal", value: "0 / 5 V", name: "Entrada de control", x: 80, y: 170, lx: 80, ly: 156, anchor: "middle", what: "Por ejemplo, la salida de un Arduino.", does: "Con 5 V enciende el transistor; con 0 V lo apaga.", paths: ["ctrl"] },
      R({ id: "RB", ref: "RB", value: "1 kΩ", x: 140, y: 170, does: "Limita la corriente de base para no dañar el transistor ni la salida del Arduino.", calc: "Ib = (5 − 0,7) V / 1 kΩ ≈ 4,3 mA", paths: ["ctrl"] }),
      { id: "Q1", k: "npn", ref: "Q1", value: "2N2222", name: "Transistor NPN", x: 216, y: 170, lx: 196, ly: 206, anchor: "end", what: "Interruptor electrónico: B controla el paso entre C y E.", does: "Cuando hay corriente en la base, deja pasar la corriente de la bobina a tierra.", calc: "Ic ≈ 12 V / 400 Ω (bobina) = 30 mA", paths: ["ctrl", "coil"] },
      { id: "K1", k: "bobina-rele", ref: "K1", value: "bobina 12 V", name: "Bobina del relé", x: 230, y: 95, rot: 90, lx: 210, ly: 92, anchor: "end", what: "Electroimán del relé.", does: "Al energizarse, atrae el contacto K1 que está en el otro circuito.", paths: ["coil"] },
      { id: "D1", k: "diodo", ref: "D1", value: "1N4007", name: "Diodo de rueda libre", x: 290, y: 95, rot: -90, lx: 304, ly: 92, anchor: "start", what: "Diodo conectado al revés en paralelo con la bobina.", does: "Al apagar, la bobina genera un pico de tensión; D1 lo descarga y protege al transistor.", paths: ["fly"] },
      { id: "K1b", k: "contacto-no", ref: "K1", value: "contacto", name: "Contacto del relé", x: 370, y: 110, rot: 90, lx: 384, ly: 106, anchor: "start", what: "Contacto normalmente abierto (NO) del mismo relé K1.", does: "Se cierra cuando la bobina K1 tiene corriente: misma referencia, mismo relé.", paths: ["load"] },
      { id: "LAMP", k: "lampara", ref: "L1", value: "220 V~", name: "Lámpara", x: 370, y: 180, rot: 90, lx: 386, ly: 176, anchor: "start", what: "Carga de alta tensión.", does: "Se enciende cuando el contacto K1 se cierra.", paths: ["load"] },
      { id: "LN", k: "terminal", ref: "F", name: "Fase", x: 370, y: 52, lx: 384, ly: 56, anchor: "start", what: "Conexión a la red eléctrica.", does: "Trae los 220 V.", paths: ["load"] },
      { id: "NN", k: "terminal", ref: "N", name: "Neutro", x: 370, y: 238, lx: 384, ly: 242, anchor: "start", what: "Regreso de la red.", does: "Cierra el circuito de la lámpara.", paths: ["load"] },
    ],
    wires: [
      { pts: [[40, 110], [40, 40], [290, 40], [290, 65]], paths: ["coil"] },
      { pts: [[230, 40], [230, 65]], paths: ["coil"] },
      { pts: [[230, 125], [230, 140]], paths: ["coil"] },
      { pts: [[290, 125], [290, 132], [230, 132]], paths: ["fly"] },
      { pts: [[84, 170], [110, 170]], paths: ["ctrl"] },
      { pts: [[170, 170], [186, 170]], paths: ["ctrl"] },
      { pts: [[230, 200], [230, 230], [40, 230], [40, 170]], paths: ["coil", "ctrl"] },
      { pts: [[370, 56], [370, 80]], paths: ["load"] },
      { pts: [[370, 140], [370, 150]], paths: ["load"] },
      { pts: [[370, 210], [370, 234]], paths: ["load"] },
    ],
    dots: [[230, 40], [230, 132]],
    paths: [
      { id: "ctrl", label: "Control: señal → RB → base → emisor → tierra" },
      { id: "coil", label: "Bobina: +12 V → K1 → colector → emisor → tierra" },
      { id: "load", label: "Potencia (circuito aparte): F → contacto K1 → lámpara → N" },
      { id: "fly", label: "Rueda libre: D1 descarga la bobina al apagar" },
    ],
    modes: [
      { id: "off", label: "Señal 0 V", on: [], paths: [], text: "Sin corriente de base, Q1 está abierto: la bobina no tiene corriente y la lámpara está apagada." },
      { id: "on", label: "Señal 5 V", on: ["K1b", "LAMP"], paths: ["ctrl", "coil", "load"], text: "Q1 conduce, la bobina K1 se energiza y cierra el contacto K1: ¡la lámpara enciende!" },
    ],
    steps: [
      { text: "Hay DOS circuitos separados. Izquierda: control a 12 V. Derecha: lámpara a 220 V. No hay ningún cable entre ellos.", hl: ["V1", "LAMP"] },
      { text: "Las REFERENCIAS los unen: la bobina y el contacto se llaman los dos «K1». Es el mismo relé: la bobina mueve ese contacto.", hl: ["K1", "K1b"] },
      { text: "La señal entra por RB a la base de Q1. La flecha del emisor sale: es NPN, se activa con tensión positiva en la base.", hl: ["IN", "RB", "Q1"] },
      { text: "D1 está al revés (cátodo hacia +12 V): en funcionamiento normal no conduce; solo actúa al apagar.", hl: ["D1"] },
    ],
    quiz: [
      { q: "¿Cómo sabes que la bobina y el contacto son del mismo relé?", options: ["Porque tienen la misma referencia K1", "Porque están unidos por un cable", "Porque son del mismo color"], answer: 0, why: "En los planos, las partes de un mismo componente comparten referencia." },
      { q: "¿Para qué está D1?", options: ["Para proteger a Q1 del pico al apagar la bobina", "Para encender la lámpara", "Para rectificar la red"], answer: 0, why: "Una bobina que se apaga genera un pico inverso; el diodo lo absorbe." },
      { q: "Si la señal es 0 V, la lámpara…", options: ["está apagada", "está encendida", "parpadea"], answer: 0, why: "Sin corriente de base no hay corriente en la bobina y el contacto queda abierto." },
    ],
  },
  {
    id: "astable",
    title: "Astable con 555 (LED que parpadea)",
    tag: "Integrados",
    summary: "El 555 carga y descarga C1 a través de R1 y R2 una y otra vez: su salida (pata 3) cambia de 0 a 9 V y el LED parpadea.",
    w: 400,
    h: 270,
    blink: "D1",
    parts: [
      BAT({ id: "V1", x: 40, y: 140, rot: 90, value: "9 V", does: "Alimenta el 555 (pata 8) y el LED.", paths: ["power"] }),
      R({ id: "R1", ref: "R1", value: "10 kΩ", x: 130, y: 60, rot: 90, lx: 116, ly: 58, anchor: "end", does: "Por ella se carga C1 (junto con R2).", paths: ["charge"] }),
      R({ id: "R2", ref: "R2", value: "47 kΩ", x: 130, y: 125, rot: 90, lx: 116, ly: 123, anchor: "end", does: "C1 se carga por R1 + R2 y se descarga solo por R2.", paths: ["charge"] }),
      { id: "C1", k: "capacitor-pol", ref: "C1", value: "10 µF", name: "Capacitor de tiempo", x: 130, y: 200, rot: 90, lx: 116, ly: 198, anchor: "end", what: "Capacitor electrolítico.", does: "Su carga y descarga marcan el ritmo del parpadeo.", calc: "Más µF = parpadeo más lento.", paths: ["charge"] },
      {
        id: "U1",
        k: "ic",
        ref: "U1",
        value: "NE555",
        name: "Temporizador 555",
        x: 220,
        y: 130,
        lx: 270,
        ly: 74,
        anchor: "start",
        what: "Integrado de 8 patas que compara la tensión de C1 con 1/3 y 2/3 de VCC.",
        does: "Cuando C1 llega a 6 V lo descarga (pata 7); cuando baja a 3 V lo deja cargar. La salida (pata 3) sigue ese vaivén.",
        calc: "f = 1,44 / ((R1 + 2·R2)·C1) = 1,44 / (104 kΩ · 10 µF) ≈ 1,4 Hz",
        paths: ["power", "out"],
        ic: {
          w: 70,
          h: 100,
          title: "555",
          pins: [
            { x: 185, y: 90, t: "7 DIS", tx: 189, ty: 93, anchor: "start" },
            { x: 185, y: 120, t: "6 THR", tx: 189, ty: 123, anchor: "start" },
            { x: 185, y: 150, t: "2 TRIG", tx: 189, ty: 153, anchor: "start" },
            { x: 205, y: 80, t: "8", tx: 209, ty: 75, anchor: "start" },
            { x: 235, y: 80, t: "4", tx: 239, ty: 75, anchor: "start" },
            { x: 255, y: 110, t: "OUT 3", tx: 251, ty: 113, anchor: "end" },
            { x: 220, y: 180, t: "1", tx: 220, ty: 175, anchor: "middle" },
            { x: 240, y: 180, t: "5", tx: 240, ty: 175, anchor: "middle" },
          ],
        },
      },
      { id: "C2", k: "capacitor", ref: "C2", value: "10 nF", name: "Capacitor de control", x: 240, y: 215, rot: 90, what: "Capacitor cerámico.", does: "Estabiliza la pata 5 (CTRL) para que el ritmo no tiemble.", paths: ["power"] },
      R({ id: "R3", ref: "R3", value: "330 Ω", x: 320, y: 110, does: "Limita la corriente del LED.", calc: "I ≈ (9 − 2) V / 330 Ω ≈ 21 mA", paths: ["out"] }),
      { id: "D1", k: "led", ref: "D1", value: "LED rojo", name: "LED", x: 350, y: 170, rot: 90, lx: 334, ly: 168, anchor: "end", what: "Diodo que emite luz.", does: "Se enciende cuando la pata 3 está en alto.", paths: ["out"] },
    ],
    wires: [
      { pts: [[40, 110], [40, 30], [235, 30], [235, 80]], paths: ["power"] },
      { pts: [[205, 30], [205, 80]], paths: ["power"] },
      { pts: [[130, 90], [185, 90]], paths: ["charge"] },
      { pts: [[130, 90], [130, 95]], paths: ["charge"] },
      { pts: [[130, 155], [130, 170]], paths: ["charge"] },
      { pts: [[130, 160], [160, 160], [160, 120], [185, 120]], paths: ["sense"] },
      { pts: [[160, 150], [185, 150]], paths: ["sense"] },
      { pts: [[130, 230], [130, 250]], paths: ["charge"] },
      { pts: [[40, 170], [40, 250], [350, 250]], paths: ["power", "charge", "out"] },
      { pts: [[220, 180], [220, 250]], paths: ["power"] },
      { pts: [[240, 180], [240, 185]], paths: ["power"] },
      { pts: [[240, 245], [240, 250]], paths: ["power"] },
      { pts: [[255, 110], [290, 110]], paths: ["out"] },
      { pts: [[350, 110], [350, 140]], paths: ["out"] },
      { pts: [[350, 200], [350, 250]], paths: ["out"] },
    ],
    dots: [[130, 30], [205, 30], [130, 90], [130, 160], [160, 150], [130, 250], [220, 250], [240, 250]],
    paths: [
      { id: "power", label: "Alimentación: patas 8 y 4 a +9 V, pata 1 a tierra" },
      { id: "charge", label: "Carga de C1: +9 V → R1 → R2 → C1" },
      { id: "sense", label: "Las patas 6 y 2 «miran» la tensión de C1" },
      { id: "out", label: "Salida: pata 3 → R3 → LED → tierra" },
    ],
    steps: [
      { text: "En un integrado, cada pata se identifica por NÚMERO, no por su posición física: el dibujo las ordena para que el plano quede claro.", hl: ["U1"] },
      { text: "Patas 8 (VCC) y 4 (RESET) van arriba, al +9 V. La pata 1 (GND) va a tierra.", hl: ["U1", "V1"] },
      { text: "R1, R2 y C1 están en serie entre +9 V y tierra: es la red de tiempo. El nodo entre R1 y R2 va a la pata 7 (descarga).", hl: ["R1", "R2", "C1"], mark: [[130, 90]] },
      { text: "Las patas 6 y 2 están unidas (punto en el nodo) y miran la tensión de C1.", hl: ["C1"], mark: [[160, 150], [130, 160]] },
      { text: "La pata 3 es la salida: alimenta el LED a través de R3. ¡Mira cómo parpadea!", hl: ["R3", "D1"] },
    ],
    quiz: [
      { q: "¿Qué pasa con el parpadeo si C1 pasa de 10 µF a 100 µF?", options: ["Se vuelve 10 veces más lento", "Se vuelve más rápido", "No cambia"], answer: 0, why: "f es inversamente proporcional a C: 10 veces más C = 10 veces menos frecuencia." },
      { q: "¿Cuál es la pata de salida del 555?", options: ["La 3", "La 8", "La 1"], answer: 0, why: "3 = OUT. 8 = VCC, 1 = GND." },
      { q: "Las patas 2 y 6 están…", options: ["unidas entre sí (hay punto)", "separadas", "conectadas a +9 V"], answer: 0, why: "El punto en el nodo indica conexión: ambas miran la tensión del capacitor." },
    ],
  },
  {
    id: "comparador",
    title: "Comparador con LM358",
    tag: "Integrados",
    summary: "El amplificador operacional compara dos tensiones: si la entrada + es mayor que la −, la salida sube y enciende el LED.",
    w: 400,
    h: 270,
    parts: [
      BAT({ id: "V1", x: 30, y: 140, rot: 90, value: "9 V", lx: 14, does: "Alimenta los dos divisores (y al LM358, cuyas patas de alimentación no se dibujan).", paths: ["ref", "pot"] }),
      { id: "P1", k: "potenciometro", ref: "P1", value: "10 kΩ", name: "Potenciómetro", x: 90, y: 140, rot: -90, lx: 76, ly: 128, anchor: "end", what: "Resistencia con cursor (la flecha).", does: "Su cursor da una tensión ajustable de 0 a 9 V hacia la entrada +.", paths: ["pot"] },
      R({ id: "R1", ref: "R1", value: "10 kΩ", x: 170, y: 75, rot: 90, does: "Con R2 forma un divisor que fija 4,5 V de referencia.", paths: ["ref"] }),
      R({ id: "R2", ref: "R2", value: "10 kΩ", x: 170, y: 165, rot: 90, ly: 150, does: "Parte baja del divisor de referencia.", calc: "Vref = 9 × 10/(10+10) = 4,5 V", paths: ["ref"] }),
      { id: "U1", k: "opamp", ref: "U1", value: "LM358", name: "Amplificador operacional", x: 260, y: 150, lx: 252, ly: 104, anchor: "middle", what: "Triángulo con entradas − (inversora) y + (no inversora).", does: "Si V+ > V−, la salida va a alto (~7,5 V); si no, va a 0 V.", paths: ["out"] },
      R({ id: "R3", ref: "R3", value: "1 kΩ", x: 340, y: 150, does: "Limita la corriente del LED.", paths: ["out"] }),
      { id: "D1", k: "led", ref: "D1", value: "LED", name: "LED indicador", x: 370, y: 200, rot: 90, lx: 356, ly: 198, anchor: "end", what: "Diodo emisor de luz.", does: "Se enciende cuando el cursor de P1 supera los 4,5 V.", paths: ["out"] },
    ],
    wires: [
      { pts: [[30, 110], [30, 30], [170, 30], [170, 45]], paths: ["ref", "pot"] },
      { pts: [[90, 110], [90, 30]], paths: ["pot"] },
      { pts: [[170, 105], [170, 135]], paths: ["ref"] },
      { pts: [[170, 120], [200, 120], [200, 138], [230, 138]], paths: ["ref"] },
      { pts: [[120, 140], [140, 140], [140, 215], [218, 215], [218, 162], [230, 162]], paths: ["pot"] },
      { pts: [[170, 195], [170, 250]], paths: ["ref"] },
      { pts: [[90, 170], [90, 250]], paths: ["pot"] },
      { pts: [[30, 170], [30, 250], [370, 250]], paths: ["ref", "pot", "out"] },
      { pts: [[290, 150], [310, 150]], paths: ["out"] },
      { pts: [[370, 150], [370, 170]], paths: ["out"] },
      { pts: [[370, 230], [370, 250]], paths: ["out"] },
    ],
    dots: [[90, 30], [170, 120], [90, 250], [170, 250]],
    crossings: [[170, 215]],
    paths: [
      { id: "ref", label: "Referencia: R1 y R2 fijan 4,5 V en la entrada −" },
      { id: "pot", label: "Señal: el cursor de P1 llega a la entrada +" },
      { id: "out", label: "Salida: U1 → R3 → LED → tierra" },
    ],
    modes: [
      { id: "low", label: "Cursor abajo (2 V)", on: [], paths: ["pot", "ref"], text: "V+ = 2 V < V− = 4,5 V: la salida está en 0 V y el LED apagado." },
      { id: "high", label: "Cursor arriba (7 V)", on: ["D1"], paths: ["pot", "ref", "out"], text: "V+ = 7 V > V− = 4,5 V: la salida sube y el LED se enciende." },
    ],
    steps: [
      { text: "El triángulo es el amplificador operacional. Lee sus entradas: − arriba, + abajo. La punta es la salida.", hl: ["U1"] },
      { text: "R1 y R2 (en serie, con un nodo con punto) dan 4,5 V a la entrada −: es la REFERENCIA.", hl: ["R1", "R2"], mark: [[170, 120]] },
      { text: "El cursor de P1 (la flecha) va a la entrada +. Su cable cruza el de R2 SIN punto: no se tocan.", hl: ["P1"], mark: [[170, 215]] },
      { text: "Las patas de alimentación del LM358 casi nunca se dibujan en el triángulo: se dan por conectadas a +9 V y tierra.", hl: ["U1"] },
    ],
    quiz: [
      { q: "Si V+ = 3 V y V− = 4,5 V, la salida está…", options: ["en bajo (0 V)", "en alto", "en 4,5 V"], answer: 0, why: "El comparador da alto solo si V+ > V−." },
      { q: "¿Qué tensión de referencia fijan R1 y R2?", options: ["4,5 V", "9 V", "2 V"], answer: 0, why: "Divisor con resistencias iguales: la mitad de 9 V." },
      { q: "¿Qué parte del símbolo de P1 es el cursor?", options: ["La flecha", "El rectángulo", "Los extremos"], answer: 0, why: "La flecha que toca el cuerpo es la pata móvil (central)." },
    ],
  },
  {
    id: "alarma",
    title: "Alarma con compuertas lógicas",
    tag: "Lógica",
    summary: "La alarma suena si (la puerta O la ventana están abiertas) Y la alarma está armada: zumbador = (A OR B) AND C.",
    w: 380,
    h: 240,
    parts: [
      { id: "A", k: "terminal", ref: "A", value: "puerta", name: "Sensor de puerta", x: 50, y: 60, lx: 46, ly: 46, anchor: "start", what: "Entrada lógica: 1 = puerta abierta.", does: "Va a una entrada de la OR.", paths: ["a"] },
      { id: "B", k: "terminal", ref: "B", value: "ventana", name: "Sensor de ventana", x: 50, y: 130, lx: 46, ly: 116, anchor: "start", what: "Entrada lógica: 1 = ventana abierta.", does: "Va a la otra entrada de la OR.", paths: ["b"] },
      { id: "C", k: "terminal", ref: "C", value: "armada", name: "Interruptor de armado", x: 50, y: 190, lx: 46, ly: 176, anchor: "start", what: "Entrada lógica: 1 = alarma activada.", does: "Habilita la salida a través de la AND.", paths: ["c"] },
      { id: "U1", k: "or", ref: "U1", value: "OR · 74HC32", name: "Compuerta OR", x: 200, y: 90, lx: 200, ly: 56, anchor: "middle", what: "Salida 1 si al menos una entrada es 1.", does: "Detecta «puerta O ventana abierta».", paths: ["or"] },
      { id: "U2", k: "and", ref: "U2", value: "AND · 74HC08", name: "Compuerta AND", x: 290, y: 120, lx: 290, ly: 80, anchor: "middle", what: "Salida 1 solo si todas las entradas son 1.", does: "Solo deja sonar si además la alarma está armada.", paths: ["out"] },
      { id: "BZ", k: "zumbador", ref: "BZ1", value: "zumbador", name: "Zumbador", x: 340, y: 165, rot: 90, lx: 322, ly: 166, anchor: "end", what: "Emite un pitido con tensión.", does: "Suena cuando la salida de U2 es 1.", paths: ["out"] },
      { id: "GND", k: "tierra", ref: "GND", name: "Tierra", x: 340, y: 226, lx: 354, ly: 226, anchor: "start", what: "0 V.", does: "Regreso del zumbador.", paths: ["out"] },
    ],
    wires: [
      { pts: [[54, 60], [140, 60], [140, 83], [170, 83]], paths: ["a"] },
      { pts: [[54, 130], [155, 130], [155, 97], [170, 97]], paths: ["b"] },
      { pts: [[230, 90], [245, 90], [245, 113], [260, 113]], paths: ["or"] },
      { pts: [[54, 190], [250, 190], [250, 127], [260, 127]], paths: ["c"] },
      { pts: [[320, 120], [340, 120], [340, 135]], paths: ["out"] },
      { pts: [[340, 195], [340, 210]], paths: ["out"] },
    ],
    dots: [],
    paths: [
      { id: "a", label: "A en 1" },
      { id: "b", label: "B en 1" },
      { id: "or", label: "Salida de la OR en 1" },
      { id: "c", label: "C en 1" },
      { id: "out", label: "Salida en 1: suena" },
    ],
    logic: {
      inputs: [
        { id: "A", label: "Puerta (A)" },
        { id: "B", label: "Ventana (B)" },
        { id: "C", label: "Armada (C)" },
      ],
      evaluate: (v) => {
        const or = v.A || v.B;
        const out = or && v.C;
        return { paths: [v.A && "a", v.B && "b", or && "or", v.C && "c", out && "out"].filter(Boolean) as string[], out };
      },
      outPart: "BZ",
      table: {
        cols: ["A", "B", "C", "A+B", "Sale"],
        rows: [
          [0, 0, 0, 0, 0],
          [1, 0, 0, 1, 0],
          [0, 0, 1, 0, 0],
          [1, 0, 1, 1, 1],
          [0, 1, 1, 1, 1],
          [1, 1, 1, 1, 1],
        ],
      },
    },
    steps: [
      { text: "En lógica, los cables llevan 1 (≈5 V) o 0 (0 V). Lee de IZQUIERDA a DERECHA: entradas → compuertas → salida.", hl: ["A", "B", "C"] },
      { text: "U1 tiene forma de escudo curvo: es una OR. Su salida es 1 si A o B es 1.", hl: ["U1"] },
      { text: "U2 tiene forma de D: es una AND. Necesita la OR en 1 Y C en 1.", hl: ["U2"] },
      { text: "La alimentación de las compuertas (pata 14 a +5 V y 7 a tierra en los 74HC) se omite en el dibujo lógico.", hl: ["U1", "U2"] },
    ],
    quiz: [
      { q: "Puerta abierta (A=1), ventana cerrada (B=0), alarma desarmada (C=0). ¿Suena?", options: ["No", "Sí"], answer: 0, why: "La OR da 1, pero la AND necesita C = 1." },
      { q: "¿Qué forma tiene la compuerta AND en norma ANSI?", options: ["Una D", "Un escudo curvo", "Un triángulo"], answer: 0, why: "AND = D; OR = escudo; NOT = triángulo con circulito." },
      { q: "¿Cuál es la expresión de la salida?", options: ["(A + B) · C", "A · B · C", "A + B + C"], answer: 0, why: "+ es OR y · es AND." },
    ],
  },
  {
    id: "ldr",
    title: "Sensor de luz con LDR",
    tag: "Sensores",
    summary: "Cuando oscurece, la LDR sube su resistencia, la tensión del divisor sube y el transistor enciende el LED: una luz nocturna automática.",
    w: 300,
    h: 260,
    parts: [
      BAT({ id: "V1", x: 30, y: 140, rot: 90, value: "9 V", lx: 14, does: "Alimenta el divisor y el LED.", paths: ["div", "led"] }),
      R({ id: "R1", ref: "R1", value: "10 kΩ", x: 120, y: 75, rot: 90, lx: 106, ly: 73, anchor: "end", does: "Parte de arriba del divisor de tensión.", paths: ["div"] }),
      { id: "LDR1", k: "ldr", ref: "LDR1", value: "0,5–100 kΩ", name: "Fotorresistencia", x: 120, y: 165, rot: 90, lx: 106, ly: 163, anchor: "end", what: "Resistencia que baja con la luz (flechas que entran).", does: "Con luz ≈ 500 Ω (tensión baja en el nodo); a oscuras ≈ 100 kΩ (tensión alta).", calc: "Luz: 9×0,5/10,5 ≈ 0,4 V · Oscuro: 9×100/110 ≈ 8,2 V", paths: ["div"] },
      R({ id: "RB", ref: "RB", value: "4,7 kΩ", x: 165, y: 150, rot: 90, does: "Lleva la tensión del divisor a la base limitando la corriente.", paths: ["base"] }),
      { id: "Q1", k: "npn", ref: "Q1", value: "BC547", name: "Transistor NPN", x: 230, y: 180, lx: 270, ly: 214, anchor: "middle", what: "Interruptor electrónico.", does: "Conduce cuando la base pasa de ~0,7 V: a oscuras.", paths: ["base", "led"] },
      R({ id: "R2", ref: "R2", value: "330 Ω", x: 244, y: 55, rot: 90, does: "Limita la corriente del LED.", paths: ["led"] }),
      { id: "D1", k: "led", ref: "D1", value: "LED", name: "LED", x: 244, y: 115, rot: 90, what: "Diodo emisor de luz.", does: "Se enciende cuando Q1 conduce.", paths: ["led"] },
    ],
    wires: [
      { pts: [[30, 110], [30, 25], [244, 25]], paths: ["div", "led"] },
      { pts: [[120, 25], [120, 45]], paths: ["div"] },
      { pts: [[120, 105], [120, 135]], paths: ["div"] },
      { pts: [[120, 120], [165, 120]], paths: ["base"] },
      { pts: [[165, 180], [200, 180]], paths: ["base"] },
      { pts: [[244, 145], [244, 150]], paths: ["led"] },
      { pts: [[120, 195], [120, 240]], paths: ["div"] },
      { pts: [[244, 210], [244, 240]], paths: ["led", "base"] },
      { pts: [[30, 170], [30, 240], [244, 240]], paths: ["div", "led", "base"] },
    ],
    dots: [[120, 25], [120, 120], [120, 240]],
    paths: [
      { id: "div", label: "Divisor: +9 V → R1 → LDR → tierra" },
      { id: "base", label: "Base: nodo del divisor → RB → base → emisor" },
      { id: "led", label: "LED: +9 V → R2 → LED → colector → emisor → tierra" },
    ],
    modes: [
      { id: "luz", label: "De día", on: [], paths: ["div"], text: "La LDR baja a ~500 Ω: el nodo queda en ~0,4 V, Q1 no conduce y el LED está apagado." },
      { id: "noche", label: "De noche", on: ["D1"], paths: ["div", "base", "led"], text: "La LDR sube a ~100 kΩ: el nodo sube a ~8 V, Q1 conduce y el LED se enciende." },
    ],
    steps: [
      { text: "R1 y LDR1 están en serie: forman un DIVISOR de tensión. Su punto medio (con punto) es la «señal».", hl: ["R1", "LDR1"], mark: [[120, 120]] },
      { text: "Las flechas de LDR1 apuntan HACIA ella: recibe luz. (En un LED salen.)", hl: ["LDR1"] },
      { text: "La señal pasa por RB a la base de Q1.", hl: ["RB", "Q1"] },
      { text: "El LED y R2 están entre +9 V y el colector: Q1 hace de interruptor del lado de tierra.", hl: ["R2", "D1", "Q1"] },
    ],
    quiz: [
      { q: "Al oscurecer, la resistencia de la LDR…", options: ["sube", "baja", "no cambia"], answer: 0, why: "Menos luz = más resistencia." },
      { q: "Si cambias LDR1 y R1 de lugar, el LED se encendería…", options: ["de día", "de noche", "nunca"], answer: 0, why: "El divisor se invierte: la tensión alta aparecería con luz." },
      { q: "¿Cómo distingues una LDR de un LED en el plano?", options: ["Las flechas de la LDR entran; las del LED salen", "La LDR es un triángulo", "No se distinguen"], answer: 0, why: "Entrar = recibe luz; salir = emite luz." },
    ],
  },
  {
    id: "puente-h",
    title: "Puente H para un motor",
    tag: "Control",
    summary: "Cuatro interruptores alrededor del motor: cerrando dos en diagonal la corriente lo cruza en un sentido o en el otro, y el motor cambia de giro.",
    w: 340,
    h: 270,
    parts: [
      BAT({ id: "V1", x: 30, y: 140, rot: 90, value: "9 V", lx: 14, does: "Alimenta el puente.", paths: ["fwd", "rev", "short"] }),
      { id: "S1", k: "spst", ref: "S1", name: "Interruptor S1", x: 130, y: 75, rot: 90, lx: 116, ly: 72, anchor: "end", what: "Interruptor (en la práctica, un transistor).", does: "Une el lado izquierdo del motor con +.", paths: ["fwd", "short"] },
      { id: "S3", k: "spst", ref: "S3", name: "Interruptor S3", x: 130, y: 195, rot: 90, lx: 116, ly: 192, anchor: "end", what: "Interruptor (transistor).", does: "Une el lado izquierdo del motor con −.", paths: ["rev", "short"] },
      { id: "S2", k: "spst", ref: "S2", name: "Interruptor S2", x: 290, y: 75, rot: 90, lx: 304, ly: 72, anchor: "start", what: "Interruptor (transistor).", does: "Une el lado derecho del motor con +.", paths: ["rev"] },
      { id: "S4", k: "spst", ref: "S4", name: "Interruptor S4", x: 290, y: 195, rot: 90, lx: 304, ly: 192, anchor: "start", what: "Interruptor (transistor).", does: "Une el lado derecho del motor con −.", paths: ["fwd"] },
      { id: "M1", k: "motor", ref: "M1", value: "motor DC", name: "Motor de continua", x: 210, y: 135, lx: 210, ly: 96, anchor: "middle", what: "Gira según el sentido de la corriente.", does: "Su sentido de giro depende de qué pareja de interruptores está cerrada.", paths: ["fwd", "rev"] },
    ],
    wires: [
      { pts: [[30, 110], [30, 30], [130, 30]], paths: ["fwd", "rev", "short"] },
      { pts: [[130, 30], [290, 30], [290, 45]], paths: ["rev"] },
      { pts: [[130, 30], [130, 45]], paths: ["fwd", "short"] },
      { pts: [[130, 105], [130, 135]], paths: ["fwd", "short"] },
      { pts: [[130, 135], [130, 165]], paths: ["rev", "short"] },
      { pts: [[130, 135], [180, 135]], paths: ["fwd", "rev"] },
      { pts: [[240, 135], [290, 135]], paths: ["fwd", "rev"] },
      { pts: [[290, 105], [290, 135]], paths: ["rev"] },
      { pts: [[290, 135], [290, 165]], paths: ["fwd"] },
      { pts: [[130, 225], [130, 250]], paths: ["rev", "short"] },
      { pts: [[290, 225], [290, 250], [130, 250]], paths: ["fwd"] },
      { pts: [[30, 170], [30, 250], [130, 250]], paths: ["fwd", "rev", "short"] },
    ],
    dots: [[130, 30], [130, 250], [130, 135], [290, 135]],
    paths: [
      { id: "fwd", label: "Adelante: + → S1 → motor (izq. → der.) → S4 → −" },
      { id: "rev", label: "Atrás: + → S2 → motor (der. → izq.) → S3 → −" },
      { id: "short", label: "¡Cortocircuito!: + → S1 → S3 → − sin pasar por el motor" },
    ],
    modes: [
      { id: "stop", label: "Detenido", on: [], paths: [], text: "Todos abiertos: no circula corriente, el motor está quieto." },
      { id: "fwd", label: "Adelante", on: ["S1", "S4"], paths: ["fwd"], text: "S1 y S4 cerrados (diagonal): la corriente cruza el motor de izquierda a derecha. Gira en un sentido ⟳." },
      { id: "rev", label: "Atrás", on: ["S2", "S3"], paths: ["rev"], text: "S2 y S3 cerrados (la otra diagonal): la corriente cruza al revés. Gira al otro lado ⟲." },
      { id: "short", label: "S1 + S3", on: ["S1", "S3"], paths: ["short"], danger: true, text: "¡Peligro! S1 y S3 están del mismo lado: unen + con − directamente. Es un cortocircuito que quema los transistores." },
    ],
    steps: [
      { text: "La forma del dibujo parece una H: dos columnas de interruptores y el motor en la barra del medio.", hl: ["S1", "S2", "S3", "S4", "M1"] },
      { text: "S1 y S2 conectan con + (arriba); S3 y S4 con − (abajo).", hl: ["S1", "S2"] },
      { text: "Los nodos a cada lado del motor (con punto) son donde se decide el sentido.", hl: ["M1"], mark: [[130, 135], [290, 135]] },
      { text: "Regla: cierra SIEMPRE en diagonal. Nunca dos del mismo lado.", hl: ["S1", "S4"] },
    ],
    quiz: [
      { q: "¿Qué pareja hace girar el motor «hacia atrás»?", options: ["S2 y S3", "S1 y S3", "S1 y S2"], answer: 0, why: "La otra diagonal invierte la corriente por el motor." },
      { q: "¿Qué pasa si cierras S2 y S4?", options: ["Cortocircuito", "El motor gira", "Nada"], answer: 0, why: "Están en la misma columna: unen + con − sin carga." },
      { q: "En un puente H real, los interruptores son…", options: ["transistores", "resistencias", "capacitores"], answer: 0, why: "Transistores o MOSFET controlados por un microcontrolador (p. ej. el L298N)." },
    ],
  },
  {
    id: "rc",
    title: "Circuito RC de temporización",
    tag: "Tiempo",
    summary: "Al pulsar S1, C1 se carga a través de R1. No llega de golpe: en un tiempo τ = R·C alcanza el 63 % y en 5τ está casi lleno.",
    w: 380,
    h: 270,
    extra: "rc",
    parts: [
      BAT({ id: "V1", x: 30, y: 140, rot: 90, value: "9 V", lx: 14, does: "Fuente que carga al capacitor.", paths: ["charge"] }),
      { id: "S1", k: "pulsador", ref: "S1", name: "Pulsador", x: 100, y: 30, lx: 100, ly: 52, anchor: "middle", what: "Conecta mientras está presionado.", does: "Inicia la carga de C1.", paths: ["charge"] },
      R({ id: "R1", ref: "R1", value: "10 kΩ", x: 190, y: 30, does: "Frena la corriente de carga: cuanto más grande, más lenta la carga.", calc: "I inicial = 9 V / 10 kΩ = 0,9 mA", paths: ["charge"] }),
      { id: "C1", k: "capacitor-pol", ref: "C1", value: "100 µF", name: "Capacitor", x: 260, y: 140, rot: 90, lx: 246, ly: 138, anchor: "end", what: "Almacena carga.", does: "Su tensión sube poco a poco: Vc = 9·(1 − e^(−t/τ)).", calc: "τ = R1·C1 = 10 kΩ × 100 µF = 1 s", paths: ["charge"] },
      { id: "VM", k: "voltimetro", ref: "VM1", value: "Vc", name: "Voltímetro", x: 330, y: 140, rot: 90, what: "Mide tensión; va en paralelo.", does: "Muestra cómo sube la tensión de C1.", paths: ["meas"] },
    ],
    wires: [
      { pts: [[30, 110], [30, 30], [70, 30]], paths: ["charge"] },
      { pts: [[130, 30], [160, 30]], paths: ["charge"] },
      { pts: [[220, 30], [260, 30], [260, 110]], paths: ["charge"] },
      { pts: [[260, 70], [330, 70], [330, 110]], paths: ["meas"] },
      { pts: [[260, 170], [260, 250]], paths: ["charge"] },
      { pts: [[330, 170], [330, 250]], paths: ["meas"] },
      { pts: [[30, 170], [30, 250], [330, 250]], paths: ["charge", "meas"] },
    ],
    dots: [[260, 70], [260, 250]],
    paths: [
      { id: "charge", label: "Carga: + → S1 → R1 → C1 → −" },
      { id: "meas", label: "Medición: el voltímetro en paralelo con C1" },
    ],
    steps: [
      { text: "S1, R1 y C1 están en serie con la batería: cuando pulsas, la corriente pasa por R1 hacia C1.", hl: ["S1", "R1", "C1"] },
      { text: "El voltímetro VM1 está EN PARALELO con C1 (sus dos patas en los mismos nodos): así se mide tensión.", hl: ["VM"], mark: [[260, 70], [260, 250]] },
      { text: "La constante de tiempo τ = R·C sale de dos etiquetas del plano: 10 kΩ y 100 µF → 1 segundo.", hl: ["R1", "C1"] },
    ],
    quiz: [
      { q: "¿Cuánto vale τ con R = 10 kΩ y C = 100 µF?", options: ["1 s", "10 s", "0,1 s"], answer: 0, why: "10 000 × 0,0001 = 1 s." },
      { q: "Después de τ, ¿a qué tensión llega C1 (de 9 V)?", options: ["≈ 5,7 V (63 %)", "9 V", "4,5 V"], answer: 0, why: "En un τ llega al 63 %: 0,63 × 9 ≈ 5,7 V." },
      { q: "Para que cargue el doble de lento, puedes…", options: ["duplicar R1", "quitar R1", "usar 4,5 V"], answer: 0, why: "τ = R·C: el doble de R da el doble de tiempo." },
    ],
  },
  {
    id: "mixto",
    title: "Circuito mixto serie-paralelo",
    tag: "Básico",
    summary: "R1 y R4 están en serie; R2 y R3 en paralelo entre sí. Se reduce por partes: primero el paralelo, luego todo en serie.",
    w: 360,
    h: 270,
    parts: [
      BAT({ id: "V1", x: 30, y: 140, rot: 90, value: "12 V", lx: 14, does: "Da la tensión total.", calc: "Req = 100 + (200 ∥ 300 = 120) + 50 = 270 Ω · I = 12/270 ≈ 44,4 mA", paths: ["total"] }),
      R({ id: "R1", ref: "R1", value: "100 Ω", x: 110, y: 30, does: "En serie: la corriente total pasa por ella.", calc: "I = 44,4 mA · V = 4,44 V", paths: ["total"] }),
      R({ id: "R2", ref: "R2", value: "200 Ω", x: 210, y: 30, does: "En paralelo con R3: tiene la misma tensión que R3.", calc: "V = 5,33 V · I = 26,7 mA", paths: ["total"] }),
      R({ id: "R3", ref: "R3", value: "300 Ω", x: 210, y: 90, does: "Rama paralela: como es mayor, pasa menos corriente.", calc: "V = 5,33 V · I = 17,8 mA", paths: ["r3"] }),
      R({ id: "R4", ref: "R4", value: "50 Ω", x: 320, y: 140, rot: 90, does: "En serie: vuelve a pasar la corriente total.", calc: "I = 44,4 mA · V = 2,22 V", paths: ["total"] }),
    ],
    wires: [
      { pts: [[30, 110], [30, 30], [80, 30]], paths: ["total"] },
      { pts: [[140, 30], [180, 30]], paths: ["total"] },
      { pts: [[160, 30], [160, 90], [180, 90]], paths: ["r3"] },
      { pts: [[240, 30], [320, 30], [320, 110]], paths: ["total"] },
      { pts: [[240, 90], [260, 90], [260, 30]], paths: ["r3"] },
      { pts: [[320, 170], [320, 250], [30, 250], [30, 170]], paths: ["total"] },
    ],
    dots: [[160, 30], [260, 30]],
    paths: [
      { id: "total", label: "Camino principal: V1 → R1 → R2 → R4 (44,4 mA por R1 y R4; 26,7 mA por R2)" },
      { id: "r3", label: "Rama de R3 (17,8 mA)" },
    ],
    steps: [
      { text: "Busca los NODOS (puntos): R2 y R3 empiezan en el mismo nodo y terminan en el mismo nodo → están EN PARALELO.", hl: ["R2", "R3"], mark: [[160, 30], [260, 30]] },
      { text: "R1 y R4 tienen un extremo que no se reparte con nadie → están EN SERIE con el resto.", hl: ["R1", "R4"] },
      { text: "Reduce: 200 ∥ 300 = (200·300)/(200+300) = 120 Ω. Luego suma la serie: 100 + 120 + 50 = 270 Ω.", hl: ["R1", "R2", "R3", "R4"] },
      { text: "Toca cada resistencia para ver su tensión y corriente. Comprueba: 4,44 + 5,33 + 2,22 = 12 V.", hl: ["V1"] },
    ],
    quiz: [
      { q: "¿Cuánto vale 200 Ω ∥ 300 Ω?", options: ["120 Ω", "500 Ω", "250 Ω"], answer: 0, why: "(200 × 300)/(200 + 300) = 120 Ω." },
      { q: "¿Por cuál resistencia pasa MÁS corriente: R2 o R3?", options: ["R2", "R3", "igual"], answer: 0, why: "En paralelo tienen la misma tensión; la de menor resistencia lleva más corriente." },
      { q: "¿Qué tienen en común R2 y R3?", options: ["La misma tensión", "La misma corriente", "Nada"], answer: 0, why: "Elementos en paralelo comparten los dos nodos: misma tensión." },
    ],
  },
];
