"use client";

import clsx from "clsx";
import { Cpu, Eye, MousePointer2, RefreshCw, RotateCw, Trash2, Wrench, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  GATE_IC,
  GROUPS,
  isSource,
  newPart,
  partName,
  sourceVolts,
  thermoC,
  type GateKind,
  type PartGroup,
  BOARD_H,
  BOARD_W,
  COLS,
  LED_SPEC,
  PART_INFO,
  PITCH,
  ROWS,
  TEMPLATES,
  X0,
  fitsBoard,
  hk,
  holeName,
  holeXY,
  occupied,
  parseHole,
  pinHoles,
  uid,
  type Build,
  type LedColor,
  type Part,
  type PartType,
} from "@/lib/taller/board";
import { bandsFor } from "@/lib/taller/codes";
import { DT, capFarads, emptyDyn, fmtC, fmtI, fmtR, ohmsOf, simulate, type Dyn, type SimResult } from "@/lib/taller/sim";
import { AutoSchematic } from "./AutoSchematic";
import { DiagnosisList } from "../Diagnosis";
import { ExtraControls } from "./ExtraControls";
import { FlowDots, PaletteIcon, PartGraphic } from "./PartGraphics";

const STORE = "lumen-taller-build";
const ALL_TYPES = Object.keys(PART_INFO) as PartType[];
const paletteOf = (g: PartGroup): (PartType | "cable")[] => [...ALL_TYPES.filter((t) => PART_INFO[t].group === g), "cable"];
/** Pasos de simulación por cuadro (60 ms de tiempo real ≈ 24 × 2,5 ms). */
const SUBSTEPS = 24;
const R_VALUES = [10, 47, 100, 150, 220, 330, 390, 470, 680, 1000, 2200, 4700, 10000];
const WIRE_COLORS = ["#2f6fd6", "#d64545", "#2b2b2b", "#2fa45a", "#e8b13a"];

type Mode = { kind: "idle" } | { kind: "place"; type: PartType } | { kind: "wire"; first?: string };
type Drag =
  | { kind: "new"; type: PartType; x: number; y: number; sx: number; sy: number; moved: boolean }
  | { kind: "move"; id: string; dc: number; dr: number; x: number; y: number; sx: number; sy: number; moved: boolean };


function load(): Build | null {
  try {
    const raw = localStorage.getItem(STORE);
    if (!raw) return null;
    const b = JSON.parse(raw) as Build;
    return Array.isArray(b.parts) && Array.isArray(b.wires) ? b : null;
  } catch {
    return null;
  }
}

