import type { ReactElement } from "react";

/** Un objeto numerado de la escena: el número se dibuja en (x, y), sobre el objeto. */
export interface SceneItem {
  en: string;
  es: string;
  x: number;
  y: number;
  /** radio del halo que resalta el objeto al seleccionarlo */
  r?: number;
  /** punto del objeto al que apunta el número cuando el número va al lado (línea guía) */
  ax?: number;
  ay?: number;
}

export interface SceneArt {
  Art: () => ReactElement;
  items: SceneItem[];
}
