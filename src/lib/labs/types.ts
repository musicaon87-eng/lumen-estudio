import type { ReactNode } from "react";
import type { SceneColor } from "@/lib/types";

export type V = Record<string, number>;

export interface LabVar {
  key: string;
  label: string;
  min: number;
  max: number;
  step: number;
  value: number;
  unit?: string;
  /** Si existe, el control elige entre opciones (valor = índice). */
  options?: string[];
  /** Color de la variable: el mismo en el control, la fórmula y el dibujo. */
  c?: SceneColor;
}

/** Marcador numerado de «¿Qué estoy viendo?» (coordenadas del lienzo 320×180). */
export interface LabMarker {
  x: number;
  y: number;
  text: string;
  c?: SceneColor;
}

/** Reto corto que el estudiante intenta lograr moviendo los controles. */
export interface LabChallenge {
  text: string;
  check: (v: V) => boolean;
  hint?: string;
  /** Valores que cumplen el reto (botón «Ver una solución»). */
  solution?: Partial<V>;
}

export interface LabPart {
  s: string;
  c?: SceneColor;
  label?: string;
}

/** Laboratorio interactivo de un tema: el estudiante cambia valores y ve el resultado en tiempo real. */
export interface TopicLab {
  title: string;
  hint: string;
  vars: LabVar[];
  formula: (v: V) => LabPart[];
  outputs?: (v: V) => { label: string; value: string; c?: SceneColor }[];
  /** Dibuja el gráfico (hijos de un SVG 320×180). t ∈ [0,1] si el laboratorio es animado. */
  render: (v: V, t: number) => ReactNode;
  /** Duración en segundos de la simulación (si es animado). */
  animate?: number;
  insight?: (v: V) => string;
  /** Marcadores numerados que explican cada parte del gráfico. */
  look?: (v: V, t: number) => LabMarker[];
  /** Retos para practicar. */
  challenges?: LabChallenge[];
  /** Frase «Lo importante:» que cambia con los valores (si no, se usa insight). */
  key?: (v: V) => string;
  /** Variables de paso entero que representan una magnitud continua: el dibujo se anima suavemente entre valores. */
  smooth?: string[];
  /** Escenarios rápidos con valores interesantes («Caída desde 1 m», «Desde 20 m»…). */
  presets?: LabPreset[];
}

/** Escenario rápido: aplica varios valores a la vez. */
export interface LabPreset {
  label: string;
  v: Partial<V>;
}

/** Guía de comprensión que se agrega a un laboratorio existente. */
export interface LabGuide {
  colors?: Record<string, SceneColor>;
  look?: TopicLab["look"];
  challenges?: LabChallenge[];
  key?: TopicLab["key"];
}
