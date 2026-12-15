import { SHEET } from "@/lib/mesa/types";

/** Hoja A5 apaisada con cuadrícula de 5 mm (más marcada cada 25 mm) y margen. */
export function SheetBackground({ grid = true }: { grid?: boolean }) {
  return (
    <>
      <defs>
        <pattern id="mesa-grid-5" width="5" height="5" patternUnits="userSpaceOnUse">
          <path d="M 5 0 L 0 0 0 5" fill="none" stroke="rgb(var(--text) / 0.07)" strokeWidth="0.15" />
        </pattern>
        <pattern id="mesa-grid-25" width="25" height="25" patternUnits="userSpaceOnUse">
          <rect width="25" height="25" fill="url(#mesa-grid-5)" />
          <path d="M 25 0 L 0 0 0 25" fill="none" stroke="rgb(var(--text) / 0.13)" strokeWidth="0.2" />
        </pattern>
      </defs>
      <rect width={SHEET.w} height={SHEET.h} fill="rgb(var(--surface))" />
      {grid && <rect width={SHEET.w} height={SHEET.h} fill="url(#mesa-grid-25)" />}
      <rect x={0.25} y={0.25} width={SHEET.w - 0.5} height={SHEET.h - 0.5} fill="none" stroke="rgb(var(--text) / 0.25)" strokeWidth="0.5" />
    </>
  );
}
