"use client";

import { bandsFor, byName } from "@/lib/taller/codes";
import { LED_SPEC, holeXY, pinHoles, type Part, type PartType } from "@/lib/taller/board";
import type { PartReading } from "@/lib/taller/sim";

const LEAD = "#b9bcc0";
const SEL = "rgb(var(--accent-deep))";

function frame(part: Part) {
  const pins = pinHoles(part).map((h) => holeXY(h.c, h.r));
  const a = pins[0];
  const b = pins[pins.length - 1];
  const dx = b.x - a.x,
    dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  return { pins, mid: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }, ang: (Math.atan2(dy, dx) * 180) / Math.PI, half: len / 2, len };
}

export function Smoke({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      {[0, 1, 2].map((k) => (
        <circle key={k} cx={x + (k - 1) * 3} cy={y} r={3 + k} fill="#8a8580" opacity={0}>
          <animate attributeName="cy" values={`${y};${y - 22}`} dur="2.4s" begin={`${k * 0.8}s`} repeatCount="indefinite" />
          <animate attributeName="opacity" values="0;0.55;0" dur="2.4s" begin={`${k * 0.8}s`} repeatCount="indefinite" />
          <animate attributeName="r" values={`${2 + k};${6 + k}`} dur="2.4s" begin={`${k * 0.8}s`} repeatCount="indefinite" />
        </circle>
      ))}
    </g>
  );
}

