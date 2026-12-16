/** Guías «Antes de empezar»: conocimientos previos con mini test de repaso. */
export type GuideBlock =
  | { t: "p"; text: string }
  | { t: "list"; items: string[] }
  | { t: "table"; head: string[]; rows: string[][] }
  | { t: "formula"; text: string; read?: string }
  | { t: "example"; title: string; steps: string[]; result?: string }
  | { t: "tip"; text: string }
  | { t: "svg"; id: IllustrationId; caption?: string };

export type IllustrationId =
  | "orden-operaciones"
  | "despejar"
  | "proporciones"
  | "prefijos"
  | "triangulo"
  | "circulo-unitario"
  | "vector"
  | "pendiente"
  | "area"
  | "tipos-graficas"
  | "xt-vt"
  | "olvido"
  | "pomodoro"
  | "factor-area"
  | "factor-flujo"
  | "factor-cuadrados";

export interface GuideSection {
  id: string;
  title: string;
  blocks: GuideBlock[];
}

export type GuideQuestion =
  | { id: string; kind: "choice"; q: string; options: string[]; correct: number; why: string }
  | { id: string; kind: "num"; q: string; answer: number; tol?: number; unit?: string; why: string };

export type GuideIcon = "sigma" | "variable" | "ruler" | "triangle" | "chart" | "brain";

export interface Guide {
  id: string;
  title: string;
  subtitle: string;
  icon: GuideIcon;
  minutes: number;
  /** Color de acento de la tarjeta (hex fijo, legible en ambos modos). */
  color: string;
  sections: GuideSection[];
  /** Chuleta: resumen de una pantalla (término → significado). */
  cheat: [string, string][];
  quiz: GuideQuestion[];
}
