import { SHEET } from "@/lib/mesa/types";
import { PAPER } from "./paper";
import { TitleBlock } from "./TitleBlock";

/** Margen (recuadro) y cajetín de la lámina A5 apaisada, en mm. */
export const FRAME = { x: 10, y: 5, w: SHEET.w - 15, h: SHEET.h - 10 };
export const CAJETIN = { x: SHEET.w - 5 - 62, y: SHEET.h - 5 - 17, w: 62, h: 17 };

/** Fondo de papel con grano, cuadrícula milimetrada tenue, recuadro y cajetín (ISO 5457 simplificado). */
export function SheetBackground({
  grid = true,
  title,
  name,
  sheetNo,
  date,
  european,
}: {
  grid?: boolean;
  title?: string;
  name?: string;
  sheetNo?: string | number;
  date?: string;
  european?: boolean;
}) {
  return (
    <>
      <defs>
        <pattern id="mesa-grid-5" width="5" height="5" patternUnits="userSpaceOnUse">
          <path d="M 5 0 L 0 0 0 5" fill="none" stroke={PAPER.grid} strokeOpacity="0.18" strokeWidth="0.12" />
        </pattern>
        <pattern id="mesa-grid-25" width="25" height="25" patternUnits="userSpaceOnUse">
          <rect width="25" height="25" fill="url(#mesa-grid-5)" />
          <path d="M 25 0 L 0 0 0 25" fill="none" stroke={PAPER.grid} strokeOpacity="0.3" strokeWidth="0.18" />
        </pattern>
        <filter id="mesa-grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="2" seed="4" result="n" />
          <feColorMatrix type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.38  0 0 0 0 0.28  0 0 0 0.09 0" />
        </filter>
        <radialGradient id="mesa-vignette" cx="50%" cy="45%" r="75%">
          <stop offset="0.7" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#7A6A50" stopOpacity="0.08" />
        </radialGradient>
      </defs>
      <rect width={SHEET.w} height={SHEET.h} fill={PAPER.sheet} />
      <rect width={SHEET.w} height={SHEET.h} filter="url(#mesa-grain)" />
      <rect width={SHEET.w} height={SHEET.h} fill="url(#mesa-vignette)" />
      {grid && <rect x={FRAME.x} y={FRAME.y} width={FRAME.w} height={FRAME.h} fill="url(#mesa-grid-25)" />}
      <rect x={FRAME.x} y={FRAME.y} width={FRAME.w} height={FRAME.h} fill="none" stroke={PAPER.ink} strokeWidth="0.5" />
      {/* marcas de centrado */}
      {[
        [SHEET.w / 2, FRAME.y, SHEET.w / 2, 1.5],
        [SHEET.w / 2, FRAME.y + FRAME.h, SHEET.w / 2, SHEET.h - 1.5],
        [FRAME.x, SHEET.h / 2, 4, SHEET.h / 2],
        [FRAME.x + FRAME.w, SHEET.h / 2, SHEET.w - 1.5, SHEET.h / 2],
      ].map(([x1, y1, x2, y2], i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={PAPER.ink} strokeWidth="0.35" />
      ))}
      {title && <TitleBlock {...CAJETIN} title={title} name={name} sheetNo={sheetNo} date={date} european={european} />}
    </>
  );
}