/** Dibujo realista de cada pieza sobre la protoboard. */
export function PartGraphic({ part, rd, selected, ghost, invalid }: { part: Part; rd?: PartReading; selected?: boolean; ghost?: boolean; invalid?: boolean }) {
  const f = frame(part);
  const op = ghost ? 0.55 : 1;
  const burned = !!part.burned;
  const hl = selected ? <rect x={-f.half - 9} y={-36} width={f.len + 18} height={46} rx={8} fill="rgb(var(--accent) / 0.12)" stroke={SEL} strokeWidth={1.4} strokeDasharray="4 3" /> : null;
  const legs = (
    <>
      {f.pins.map((p, i) => (
        <rect key={i} x={p.x - 2.2} y={p.y - 2.2} width={4.4} height={4.4} rx={1} fill={invalid ? "#d64545" : "#4b4741"} />
      ))}
    </>
  );

  if (part.type === "bateria") {
    const [p, n] = f.pins;
    // cuerpo a la izquierda de las patas (perpendicular)
    const ux = -(n.y - p.y) / f.len,
      uy = (n.x - p.x) / f.len;
    const cx = f.mid.x + ux * 26,
      cy = f.mid.y + uy * 26;
    const hot = rd && rd.i > 1.5;
    return (
      <g opacity={op}>
        {hot && <circle cx={cx} cy={cy} r={22} fill="#ff6b4f" opacity={0.35}><animate attributeName="opacity" values="0.15;0.45;0.15" dur="1s" repeatCount="indefinite" /></circle>}
        {selected && <rect x={cx - 16} y={cy - 22} width={32} height={44} rx={6} fill="rgb(var(--accent) / 0.12)" stroke={SEL} strokeDasharray="4 3" />}
        <path d={`M${cx + 6} ${cy - 15} C ${cx + 14} ${cy - 15}, ${p.x - 8} ${p.y}, ${p.x} ${p.y}`} stroke="#d64545" strokeWidth={2.4} fill="none" strokeLinecap="round" />
        <path d={`M${cx + 6} ${cy + 15} C ${cx + 14} ${cy + 15}, ${n.x - 8} ${n.y}, ${n.x} ${n.y}`} stroke="#2b2b2b" strokeWidth={2.4} fill="none" strokeLinecap="round" />
        <rect x={cx - 11} y={cy - 17} width={22} height={34} rx={3} fill="#2b2f36" stroke="#8f9397" strokeWidth={0.8} />
        <rect x={cx - 11} y={cy - 7} width={22} height={14} fill="#e8b13a" />
        <rect x={cx - 7} y={cy - 20} width={5} height={3} rx={1} fill="#c7cbd0" />
        <rect x={cx + 2} y={cy - 20} width={5} height={3} rx={1} fill="#c7cbd0" />
        <text x={cx} y={cy + 3} textAnchor="middle" fontSize={7.5} fontWeight={800} fill="#2b2f36">
          {part.value.toLocaleString("es")}V
        </text>
        <text x={cx - 6} y={cy - 9} textAnchor="middle" fontSize={6} fill="#f3d58a">
          +
        </text>
        {legs}
      </g>
    );
  }

  const body = (() => {
    switch (part.type as Exclude<PartType, "bateria">) {
      case "resistencia": {
        const bands = bandsFor(part.value, false) ?? ["Marrón", "Negro", "Marrón"];
        const hot = !burned && rd && rd.p > 0.25;
        return (
          <g>
            <path d={`M${-f.half} 0 H${f.half}`} stroke={LEAD} strokeWidth={1.8} />
            {hot && <ellipse cx={0} cy={0} rx={20} ry={11} fill="#ff8a3d" opacity={0.35}><animate attributeName="opacity" values="0.2;0.5;0.2" dur="1.2s" repeatCount="indefinite" /></ellipse>}
            <rect x={-13} y={-5.5} width={26} height={11} rx={5} fill={burned ? "#5b3a1e" : "#e5cd9d"} stroke={burned ? "#2b1a0c" : "#b99f6c"} strokeWidth={0.6} />
            {!burned &&
              [...bands, "Dorado"].map((b, i) => <rect key={i} x={-9 + i * 4.2 + (i === 3 ? 3.5 : 0)} y={-5.5} width={2.4} height={11} fill={byName(b).hex} />)}
            {burned && <ellipse cx={1} cy={-1} rx={7} ry={3} fill="#1e130a" opacity={0.7} />}
          </g>
        );
      }
      case "led": {
        const spec = LED_SPEC[part.color ?? "rojo"];
        const g = burned ? 0 : rd?.brightness ?? 0;
        const color = burned ? "#4a4744" : spec.hex;
        return (
          <g>
            {g > 0.02 && <circle cx={0} cy={-21} r={9 + g * 16} fill={spec.glow} opacity={0.15 + g * 0.45} style={{ filter: "blur(4px)" }} />}
            <path d={`M${-f.half} 0 V-6 L-3 -10`} stroke={LEAD} strokeWidth={1.8} fill="none" />
            <path d={`M${f.half} 0 V-8 L3 -10`} stroke={LEAD} strokeWidth={1.8} fill="none" />
            <path d="M-7 -10 V-21 A7 7 0 0 1 7 -21 V-10 Z" fill={color} opacity={0.78 + g * 0.22} stroke={burned ? "#222" : "rgba(0,0,0,0.3)"} strokeWidth={0.6} />
            <path d="M-8.5 -10.5 H7.5" stroke={color} strokeWidth={3} />
            <ellipse cx={-2.5} cy={-20} rx={1.6} ry={3} fill="#fff" opacity={burned ? 0.15 : 0.5} />
            <text x={-f.half} y={9} textAnchor="middle" fontSize={6} fill="#c0392b">
              +
            </text>
          </g>
        );
      }
      case "interruptor":
        return (
          <g>
            <path d={`M${-f.half} 0 V-6 M${f.half} 0 V-6 M0 0 V-6`} stroke={LEAD} strokeWidth={1.8} />
            <rect x={-f.half - 4} y={-16} width={f.len + 8} height={11} rx={2} fill="#c7cbd0" stroke="#8f9397" strokeWidth={0.6} />
            <rect x={part.on ? 2 : -12} y={-20} width={10} height={7} rx={1.5} fill="#2d2f33" />
            <text x={0} y={-24} textAnchor="middle" fontSize={6.5} fill="rgb(var(--text-dim))">
              {part.on ? "ON" : "OFF"}
            </text>
          </g>
        );
      case "pulsador":
        return (
          <g>
            <path d={`M${-f.half} 0 V-6 M${f.half} 0 V-6`} stroke={LEAD} strokeWidth={1.8} />
            <rect x={-10} y={-19} width={20} height={14} rx={2} fill="#3a3d42" />
            <circle cx={0} cy={-12} r={part.on ? 4.5 : 5.5} fill={part.on ? "#a8322f" : "#d64545"} stroke="#6b1f1d" strokeWidth={0.6} />
          </g>
        );
      case "potenciometro": {
        const pos = part.pos ?? 0.5;
        const a = Math.PI * (1.25 - 1.5 * pos);
        return (
          <g>
            <path d={`M${-f.half} 0 V-8 M0 0 V-8 M${f.half} 0 V-8`} stroke={LEAD} strokeWidth={1.8} />
            <rect x={-f.half - 3} y={-31} width={f.len + 6} height={24} rx={3} fill={burned ? "#4a3a2e" : "#2e6bb5"} />
            <circle cx={0} cy={-19} r={8.5} fill="#d9dcdf" stroke="#8f9397" />
            <line x1={0} y1={-19} x2={Math.cos(a) * 7} y2={-19 - Math.sin(a) * 7} stroke="#333" strokeWidth={2} strokeLinecap="round" />
          </g>
        );
      }
      case "zumbador": {
        const on = !burned && rd?.on;
        return (
          <g>
            <path d={`M${-f.half} 0 V-6 M${f.half} 0 V-6`} stroke={LEAD} strokeWidth={1.8} />
            <circle cx={0} cy={-17} r={13} fill={burned ? "#3a3532" : "#1f2023"} />
            <circle cx={0} cy={-17} r={3} fill="#555" />
            <text x={-9} y={-22} fontSize={7} fill="#e8b13a">
              +
            </text>
            {on &&
              [16, 21].map((r, k) => (
                <path key={r} d={`M${r * 0.7} ${-17 - r * 0.7} A${r} ${r} 0 0 1 ${r * 0.7} ${-17 + r * 0.7}`} stroke="rgb(var(--accent-deep))" strokeWidth={1.4} fill="none">
                  <animate attributeName="opacity" values="1;0.1;1" dur="0.6s" begin={`${k * 0.3}s`} repeatCount="indefinite" />
                </path>
              ))}
          </g>
        );
      }
    }
  })();

  return (
    <g opacity={op}>
      <g transform={`translate(${f.mid.x} ${f.mid.y}) rotate(${f.ang})`}>
        {hl}
        {body}
      </g>
      {burned && part.type !== "interruptor" && part.type !== "pulsador" && <Smoke x={f.mid.x} y={f.mid.y - 22} />}
      {legs}
    </g>
  );
}

