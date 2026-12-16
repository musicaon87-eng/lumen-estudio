"use client";

import { useRef } from "react";
import { angleOf, dist, shapePath } from "@/lib/mesa/geometry";
import {
  CART,
  COMPASS,
  ESC,
  PROT,
  RULER,
  compassPoints,
  magnetize,
  normDeg,
  rotateHandle,
  snapRotation,
  toWorld,
  type Instrument,
} from "@/lib/mesa/instruments";
import { STYLE_INFO, type LineStyle, type Pt, type Shape } from "@/lib/mesa/types";
import { PAPER } from "../paper";

type Mode = "move" | "rotate" | "open" | "trace" | "pinch";

interface Drag {
  id: string;
  mode: Mode;
  start: Pt;
  ins: Instrument;
  pointers: Map<number, Pt>;
  /** rotate: ángulo inicial del puntero respecto al pivote */
  a0?: number;
  /** trace: último ángulo y barrido acumulado (grados) */
  last?: number;
  sweep?: number;
  /** pinch */
  pa0?: number;
  pc0?: Pt;
}

const DEG = 180 / Math.PI;
const PLASTIC: Record<string, { fill: string; edge: string; ink: string }> = {
  regla: { fill: "#D9EAF3", edge: "#6F9CB6", ink: "#23394A" },
  escuadra: { fill: "#DCEFE6", edge: "#6EA58E", ink: "#1F3D31" },
  cartabon: { fill: "#F4E4D3", edge: "#C08B5C", ink: "#4A2F18" },
  transportador: { fill: "#E3E0F2", edge: "#8B80BD", ink: "#2C2650" },
};

export interface InstrumentsProps {
  items: Instrument[];
  onChange: (items: Instrument[]) => void;
  /** se llama al soltar (para guardar) */
  onCommit?: (items: Instrument[]) => void;
  toMm: (cx: number, cy: number) => Pt | null;
  /** mm que mide un píxel en pantalla (para que las asas sean tocables) */
  mmPerPx: number;
  /** engancha la aguja del compás a puntos notables */
  snapPoint: (p: Pt) => Pt;
  onArc: (s: Shape) => void;
  arcStyle: LineStyle;
  onReadout: (t: string | null) => void;
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  /** toque sin arrastre sobre el plástico: se dibuja «a través» (es transparente) */
  onTapThrough?: (p: Pt) => void;
}

