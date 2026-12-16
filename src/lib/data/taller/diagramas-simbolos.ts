import type { SymKey } from "@/components/taller/diagramas/SymbolLib";

export interface SymbolInfo {
  k: SymKey;
  name: string;
  /** Qué es y qué hace, en una o dos frases. */
  desc: string;
  /** Cómo reconocerlo en el diagrama. */
  hint: string;
  /** Letra de referencia habitual (R1, C2, Q1…). */
  ref: string;
  /** El dibujo cambia entre la norma IEC (Europa, Latinoamérica) y ANSI (EE. UU.). */
  differs?: string;
}

export interface SymbolGroup {
  id: string;
  title: string;
  items: SymbolInfo[];
}

export const SYMBOL_GROUPS: SymbolGroup[] = [
  {
    id: "pasivos",
    title: "Resistencias y sensores",
    items: [
      { k: "resistencia", name: "Resistencia", ref: "R", desc: "Limita la corriente y reparte tensión.", hint: "Rectángulo vacío (IEC) o zigzag (ANSI).", differs: "IEC: rectángulo · ANSI: zigzag" },
      { k: "potenciometro", name: "Potenciómetro", ref: "RV / P", desc: "Resistencia con un cursor: su pata central toma una tensión ajustable.", hint: "Una resistencia con una flecha que la toca: es la tercera pata.", differs: "Cambia el cuerpo (rectángulo o zigzag)" },
      { k: "ldr", name: "LDR (fotorresistencia)", ref: "LDR / R", desc: "Su resistencia baja cuando le llega luz.", hint: "Resistencia con dos flechas que ENTRAN: la luz llega desde afuera.", differs: "Cambia el cuerpo (rectángulo o zigzag)" },
      { k: "termistor", name: "Termistor NTC", ref: "TH / RT", desc: "Su resistencia baja cuando se calienta (NTC).", hint: "Resistencia cruzada por una línea con pie y la marca −t°.", differs: "Cambia el cuerpo (rectángulo o zigzag)" },
    ],
  },
  {
    id: "reactivos",
    title: "Capacitores, bobinas y cristales",
    items: [
      { k: "capacitor", name: "Capacitor cerámico", ref: "C", desc: "Guarda carga por un momento; deja pasar cambios rápidos y bloquea la continua.", hint: "Dos placas paralelas iguales. No tiene polaridad." },
      { k: "capacitor-pol", name: "Capacitor electrolítico", ref: "C", desc: "Capacitor de gran valor con polaridad: el + va hacia la tensión más alta.", hint: "Una placa marcada con +; la otra curva (ANSI) o rellena (IEC).", differs: "IEC: placa rellena · ANSI: placa curva" },
      { k: "capacitor-var", name: "Capacitor variable", ref: "CV", desc: "Su capacidad se ajusta girando un eje (sintonía de radios).", hint: "Capacitor atravesado por una flecha diagonal." },
      { k: "bobina", name: "Bobina (inductor)", ref: "L", desc: "Alambre enrollado: se opone a los cambios bruscos de corriente.", hint: "Una fila de arcos, como un resorte visto de lado." },
      { k: "transformador", name: "Transformador", ref: "T / TR", desc: "Dos bobinas sobre un núcleo: sube o baja la tensión alterna.", hint: "Dos bobinas enfrentadas con dos rayas en medio (el núcleo)." },
      { k: "cristal", name: "Cristal de cuarzo", ref: "X / Y", desc: "Vibra a una frecuencia muy exacta: es el «reloj» de los microcontroladores.", hint: "Un rectángulo entre dos placas." },
    ],
  },
  {
    id: "semis",
    title: "Diodos y transistores",
    items: [
      { k: "diodo", name: "Diodo", ref: "D", desc: "Deja pasar la corriente en un solo sentido: del ánodo al cátodo.", hint: "Triángulo que apunta a una barra. La barra es el cátodo (la franja del componente real)." },
      { k: "zener", name: "Diodo Zener", ref: "DZ / D", desc: "Conectado al revés, mantiene una tensión fija (5,1 V, 12 V…).", hint: "Como un diodo, pero la barra tiene los extremos doblados." },
      { k: "led", name: "LED", ref: "LED / D", desc: "Diodo que emite luz. Siempre necesita una resistencia en serie.", hint: "Diodo con dos flechas que SALEN: la luz va hacia afuera." },
      { k: "fotodiodo", name: "Fotodiodo", ref: "D", desc: "Diodo que deja pasar más corriente cuando recibe luz.", hint: "Diodo con flechas que ENTRAN (al revés que el LED)." },
      { k: "npn", name: "Transistor NPN", ref: "Q / T", desc: "Una pequeña corriente en la base (B) controla una grande entre colector (C) y emisor (E).", hint: "La flecha está en el emisor y SALE: «No Pincha Nunca»." },
      { k: "pnp", name: "Transistor PNP", ref: "Q / T", desc: "Como el NPN, pero se activa llevando la base a una tensión menor que el emisor.", hint: "La flecha del emisor ENTRA: «Pincha»." },
      { k: "nmos", name: "MOSFET canal N", ref: "Q / M", desc: "Transistor controlado por tensión en la compuerta (G); casi no consume corriente de control.", hint: "Compuerta separada del canal (G no toca), canal punteado y flecha hacia adentro." },
    ],
  },
  {
    id: "maniobra",
    title: "Interruptores y protección",
    items: [
      { k: "spst", name: "Interruptor (SPST)", ref: "S / SW", desc: "Un polo, una posición: abre o cierra un camino.", hint: "Una «compuerta» que puede quedar abierta." },
      { k: "spdt", name: "Conmutador (SPDT)", ref: "S / SW", desc: "Un polo, dos posiciones: elige entre dos caminos.", hint: "Una entrada y dos salidas; la palanca toca una de ellas." },
      { k: "pulsador", name: "Pulsador", ref: "S / PB", desc: "Conecta solo mientras lo mantienes presionado.", hint: "Una barra que baja empujada por un botón en forma de T." },
      { k: "rele", name: "Relé", ref: "K / RL", desc: "Un electroimán (bobina) que mueve un contacto: con poca corriente controlas un circuito separado.", hint: "Una bobina rectangular unida por línea punteada al contacto que mueve." },
      { k: "fusible", name: "Fusible", ref: "F", desc: "Se funde y abre el circuito si pasa demasiada corriente.", hint: "Rectángulo atravesado por la línea (IEC) o una S (ANSI).", differs: "IEC: rectángulo cruzado · ANSI: línea en S" },
    ],
  },
  {
    id: "salidas",
    title: "Salidas, sonido y luz",
    items: [
      { k: "motor", name: "Motor", ref: "M", desc: "Convierte corriente en giro.", hint: "Círculo con una M." },
      { k: "zumbador", name: "Zumbador (buzzer)", ref: "BZ", desc: "Emite un pitido al recibir tensión.", hint: "Una media luna con dos patas." },
      { k: "altavoz", name: "Altavoz", ref: "LS / SP", desc: "Convierte una señal eléctrica variable en sonido.", hint: "Un rectángulo pequeño con un cono abierto." },
      { k: "microfono", name: "Micrófono", ref: "MIC", desc: "Convierte sonido en una señal eléctrica pequeña.", hint: "Círculo con una raya vertical en un lado." },
      { k: "lampara", name: "Lámpara", ref: "L / LP", desc: "Bombillo de filamento: da luz al calentarse.", hint: "Círculo con una X adentro." },
    ],
  },
  {
    id: "fuentes",
    title: "Fuentes, tierra y medición",
    items: [
      { k: "bateria", name: "Batería / pila", ref: "B / V / BT", desc: "Fuente de tensión continua.", hint: "Raya larga (+) y raya corta y gruesa (−)." },
      { k: "fuente-dc", name: "Fuente de continua", ref: "V", desc: "Fuente de laboratorio de tensión constante.", hint: "Círculo con + y −." },
      { k: "fuente-ac", name: "Fuente de alterna", ref: "V / AC", desc: "Tensión que cambia de sentido (como el enchufe de la casa).", hint: "Círculo con una onda senoidal." },
      { k: "tierra", name: "Tierra / 0 V", ref: "GND", desc: "El punto de referencia de 0 V. Todas las tierras del dibujo están unidas aunque no se dibuje el cable.", hint: "Tres rayas que se achican hacia abajo." },
      { k: "chasis", name: "Masa (chasis)", ref: "—", desc: "Conexión a la carcasa metálica del aparato.", hint: "Una raya con rayitas inclinadas, como un rastrillo." },
      { k: "amperimetro", name: "Amperímetro", ref: "A", desc: "Mide corriente. Se conecta EN SERIE (cortando el cable).", hint: "Círculo con A." },
      { k: "voltimetro", name: "Voltímetro", ref: "V", desc: "Mide tensión. Se conecta EN PARALELO (entre dos puntos).", hint: "Círculo con V." },
    ],
  },
  {
    id: "integrados",
    title: "Integrados y lógica",
    items: [
      { k: "ic555", name: "Temporizador 555", ref: "U / IC", desc: "Genera pulsos y retardos. Sus 8 patas se identifican por número.", hint: "Rectángulo con el número del integrado y las patas numeradas." },
      { k: "opamp", name: "Amplificador operacional", ref: "U / IC", desc: "Compara o amplifica la diferencia entre sus entradas + y −.", hint: "Triángulo con entradas − y + y una salida en la punta." },
      { k: "regulador", name: "Regulador 7805", ref: "U / VR", desc: "Entrega 5 V fijos aunque la entrada varíe (7–25 V).", hint: "Bloque de tres patas: IN, GND y OUT." },
      { k: "and", name: "Compuerta AND", ref: "U", desc: "La salida es 1 solo si TODAS las entradas son 1.", hint: "Forma de D (ANSI) o rectángulo con & (IEC).", differs: "IEC: rectángulo con & · ANSI: forma de D" },
      { k: "or", name: "Compuerta OR", ref: "U", desc: "La salida es 1 si AL MENOS una entrada es 1.", hint: "Forma de escudo curvo (ANSI) o rectángulo con ≥1 (IEC).", differs: "IEC: ≥1 · ANSI: escudo curvo" },
      { k: "not", name: "Compuerta NOT", ref: "U", desc: "Invierte: 1 → 0 y 0 → 1.", hint: "Triángulo con un circulito (la negación).", differs: "IEC: rectángulo con 1 · ANSI: triángulo" },
      { k: "nand", name: "Compuerta NAND", ref: "U", desc: "AND invertida: es 0 solo si todas las entradas son 1.", hint: "Una AND con circulito en la salida.", differs: "IEC: & con circulito · ANSI: D con circulito" },
      { k: "nor", name: "Compuerta NOR", ref: "U", desc: "OR invertida: es 1 solo si todas las entradas son 0.", hint: "Una OR con circulito en la salida.", differs: "IEC: ≥1 con circulito · ANSI: escudo con circulito" },
      { k: "xor", name: "Compuerta XOR", ref: "U", desc: "Es 1 si las entradas son DISTINTAS.", hint: "Una OR con una curva extra detrás (ANSI) o =1 (IEC).", differs: "IEC: =1 · ANSI: doble curva" },
    ],
  },
];

export const ALL_SYMBOLS: SymbolInfo[] = SYMBOL_GROUPS.flatMap((g) => g.items);

/** Letras de referencia más comunes. */
export const REF_LETTERS: [string, string][] = [
  ["R", "Resistencia"],
  ["C", "Capacitor"],
  ["L", "Bobina"],
  ["D", "Diodo / LED"],
  ["Q", "Transistor"],
  ["U / IC", "Integrado"],
  ["K", "Relé"],
  ["S / SW", "Interruptor"],
  ["F", "Fusible"],
  ["M", "Motor"],
  ["BZ", "Zumbador"],
  ["J", "Conector"],
];

/** Cómo se escriben los valores en los planos. */
export const VALUE_LABELS: [string, string][] = [
  ["4k7", "4,7 kΩ (la letra hace de coma)"],
  ["2R2", "2,2 Ω (R = coma en ohmios)"],
  ["1M", "1 MΩ = 1 000 000 Ω"],
  ["100n", "100 nF = 0,1 µF"],
  ["10µ / 10u", "10 µF"],
  ["22p", "22 pF"],
  ["16V", "Tensión máxima del capacitor"],
];
