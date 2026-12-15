"use client";

import { forwardRef, useEffect, useState, type ReactNode, type SVGProps } from "react";
import { PAPER } from "@/components/mesa/paper";
import { TitleBlock, todayLabel } from "@/components/mesa/TitleBlock";
import { useApp } from "@/lib/store";

type Props = Omit<SVGProps<SVGSVGElement>, "viewBox" | "ref"> & {
  /** viewBox del dibujo ("0 0 w h"): la lámina agrega margen, recuadro y cajetín alrededor. */
  viewBox: string;
  title: string;
  sheetNo?: number;
  european?: boolean;
  children: ReactNode;
};

/**
 * Lámina de dibujo técnico: papel con grano, recuadro y cajetín.
 * El papel siempre es claro (también en modo oscuro), como una hoja real sobre el escritorio.
 * Las coordenadas de los hijos son las del dibujo original.
 */
export const Lamina = forwardRef<SVGSVGElement, Props>(function Lamina({ viewBox, title, sheetNo, european, children, ...rest }, ref) {
  const [, , w, h] = viewBox.split(/\s+/).map(Number);
  const name = useApp((s) => s.user?.name);
  const [date, setDate] = useState<string>();
  useEffect(() => setDate(todayLabel()), []);
  const m = w * 0.045;
  const tbW = (w + m) * 0.62;
  const u = tbW / 62;
  const tbH = 17 * u;
  const outerW = w + 2 * m;
  const outerH = h + 2 * m + tbH + m * 0.2;
  const fx = -m / 2, fy = -m / 2, fw = w + m, fh = h + m + tbH + m * 0.2;
  return (
    <svg ref={ref} viewBox={`${-m} ${-m} ${outerW} ${outerH}`} {...rest}>
      <defs>
        <filter id="lam-grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency={1.6 / Math.max(1, w / 210)} numOctaves="2" seed="7" />
          <feColorMatrix type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.38  0 0 0 0 0.28  0 0 0 0.09 0" />
        </filter>
      </defs>
      <rect x={-m} y={-m} width={outerW} height={outerH} fill={PAPER.sheet} />
      <rect x={-m} y={-m} width={outerW} height={outerH} filter="url(#lam-grain)" />
      <rect x={fx} y={fy} width={fw} height={fh} fill="none" stroke={PAPER.ink} strokeWidth={w / 300} />
      {children}
      <TitleBlock x={fx + fw - tbW} y={fy + fh - tbH} w={tbW} h={tbH} u={u} title={title} name={name} sheetNo={sheetNo} date={date} european={european} />
    </svg>
  );
});
