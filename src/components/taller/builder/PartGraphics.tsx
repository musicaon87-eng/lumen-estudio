"use client";

import { bandsFor, byName } from "@/lib/taller/codes";
import { GATE_IC, LED_SPEC, PART_INFO, holeXY, isSource, pinHoles, sourceVolts, type Part, type PartType } from "@/lib/taller/board";
import { capFarads, fmtC } from "@/lib/taller/sim";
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

  if (PART_INFO[part.type].dip) return <DipGraphic part={part} rd={rd} selected={selected} ghost={ghost} invalid={invalid} />;
  if (isSource(part.type)) {
    const pack = part.type === "portapilas";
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
        {pack ? (
          <g>
            <rect x={cx - 13} y={cy - 19} width={26} height={38} rx={3} fill="#2b2f36" stroke="#8f9397" strokeWidth={0.8} />
            {Array.from({ length: part.value }, (_, k) => (
              <rect key={k} x={cx - 10 + (k * 20) / part.value} y={cy - 16} width={20 / part.value - 1.5} height={32} rx={2} fill={k % 2 ? "#3f6fd1" : "#d9a72b"} />
            ))}
            <text x={cx} y={cy + 3} textAnchor="middle" fontSize={7} fontWeight={800} fill="#fff" stroke="#2b2f36" strokeWidth={2} paintOrder="stroke">
              {sourceVolts(part).toLocaleString("es")}V
            </text>
          </g>
        ) : (
          <g>
            <rect x={cx - 11} y={cy - 17} width={22} height={34} rx={3} fill="#2b2f36" stroke="#8f9397" strokeWidth={0.8} />
            <rect x={cx - 11} y={cy - 7} width={22} height={14} fill="#e8b13a" />
            <rect x={cx - 7} y={cy - 20} width={5} height={3} rx={1} fill="#c7cbd0" />
            <rect x={cx + 2} y={cy - 20} width={5} height={3} rx={1} fill="#c7cbd0" />
            <text x={cx} y={cy + 3} textAnchor="middle" fontSize={7.5} fontWeight={800} fill="#2b2f36">
              {part.value.toLocaleString("es")}V
            </text>
          </g>
        )}
        <text x={cx - 6} y={cy - 9} textAnchor="middle" fontSize={6} fill="#f3d58a">
          +
        </text>
        {legs}
      </g>
    );
  }

  const body = (() => {
    switch (part.type) {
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
      case "ldr": {
        const light = part.pos ?? 0.7;
        return (
          <g>
            <path d={`M${-f.half} 0 V-6 M${f.half} 0 V-6`} stroke={LEAD} strokeWidth={1.8} />
            <circle cx={0} cy={-15} r={10} fill={burned ? "#4a3a2e" : "#e9dccb"} stroke="#b9a68a" />
            <path d="M-6 -20 H5 V-17 H-5 V-14 H5 V-11 H-6" stroke="#c45a2a" strokeWidth={1.4} fill="none" />
            <circle cx={0} cy={-15} r={12 + light * 8} fill="#ffd54a" opacity={light * 0.25} />
          </g>
        );
      }
      case "termistor":
        return (
          <g>
            <path d={`M${-f.half} 0 V-6 L-3 -9 M${f.half} 0 V-6 L3 -9`} stroke={LEAD} strokeWidth={1.8} fill="none" />
            <ellipse cx={0} cy={-15} rx={8} ry={8.5} fill={burned ? "#2e2a28" : "#2f5a8a"} />
            <text x={0} y={-12.5} textAnchor="middle" fontSize={6} fontWeight={800} fill="#f1f4f8">
              103
            </text>
            <text x={0} y={-27} textAnchor="middle" fontSize={6.5} fill="#c0392b" fontWeight={700}>
              {Math.round((part.pos ?? 0.25) * 100)}°C
            </text>
          </g>
        );
      case "fusible":
        return (
          <g>
            <path d={`M${-f.half} 0 V-6 M${f.half} 0 V-6`} stroke={LEAD} strokeWidth={1.8} />
            <rect x={-f.half - 2} y={-15} width={f.len + 4} height={10} rx={2} fill="#e8f1f6" opacity={0.8} stroke="#aac0cc" />
            <rect x={-f.half - 4} y={-16} width={7} height={12} rx={1.5} fill="#c7cbd0" />
            <rect x={f.half - 3} y={-16} width={7} height={12} rx={1.5} fill="#c7cbd0" />
            {burned ? <path d="M-14 -10 L-2 -11 M3 -9 L14 -10" stroke="#3a2e24" strokeWidth={1.2} /> : <path d="M-14 -10 Q0 -13 14 -10" stroke="#8f9397" strokeWidth={0.9} fill="none" />}
            {burned && <ellipse cx={0} cy={-10} rx={9} ry={4} fill="#1e130a" opacity={0.35} />}
            <text x={0} y={-19} textAnchor="middle" fontSize={6} fill="rgb(var(--text-dim))">
              {part.value >= 1 ? `${part.value} A` : `${part.value * 1000} mA`}
            </text>
          </g>
        );
      case "motor": {
        const spin = !burned && rd?.on ? rd.brightness : 0;
        return (
          <g>
            <path d={`M${-f.half} 0 V-8 M${f.half} 0 V-8`} stroke={LEAD} strokeWidth={1.8} />
            <rect x={-18} y={-32} width={36} height={24} rx={11} fill="#c7cbd0" stroke="#8f9397" />
            <rect x={-18} y={-32} width={8} height={24} rx={4} fill="#e8b13a" />
            <g transform="translate(0 -20)">
              <circle r={7} fill="#8f9397" />
              <g>
                <path d="M0 -7 V7 M-7 0 H7" stroke="#3a3d42" strokeWidth={2} />
                {spin > 0 && <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur={`${Math.max(0.12, 1.2 - spin)}s`} repeatCount="indefinite" />}
              </g>
            </g>
          </g>
        );
      }
      case "rele": {
        const on = !burned && !!rd?.on;
        return (
          <g>
            <path d={`M${-f.half} 0 V-6`} stroke={LEAD} strokeWidth={1.8} />
            {[1, 3, 4].map((k) => (
              <path key={k} d={`M${-f.half + (k * f.len) / 5} 0 V-6`} stroke={LEAD} strokeWidth={1.8} />
            ))}
            <path d={`M${f.half} 0 V-6`} stroke={LEAD} strokeWidth={1.8} />
            <rect x={-f.half - 4} y={-34} width={f.len + 8} height={28} rx={3} fill={burned ? "#3a3532" : "#2f6fd6"} />
            <text x={0} y={-22} textAnchor="middle" fontSize={7} fontWeight={800} fill="#fff">
              RELÉ
            </text>
            <text x={0} y={-12} textAnchor="middle" fontSize={6} fill={on ? "#ffe08a" : "#dfe8ff"}>
              {on ? "COM→NO ●" : "COM→NC"}
            </text>
          </g>
        );
      }
      case "diodo":
      case "zener":
        return (
          <g>
            <path d={`M${-f.half} 0 H${f.half}`} stroke={LEAD} strokeWidth={1.8} />
            <rect x={-11} y={-5} width={22} height={10} rx={3} fill={burned ? "#2e2a28" : part.type === "zener" ? "#d84a3a" : "#1f1f1f"} />
            <rect x={6} y={-5} width={3} height={10} fill={part.type === "zener" ? "#1f1f1f" : "#c7cbd0"} />
          </g>
        );
      case "transistor":
        return (
          <g>
            <path d={`M${-f.half} 0 V-8 M0 0 V-8 M${f.half} 0 V-8`} stroke={LEAD} strokeWidth={1.8} />
            <path d={`M${-f.half - 3} -8 H${f.half + 3} V-20 A${f.half + 3} ${f.half + 3} 0 0 0 ${-f.half - 3} -20 Z`} fill={burned ? "#2e2a28" : "#2a2a2d"} />
            <text x={0} y={-14} textAnchor="middle" fontSize={5} fill="#cfcfcf">
              2N2222
            </text>
            {["C", "B", "E"].map((t, k) => (
              <text key={t} x={-f.half + k * f.half} y={9} textAnchor="middle" fontSize={6} fill="rgb(var(--text-dim))">
                {t}
              </text>
            ))}
          </g>
        );
      case "ledrgb": {
        const ex = rd?.extra ?? {};
        const br = burned ? [0, 0, 0] : [Number(ex.br ?? 0), Number(ex.bg ?? 0), Number(ex.bb ?? 0)];
        const mix = `rgb(${Math.round(80 + 175 * br[0])}, ${Math.round(80 + 175 * br[1])}, ${Math.round(80 + 175 * br[2])})`;
        const g = Math.max(...br);
        return (
          <g>
            {g > 0.02 && <circle cx={0} cy={-22} r={10 + g * 16} fill={mix} opacity={0.2 + g * 0.45} style={{ filter: "blur(4px)" }} />}
            {[0, 1, 2, 3].map((k) => (
              <path key={k} d={`M${-f.half + (k * f.len) / 3} 0 V-10`} stroke={LEAD} strokeWidth={1.6} />
            ))}
            <path d="M-11 -10 V-22 A11 11 0 0 1 11 -22 V-10 Z" fill={g > 0.02 ? mix : "#ececec"} opacity={0.9} stroke="rgba(0,0,0,0.25)" strokeWidth={0.6} />
            <text x={-f.half} y={9} textAnchor="middle" fontSize={5.5} fill="#c0392b">
              R
            </text>
            <text x={-f.half + f.len / 3} y={9} textAnchor="middle" fontSize={5.5} fill="rgb(var(--text-dim))">
              −
            </text>
            <text x={-f.half + (2 * f.len) / 3} y={9} textAnchor="middle" fontSize={5.5} fill="#2fa45a">
              G
            </text>
            <text x={f.half} y={9} textAnchor="middle" fontSize={5.5} fill="#2f6fd6">
              B
            </text>
          </g>
        );
      }
      case "capacitor": {
        const charge = burned ? 0 : Math.max(0, Math.min(1, Math.abs(rd?.v ?? 0) / 9));
        return (
          <g>
            <path d={`M${-f.half} 0 V-8 M${f.half} 0 V-8`} stroke={LEAD} strokeWidth={1.8} />
            <rect x={-10} y={-34} width={20} height={26} rx={3} fill={burned ? "#4a3a2e" : "#2f4fa8"} />
            <rect x={3} y={-34} width={6} height={26} fill={burned ? "#5a4a3e" : "#b9c6e8"} />
            <text x={6} y={-24} textAnchor="middle" fontSize={6} fill="#2f4fa8" fontWeight={800}>
              −
            </text>
            <rect x={-8} y={-10 - 22 * charge} width={3} height={22 * charge} fill="#f2c14e" opacity={0.9} />
            {burned && <path d="M-10 -34 Q0 -42 10 -34" fill="#4a3a2e" />}
            <text x={0} y={-38} textAnchor="middle" fontSize={6} fill="rgb(var(--text-dim))">
              {fmtC(capFarads(part)).replace(",0", "")}
            </text>
          </g>
        );
      }
      case "ceramico":
        return (
          <g>
            <path d={`M${-f.half} 0 V-8 M${f.half} 0 V-8`} stroke={LEAD} strokeWidth={1.8} />
            <ellipse cx={0} cy={-15} rx={10} ry={9} fill={burned ? "#4a3a2e" : "#e8a33b"} />
            <text x={0} y={-12.5} textAnchor="middle" fontSize={6.5} fontWeight={800} fill="#6b3d0a">
              {ceramicCode(part.value)}
            </text>
          </g>
        );
      case "ic7805":
        return (
          <g>
            <path d={`M${-f.half} 0 V-8 M0 0 V-8 M${f.half} 0 V-8`} stroke={LEAD} strokeWidth={1.8} />
            <rect x={-f.half - 4} y={-38} width={f.len + 8} height={14} rx={2} fill="#b9bdc2" stroke="#8f9397" strokeWidth={0.6} />
            <circle cx={0} cy={-31} r={3} fill="#f3f1ec" />
            <rect x={-f.half - 3} y={-25} width={f.len + 6} height={17} rx={1.5} fill={burned ? "#2e2a28" : "#2a2a2d"} />
            <text x={0} y={-14} textAnchor="middle" fontSize={6} fontWeight={800} fill="#e8e8e8">
              7805
            </text>
          </g>
        );
      default:
        return null;
    }
  })();

  return (
    <g opacity={op}>
      <g transform={`translate(${f.mid.x} ${f.mid.y}) rotate(${f.ang})`}>
        {hl}
        {body}
      </g>
      {burned && part.type !== "interruptor" && part.type !== "pulsador" && part.type !== "fusible" && <Smoke x={f.mid.x} y={f.mid.y - 22} />}
      {legs}
    </g>
  );
}

