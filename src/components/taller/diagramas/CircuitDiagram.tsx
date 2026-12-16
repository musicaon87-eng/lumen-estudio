"use client";

import type { DCircuit, DPart } from "@/lib/data/taller/diagramas-circuitos";
import { SymbolGlyph, type SymStyle } from "./SymbolLib";

const TEXT = "rgb(var(--text))";
const DIM = "rgb(var(--text-dim))";
const ACC = "rgb(var(--accent))";
const DEEP = "rgb(var(--accent-deep))";

function labelPos(p: DPart) {
  const rot = ((p.rot ?? 0) % 360 + 360) % 360;
  const vertical = rot === 90 || rot === 270;
  const dx = vertical ? p.x + 14 : p.x;
  const dy = vertical ? p.y - 2 : p.y - 16;
  return {
    x: p.lx ?? dx,
    y: p.ly ?? dy,
    anchor: p.anchor ?? (vertical ? "start" : "middle"),
    vy: (p.ly ?? dy) + (vertical || p.ly !== undefined ? 13 : 38),
  };
}

export function CircuitDiagram({
  c,
  style,
  selected,
  hlParts,
  activePaths,
  onParts,
  marks,
  danger,
  onPick,
}: {
  c: DCircuit;
  style: SymStyle;
  selected: string | null;
  hlParts: string[];
  activePaths: string[];
  onParts: string[];
  marks: [number, number][];
  danger?: boolean;
  onPick: (id: string | null) => void;
}) {
  const inPath = (paths?: string[]) => !!paths && paths.some((x) => activePaths.includes(x));
  const flow = danger ? "rgb(220 60 60)" : ACC;
  return (
    <svg
      viewBox={`-18 0 ${c.w + 18} ${c.h}`}
      className="h-auto w-full select-none"
      role="img"
      aria-label={`Diagrama: ${c.title}`}
      onClick={() => onPick(null)}
    >
      <style>{`
        @keyframes dg-pulse { 0%,100% { opacity: .95 } 50% { opacity: .45 } }
        @keyframes dg-ring { 0% { r: 6; opacity: .9 } 100% { r: 15; opacity: 0 } }
        .dg-flow { animation: dg-pulse 1.4s ease-in-out infinite; }
        .dg-ring { animation: dg-ring 1.3s ease-out infinite; }
        @media (prefers-reduced-motion: reduce) { .dg-flow, .dg-ring { animation: none } }
      `}</style>

      {/* cables */}
      {c.wires.map((w, i) => {
        const on = inPath(w.paths);
        const d = w.pts.map((p, j) => `${j ? "L" : "M"}${p[0]} ${p[1]}`).join(" ");
        return (
          <g key={i}>
            <path d={d} fill="none" stroke={TEXT} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" opacity={activePaths.length && !on ? 0.45 : 1} />
            {on && <path d={d} className="dg-flow" fill="none" stroke={flow} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" opacity={0.85} />}
          </g>
        );
      })}

      {/* nodos */}
      {c.dots.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={3.6} fill={TEXT} />
      ))}

      {/* componentes */}
      {c.parts.map((p) => {
        const sel = selected === p.id;
        const hl = sel || hlParts.includes(p.id);
        const act = inPath(p.paths);
        const color = hl ? DEEP : act ? (danger ? "rgb(200 50 50)" : DEEP) : TEXT;
        const lp = labelPos(p);
        const dim = activePaths.length > 0 && !act && !hl;
        return (
          <g
            key={p.id}
            style={{ color, cursor: "pointer" }}
            opacity={dim ? 0.5 : 1}
            onClick={(e) => {
              e.stopPropagation();
              onPick(sel ? null : p.id);
            }}
            role="button"
            aria-label={`${p.ref}: ${p.name}`}
          >
            {p.k === "ic" && p.ic ? (
              <g>
                {hl && <rect x={p.x - p.ic.w / 2 - 5} y={p.y - p.ic.h / 2 - 5} width={p.ic.w + 10} height={p.ic.h + 10} rx={8} fill="rgb(var(--accent) / 0.16)" />}
                <rect x={p.x - p.ic.w / 2} y={p.y - p.ic.h / 2} width={p.ic.w} height={p.ic.h} rx={4} fill="rgb(var(--surface))" stroke="currentColor" strokeWidth={2} />
                <text x={p.x + (p.ic.pins.length > 4 ? 6 : 0)} y={p.y + (p.ic.pins.length > 4 ? 8 : 9)} fontSize={11} fontWeight={700} textAnchor="middle" fill="currentColor">
                  {p.ic.title}
                </text>
                {p.ic.pins.map((pin, i) => (
                  <text key={i} x={pin.tx} y={pin.ty} fontSize={7.5} textAnchor={pin.anchor ?? "middle"} fill={DIM}>
                    {pin.t}
                  </text>
                ))}
              </g>
            ) : (
              <g transform={`translate(${p.x} ${p.y}) rotate(${p.rot ?? 0}) scale(${p.scale ?? 1})`}>
                {hl && <circle r={24} fill="rgb(var(--accent) / 0.16)" />}
                <SymbolGlyph k={p.k as Exclude<DPart["k"], "ic">} style={style} on={onParts.includes(p.id)} rot={p.rot ?? 0} />
                <circle r={22} fill="transparent" />
              </g>
            )}
            <text x={lp.x} y={lp.y} fontSize={10.5} fontWeight={700} textAnchor={lp.anchor} fill="currentColor">
              {p.k === "terminal" && p.value ? `${p.ref}: ${p.value}` : p.ref}
            </text>
            {p.value && p.k !== "terminal" && (
              <text x={lp.x} y={lp.vy} fontSize={9.5} textAnchor={lp.anchor} fill={DIM}>
                {p.value}
              </text>
            )}
          </g>
        );
      })}

      {/* señales de lectura */}
      {marks.map(([x, y], i) => (
        <g key={i} pointerEvents="none">
          <circle cx={x} cy={y} r={9} fill="none" stroke={ACC} strokeWidth={2.5} />
          <circle cx={x} cy={y} r={6} className="dg-ring" fill="none" stroke={ACC} strokeWidth={2} />
        </g>
      ))}
    </svg>
  );
}