export function CircuitBuilder() {
  const [build, setBuild] = useState<Build>(() => TEMPLATES[0].build());
  const [ready, setReady] = useState(false);
  const [mode, setMode] = useState<Mode>({ kind: "idle" });
  const [drag, setDrag] = useState<Drag | null>(null);
  const [sel, setSel] = useState<string | null>(null);
  const [view, setView] = useState<"board" | "schematic">("board");
  const [hover, setHover] = useState<string | null>(null);
  const [group, setGroup] = useState<PartGroup>("basicos");
  const [dyn, setDyn] = useState<Dyn>(emptyDyn);
  const [paused, setPaused] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const b = load();
    if (b) setBuild(b);
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(STORE, JSON.stringify(build));
    } catch {
      /* sin almacenamiento */
    }
  }, [build, ready]);

  const dynamic = build.parts.some((p) => PART_INFO[p.type].dynamic && !p.burned);
  const sim: SimResult = useMemo(() => simulate(build, dyn, 0.0001), [build, dyn]);

  // Tiempo: capacitores y 555 avanzan solos (24 pasos de 2,5 ms cada 60 ms).
  const buildRef = useRef(build);
  buildRef.current = build;
  useEffect(() => {
    if (!dynamic || paused) return;
    const t = window.setInterval(() => {
      setDyn((d0) => {
        let d = d0;
        const burned: Record<string, string> = {};
        for (let k = 0; k < SUBSTEPS; k++) {
          const r = simulate(buildRef.current, d, DT);
          Object.assign(burned, r.newlyBurned);
          d = r.next;
        }
        if (Object.keys(burned).length) {
          const ids = Object.keys(burned);
          setBuild((b) => ({ ...b, parts: b.parts.map((p) => (ids.includes(p.id) ? { ...p, burned: true, burnNote: burned[p.id] } : p)) }));
        }
        return d;
      });
    }, 60);
    return () => window.clearInterval(t);
  }, [dynamic, paused]);

  // Otras partes de la página pueden pedir cargar una plantilla (por ejemplo, la calculadora del 555).
  useEffect(() => {
    const on = (e: Event) => {
      const t = TEMPLATES.find((x) => x.id === (e as CustomEvent<string>).detail);
      if (!t) return;
      setBuild(t.build());
      setDyn(emptyDyn());
      setSel(null);
      setView("board");
    };
    window.addEventListener("lumen-taller-template", on);
    return () => window.removeEventListener("lumen-taller-template", on);
  }, []);

  // Las piezas que se queman quedan quemadas hasta reemplazarlas.
  useEffect(() => {
    const ids = Object.keys(sim.newlyBurned);
    if (!ids.length) return;
    setBuild((b) => ({ ...b, parts: b.parts.map((p) => (ids.includes(p.id) ? { ...p, burned: true, burnNote: sim.newlyBurned[p.id] } : p)) }));
  }, [sim.newlyBurned]);

  const toSvg = useCallback((cx: number, cy: number) => {
    const svg = svgRef.current;
    if (!svg) return null;
    const m = svg.getScreenCTM();
    if (!m) return null;
    const p = new DOMPoint(cx, cy).matrixTransform(m.inverse());
    return { x: p.x, y: p.y };
  }, []);
  const holeAt = useCallback(
    (cx: number, cy: number) => {
      const p = toSvg(cx, cy);
      if (!p) return null;
      const c = Math.round((p.x - X0) / PITCH);
      let r = 0,
        best = 1e9;
      ROWS.forEach((row, i) => {
        const d = Math.abs(row.y - p.y);
        if (d < best) {
          best = d;
          r = i;
        }
      });
      if (c < 0 || c >= COLS || best > PITCH * 0.8 || Math.abs(p.x - (X0 + c * PITCH)) > PITCH * 0.8) return null;
      return { c, r };
    },
    [toSvg],
  );

  const canPlace = useCallback((p: Pick<Part, "type" | "c" | "r" | "rot">, exceptId?: string) => {
    if (!fitsBoard(p)) return false;
    const occ = occupied(build, exceptId);
    return pinHoles(p).every((h) => !occ.has(hk(h.c, h.r)));
  }, [build]);

  const addPart = (type: PartType, c: number, r: number) => {
    const p: Part = newPart(type, c, r, uid());
    if (!canPlace(p)) return false;
    setBuild((b) => ({ ...b, parts: [...b.parts, p] }));
    setSel(p.id);
    return true;
  };
  const update = (id: string, patch: Partial<Part>) => setBuild((b) => ({ ...b, parts: b.parts.map((p) => (p.id === id ? { ...p, ...patch } : p)) }));
  const remove = (id: string) => {
    setBuild((b) => ({ parts: b.parts.filter((p) => p.id !== id), wires: b.wires.filter((w) => w.id !== id) }));
    setSel(null);
  };

  /* ------------------------------------------------------------ arrastre */
  const dragRef = useRef<Drag | null>(null);
  const latest = useRef({ build, sel, canPlace, addPart, update, holeAt });
  latest.current = { build, sel, canPlace, addPart, update, holeAt };

  const finishDrag = (d: Drag, e: PointerEvent) => {
    const L = latest.current;
    const moved = d.moved || Math.hypot(e.clientX - d.sx, e.clientY - d.sy) > 6;
    const h = L.holeAt(e.clientX, e.clientY);
    if (d.kind === "new") {
      if (!moved) setMode({ kind: "place", type: d.type });
      else if (h) L.addPart(d.type, h.c, h.r);
      return;
    }
    const part = L.build.parts.find((p) => p.id === d.id);
    if (!part) return;
    if (!moved) {
      if (L.sel === d.id && part.type === "interruptor") L.update(d.id, { on: !part.on });
      setSel(d.id);
    } else if (h) {
      const np = { ...part, c: h.c - d.dc, r: PART_INFO[part.type].dip ? 7 : h.r - d.dr };
      if (L.canPlace(np, part.id)) L.update(part.id, { c: np.c, r: np.r });
    }
  };

  /** Empieza a arrastrar: los oyentes se registran en el mismo instante (sirve para toques rápidos). */
  const startDrag = (d: Drag) => {
    dragRef.current = d;
    setDrag(d);
    const move = (e: PointerEvent) => {
      const cur = dragRef.current;
      if (!cur) return;
      const nd = { ...cur, x: e.clientX, y: e.clientY, moved: cur.moved || Math.hypot(e.clientX - cur.sx, e.clientY - cur.sy) > 6 };
      dragRef.current = nd;
      setDrag(nd);
    };
    const up = (e: PointerEvent) => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      const cur = dragRef.current;
      dragRef.current = null;
      setDrag(null);
      if (cur && e.type === "pointerup") finishDrag(cur, e);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
  };

  // Vista previa (fantasma) mientras se arrastra o se elige dónde colocar
  const ghost = (() => {
    if (drag?.moved) {
      const h = holeAt(drag.x, drag.y);
      if (!h) return null;
      if (drag.kind === "new") {
        const p: Part = newPart(drag.type, h.c, h.r, "ghost");
        return { p, ok: canPlace(p) };
      }
      const part = build.parts.find((x) => x.id === drag.id);
      if (!part) return null;
      const p = { ...part, id: "ghost", c: h.c - drag.dc, r: PART_INFO[part.type].dip ? 7 : h.r - drag.dr };
      return { p, ok: canPlace(p, part.id) };
    }
    if (mode.kind === "place" && hover) {
      const { c, r } = parseHole(hover);
      const p: Part = newPart(mode.type, c, r, "ghost");
      return { p, ok: canPlace(p) };
    }
    return null;
  })();

  const onBoardTap = (e: React.PointerEvent<SVGSVGElement>) => {
    if (dragRef.current) return;
    const h = holeAt(e.clientX, e.clientY);
    if (mode.kind === "place") {
      if (h && addPart(mode.type, h.c, h.r)) setMode({ kind: "idle" });
      return;
    }
    if (mode.kind === "wire") {
      if (!h) return;
      const key = hk(h.c, h.r);
      if (occupied(build).has(key)) return;
      if (!mode.first) setMode({ kind: "wire", first: key });
      else if (mode.first !== key) {
        const w = { id: uid(), a: mode.first, b: key, color: WIRE_COLORS[build.wires.length % WIRE_COLORS.length] };
        setBuild((b) => ({ ...b, wires: [...b.wires, w] }));
        setMode({ kind: "wire" });
      }
      return;
    }
    setSel(null);
  };

  const selPart = build.parts.find((p) => p.id === sel);
  const selWire = build.wires.find((w) => w.id === sel);
  const rdSel = selPart ? sim.readings[selPart.id] : undefined;

  const statusInfo = {
    funciona: { t: "¡Funciona!", c: "bg-accent text-on-accent" },
    quemado: { t: "Algo se quemó", c: "bg-terra text-on-accent" },
    corto: { t: "Cortocircuito", c: "bg-terra text-on-accent" },
    "no-funciona": { t: "Todavía no funciona", c: "bg-sky text-on-accent" },
    vacio: { t: "Protoboard vacía", c: "bg-parchment/15 text-parchment" },
  }[sim.status];

  return (
    <div className="card overflow-hidden">
      {/* plantillas y vista */}
      <div className="no-scrollbar flex gap-2 overflow-x-auto border-b border-line p-3">
        {TEMPLATES.map((t) => (
          <button
            key={t.id}
            onClick={() => {
              setBuild(t.build());
              setDyn(emptyDyn());
              setSel(null);
              setMode({ kind: "idle" });
            }}
            className="shrink-0 rounded-full border border-line px-3 py-1.5 text-sm text-parchment-dim hover:border-accent hover:text-accent-deep"
          >
            {t.name}
          </button>
        ))}
        <button
          onClick={() => {
            setBuild({ parts: [], wires: [] });
            setSel(null);
          }}
          className="shrink-0 rounded-full border border-line px-3 py-1.5 text-sm text-parchment-dim"
        >
          Vaciar
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 px-4 pt-3">
        <div className="inline-flex rounded-full border border-line p-1" role="tablist" aria-label="Vista">
          <button role="tab" aria-selected={view === "board"} onClick={() => setView("board")} className={clsx("inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1 text-[0.8rem] sm:text-sm", view === "board" ? "bg-accent text-on-accent" : "text-parchment-dim")}>
            <Eye size={14} /> Vista protoboard
          </button>
          <button role="tab" aria-selected={view === "schematic"} onClick={() => setView("schematic")} className={clsx("inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1 text-[0.8rem] sm:text-sm", view === "schematic" ? "bg-accent text-on-accent" : "text-parchment-dim")}>
            <Cpu size={14} /> Vista esquemática
          </button>
        </div>
        <span className={clsx("rounded-full px-3 py-1 text-sm font-semibold", statusInfo.c)} data-testid="estado-circuito">
          {statusInfo.t}
        </span>
      </div>

      {/* modo actual */}
      <p className="flex items-center gap-2 px-4 pt-2 text-sm text-parchment-dim">
        <MousePointer2 size={14} className="shrink-0" />
        {mode.kind === "place"
          ? `Toca un agujero para colocar: ${PART_INFO[mode.type].name.toLowerCase()}.`
          : mode.kind === "wire"
            ? mode.first
              ? `Cable desde ${holeName(parseHole(mode.first).c, parseHole(mode.first).r)}: toca el agujero de llegada.`
              : "Cable: toca el primer agujero y luego el segundo."
            : "Arrastra piezas desde abajo a la protoboard. Toca una pieza para ver sus valores; arrástrala para moverla. Los integrados se colocan solos sobre la canaleta central."}
        {mode.kind !== "idle" && (
          <button onClick={() => setMode({ kind: "idle" })} className="ml-auto shrink-0 rounded-full p-1 hover:bg-parchment/10" aria-label="Cancelar">
            <X size={14} />
          </button>
        )}
      </p>

      {dynamic && (
        <div className="mx-4 mt-2 flex flex-wrap items-center gap-2 rounded-xl bg-sky-soft px-3 py-1.5 text-xs text-sky-deep">
          <span className="font-mono font-semibold">t = {dyn.t.toLocaleString("es", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} s</span>
          <span>Hay capacitores o un 555: el circuito cambia con el tiempo.</span>
          <button onClick={() => setPaused((x) => !x)} className="ml-auto rounded-full border border-sky/40 px-2.5 py-0.5 font-semibold">
            {paused ? "▶ Seguir" : "❚❚ Pausar"}
          </button>
          <button onClick={() => setDyn(emptyDyn())} className="rounded-full border border-sky/40 px-2.5 py-0.5 font-semibold">
            ↺ Descargar todo
          </button>
        </div>
      )}

      {/* escenario */}
      <div className="m-3 rounded-2xl bg-ink p-1.5">
        {view === "board" ? (
          <svg
            ref={svgRef}
            viewBox={`0 0 ${BOARD_W} ${BOARD_H}`}
            className="h-auto w-full touch-none select-none"
            role="img"
            aria-label="Protoboard para armar circuitos"
            onPointerUp={onBoardTap}
            onPointerMove={(e) => {
              const h = holeAt(e.clientX, e.clientY);
              setHover(h ? hk(h.c, h.r) : null);
            }}
            onPointerLeave={() => setHover(null)}
          >
            <rect x={4} y={4} width={BOARD_W - 8} height={BOARD_H - 8} rx={8} fill="#f3f1ec" stroke="#d6d2ca" />
            {[ROWS[0].y - 7, ROWS[12].y - 7].map((y) => (
              <line key={y} x1={X0 - 8} y1={y} x2={BOARD_W - 10} y2={y} stroke="#d64545" strokeWidth={1.2} />
            ))}
            {[ROWS[1].y + 7, ROWS[13].y + 7].map((y) => (
              <line key={y} x1={X0 - 8} y1={y} x2={BOARD_W - 10} y2={y} stroke="#3a6fd1" strokeWidth={1.2} />
            ))}
            <rect x={X0 - 8} y={125} width={BOARD_W - X0 - 2} height={8} rx={2} fill="#e3dfd7" />
            {ROWS.map((row, r) =>
              row.rail ? (
                <text key={r} x={BOARD_W - 8} y={row.y + 3} fontSize={8} textAnchor="end" fill={row.rail === "+" ? "#d64545" : "#3a6fd1"} fontWeight={700}>
                  {row.rail === "+" ? "+" : "−"}
                </text>
              ) : (
                <text key={r} x={X0 - 12} y={row.y + 2.5} fontSize={6.5} textAnchor="middle" fill="#9a938c">
                  {row.label}
                </text>
              ),
            )}
            {[1, 5, 10, 15, 20].map((c) => (
              <text key={c} x={X0 + (c - 1) * PITCH} y={48} fontSize={6.5} textAnchor="middle" fill="#9a938c">
                {c}
              </text>
            ))}
            {/* agujeros (resaltando el grupo conectado bajo el cursor) */}
            {ROWS.flatMap((row, r) =>
              Array.from({ length: COLS }, (_, c) => {
                const k = hk(c, r);
                const same = hover && sim.holeNet[hover] && sim.holeNet[hover] === sim.holeNet[k];
                const { x, y } = holeXY(c, r);
                const isFirst = mode.kind === "wire" && mode.first === k;
                return <rect key={k} x={x - 2.4} y={y - 2.4} width={4.8} height={4.8} rx={0.8} fill={isFirst ? "#2f6fd6" : same || hover === k ? "rgb(var(--accent-deep))" : "#7a746c"} opacity={0.8} />;
              }),
            )}
            {/* cables */}
            {build.wires.map((w) => {
              const a = parseHole(w.a),
                b = parseHole(w.b);
              const A = holeXY(a.c, a.r),
                B = holeXY(b.c, b.r);
              const lift = Math.min(26, 6 + Math.hypot(B.x - A.x, B.y - A.y) * 0.18);
              const d = `M${A.x} ${A.y} Q ${(A.x + B.x) / 2} ${Math.min(A.y, B.y) - lift} ${B.x} ${B.y}`;
              const active = sim.activeNets.has(sim.holeNet[w.a]);
              return (
                <g
                  key={w.id}
                  onPointerDown={(e) => e.stopPropagation()}
                  onPointerUp={(e) => {
                    e.stopPropagation();
                    if (mode.kind === "idle") setSel(w.id);
                  }}
                  style={{ cursor: "pointer" }}
                >
                  <path d={d} stroke="transparent" strokeWidth={10} fill="none" />
                  {sel === w.id && <path d={d} stroke="rgb(var(--accent))" strokeWidth={6} fill="none" opacity={0.5} />}
                  <path d={d} stroke={w.color} strokeWidth={2.6} fill="none" strokeLinecap="round" />
                  {active && (
                    <path d={d} stroke="#f2c14e" strokeWidth={1.4} fill="none" strokeDasharray="2 6" strokeLinecap="round">
                      <animate attributeName="stroke-dashoffset" values="16;0" dur="0.8s" repeatCount="indefinite" />
                    </path>
                  )}
                  <circle cx={A.x} cy={A.y} r={2.6} fill={w.color} />
                  <circle cx={B.x} cy={B.y} r={2.6} fill={w.color} />
                </g>
              );
            })}
            {/* piezas */}
            {build.parts.map((p) => {
              const rd = sim.readings[p.id];
              const pins = pinHoles(p).map((h) => holeXY(h.c, h.r));
              const flowD = rd && rd.i > 0 ? `M${pins[0].x} ${pins[0].y - 3} L${pins[pins.length - 1].x} ${pins[pins.length - 1].y - 3}` : `M${pins[pins.length - 1].x} ${pins[pins.length - 1].y - 3} L${pins[0].x} ${pins[0].y - 3}`;
              const dragging = drag?.kind === "move" && drag.id === p.id && drag.moved;
              return (
                <g
                  key={p.id}
                  style={{ cursor: "grab" }}
                  opacity={dragging ? 0.3 : 1}
                  onPointerDown={(e) => {
                    e.stopPropagation();
                    if (mode.kind !== "idle") return;
                    const h = holeAt(e.clientX, e.clientY) ?? { c: p.c, r: p.r };
                    startDrag({ kind: "move", id: p.id, dc: h.c - p.c, dr: h.r - p.r, x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, moved: false });
                  }}
                >
                  <PartGraphic part={p} rd={rd} selected={sel === p.id} />
                  {p.type !== "bateria" && rd && !p.burned && <FlowDots id={`flow-${p.id}`} d={flowD} i={rd.i} />}
                </g>
              );
            })}
            {ghost && fitsBoard(ghost.p) && <PartGraphic part={ghost.p} ghost invalid={!ghost.ok} />}
          </svg>
        ) : (
          <AutoSchematic build={build} sim={sim} selected={sel} onPick={(id) => setSel(id)} />
        )}
      </div>

      {/* paleta */}
      <div className="no-scrollbar flex gap-1.5 overflow-x-auto px-3 pb-2" role="tablist" aria-label="Grupos de piezas">
        {GROUPS.map((g) => (
          <button key={g.id} role="tab" aria-selected={group === g.id} onClick={() => setGroup(g.id)} className={clsx("shrink-0 rounded-full px-3 py-1 text-xs font-semibold", group === g.id ? "bg-accent-soft text-accent-deep" : "text-parchment-dim hover:text-parchment")}>
            {g.name}
          </button>
        ))}
      </div>
      <div className="no-scrollbar flex gap-2 overflow-x-auto px-3 pb-3" aria-label="Piezas para arrastrar">
        {paletteOf(group).map((t) => {
          const active = (mode.kind === "place" && mode.type === t) || (t === "cable" && mode.kind === "wire");
          return (
            <button
              key={t}
              data-part={t}
              onPointerDown={(e) => {
                if (t === "cable" || view !== "board") return;
                e.preventDefault();
                startDrag({ kind: "new", type: t, x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, moved: false });
              }}
              onClick={() => {
                if (t === "cable") setMode(mode.kind === "wire" ? { kind: "idle" } : { kind: "wire" });
                if (view !== "board") setView("board");
              }}
              className={clsx("flex w-[4.8rem] shrink-0 touch-none flex-col items-center gap-0.5 rounded-xl border px-1 py-1.5 text-[0.66rem] transition", active ? "border-accent bg-accent-soft text-accent-deep" : "border-line bg-surface text-parchment-dim hover:border-accent/60")}
            >
              <PaletteIcon type={t} />
              <span className="line-clamp-2 text-center leading-tight">{t === "cable" ? "Cable" : PART_INFO[t].name.replace(" (compuertas)", "").replace(" (amp. op.)", "")}</span>
            </button>
          );
        })}
      </div>

      {/* inspector */}
      {(selPart || selWire) && (
        <div className="mx-3 mb-3 rounded-2xl border border-line bg-surface-2 p-4">
          {selWire && (
            <div className="flex items-center justify-between gap-3 text-sm">
              <span>
                <b>Cable</b> de {holeName(parseHole(selWire.a).c, parseHole(selWire.a).r)} a {holeName(parseHole(selWire.b).c, parseHole(selWire.b).r)}
              </span>
              <button onClick={() => remove(selWire.id)} className="inline-flex items-center gap-1 rounded-full border border-line px-3 py-1.5 text-terra-deep">
                <Trash2 size={14} /> Quitar
              </button>
            </div>
          )}
          {selPart && (
            <div className="space-y-3 text-sm">
              <div className="flex flex-wrap items-center gap-2">
                <p className="mr-auto font-serif text-lg">
                  {sim.labels[selPart.id]} · {partName(selPart)}
                  {selPart.burned && <span className="ml-2 rounded-full bg-terra-soft px-2 py-0.5 text-xs font-semibold text-terra-deep">quemado</span>}
                </p>
                {!PART_INFO[selPart.type].dip && (
                  <button
                    onClick={() => {
                      const np = { ...selPart, rot: ((selPart.rot + 1) % 4) as Part["rot"] };
                      if (canPlace(np, selPart.id)) update(selPart.id, { rot: np.rot });
                    }}
                    className="inline-flex items-center gap-1 rounded-full border border-line px-3 py-1.5"
                  >
                    <RotateCw size={14} /> Girar
                  </button>
                )}
                <button onClick={() => remove(selPart.id)} className="inline-flex items-center gap-1 rounded-full border border-line px-3 py-1.5 text-terra-deep">
                  <Trash2 size={14} /> Quitar
                </button>
                {selPart.burned && (
                  <button onClick={() => update(selPart.id, { burned: false, burnNote: undefined })} className="inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1.5 font-semibold text-on-accent">
                    <Wrench size={14} /> Reemplazar componente
                  </button>
                )}
              </div>

              {selPart.type === "bateria" && (
                <label className="block">
                  <span className="flex justify-between">
                    <span className="text-parchment-dim">Voltaje</span>
                    <b className="font-mono">{selPart.value.toLocaleString("es")} V</b>
                  </span>
                  <input type="range" className="w-full" min={1} max={12} step={0.5} value={selPart.value} onChange={(e) => update(selPart.id, { value: Number(e.target.value) })} aria-label="Voltaje de la batería" />
                </label>
              )}
              {(selPart.type === "resistencia" || selPart.type === "potenciometro") && (
                <div>
                  <p className="mb-1 text-parchment-dim">
                    {selPart.type === "resistencia" ? "Valor" : "Valor total"}: <b className="font-mono text-parchment">{fmtR(selPart.value)}</b>
                    {selPart.type === "resistencia" && bandsFor(selPart.value, false) && <span className="ml-2 text-xs">bandas: {bandsFor(selPart.value, false)!.join(" · ")} · dorado</span>}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {(selPart.type === "resistencia" ? R_VALUES : [1000, 10000, 100000]).map((v) => (
                      <button key={v} onClick={() => update(selPart.id, { value: v })} className={clsx("rounded-full border px-2.5 py-1 font-mono text-xs", selPart.value === v ? "border-accent bg-accent-soft text-accent-deep" : "border-line")}>
                        {fmtR(v)}
                      </button>
                    ))}
                  </div>
                  {selPart.type === "potenciometro" && (
                    <label className="mt-2 block">
                      <span className="flex justify-between text-parchment-dim">
                        <span>Giro de la perilla</span>
                        <b className="font-mono text-parchment">{Math.round((selPart.pos ?? 0.5) * 100)} %</b>
                      </span>
                      <input type="range" className="w-full" min={0} max={1} step={0.01} value={selPart.pos ?? 0.5} onChange={(e) => update(selPart.id, { pos: Number(e.target.value) })} aria-label="Giro del potenciómetro" />
                    </label>
                  )}
                </div>
              )}
              <ExtraControls part={selPart} rd={rdSel} sim={sim} build={build} dyn={dyn} update={(patch) => update(selPart.id, patch)} />
              {selPart.type === "led" && (
                <div className="flex flex-wrap gap-1.5">
                  {(Object.keys(LED_SPEC) as LedColor[]).map((c) => (
                    <button key={c} onClick={() => update(selPart.id, { color: c })} className={clsx("inline-flex items-center gap-1.5 rounded-full border px-3 py-1", selPart.color === c ? "border-accent bg-accent-soft" : "border-line")}>
                      <span className="h-3 w-3 rounded-full" style={{ background: LED_SPEC[c].hex }} /> {LED_SPEC[c].name} · {LED_SPEC[c].vf.toLocaleString("es")} V
                    </button>
                  ))}
                </div>
              )}
              {selPart.type === "interruptor" && (
                <button onClick={() => update(selPart.id, { on: !selPart.on })} className={clsx("rounded-full px-4 py-2 font-semibold", selPart.on ? "bg-accent text-on-accent" : "border border-line")}>
                  {selPart.on ? "Cerrado (ON) · tocar para abrir" : "Abierto (OFF) · tocar para cerrar"}
                </button>
              )}
              {selPart.type === "pulsador" && (
                <button
                  onPointerDown={() => update(selPart.id, { on: true })}
                  onPointerUp={() => update(selPart.id, { on: false })}
                  onPointerLeave={() => selPart.on && update(selPart.id, { on: false })}
                  className={clsx("touch-none select-none rounded-full px-4 py-2 font-semibold", selPart.on ? "bg-accent text-on-accent" : "border border-line")}
                >
                  {selPart.on ? "Presionado…" : "Mantén presionado"}
                </button>
              )}

              {rdSel && selPart.type !== "interruptor" && selPart.type !== "pulsador" && !PART_INFO[selPart.type].dip && selPart.type !== "ic7805" && (
                <div className="grid grid-cols-3 gap-2 text-center">
                  {[
                    { k: "Voltaje", v: `${Math.abs(rdSel.v).toLocaleString("es", { maximumFractionDigits: 2 })} V` },
                    { k: "Corriente", v: fmtI(Math.abs(rdSel.i)) },
                    { k: "Potencia", v: `${(Math.abs(rdSel.p) * 1000).toLocaleString("es", { maximumFractionDigits: 0 })} mW` },
                  ].map((x) => (
                    <div key={x.k} className="rounded-xl bg-ink px-2 py-1.5">
                      <p className="text-[0.68rem] text-parchment-dim">{x.k}</p>
                      <p className="font-mono font-semibold">{x.v}</p>
                    </div>
                  ))}
                </div>
              )}
              <p className="text-xs text-parchment-faint">
                Patas: {PART_INFO[selPart.type].pins.map((pin, i) => `${pin.name} → ${holeName(pinHoles(selPart)[i].c, pinHoles(selPart)[i].r)}`).join(" · ")}
              </p>
            </div>
          )}
        </div>
      )}

      {/* diagnóstico */}
      <div className="border-t border-line p-4">
        <p className="mb-3 font-serif text-xl">¿Funciona? ¿Se quema? ¿Por qué?</p>
        <DiagnosisList items={sim.findings} onPick={(id) => setSel(id)} />
        {build.parts.some((p) => p.burned) && (
          <button
            onClick={() => setBuild((b) => ({ ...b, parts: b.parts.map((p) => ({ ...p, burned: false, burnNote: undefined })) }))}
            className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-sm"
          >
            <RefreshCw size={14} /> Reemplazar todo lo quemado
          </button>
        )}
      </div>

      {/* lecturas */}
      {build.parts.length > 0 && (
        <div className="overflow-x-auto border-t border-line px-4 py-3">
          <table className="w-full text-left text-xs">
            <thead className="text-parchment-dim">
              <tr>
                <th className="py-1 pr-2 font-medium">Pieza</th>
                <th className="py-1 pr-2 font-medium">V</th>
                <th className="py-1 pr-2 font-medium">I</th>
                <th className="py-1 pr-2 font-medium">P</th>
                <th className="py-1 font-medium">Estado</th>
              </tr>
            </thead>
            <tbody className="font-mono">
              {build.parts.map((p) => {
                const r = sim.readings[p.id];
                const st = p.burned
                  ? p.type === "fusible"
                    ? "fundido"
                    : "quemado"
                  : p.type === "interruptor" || p.type === "pulsador"
                    ? p.on
                      ? "cerrado"
                      : "abierto"
                    : PART_INFO[p.type].group === "integrados"
                      ? r?.on
                        ? p.type === "ic555"
                          ? r.extra?.q
                            ? "salida alta"
                            : "salida baja"
                          : "alimentado"
                        : "sin alimentación"
                      : r?.on
                        ? ({ led: "encendido", ledrgb: "encendido", zumbador: "suena", motor: "gira", rele: "activado", transistor: r.extra?.mode === 2 ? "saturado" : "activa", capacitor: "cargado", ceramico: "cargado" } as Record<string, string>)[p.type] ?? "conduce"
                        : "sin corriente";
                return (
                  <tr key={p.id} className={clsx("border-t border-line", sel === p.id && "bg-accent-soft")} onClick={() => setSel(p.id)}>
                    <td className="py-1 pr-2 font-sans">
                      {sim.labels[p.id]} <span className="text-parchment-dim">{partName(p)}</span>
                    </td>
                    <td className="py-1 pr-2">{r ? Math.abs(r.v).toLocaleString("es", { maximumFractionDigits: 2 }) : "—"}</td>
                    <td className="py-1 pr-2">{r ? fmtI(Math.abs(r.i)) : "—"}</td>
                    <td className="py-1 pr-2">{r ? `${(Math.abs(r.p) * 1000).toFixed(0)} mW` : "—"}</td>
                    <td className={clsx("py-1 font-sans", p.burned && "font-semibold text-terra-deep")}>{st}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