/** Instrumentos de dibujo sobre la lámina: se arrastran, giran (asa o dos dedos) y el compás traza arcos al girar. */
export function Instruments({ items, onChange, onCommit, toMm, mmPerPx, snapPoint, onArc, arcStyle, onReadout, selectedId, onSelect, onTapThrough }: InstrumentsProps) {
  const drag = useRef<Drag | null>(null);
  const tracePreview = useRef<{ c: Pt; r: number; a0: number; sweep: number } | null>(null);
  const hr = Math.max(2.6, 13 * mmPerPx); // radio de las asas en mm (≈ 26 px de diámetro)

  const update = (ins: Instrument) => onChange(items.map((x) => (x.id === ins.id ? ins : x)));

  const begin = (e: React.PointerEvent<SVGGElement>, ins: Instrument, mode: Mode) => {
    e.stopPropagation();
    e.preventDefault();
    const p = toMm(e.clientX, e.clientY);
    if (!p) return;
    onSelect(ins.id);
    const d = drag.current;
    // segundo dedo sobre el mismo instrumento → girar con dos dedos
    if (d && d.id === ins.id && d.pointers.size === 1 && ins.kind !== "compas") {
      d.pointers.set(e.pointerId, p);
      const [a, b] = [...d.pointers.values()];
      d.mode = "pinch";
      d.ins = items.find((x) => x.id === ins.id) ?? ins;
      d.pa0 = Math.atan2(b.y - a.y, b.x - a.x) * DEG;
      d.pc0 = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
      return;
    }
    (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
    const next: Drag = { id: ins.id, mode, start: p, ins, pointers: new Map([[e.pointerId, p]]) };
    if (mode === "rotate") next.a0 = angleOf({ x: ins.x, y: ins.y }, p) * DEG;
    if (mode === "trace") {
      next.last = angleOf({ x: ins.x, y: ins.y }, p) * DEG;
      next.sweep = 0;
    }
    drag.current = next;
  };

  const move = (e: React.PointerEvent<SVGGElement>) => {
    const d = drag.current;
    if (!d) return;
    e.stopPropagation();
    const p = toMm(e.clientX, e.clientY);
    if (!p || !d.pointers.has(e.pointerId)) return;
    d.pointers.set(e.pointerId, p);
    const ins = d.ins;
    switch (d.mode) {
      case "pinch": {
        if (d.pointers.size < 2) return;
        const [a, b] = [...d.pointers.values()];
        const ang = Math.atan2(b.y - a.y, b.x - a.x) * DEG;
        const c = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
        const dr = normDeg(ang - (d.pa0 ?? 0));
        const rot = snapRotation(ins.rot + dr);
        const real = ((rot - ins.rot) * Math.PI) / 180;
        // girar el origen alrededor del centro de los dedos y seguir su desplazamiento
        const ox = ins.x - (d.pc0?.x ?? 0), oy = ins.y - (d.pc0?.y ?? 0);
        const nx = c.x + ox * Math.cos(real) - oy * Math.sin(real);
        const ny = c.y + ox * Math.sin(real) + oy * Math.cos(real);
        update({ ...ins, x: nx, y: ny, rot });
        onReadout(`Giro ${fmtDeg(rot)}`);
        return;
      }
      case "move": {
        if (ins.kind === "compas") {
          const q = snapPoint({ x: ins.x + p.x - d.start.x, y: ins.y + p.y - d.start.y });
          update({ ...ins, x: q.x, y: q.y });
          onReadout(`Aguja en (${Math.round(q.x)}, ${Math.round(q.y)}) mm`);
          return;
        }
        const moved = { ...ins, x: ins.x + p.x - d.start.x, y: ins.y + p.y - d.start.y };
        const mag = magnetize(moved, items);
        update(mag);
        onReadout(mag !== moved ? "Apoyada: desliza a lo largo del borde" : null);
        return;
      }
      case "rotate": {
        const a = angleOf({ x: ins.x, y: ins.y }, p) * DEG;
        const rot = snapRotation(ins.rot + normDeg(a - (d.a0 ?? 0)));
        update({ ...ins, rot });
        onReadout(`Giro ${fmtDeg(rot)}`);
        return;
      }
      case "open": {
        const sp = snapPoint(p);
        const raw = dist({ x: ins.x, y: ins.y }, sp);
        const open = sp === p ? Math.max(3, Math.round(raw * 2) / 2) : raw;
        const rot = angleOf({ x: ins.x, y: ins.y }, sp) * DEG;
        update({ ...ins, open, rot });
        onReadout(`Abertura ${fmtMm(open)} mm (radio)`);
        return;
      }
      case "trace": {
        const a = angleOf({ x: ins.x, y: ins.y }, p) * DEG;
        const step = normDeg(a - (d.last ?? a));
        d.last = a;
        d.sweep = Math.max(-360, Math.min(360, (d.sweep ?? 0) + step));
        const rot = ins.rot + d.sweep;
        tracePreview.current = { c: { x: ins.x, y: ins.y }, r: ins.open ?? 30, a0: ins.rot, sweep: d.sweep };
        onChange(items.map((x) => (x.id === ins.id ? { ...x, rot } : x)));
        onReadout(`Trazando: ${Math.round(Math.abs(d.sweep))}° · r = ${fmtMm(ins.open ?? 30)} mm`);
        return;
      }
    }
  };

  const end = (e: React.PointerEvent<SVGGElement>) => {
    const d = drag.current;
    if (!d) return;
    e.stopPropagation();
    d.pointers.delete(e.pointerId);
    if (d.mode === "pinch" && d.pointers.size === 1) {
      // vuelve a arrastre con el dedo que queda
      const [rest] = [...d.pointers.values()];
      const cur = items.find((x) => x.id === d.id);
      if (cur) drag.current = { id: d.id, mode: "move", start: rest, ins: cur, pointers: d.pointers };
      return;
    }
    if (d.pointers.size) return;
    if (d.mode === "move" && d.ins.kind !== "compas") {
      const p = toMm(e.clientX, e.clientY);
      const cur = items.find((x) => x.id === d.id);
      if (p && cur && Math.hypot(p.x - d.start.x, p.y - d.start.y) < 1 && Math.hypot(cur.x - d.ins.x, cur.y - d.ins.y) < 0.5) {
        // fue un toque, no un arrastre: lo recibe la hoja
        onChange(items.map((x) => (x.id === d.id ? d.ins : x)));
        drag.current = null;
        onReadout(null);
        onTapThrough?.(p);
        return;
      }
    }
    if (d.mode === "trace") {
      const ins = d.ins;
      const sweep = d.sweep ?? 0;
      tracePreview.current = null;
      if (Math.abs(sweep) >= 3) {
        const r = ins.open ?? 30;
        const c = { x: ins.x, y: ins.y };
        onChange(items.map((x) => (x.id === ins.id ? { ...x, rot: normDeg(ins.rot + sweep) } : x)));
        onArc(Math.abs(sweep) >= 356 ? { kind: "circle", c, r, style: arcStyle } : { kind: "arc", c, r, a0: (ins.rot * Math.PI) / 180, d: (sweep * Math.PI) / 180, style: arcStyle });
      }
    }
    drag.current = null;
    onReadout(null);
    onCommit?.(items);
  };

  const handlers = { onPointerMove: move, onPointerUp: end, onPointerCancel: end };
  const preview = tracePreview.current;

  return (
    <g>
      {items.map((ins) => {
        const sel = ins.id === selectedId;
        if (ins.kind === "compas") return <CompassView key={ins.id} ins={ins} hr={hr} sel={sel} begin={begin} handlers={handlers} />;
        const c = PLASTIC[ins.kind];
        const rh = rotateHandle(ins.kind);
        const rw = toWorld(ins, rh);
        return (
          <g key={ins.id} {...handlers}>
            <g
              transform={`translate(${ins.x} ${ins.y}) rotate(${ins.rot})`}
              onPointerDown={(e) => begin(e, ins, "move")}
              style={{ cursor: "grab", pointerEvents: ins.locked ? "none" : "auto", touchAction: "none" }}
            >
              {ins.kind === "regla" && <RulerBody c={c} />}
              {ins.kind === "escuadra" && <SquareBody c={c} />}
              {ins.kind === "cartabon" && <CartabonBody c={c} />}
              {ins.kind === "transportador" && <ProtractorBody c={c} />}
              {sel && <SelOutline kind={ins.kind} />}
            </g>
            {/* asa de giro */}
            <g onPointerDown={(e) => begin(e, ins, "rotate")} style={{ cursor: "alias", touchAction: "none" }} aria-label="Girar">
              <circle cx={rw.x} cy={rw.y} r={hr} fill="transparent" />
              <circle cx={rw.x} cy={rw.y} r={hr * 0.62} fill="#FFFFFF" fillOpacity={0.92} stroke={sel ? PAPER.guide : c.edge} strokeWidth={0.35} />
              <path d={rotIcon(rw, hr * 0.36)} fill="none" stroke={sel ? PAPER.guide : c.ink} strokeWidth={0.32} strokeLinecap="round" />
            </g>
            {ins.locked && <LockBadge at={toWorld(ins, { x: rh.x - hr * 1.7, y: rh.y })} r={hr * 0.5} />}
          </g>
        );
      })}
      {preview && (
        <path
          d={shapePath(
            Math.abs(preview.sweep) >= 356
              ? { kind: "circle", c: preview.c, r: preview.r, style: arcStyle }
              : { kind: "arc", c: preview.c, r: preview.r, a0: (preview.a0 * Math.PI) / 180, d: (preview.sweep * Math.PI) / 180, style: arcStyle },
          )}
          fill="none"
          stroke={PAPER.ink}
          strokeOpacity={0.75}
          strokeWidth={STYLE_INFO[arcStyle].width}
          strokeDasharray={STYLE_INFO[arcStyle].dash}
          strokeLinecap="round"
          pointerEvents="none"
        />
      )}
    </g>
  );
}

const fmtDeg = (d: number) => `${Math.round(normDeg(d) * 2) / 2}°`.replace(".", ",");
const fmtMm = (n: number) => (Math.abs(n - Math.round(n)) < 0.05 ? String(Math.round(n)) : n.toFixed(1).replace(".", ","));

function rotIcon(c: Pt, r: number) {
  const a1 = -0.2 * Math.PI, a2 = 1.25 * Math.PI;
  const p1 = { x: c.x + r * Math.cos(a1), y: c.y + r * Math.sin(a1) };
  const p2 = { x: c.x + r * Math.cos(a2), y: c.y + r * Math.sin(a2) };
  return `M ${p1.x} ${p1.y} A ${r} ${r} 0 1 1 ${p2.x} ${p2.y} M ${p1.x} ${p1.y} l ${r * 0.55} ${-r * 0.05} M ${p1.x} ${p1.y} l ${r * 0.1} ${-r * 0.55}`;
}

function LockBadge({ at, r }: { at: Pt; r: number }) {
  return (
    <g pointerEvents="none">
      <circle cx={at.x} cy={at.y} r={r * 1.2} fill="#FFFFFF" fillOpacity={0.9} />
      <rect x={at.x - r * 0.6} y={at.y - r * 0.1} width={r * 1.2} height={r * 0.85} rx={r * 0.15} fill={PAPER.inkSoft} />
      <path d={`M ${at.x - r * 0.38} ${at.y - r * 0.1} v ${-r * 0.3} a ${r * 0.38} ${r * 0.38} 0 0 1 ${r * 0.76} 0 v ${r * 0.3}`} fill="none" stroke={PAPER.inkSoft} strokeWidth={r * 0.16} />
    </g>
  );
}

function SelOutline({ kind }: { kind: Instrument["kind"] }) {
  const common = { fill: "none", stroke: PAPER.guide, strokeWidth: 0.45, strokeDasharray: "2 1.2", pointerEvents: "none" as const };
  if (kind === "regla") return <rect x={-0.8} y={-0.8} width={RULER.len + 1.6} height={RULER.w + 1.6} rx={1.6} {...common} />;
  if (kind === "escuadra") return <path d={`M -1 1 L ${ESC.leg + 2.4} 1 L -1 ${-ESC.leg - 2.4} Z`} {...common} />;
  if (kind === "cartabon") return <path d={`M -1 1 L ${CART.long + 2.4} 1 L -1 ${-CART.short - 2.4} Z`} {...common} />;
  if (kind === "transportador") return <path d={`M ${-PROT.r - 4} ${PROT.base + 1} L ${-PROT.r - 4} 0 A ${PROT.r + 4} ${PROT.r + 4} 0 0 1 ${PROT.r + 4} 0 L ${PROT.r + 4} ${PROT.base + 1} Z`} {...common} />;
  return null;
}

/* ---------------------------------------------------------------- cuerpos */
type Col = { fill: string; edge: string; ink: string };

function RulerBody({ c }: { c: Col }) {
  const ticks = [];
  for (let i = 0; i <= RULER.cm * 10; i++) {
    const x = RULER.zero + i;
    const len = i % 10 === 0 ? 5 : i % 5 === 0 ? 3.4 : 2;
    ticks.push(<line key={i} x1={x} y1={0} x2={x} y2={len} stroke={c.ink} strokeWidth={i % 10 === 0 ? 0.2 : 0.12} />);
  }
  return (
    <g>
      <rect x={0.3} y={0.6} width={RULER.len} height={RULER.w} rx={1.2} fill="#000" fillOpacity={0.06} />
      <rect width={RULER.len} height={RULER.w} rx={1.2} fill={c.fill} fillOpacity={0.62} stroke={c.edge} strokeWidth={0.3} />
      <rect y={RULER.w - 4} width={RULER.len} height={4} fill={c.edge} fillOpacity={0.12} />
      <line x1={0} y1={0.15} x2={RULER.len} y2={0.15} stroke={c.edge} strokeWidth={0.3} />
      {ticks}
      {Array.from({ length: RULER.cm + 1 }, (_, k) => (
        <text key={k} x={RULER.zero + k * 10} y={8.4} fontSize={2.7} textAnchor="middle" fill={c.ink} style={{ fontFamily: "var(--font-sans)", fontWeight: 600 }}>
          {k}
        </text>
      ))}
      <text x={RULER.zero + 2} y={RULER.w - 5.6} fontSize={2.1} fill={c.ink} fillOpacity={0.7} style={{ fontFamily: "var(--font-sans)", letterSpacing: "0.08em" }}>
        cm · mm · borde de trazo arriba
      </text>
    </g>
  );
}

function legTicks(len: number, c: Col, along: "x" | "y", from = 4) {
  const out = [];
  for (let i = 0; i <= len - from - 6; i++) {
    const t = from + i;
    const l = i % 10 === 0 ? 3.2 : i % 5 === 0 ? 2.2 : 1.2;
    out.push(
      along === "x" ? (
        <line key={`x${i}`} x1={t} y1={0} x2={t} y2={-l} stroke={c.ink} strokeWidth={0.11} />
      ) : (
        <line key={`y${i}`} x1={0} y1={-t} x2={l} y2={-t} stroke={c.ink} strokeWidth={0.11} />
      ),
    );
  }
  return out;
}

function TriangleBody({ a, b, c, labels }: { a: number; b: number; c: Col; labels: { x: number; y: number; t: string }[] }) {
  // a = cateto horizontal, b = cateto vertical
  const o = 11; // margen del hueco interior
  const hole = `M ${o} ${-o} L ${a * 0.6} ${-o} L ${o} ${-b * 0.6} Z`;
  return (
    <g>
      <path d={`M 0.4 0.7 L ${a + 0.4} 0.7 L 0.4 ${-b + 0.7} Z`} fill="#000" fillOpacity={0.06} />
      <path d={`M 0 0 L ${a} 0 L 0 ${-b} Z ${hole}`} fill={c.fill} fillOpacity={0.6} fillRule="evenodd" stroke={c.edge} strokeWidth={0.3} strokeLinejoin="round" />
      {legTicks(a, c, "x")}
      {legTicks(b, c, "y")}
      <path d={`M 6 0 A 6 6 0 0 0 0 -6`} fill="none" stroke={c.ink} strokeWidth={0.15} />
      <rect x={1.4} y={-3.4} width={2} height={2} fill="none" stroke={c.ink} strokeWidth={0.15} />
      {labels.map((l, i) => (
        <text key={i} x={l.x} y={l.y} fontSize={2.8} fill={c.ink} textAnchor="middle" style={{ fontFamily: "var(--font-sans)", fontWeight: 700 }}>
          {l.t}
        </text>
      ))}
    </g>
  );
}

function SquareBody({ c }: { c: Col }) {
  return <TriangleBody a={ESC.leg} b={ESC.leg} c={c} labels={[{ x: ESC.leg - 15, y: -3.4, t: "45°" }, { x: 5.4, y: -ESC.leg + 17, t: "45°" }]} />;
}

function CartabonBody({ c }: { c: Col }) {
  return <TriangleBody a={CART.long} b={CART.short} c={c} labels={[{ x: CART.long - 19, y: -3.4, t: "30°" }, { x: 5.8, y: -CART.short + 13, t: "60°" }]} />;
}

function ProtractorBody({ c }: { c: Col }) {
  const R = PROT.r;
  const marks = [];
  for (let d = 0; d <= 180; d++) {
    const a = (d * Math.PI) / 180;
    const len = d % 10 === 0 ? 4 : d % 5 === 0 ? 2.7 : 1.5;
    const x1 = R * Math.cos(a), y1 = -R * Math.sin(a);
    const x2 = (R - len) * Math.cos(a), y2 = -(R - len) * Math.sin(a);
    marks.push(<line key={d} x1={x1} y1={y1} x2={x2} y2={y2} stroke={c.ink} strokeWidth={d % 10 === 0 ? 0.18 : 0.1} />);
    if (d % 10 === 0) {
      const tx = (R - 7.2) * Math.cos(a), ty = -(R - 7.2) * Math.sin(a);
      marks.push(
        <text key={`t${d}`} x={tx} y={ty} fontSize={2.1} textAnchor="middle" dominantBaseline="middle" fill={c.ink} transform={`rotate(${90 - d} ${tx} ${ty})`} style={{ fontFamily: "var(--font-sans)", fontWeight: 600 }}>
          {d}
        </text>,
      );
    }
  }
  return (
    <g>
      <path d={`M ${-R} ${PROT.base} L ${-R} 0 A ${R} ${R} 0 0 1 ${R} 0 L ${R} ${PROT.base} Z`} fill={c.fill} fillOpacity={0.6} stroke={c.edge} strokeWidth={0.3} />
      <path d={`M ${-R + 14} 0 A ${R - 14} ${R - 14} 0 0 1 ${R - 14} 0 Z`} fill="#FFFFFF" fillOpacity={0.35} stroke={c.edge} strokeWidth={0.15} />
      {marks}
      <line x1={-R} y1={0} x2={R} y2={0} stroke={c.ink} strokeWidth={0.18} />
      <line x1={0} y1={-3} x2={0} y2={PROT.base} stroke={c.ink} strokeWidth={0.2} />
      <circle r={0.8} fill="none" stroke={c.ink} strokeWidth={0.2} />
      <text x={0} y={-R + 18} fontSize={2.3} textAnchor="middle" fill={c.ink} fillOpacity={0.75} style={{ fontFamily: "var(--font-sans)" }}>
        centro sobre el vértice
      </text>
    </g>
  );
}

/* ---------------------------------------------------------------- compás */
function CompassView({
  ins,
  hr,
  sel,
  begin,
  handlers,
}: {
  ins: Instrument;
  hr: number;
  sel: boolean;
  begin: (e: React.PointerEvent<SVGGElement>, ins: Instrument, mode: Mode) => void;
  handlers: Record<string, (e: React.PointerEvent<SVGGElement>) => void>;
}) {
  const { needle, pencil, hinge, head, open } = compassPoints(ins);
  const metal = "#8D949E";
  const dark = "#4B5260";
  const leg = (to: Pt) => `M ${hinge.x} ${hinge.y} L ${to.x} ${to.y}`;
  const a = Math.atan2(pencil.y - hinge.y, pencil.x - hinge.x);
  const leadStart = { x: pencil.x - Math.cos(a) * 5, y: pencil.y - Math.sin(a) * 5 };
  const label = { x: (needle.x + pencil.x) / 2, y: (needle.y + pencil.y) / 2 };
  void COMPASS;
  return (
    <g {...handlers}>
      {/* sombra */}
      <path d={`${leg({ x: needle.x + 0.6, y: needle.y + 0.8 })} ${leg({ x: pencil.x + 0.6, y: pencil.y + 0.8 })}`} stroke="#000" strokeOpacity={0.08} strokeWidth={2.2} fill="none" strokeLinecap="round" transform="translate(0.6 0.8)" />
      {/* patas: arrastrarlas mueve el compás (la aguja se engancha a centros e intersecciones) */}
      <g onPointerDown={(e) => begin(e, ins, "move")} style={{ cursor: "grab", touchAction: "none" }}>
        <path d={leg(needle)} stroke="transparent" strokeWidth={Math.max(4, hr)} fill="none" />
        <path d={leg(needle)} stroke={metal} strokeWidth={1.5} strokeLinecap="round" fill="none" />
        <path d={leg(pencil)} stroke={metal} strokeWidth={1.5} strokeLinecap="round" fill="none" />
        <path d={leg(needle)} stroke="#C9CED6" strokeWidth={0.45} strokeLinecap="round" fill="none" />
        <circle cx={needle.x} cy={needle.y} r={0.55} fill={dark} />
        <circle cx={needle.x} cy={needle.y} r={hr * 0.9} fill="transparent" />
        <circle cx={hinge.x} cy={hinge.y} r={2.3} fill={dark} />
        <circle cx={hinge.x} cy={hinge.y} r={0.9} fill="#C9CED6" />
      </g>
      {/* mina: arrastrarla abre o cierra el compás */}
      <g onPointerDown={(e) => begin(e, ins, "open")} style={{ cursor: "ew-resize", touchAction: "none" }}>
        <line x1={leadStart.x} y1={leadStart.y} x2={pencil.x} y2={pencil.y} stroke="#2B2D33" strokeWidth={1.1} strokeLinecap="round" />
        <circle cx={pencil.x} cy={pencil.y} r={hr} fill="transparent" />
        <circle cx={pencil.x} cy={pencil.y} r={hr * 0.7} fill="none" stroke={sel ? PAPER.guide : metal} strokeWidth={0.3} strokeDasharray="1 0.8" />
      </g>
      {/* cabeza: girarla traza el arco */}
      <g onPointerDown={(e) => begin(e, ins, "trace")} style={{ cursor: "grab", touchAction: "none" }}>
        <line x1={hinge.x} y1={hinge.y} x2={head.x} y2={head.y} stroke={dark} strokeWidth={1.3} strokeLinecap="round" />
        <circle cx={head.x} cy={head.y} r={hr} fill="transparent" />
        <circle cx={head.x} cy={head.y} r={Math.max(2, hr * 0.62)} fill="#FFFFFF" fillOpacity={0.95} stroke={sel ? PAPER.guide : dark} strokeWidth={0.4} />
        <path d={rotIcon(head, Math.max(1.2, hr * 0.36))} fill="none" stroke={sel ? PAPER.guide : dark} strokeWidth={0.32} strokeLinecap="round" />
      </g>
      {/* radio */}
      <line x1={needle.x} y1={needle.y} x2={pencil.x} y2={pencil.y} stroke={PAPER.guide} strokeOpacity={0.5} strokeWidth={0.2} strokeDasharray="1 1" pointerEvents="none" />
      <text x={label.x} y={label.y - 1.6} fontSize={2.8} textAnchor="middle" fill={PAPER.guide} pointerEvents="none" style={{ fontFamily: "var(--font-sans)", fontWeight: 700, paintOrder: "stroke", stroke: "#FBF8F1", strokeWidth: 0.8 }}>
        r = {fmtMm(open)}
      </text>
    </g>
  );
}
