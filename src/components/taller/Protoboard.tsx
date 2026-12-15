"use client";

import { useState } from "react";

const COLS = 20;
const P = 12; // separación entre agujeros
const X0 = 26;

/** Grupos de conexión: rieles (horizontal) y columnas a–e / f–j (vertical). */
type Hole = { x: number; y: number; group: string; label: string };

function holes(): Hole[] {
  const out: Hole[] = [];
  const rails = [
    { y: 18, g: "riel-sup-+", name: "Riel + superior" },
    { y: 30, g: "riel-sup--", name: "Riel − superior" },
    { y: 194, g: "riel-inf-+", name: "Riel + inferior" },
    { y: 206, g: "riel-inf--", name: "Riel − inferior" },
  ];
  for (const r of rails) for (let c = 0; c < COLS; c++) if (c % 5 !== 4) out.push({ x: X0 + c * P, y: r.y, group: r.g, label: r.name });
  const rows = "abcdefghij";
  for (let c = 0; c < COLS; c++)
    for (let r = 0; r < 10; r++) {
      const top = r < 5;
      out.push({ x: X0 + c * P, y: (top ? 56 : 116) + (top ? r : r - 5) * P, group: `col-${c}-${top ? "sup" : "inf"}`, label: `Columna ${c + 1}, filas ${top ? "a–e" : "f–j"}` });
    }
  void rows;
  return out;
}
const HOLES = holes();

export function Protoboard() {
  const [group, setGroup] = useState<string>("col-6-sup");
  const sel = HOLES.find((h) => h.group === group);
  return (
    <div>
      <svg viewBox="0 0 270 224" className="h-auto w-full touch-manipulation" role="img" aria-label="Protoboard interactiva">
        <rect x={6} y={4} width={258} height={216} rx={8} fill="#f3f1ec" stroke="#d6d2ca" />
        <line x1={14} y1={12} x2={256} y2={12} stroke="#d64545" strokeWidth={1.5} />
        <line x1={14} y1={36} x2={256} y2={36} stroke="#3a6fd1" strokeWidth={1.5} />
        <line x1={14} y1={188} x2={256} y2={188} stroke="#d64545" strokeWidth={1.5} />
        <line x1={14} y1={212} x2={256} y2={212} stroke="#3a6fd1" strokeWidth={1.5} />
        <rect x={14} y={104} width={242} height={6} rx={2} fill="#e3dfd7" />
        {"abcde".split("").map((r, i) => (
          <text key={r} x={14} y={59 + i * P} fontSize={7} fill="#9a938c">
            {r}
          </text>
        ))}
        {"fghij".split("").map((r, i) => (
          <text key={r} x={14} y={119 + i * P} fontSize={7} fill="#9a938c">
            {r}
          </text>
        ))}
        {[1, 5, 10, 15, 20].map((c) => (
          <text key={c} x={X0 + (c - 1) * P} y={48} fontSize={7} textAnchor="middle" fill="#9a938c">
            {c}
          </text>
        ))}
        {/* conexiones internas resaltadas */}
        {sel && (
          <g>
            {(() => {
              const hs = HOLES.filter((h) => h.group === group);
              const xs = hs.map((h) => h.x);
              const ys = hs.map((h) => h.y);
              return <rect x={Math.min(...xs) - 6} y={Math.min(...ys) - 6} width={Math.max(...xs) - Math.min(...xs) + 12} height={Math.max(...ys) - Math.min(...ys) + 12} rx={6} fill="rgba(122,158,142,0.25)" stroke="rgb(var(--accent-deep))" strokeWidth={1.4} />;
            })()}
          </g>
        )}
        {HOLES.map((h, i) => (
          <rect
            key={i}
            x={h.x - 3}
            y={h.y - 3}
            width={6}
            height={6}
            rx={1}
            fill={h.group === group ? "rgb(var(--accent-deep))" : "#5f5a54"}
            onClick={() => setGroup(h.group)}
            onMouseEnter={() => setGroup(h.group)}
            style={{ cursor: "pointer" }}
          >
            <title>{h.label}</title>
          </rect>
        ))}
      </svg>
      <p className="mt-2 rounded-xl bg-accent-soft px-3 py-2 text-sm text-accent-deep">
        <b>Conectados:</b> {sel?.label}. {group.startsWith("riel") ? "Los rieles van unidos a lo largo de la placa: ahí va la alimentación." : "Los 5 agujeros de esta columna están unidos por dentro; la canaleta central los separa de la otra mitad."}
      </p>
      <p className="mt-1 text-xs text-parchment-faint">Toca o pasa el cursor por un agujero para ver con cuáles está conectado.</p>
    </div>
  );
}
