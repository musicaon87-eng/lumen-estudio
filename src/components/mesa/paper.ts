/**
 * Colores de «lámina real». El papel siempre es papel (también en modo oscuro, como una hoja
 * sobre un escritorio oscuro), así que la tinta usa colores fijos de grafito y lápices de color.
 */
export const PAPER = {
  sheet: "#FBF8F1",
  sheetEdge: "#E8E1D3",
  ink: "#2B2D33", // grafito / tinta
  inkSoft: "#5A5D66",
  grid: "#7E9BB5", // cuadrícula azul tenue (papel milimetrado)
  construct: "#7E9BB5", // lápiz azul de construcción
  axis: "#9A4B3C", // lápiz rojo de ejes
  dim: "#2F3440",
  guide: "#3F7A66", // guía del ejercicio (verde)
  guideDone: "#86B3A0",
  select: "#B5542F",
  snap: "#B5542F",
} as const;

/** Rotulación técnica (tipo ISO 3098 B): sans inclinada con algo de espaciado. */
export const LETTERING = { fontFamily: "var(--font-sans)", fontStyle: "italic" as const, letterSpacing: "0.06em" };
