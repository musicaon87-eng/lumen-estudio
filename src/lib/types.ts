export type SubjectId =
  | "calculo"
  | "fisica"
  | "quimica"
  | "programacion"
  | "dibujo"
  | "ingles"
  | "circuitos";

export type VisualId = "tangente" | "area" | "ohm" | "newton" | "estequiometria" | "recursion" | "serie-paralelo";
export type DrawingId = "lineas" | "hexagono" | "proyecciones" | "acotacion" | "isometrico";

export interface VideoRef {
  title: string;
  channel: string;
  duration: string;
  query: string;
}

export interface ChoiceOption {
  text: string;
  correct?: boolean;
  /** Why this option is right or wrong — shown as immediate feedback. */
  why: string;
}

export type Exercise =
  | {
      id: string;
      type: "choice";
      prompt: string;
      options: ChoiceOption[];
      /** Resolución explicada paso a paso (se muestra al resolverlo o al pedirla). */
      steps?: string[];
    }
  | {
      id: string;
      type: "numeric";
      prompt: string;
      answer: number;
      tolerance?: number;
      unit?: string;
      hint: string;
      why: string;
      commonMistakes?: { value: number; why: string }[];
      /** Resolución explicada paso a paso (se muestra al resolverlo o al pedirla). */
      steps?: string[];
    };

export interface DeepExplanation {
  origin: string; // ¿De dónde sale?
  why: string; // ¿Por qué funciona?
  useFor: string; // ¿Para qué sirve?
  formula?: string;
}

export interface Topic {
  id: string;
  title: string;
  summary: string;
  difficulty: 1 | 2 | 3;
  hard?: boolean;
  minutes: number;
  theory: string[];
  keyFormula?: string;
  deep?: DeepExplanation;
  visual?: VisualId;
  drawing?: DrawingId;
  videos: VideoRef[];
  exercises: Exercise[];
}

export interface Subject {
  id: SubjectId;
  name: string;
  tagline: string;
  accent: string;
  icon: "sigma" | "atom" | "flask" | "code" | "ruler" | "languages" | "cpu";
  topics: Topic[];
}

export type FlashQuestion =
  | {
      id: string;
      topicId: string;
      kind: "input";
      prompt: string;
      answer: string; // normalized expected answer
      accept?: string[];
      explain: string;
    }
  | {
      id: string;
      topicId: string;
      kind: "choice";
      prompt: string;
      options: string[];
      correct: number;
      explain: string;
    };

export type VarkStyle = "V" | "A" | "R" | "K";
export type Intelligence = "espacial" | "logica" | "linguistica" | "musical" | "corporal" | "interpersonal" | "intrapersonal";

export interface LearningProfile {
  vark: Record<VarkStyle, number>;
  dominant: VarkStyle;
  secondary?: VarkStyle;
  gardner: Record<Intelligence, number>;
  strengths: Intelligence[];
  createdAt: string;
}

export interface Exam {
  id: string;
  subjectId: SubjectId;
  topicIds: string[];
  date: string; // yyyy-mm-dd
  title: string;
}

// ---------------------------------------------------------------------------
// Cuaderno
export type NoteColor = "cream" | "accent" | "green" | "rose" | "sky";
export type Mood = "motivado" | "tranquilo" | "orgulloso" | "cansado" | "frustrado";

interface NoteBase {
  id: string;
  date: string; // yyyy-mm-dd: fecha de la nota (o del examen)
  createdAt: string; // ISO
}

export interface PostIt extends NoteBase {
  kind: "postit";
  subjectId: SubjectId | null;
  body: string;
  color: NoteColor;
  pinned?: boolean;
}

export interface ExamNote extends NoteBase {
  kind: "exam";
  subjectId: SubjectId;
  title: string;
  body: string;
  important?: boolean;
}

export interface JournalEntry extends NoteBase {
  kind: "journal";
  subjectIds: SubjectId[];
  title: string;
  body: string;
  mood: Mood;
  minutes: number;
}

