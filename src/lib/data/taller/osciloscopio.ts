/** Contenido de la sección «Osciloscopio» del taller de circuitos. */

export type OscTypeId = "crt" | "dso" | "dpo" | "mso" | "mano" | "usb" | "muestreo";

export interface OscType {
  id: OscTypeId;
  name: string;
  short: string;
  how: string;
  pros: string[];
  cons: string[];
  use: string;
  /** Ancho de banda y precio típicos, en palabras. */
  range: string;
}

export const OSC_TYPES: OscType[] = [
  {
    id: "crt",
    name: "Analógico (de rayos catódicos)",
    short: "Analógico · CRT",
    how: "Un cañón dispara un haz de electrones contra una pantalla de fósforo. Dos pares de placas lo desvían: las verticales con la señal y las horizontales con una rampa de tiempo. Donde golpea el haz, el fósforo brilla y dibuja la onda en tiempo real.",
    pros: ["Muestra la señal al instante, sin retraso de procesamiento.", "Imagen muy natural: lo que brilla más es lo que ocurre más seguido."],
    cons: ["No guarda la señal: si es un evento único, desaparece.", "No mide solo: hay que contar divisiones a mano.", "Pesado y grande."],
    use: "Talleres antiguos de radio y TV, enseñanza de los principios básicos.",
    range: "Normalmente de 10 a 100 MHz. Hoy se consiguen usados y baratos.",
  },
  {
    id: "dso",
    name: "Digital de almacenamiento (DSO)",
    short: "Digital · DSO",
    how: "Convierte la señal en números con un conversor analógico-digital (ADC), la guarda en memoria y la dibuja en una pantalla LCD. Como la tiene guardada, puede congelarla, medirla sola y hacer cálculos.",
    pros: ["Congela eventos únicos (disparo SINGLE).", "Mide automáticamente Vpp, frecuencia, periodo…", "Guarda capturas y exporta datos."],
    cons: ["Entre una captura y la siguiente hay un «tiempo muerto»: puede perder fallas raras.", "Si muestrea poco, puede mostrar una onda falsa (aliasing)."],
    use: "El más común en universidades, laboratorios y talleres de electrónica.",
    range: "De 50 MHz a varios GHz. Los de estudiante (50–200 MHz) son de precio moderado.",
  },
  {
    id: "dpo",
    name: "De fósforo digital (DPO)",
    short: "Fósforo digital · DPO",
    how: "Es un digital que captura muchísimas formas de onda por segundo y las acumula como lo hacía el fósforo: lo que se repite más se ve más intenso o de otro color. Así aparecen fallas que ocurren muy de vez en cuando.",
    pros: ["Muestra cuán seguido pasa cada cosa (gradación de intensidad).", "Detecta fallas intermitentes que un DSO normal se perdería."],
    cons: ["Más caro.", "Su interfaz tiene más opciones que aprender."],
    use: "Depuración de circuitos digitales rápidos, telecomunicaciones, diseño profesional.",
    range: "De cientos de MHz a varios GHz. Gama media-alta de precio.",
  },
  {
    id: "mso",
    name: "De señal mixta (MSO)",
    short: "Señal mixta · MSO",
    how: "Junta un osciloscopio digital (2 o 4 canales analógicos) con un analizador lógico de 8 a 16 canales digitales. Puedes ver a la vez la forma real de una señal y los unos y ceros de un bus, y hasta decodificar protocolos como I2C, SPI o UART.",
    pros: ["Ve lo analógico y lo digital en la misma pantalla y con el mismo tiempo.", "Decodifica protocolos de comunicación."],
    cons: ["Más caro que un DSO equivalente.", "Las puntas digitales solo dicen 0 o 1, no la forma de la señal."],
    use: "Proyectos con microcontroladores (Arduino, ESP32), sistemas embebidos.",
    range: "De 70 MHz a algunos GHz. Precio medio.",
  },
  {
    id: "mano",
    name: "Portátil o de mano",
    short: "Portátil",
    how: "Un osciloscopio digital pequeño, con batería y carcasa resistente. Muchos traen también multímetro. Sus canales suelen estar aislados, lo que permite medir con seguridad en instalaciones industriales.",
    pros: ["Va donde está la máquina: campo, fábrica, auto.", "Canales aislados (más seguro en redes eléctricas).", "Batería."],
    cons: ["Pantalla pequeña.", "Menos ancho de banda y menos funciones que uno de mesa."],
    use: "Mantenimiento industrial, electricistas, mecánica automotriz.",
    range: "De 20 a 500 MHz. Los económicos son baratos; los industriales aislados son caros.",
  },
  {
    id: "usb",
    name: "USB o basado en PC",
    short: "USB / PC",
    how: "Es solo la parte de adquisición (entradas, amplificadores y ADC) en una cajita. Se conecta al computador por USB y un programa hace de pantalla y controles.",
    pros: ["Barato y liviano.", "Usa la pantalla grande del computador y guarda todo fácil."],
    cons: ["Depende del computador y del programa.", "Menos ancho de banda; ruido si el computador es ruidoso."],
    use: "Estudiantes, aficionados, proyectos portátiles con laptop.",
    range: "De 10 a 200 MHz. Desde muy económico.",
  },
  {
    id: "muestreo",
    name: "De muestreo (sampling)",
    short: "De muestreo",
    how: "Para señales repetitivas extremadamente rápidas: toma una sola muestra en cada repetición, cada vez un poquito más tarde, y arma la forma de onda con todas. Así alcanza frecuencias que ningún ADC en tiempo real podría.",
    pros: ["Anchos de banda enormes (decenas de GHz).", "Muy preciso para analizar señales de alta velocidad."],
    cons: ["Solo sirve para señales que se repiten exactamente.", "Rango de entrada pequeño y equipos muy caros."],
    use: "Fibra óptica, comunicaciones de muy alta velocidad (diagrama de ojo), investigación.",
    range: "De 20 a más de 80 GHz. Equipos de laboratorio muy caros.",
  },
];