/** Código de 3 cifras de un cerámico (valor en nF → pF). */
export function ceramicCode(nF: number) {
  const pF = Math.round(nF * 1000);
  if (pF < 100) return String(pF);
  const exp = Math.floor(Math.log10(pF)) - 1;
  return `${Math.round(pF / 10 ** exp)}${exp}`;
}

/** Integrado DIP a caballo sobre la canaleta: muesca a la izquierda, pata 1 abajo a la izquierda. */
function DipGraphic({ part, rd, selected, ghost, invalid }: { part: Part; rd?: PartReading; selected?: boolean; ghost?: boolean; invalid?: boolean }) {
  const pins = pinHoles(part).map((h) => holeXY(h.c, h.r));
  const half = pins.length / 2;
  const x0 = pins[0].x - 7,
    x1 = pins[half - 1].x + 7;
  const yTop = pins[pins.length - 1].y,
    yBot = pins[0].y;
  const burned = !!part.burned;
  const label = part.type === "ic555" ? "NE555" : part.type === "lm358" ? "LM358" : GATE_IC[part.gate ?? "AND"];
  const out = part.type === "ic555" && !burned && !!rd?.extra?.q;
  return (
    <g opacity={ghost ? 0.55 : 1}>
      {selected && <rect x={x0 - 5} y={yTop - 8} width={x1 - x0 + 10} height={yBot - yTop + 16} rx={6} fill="rgb(var(--accent) / 0.12)" stroke={SEL} strokeDasharray="4 3" strokeWidth={1.4} />}
      {pins.map((p, i) => (
        <rect key={i} x={p.x - 2} y={i < half ? p.y - 8 : p.y} width={4} height={8} fill="#c7cbd0" />
      ))}
      <rect x={x0} y={yTop + 6} width={x1 - x0} height={yBot - yTop - 12} rx={2} fill={burned ? "#3a2e28" : "#2a2a2d"} />
      <path d={`M${x0} ${(yTop + yBot) / 2 - 4} A4 4 0 0 1 ${x0} ${(yTop + yBot) / 2 + 4}`} fill="#4a4a4f" />
      <circle cx={x0 + 4} cy={yBot - 10} r={1.6} fill="#5a5a5f" />
      <text x={(x0 + x1) / 2 + 2} y={(yTop + yBot) / 2 + 2.5} textAnchor="middle" fontSize={7} fontWeight={800} fill="#e8e8e8">
        {label}
      </text>
      {part.type === "ic555" && <circle cx={x1 - 5} cy={yTop + 10} r={2.2} fill={out ? "#ff5a4f" : "#5a3a3a"} />}
      {pins.map((p, i) => (
        <rect key={`h${i}`} x={p.x - 2.2} y={p.y - 2.2} width={4.4} height={4.4} rx={1} fill={invalid ? "#d64545" : "#4b4741"} />
      ))}
      {burned && <Smoke x={(x0 + x1) / 2} y={yTop} />}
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
      {type === "portapilas" && (
        <g>
          <rect x={8} y={5} width={24} height={20} rx={2} fill="#2b2f36" />
          {[0, 1, 2, 3].map((k) => (
            <rect key={k} x={10} y={7 + k * 4.2} width={20} height={3.4} rx={1.5} fill={k % 2 ? "#3f6fd1" : "#d9a72b"} />
          ))}
        </g>
      )}
      {type === "ldr" && (
        <g>
          <circle cx={20} cy={14} r={10} fill="#e9dccb" stroke="#b9a68a" />
          <path d="M13 9 H27 V12 H13 V15 H27 V18 H13" stroke="#c45a2a" strokeWidth={1.4} fill="none" />
        </g>
      )}
      {type === "termistor" && (
        <g>
          <path d="M17 28 V18 M23 28 V18" stroke={LEAD} strokeWidth={2} />
          <ellipse cx={20} cy={12} rx={8} ry={9} fill="#2f5a8a" />
        </g>
      )}
      {type === "fusible" && (
        <g>
          <rect x={8} y={10} width={24} height={10} rx={2} fill="#e8f1f6" stroke="#aac0cc" />
          <rect x={5} y={9} width={6} height={12} rx={1} fill="#c7cbd0" />
          <rect x={29} y={9} width={6} height={12} rx={1} fill="#c7cbd0" />
        </g>
      )}
      {type === "motor" && (
        <g>
          <rect x={6} y={6} width={24} height={18} rx={8} fill="#c7cbd0" />
          <rect x={6} y={6} width={6} height={18} rx={3} fill="#e8b13a" />
          <path d="M30 15 H37" stroke="#8f9397" strokeWidth={3} />
        </g>
      )}
      {type === "rele" && (
        <g>
          <rect x={6} y={5} width={28} height={20} rx={2} fill="#2f6fd6" />
          <text x={20} y={18} textAnchor="middle" fontSize={6.5} fontWeight={800} fill="#fff">
            RELÉ
          </text>
        </g>
      )}
      {(type === "diodo" || type === "zener") && (
        <g>
          <path d="M2 15 H38" stroke={LEAD} strokeWidth={2} />
          <rect x={12} y={10} width={16} height={10} rx={3} fill={type === "zener" ? "#d84a3a" : "#1f1f1f"} />
          <rect x={23} y={10} width={3} height={10} fill={type === "zener" ? "#1f1f1f" : "#c7cbd0"} />
        </g>
      )}
      {type === "transistor" && (
        <g>
          <path d="M14 28 V18 M20 28 V18 M26 28 V18" stroke={LEAD} strokeWidth={2} />
          <path d="M10 18 H30 V12 A10 10 0 0 0 10 12 Z" fill="#2a2a2d" />
        </g>
      )}
      {type === "ledrgb" && (
        <g>
          <path d="M14 28 V18 M18 28 V18 M22 28 V18 M26 28 V18" stroke={LEAD} strokeWidth={1.6} />
          <path d="M12 18 V9 A8 8 0 0 1 28 9 V18 Z" fill="url(#rgbg)" />
          <defs>
            <linearGradient id="rgbg" x1="0" x2="1">
              <stop offset="0" stopColor="#e0383a" />
              <stop offset="0.5" stopColor="#2fa45a" />
              <stop offset="1" stopColor="#2f6fd6" />
            </linearGradient>
          </defs>
        </g>
      )}
      {type === "capacitor" && (
        <g>
          <path d="M17 28 V22 M23 28 V22" stroke={LEAD} strokeWidth={2} />
          <rect x={12} y={2} width={16} height={21} rx={2} fill="#2f4fa8" />
          <rect x={23} y={2} width={4} height={21} fill="#b9c6e8" />
        </g>
      )}
      {type === "ceramico" && (
        <g>
          <path d="M17 28 V20 M23 28 V20" stroke={LEAD} strokeWidth={2} />
          <ellipse cx={20} cy={12} rx={10} ry={9} fill="#e8a33b" />
        </g>
      )}
      {type === "ic7805" && (
        <g>
          <rect x={10} y={2} width={20} height={8} rx={1} fill="#b9bdc2" />
          <rect x={11} y={10} width={18} height={12} fill="#2a2a2d" />
          <path d="M14 22 V28 M20 22 V28 M26 22 V28" stroke={LEAD} strokeWidth={2} />
        </g>
      )}
      {(type === "ic555" || type === "logica" || type === "lm358") && (
        <g>
          {[0, 1, 2, 3].map((k) => (
            <g key={k}>
              <rect x={9 + k * 6.5} y={3} width={2.6} height={4} fill={LEAD} />
              <rect x={9 + k * 6.5} y={23} width={2.6} height={4} fill={LEAD} />
            </g>
          ))}
          <rect x={6} y={7} width={28} height={16} rx={1.5} fill="#2a2a2d" />
          <text x={20} y={18} textAnchor="middle" fontSize={6} fontWeight={800} fill="#e8e8e8">
            {type === "ic555" ? "555" : type === "logica" ? "74HC" : "358"}
          </text>
        </g>
      )}
    </svg>
  );
}