export type Note = PostIt | ExamNote | JournalEntry;

// ---------------------------------------------------------------------------
// Personalización
export type ThemeMode = "light" | "dark" | "system";
export type AccentName = "verde" | "amarillo" | "morado" | "azul" | "rosa";
/** Temperatura del fondo: cálida (papel/crema) o fría (gris pizarra). */
export type ToneName = "calida" | "fria";
/** Escena de la identidad Cumbre: define la imagen del inicio y la paleta de toda la app. */
export type SceneName = "amanecer" | "mediodia" | "atardecer" | "noche";
export type AnimalId = "zorro" | "buho" | "lechuza" | "gato" | "perro" | "pez";
export type Avatar = { kind: "animal"; id: AnimalId } | { kind: "photo"; src: string };
export type AmbientKind = "off" | "musica" | "ruido" | "lluvia";

// ---------------------------------------------------------------------------
// Lección animada («video» que avanza al tocar) y ejemplo práctico
export type SceneColor = "accent" | "sky" | "terra" | "lavender" | "text" | "dim" | "gold";

/** Elementos gráficos de una escena. Coordenadas en un lienzo de 320 × 180. */
/**
 * Movimiento opcional de un elemento de la lección (después de aparecer):
 * desplazarse (dx, dy), latir (pulse), girar (spin, en grados) o crecer desde la izquierda (growX).
 */
export interface SceneFx {
  dx?: number;
  dy?: number;
  /** Duración del movimiento en segundos. */
  dur?: number;
  /** Repetir sin fin (ida y vuelta a empezar). */
  loop?: boolean;
  /** Espera extra antes de moverse, en segundos. */
  delay?: number;
  pulse?: boolean;
  spin?: number;
  growX?: boolean;
  /** Curva del movimiento: "in" acelera (como un objeto que arranca), "linear" constante; por defecto suave. */
  ease?: "in" | "linear" | "inOut";
}

export type SceneEl = (
  | { t: "formula"; parts: { s: string; c?: SceneColor; label?: string }[]; at?: "top" | "bottom" }
  | { t: "rect"; x: number; y: number; w: number; h: number; c?: SceneColor; label?: string; fill?: boolean; r?: number }
  | { t: "circle"; cx: number; cy: number; r: number; c?: SceneColor; label?: string; fill?: boolean; hollow?: boolean }
  | { t: "line"; x1: number; y1: number; x2: number; y2: number; c?: SceneColor; arrow?: boolean; dash?: boolean; label?: string; w?: number }
  | { t: "path"; d: string; c?: SceneColor; fill?: boolean; dash?: boolean; w?: number }
  | { t: "text"; x: number; y: number; s: string; c?: SceneColor; size?: number; anchor?: "start" | "middle" | "end"; bold?: boolean }
) & {
  fx?: SceneFx;
  /** Nombre que va pegado al lado del elemento, en su mismo color, y se mueve con él. */
  tag?: string;
  /** Lado donde va el nombre: derecha (r, por defecto), izquierda (l), arriba (t) o abajo (b). */
  tagAt?: "r" | "l" | "t" | "b";
  /** Posición exacta del nombre (para trazos «path», que no tienen caja). */
  tagX?: number;
  tagY?: number;
};

export interface LessonScene {
  title: string;
  /** Palabras clave que aparecen en pantalla. */
  keywords: string[];
  /** Lo que «dice» la lección (subtítulo + audio). */
  say: string;
  els: SceneEl[];
  /** Si es true, borra lo dibujado en escenas anteriores. */
  clear?: boolean;
  /**
   * Qué hace cada parte de la fórmula en la gráfica: `part` es el índice de la parte
   * (en `parts` de la fórmula) y `graph` la explicación. Si falta, se genera sola por color.
   */
  links?: { part: number; graph: string }[];
}

export interface PracticalExample {
  title: string;
  situation: string;
  steps: string[];
  result: string;
}

export interface TopicExtras {
  example: PracticalExample;
  lesson: LessonScene[];
}