/** Corriente animada (puntos) por una pieza o un cable. */
export function FlowDots({ d, i, id }: { d: string; i: number; id: string }) {
  if (Math.abs(i) < 0.0005) return null;
  const dur = Math.max(0.5, Math.min(6, 0.06 / Math.abs(i)));
  return (
    <g pointerEvents="none">
      <path id={id} d={d} fill="none" />
      {Array.from({ length: 4 }, (_, k) => (
        <circle key={`${id}-${dur}-${k}`} r={1.9} fill="#f2c14e" stroke="#a07a10" strokeWidth={0.4}>
          <animateMotion dur={`${dur}s`} repeatCount="indefinite" begin={`${-(k * dur) / 4}s`}>
            <mpath href={`#${id}`} />
          </animateMotion>
        </circle>
      ))}
    </g>
  );
}

/** Ícono pequeño para la paleta. */
export function PaletteIcon({ type }: { type: PartType | "cable" }) {
  return (
    <svg viewBox="0 0 40 30" className="h-8 w-10" aria-hidden>
      {type === "bateria" && (
        <g>
          <rect x={12} y={4} width={16} height={24} rx={2} fill="#2b2f36" />
          <rect x={12} y={11} width={16} height={9} fill="#e8b13a" />
          <rect x={14} y={1} width={4} height={3} fill="#c7cbd0" />
          <rect x={22} y={1} width={4} height={3} fill="#c7cbd0" />
        </g>
      )}
      {type === "resistencia" && (
        <g>
          <path d="M2 15 H38" stroke={LEAD} strokeWidth={2} />
          <rect x={10} y={10} width={20} height={10} rx={4} fill="#e5cd9d" />
          {["#e8a33a", "#7a4ad6", "#5c3a1e", "#c9a13a"].map((c, i) => (
            <rect key={c} x={13 + i * 4} y={10} width={2.2} height={10} fill={c} />
          ))}
        </g>
      )}
      {type === "led" && (
        <g>
          <path d="M16 28 V18 M24 28 V20" stroke={LEAD} strokeWidth={2} />
          <path d="M13 18 V9 A7 7 0 0 1 27 9 V18 Z" fill="#e0383a" />
        </g>
      )}
      {type === "interruptor" && (
        <g>
          <rect x={6} y={10} width={28} height={10} rx={2} fill="#c7cbd0" />
          <rect x={20} y={6} width={9} height={7} rx={1.5} fill="#2d2f33" />
        </g>
      )}
      {type === "pulsador" && (
        <g>
          <rect x={10} y={7} width={20} height={16} rx={2} fill="#3a3d42" />
          <circle cx={20} cy={15} r={5} fill="#d64545" />
        </g>
      )}
      {type === "potenciometro" && (
        <g>
          <rect x={8} y={5} width={24} height={20} rx={3} fill="#2e6bb5" />
          <circle cx={20} cy={15} r={7} fill="#d9dcdf" />
          <path d="M20 15 L24 10" stroke="#333" strokeWidth={2} />
        </g>
      )}
      {type === "zumbador" && (
        <g>
          <circle cx={20} cy={15} r={11} fill="#1f2023" />
          <circle cx={20} cy={15} r={2.5} fill="#555" />
        </g>
      )}
      {type === "cable" && <path d="M5 24 C 12 2, 28 2, 35 24" stroke="#2f6fd6" strokeWidth={3} fill="none" strokeLinecap="round" />}
    </svg>
  );
}
