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
}