/** Etapas del diagrama de bloques de un osciloscopio digital. */
export interface Stage {
  id: string;
  name: string;
  what: string;
}
export const STAGES: Stage[] = [
  { id: "sonda", name: "Sonda", what: "Toma la señal del circuito. Su punta va al punto a medir y su caimán a tierra (GND). En ×10 divide la señal entre 10 y casi no carga al circuito." },
  { id: "vertical", name: "Atenuador / amplificador vertical", what: "Ajusta el tamaño de la señal según VOLTS/DIV: la atenúa si es grande o la amplifica si es pequeña, para que entre bien en el ADC. Aquí también actúa el acoplamiento AC/DC." },
  { id: "adc", name: "ADC (muestreo)", what: "Convierte la señal en números: toma muestras muy seguidas (por ejemplo mil millones por segundo) y mide cuánto vale cada una." },
  { id: "memoria", name: "Memoria", what: "Guarda las muestras. Por eso un osciloscopio digital puede congelar la imagen (STOP) y medir después." },
  { id: "disparo", name: "Disparo (trigger)", what: "Decide desde dónde empezar a dibujar: cuando la señal cruza el NIVEL elegido con el flanco elegido (subida o bajada). Así cada barrido empieza en el mismo punto y la imagen queda quieta." },
  { id: "base", name: "Base de tiempo", what: "Reparte las muestras a lo ancho de la pantalla según TIME/DIV: cuántos segundos vale cada división horizontal." },
  { id: "pantalla", name: "Pantalla", what: "Dibuja la onda sobre la cuadrícula (10 divisiones de ancho × 8 de alto) junto con las escalas y las mediciones." },
];

/** Controles del panel frontal. */
export interface PanelControl {
  id: string;
  name: string;
  group: "Pantalla" | "Vertical" | "Horizontal" | "Disparo" | "Funciones" | "Entradas" | "Sonda";
  what: string;
  tip?: string;
}
export const CONTROLS: PanelControl[] = [
  { id: "screen", name: "Pantalla y cuadrícula", group: "Pantalla", what: "Muestra la onda sobre una cuadrícula de 10 divisiones de ancho por 8 de alto. Arriba o abajo aparecen las escalas (V/div y tiempo/div) y las mediciones.", tip: "Voltaje = divisiones verticales × V/div. Tiempo = divisiones horizontales × tiempo/div." },
  { id: "ch", name: "Botones CH1 / CH2", group: "Vertical", what: "Encienden o apagan cada canal y abren su menú (acoplamiento, factor de sonda). Cada canal tiene su color: aquí CH1 es amarillo y CH2 celeste." },
  { id: "vdiv", name: "VOLTS/DIV", group: "Vertical", what: "La perilla grande de cada canal. Elige cuántos voltios vale cada división vertical: hace la onda más alta o más baja en pantalla.", tip: "Ajústala para que la onda ocupe entre 4 y 6 divisiones de alto: así mides con más precisión." },
  { id: "vpos", name: "POSITION vertical", group: "Vertical", what: "Sube o baja la onda en la pantalla sin cambiar su tamaño. Sirve para poner el cero donde te convenga o separar dos canales." },
  { id: "coupling", name: "Acoplamiento AC / DC / GND", group: "Vertical", what: "DC muestra la señal completa, con su nivel de continua. AC quita la continua y deja solo la parte que varía. GND conecta la entrada a tierra para ver dónde está el cero.", tip: "¿Una ondita pequeña montada sobre 12 V? Usa AC para verla grande." },
  { id: "tdiv", name: "TIME/DIV (SEC/DIV)", group: "Horizontal", what: "Elige cuánto tiempo vale cada división horizontal: estira o encoge la onda en el tiempo.", tip: "Para ver bien una onda, busca que entren 2 o 3 periodos en la pantalla." },
  { id: "hpos", name: "POSITION horizontal", group: "Horizontal", what: "Corre la imagen a la izquierda o a la derecha en el tiempo, para ver lo que pasó antes o después del disparo." },
  { id: "level", name: "LEVEL (nivel de disparo)", group: "Disparo", what: "El voltaje que la señal debe cruzar para empezar a dibujar. Si queda fuera de la señal (más arriba del máximo o más abajo del mínimo), no hay disparo y la imagen «corre».", tip: "Si la imagen se mueve sola, mueve LEVEL hasta que quede dentro de la onda." },
  { id: "mode", name: "MODE / SOURCE / flanco", group: "Disparo", what: "MODE: Auto dibuja aunque no haya disparo; Normal solo dibuja cuando hay disparo; Single captura una sola vez. SOURCE elige qué canal dispara. El flanco elige si cuenta el cruce de subida o de bajada." },
  { id: "autoset", name: "AUTOSET", group: "Funciones", what: "Ajusta solo las escalas y el disparo para mostrar la señal. Útil para empezar, pero conviene aprender a ajustarlo a mano." },
  { id: "run", name: "RUN / STOP", group: "Funciones", what: "Congela la imagen (STOP) para observarla con calma, o la deja actualizándose (RUN)." },
  { id: "measure", name: "MEASURE", group: "Funciones", what: "Muestra mediciones automáticas: Vpp, Vrms, frecuencia, periodo, ciclo útil y otras." },
  { id: "cursors", name: "CURSORS", group: "Funciones", what: "Dos líneas que mueves sobre la pantalla para medir una diferencia de tiempo (Δt) o de voltaje (ΔV) entre dos puntos." },
  { id: "bnc", name: "Entradas BNC (CH1, CH2, EXT TRIG)", group: "Entradas", what: "Conectores de bayoneta donde se enchufa la sonda. EXT TRIG permite disparar con una señal externa." },
  { id: "comp", name: "Terminal de compensación", group: "Entradas", what: "Da una onda cuadrada de referencia (por ejemplo 1 kHz, 3 V) para ajustar la sonda: si las esquinas se ven redondeadas o con picos, se gira el tornillito de la sonda hasta que queden rectas." },
  { id: "probe", name: "Punta de la sonda", group: "Sonda", what: "Gancho o punta que se apoya en el punto a medir del circuito." },
  { id: "clip", name: "Caimán de tierra", group: "Sonda", what: "Se conecta a la tierra (GND) del circuito. Es la referencia: sin él, la medición sale con ruido o mal.", tip: "Cuidado: el caimán está unido a la tierra del enchufe. Nunca lo conectes a un punto con voltaje en circuitos de red." },
  { id: "x10", name: "Selector ×1 / ×10", group: "Sonda", what: "En ×10 la sonda divide la señal entre 10, carga menos al circuito y deja pasar frecuencias más altas. El menú del canal debe tener el mismo factor, o las lecturas saldrán 10 veces mal." },
];

/** Preguntas de lectura de pantalla. */
export interface ScreenQ {
  q: string;
  wave: "sine" | "square" | "triangle";
  /** Altura pico a pico en divisiones y periodo en divisiones. */
  ppDiv: number;
  perDiv: number;
  vdiv: number;
  tdiv: number;
  options: string[];
  answer: number;
  why: string;
}
export const SCREEN_QUIZ: ScreenQ[] = [
  { q: "¿Cuál es el voltaje pico a pico?", wave: "sine", ppDiv: 4, perDiv: 5, vdiv: 0.5, tdiv: 2e-4, options: ["1 V", "2 V", "4 V", "0,5 V"], answer: 1, why: "La onda mide 4 divisiones de alto × 0,5 V/div = 2 V." },
  { q: "¿Cuál es el periodo?", wave: "sine", ppDiv: 4, perDiv: 5, vdiv: 0.5, tdiv: 2e-4, options: ["0,2 ms", "1 ms", "5 ms", "2 ms"], answer: 1, why: "Un ciclo ocupa 5 divisiones × 0,2 ms/div = 1 ms." },
  { q: "Entonces, ¿qué frecuencia tiene?", wave: "sine", ppDiv: 4, perDiv: 5, vdiv: 0.5, tdiv: 2e-4, options: ["100 Hz", "500 Hz", "1 kHz", "5 kHz"], answer: 2, why: "f = 1 / T = 1 / 1 ms = 1000 Hz = 1 kHz." },
  { q: "¿Cuánto vale la amplitud pico a pico de esta cuadrada?", wave: "square", ppDiv: 3, perDiv: 4, vdiv: 2, tdiv: 5e-4, options: ["3 V", "6 V", "1,5 V", "12 V"], answer: 1, why: "3 divisiones × 2 V/div = 6 V." },
  { q: "¿Qué frecuencia tiene esta triangular?", wave: "triangle", ppDiv: 6, perDiv: 2, vdiv: 1, tdiv: 1e-5, options: ["50 kHz", "5 kHz", "20 kHz", "100 kHz"], answer: 0, why: "Periodo = 2 div × 10 µs/div = 20 µs; f = 1 / 20 µs = 50 kHz." },
];
