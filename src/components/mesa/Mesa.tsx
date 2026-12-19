"use client";

import clsx from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import {
  Box,
  Check,
  ChevronDown,
  ListChecks,
  Circle,
  Download,
  Eraser,
  Film,
  Grid3x3,
  Hand,
  MousePointer2,
  Redo2,
  Ruler,
  Slash,
  Spline,
  Square,
  Trash,
  Triangle,
  Undo2,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Confetti, playChime } from "@/components/Celebrate";
import { arcFrom, describe, dist, evaluateTargets, fmt, hitTest, offsetFrom, snap, snapPoints } from "@/lib/mesa/geometry";
import { nearMiss } from "@/lib/mesa/feedback";
import { TRAY, defaultPlacement, edgeSnap, type Instrument, type InstrumentKind, type TrayKind } from "@/lib/mesa/instruments";
import { EXERCISES, EXERCISE_FOR_DRAWING, getExercise } from "@/lib/mesa/exercises";
import { downloadPNG, downloadSVG } from "@/lib/mesa/export";
import { loadSheet, newId, saveSheet } from "@/lib/mesa/storage";
import { SHEET, STYLE_INFO, type LineStyle, type MEl, type Pt, type Shape, type Tool } from "@/lib/mesa/types";
import { Replay } from "./Replay";
import { MesaArrival } from "@/components/scene/EntryAnims";
import { Sheet } from "@/components/Sheet";
import { REAL_FOR_EXERCISE, RealPieceCard } from "@/components/real/RealPieces";
import { useApp } from "@/lib/store";
import { PAPER } from "./paper";
import { todayLabel } from "./TitleBlock";
import { ShapeView } from "./ShapeView";
import { SheetBackground } from "./SheetBackground";
import { StepNotes } from "./StepNotes";
import { Instruments } from "./tools/Instruments";
import { Tray } from "./tools/Tray";

const TOOLS: { id: Tool; label: string; icon: typeof Slash; needs: number; hint: string }[] = [
  { id: "select", label: "Seleccionar", icon: MousePointer2, needs: 0, hint: "Toca una figura para ver sus medidas, cambiar su tipo de línea o borrarla." },
  { id: "line", label: "Portaminas", icon: Slash, needs: 2, hint: "Toca el punto inicial y luego el final (o arrastra). Cerca del borde de la regla o de las escuadras, el trazo se apoya en él y mide en mm enteros." },
  { id: "rect", label: "Rectángulo", icon: Square, needs: 2, hint: "Toca una esquina y luego la esquina opuesta." },
  { id: "circle", label: "Círculo", icon: Circle, needs: 2, hint: "Atajo: toca el centro y luego el radio. Para trabajar como en la vida real, saca el compás del estuche." },
  { id: "arc", label: "Arco", icon: Spline, needs: 3, hint: "Centro, luego inicio del arco y luego su final." },
  { id: "dim", label: "Cota", icon: Ruler, needs: 3, hint: "Toca los dos puntos a medir y luego dónde colocar la línea de cota." },
  { id: "erase", label: "Goma", icon: Eraser, needs: 0, hint: "Toca una figura para borrarla." },
  { id: "pan", label: "Mover", icon: Hand, needs: 0, hint: "Arrastra para desplazar la hoja cuando haces zoom." },
];
const TOOL = Object.fromEntries(TOOLS.map((t) => [t.id, t])) as Record<Tool, (typeof TOOLS)[number]>;
const STYLES: LineStyle[] = ["gruesa", "fina", "oculta", "eje"];

function build(tool: Tool, pts: Pt[], style: LineStyle): Shape | null {
  const [a, b, c] = pts;
  switch (tool) {
    case "line":
      return a && b && dist(a, b) > 0.5 ? { kind: "line", a, b, style } : null;
    case "rect":
      return a && b && Math.abs(a.x - b.x) > 0.5 && Math.abs(a.y - b.y) > 0.5 ? { kind: "rect", a, b, style } : null;
    case "circle":
      return a && b && dist(a, b) > 0.5 ? { kind: "circle", c: a, r: dist(a, b), style } : null;
    case "arc":
      return a && b && c && dist(a, b) > 0.5 ? arcFrom(a, b, c, style) : null;
    case "dim":
      return a && b && c && dist(a, b) > 0.5 ? { kind: "dim", a, b, off: offsetFrom(a, b, c), style: "fina" } : null;
    default:
      return null;
  }
}

function readout(tool: Tool, pts: Pt[]): string | null {
  const [a, b, c] = pts;
  if (!a || !b) return null;
  const ang = (p: Pt, q: Pt) => {
    let d = (-Math.atan2(q.y - p.y, q.x - p.x) * 180) / Math.PI;
    if (d < 0) d += 360;
    return fmt(d);
  };
  switch (tool) {
    case "line":
      return `L = ${fmt(dist(a, b))} mm · ${ang(a, b)}°`;
    case "rect":
      return `${fmt(Math.abs(b.x - a.x))} × ${fmt(Math.abs(b.y - a.y))} mm`;
    case "circle":
      return `r = ${fmt(dist(a, b))} mm · Ø ${fmt(2 * dist(a, b))}`;
    case "arc":
      return c ? `r = ${fmt(dist(a, b))} mm · ${fmt((Math.abs(arcFrom(a, b, c, "fina").d) * 180) / Math.PI)}°` : `r = ${fmt(dist(a, b))} mm`;
    case "dim":
      return `Cota: ${fmt(dist(a, b))} mm`;
    default:
      return null;
  }
}

function StyleSample({ s }: { s: LineStyle }) {
  const st = STYLE_INFO[s];
  return (
    <svg width="34" height="8" viewBox="0 0 34 8" aria-hidden>
      <line x1="1" y1="4" x2="33" y2="4" stroke="currentColor" strokeWidth={st.width * 3.2} strokeDasharray={st.dash?.split(" ").map((x) => Number(x) * 1.6).join(" ")} strokeLinecap="round" />
    </svg>
  );
}

export function Mesa() {
  const [exId, setExId] = useState("hexagono");
  const ex = getExercise(exId);
  const [elements, setElements] = useState<MEl[]>([]);
  const [past, setPast] = useState<MEl[][]>([]);
  const [future, setFuture] = useState<MEl[][]>([]);
  const [stepIdx, setStepIdx] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [tool, setTool] = useState<Tool>("line");
  const [style, setStyle] = useState<LineStyle>("gruesa");
  const [grid, setGrid] = useState(true);
  const [escuadra, setEscuadra] = useState(false);
  const [showGuide, setShowGuide] = useState(true);
  const [zoom, setZoom] = useState(1);
  const [pending, setPending] = useState<Pt[]>([]);
  const pendingRef = useRef<Pt[]>([]);
  const [hover, setHover] = useState<{ p: Pt; kind: string } | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [howKey, setHowKey] = useState(0);
  const [replay, setReplay] = useState(false);
  const [burst, setBurst] = useState(0);
  const [picker, setPicker] = useState(false);
  const [realOpen, setRealOpen] = useState(false);
  const [date, setDate] = useState<string | undefined>(undefined);
  const [instruments, setInstruments] = useState<Instrument[]>([]);
  const [selInst, setSelInst] = useState<string | null>(null);
  const [instReadout, setInstReadout] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [mmPerPx, setMmPerPx] = useState(0.5);
  const userName = useApp((st) => st.user?.name);
  useEffect(() => setDate(todayLabel()), []);
  const svgRef = useRef<SVGSVGElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const downRef = useRef<{ p: Pt; client: { x: number; y: number }; scroll: { l: number; t: number } } | null>(null);
  const advancing = useRef(false);

  const step = ex.steps[stepIdx];
  const finished = ex.steps.length > 0 && stepIdx >= ex.steps.length;

  /* --------------------------------------------- carga y guardado */
  // Ejercicio inicial: ?ejercicio=<id de dibujo o de ejercicio> (desde los temas) o el último usado.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("ejercicio");
    const fromQuery = q ? (EXERCISE_FOR_DRAWING[q] ?? q) : null;
    if (fromQuery && EXERCISES.some((e) => e.id === fromQuery)) return setExId(fromQuery);
    try {
      const last = localStorage.getItem("lumen-mesa-ejercicio");
      if (last && EXERCISES.some((e) => e.id === last)) setExId(last);
    } catch {
      /* sin almacenamiento */
    }
  }, []);

  useEffect(() => {
    const s = loadSheet(exId);
    setElements(s.elements);
    setStepIdx(s.step);
    setPast([]);
    setFuture([]);
    setPending([]);
    pendingRef.current = [];
    setSelectedId(null);
    setSelInst(null);
    setFeedback(null);
    try {
      const all = JSON.parse(localStorage.getItem("lumen-mesa-instrumentos") || "{}") as Record<string, Instrument[]>;
      setInstruments(Array.isArray(all[exId]) ? all[exId] : []);
    } catch {
      setInstruments([]);
    }
    setLoaded(true);
    try {
      localStorage.setItem("lumen-mesa-ejercicio", exId);
    } catch {
      /* sin almacenamiento */
    }
  }, [exId]);

  useEffect(() => {
    if (loaded) saveSheet(exId, { elements, step: stepIdx });
  }, [elements, stepIdx, exId, loaded]);

  // posición de los instrumentos (por ejercicio)
  const saveInstruments = useCallback(
    (list: Instrument[]) => {
      try {
        const all = JSON.parse(localStorage.getItem("lumen-mesa-instrumentos") || "{}") as Record<string, Instrument[]>;
        all[exId] = list;
        localStorage.setItem("lumen-mesa-instrumentos", JSON.stringify(all));
      } catch {
        /* sin almacenamiento */
      }
    },
    [exId],
  );

  // milímetros por píxel en pantalla (para asas tocables y radios de enganche)
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const upd = () => setMmPerPx(SHEET.w / Math.max(1, svg.getBoundingClientRect().width));
    upd();
    const ro = new ResizeObserver(upd);
    ro.observe(svg);
    return () => ro.disconnect();
  }, [zoom]);

  useEffect(() => setFeedback(null), [stepIdx, exId]);

  // Herramienta y tipo de línea sugeridos por el paso
  useEffect(() => {
    if (step) {
      setTool(step.tool);
      setStyle(step.style);
    } else setStyle("gruesa");
  }, [step]);

  /* --------------------------------------------- historial */
  const commit = useCallback((next: MEl[]) => {
    setElements((cur) => {
      setPast((p) => [...p.slice(-80), cur]);
      return next;
    });
    setFuture([]);
  }, []);
  const undo = () => {
    if (pendingRef.current.length) return cancelPending();
    setPast((p) => {
      if (!p.length) return p;
      setFuture((f) => [elements, ...f]);
      setElements(p[p.length - 1]);
      return p.slice(0, -1);
    });
  };
  const redo = () => {
    setFuture((f) => {
      if (!f.length) return f;
      setPast((p) => [...p, elements]);
      setElements(f[0]);
      return f.slice(1);
    });
  };
  const cancelPending = () => {
    pendingRef.current = [];
    setPending([]);
  };

  /* --------------------------------------------- snapping */
  const elPoints = useMemo(() => snapPoints(elements), [elements]);
  const guidePoints = useMemo(() => (step && showGuide ? snapPoints(step.targets).map((x) => ({ p: x.p, kind: "guía" as const })) : []), [step, showGuide]);

  const toMm = (clientX: number, clientY: number): Pt | null => {
    const svg = svgRef.current;
    const ctm = svg?.getScreenCTM();
    if (!svg || !ctm) return null;
    const p = new DOMPoint(clientX, clientY).matrixTransform(ctm.inverse());
    return { x: p.x, y: p.y };
  };
  const pxPerMm = () => (svgRef.current?.getBoundingClientRect().width ?? 600) / SHEET.w;

  const snapAt = (raw: Pt): { p: Pt; kind: string } => {
    const from = (tool === "line" || tool === "dim") && pendingRef.current.length === 1 ? pendingRef.current[0] : null;
    const radius = 14 / pxPerMm();
    // 1) puntos notables (extremos, centros, intersecciones, guía)
    const hit = snap(raw, { points: elPoints, guide: guidePoints, radius, grid: null, from: null, escuadra: false });
    if (hit.kind !== "libre") return hit;
    if ((tool === "line" || tool === "dim") && instruments.length) {
      // 2) transportador: desde su centro, ángulos de grado en grado
      const prot = from ? instruments.find((i) => i.kind === "transportador" && dist(from, { x: i.x, y: i.y }) < 1.5) : null;
      if (prot && from) {
        const DEG = 180 / Math.PI;
        const phi = Math.round(-(Math.atan2(raw.y - from.y, raw.x - from.x) * DEG - prot.rot));
        const a = ((prot.rot - phi) * Math.PI) / 180;
        const L = Math.round(dist(from, raw));
        return { p: { x: from.x + L * Math.cos(a), y: from.y + L * Math.sin(a) }, kind: `transportador ${((phi % 360) + 360) % 360}°` };
      }
      // 3) borde de la regla / escuadra / cartabón: el portaminas se apoya en él
      const e = edgeSnap(raw, instruments, Math.max(2.5, 16 / pxPerMm()), from);
      if (e) return { p: e.p, kind: e.len !== undefined ? `${e.label} · ${e.len} mm` : e.label };
    }
    return snap(raw, { points: [], guide: [], radius: 0, grid: grid ? 5 : null, from, escuadra });
  };
  /** aguja del compás: se engancha a centros, intersecciones y puntos de la guía */
  const snapNeedle = (p: Pt) => {
    const hit = snap(p, { points: elPoints, guide: guidePoints, radius: 12 / pxPerMm(), grid: null, from: null, escuadra: false });
    return hit.kind === "libre" ? p : hit.p;
  };

  /* --------------------------------------------- puntero */
  const addPoint = (p: Pt) => {
    const pts = [...pendingRef.current, p];
    if (pts.length >= TOOL[tool].needs) {
      const shape = build(tool, pts, style);
      pendingRef.current = [];
      setPending([]);
      if (shape) {
        commit([...elements, { ...shape, id: newId() } as MEl]);
        if (step) setFeedback(nearMiss(shape, step.targets, results));
      }
    } else {
      pendingRef.current = pts;
      setPending(pts);
    }
  };

  const onDown = (e: React.PointerEvent<SVGSVGElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const raw = toMm(e.clientX, e.clientY);
    if (!raw) return;
    const sc = scrollRef.current;
    downRef.current = { p: raw, client: { x: e.clientX, y: e.clientY }, scroll: { l: sc?.scrollLeft ?? 0, t: sc?.scrollTop ?? 0 } };
    if (tool === "pan") return;
    if (tool === "select" || tool === "erase") {
      const hit = hitTest(elements, raw, 12 / pxPerMm());
      if (tool === "erase") {
        if (hit) commit(elements.filter((x) => x.id !== hit.id));
      } else setSelectedId(hit?.id ?? null);
      return;
    }
    const s = snapAt(raw);
    setHover(s);
    addPoint(s.p);
  };

  const onMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const d = downRef.current;
    if (tool === "pan" && d && scrollRef.current) {
      scrollRef.current.scrollLeft = d.scroll.l - (e.clientX - d.client.x);
      scrollRef.current.scrollTop = d.scroll.t - (e.clientY - d.client.y);
      return;
    }
    const raw = toMm(e.clientX, e.clientY);
    if (!raw || tool === "select" || tool === "erase" || tool === "pan") return setHover(null);
    setHover(snapAt(raw));
  };

  const onUp = (e: React.PointerEvent<SVGSVGElement>) => {
    const d = downRef.current;
    downRef.current = null;
    if (!d || !TOOL[tool].needs) return;
    const raw = toMm(e.clientX, e.clientY);
    // Arrastrar = segundo clic (permite dibujar «de un trazo»)
    if (raw && dist(raw, d.p) > 3 && pendingRef.current.length >= 1) {
      const s = snapAt(raw);
      if (dist(s.p, pendingRef.current[pendingRef.current.length - 1]) > 0.5) addPoint(s.p);
    }
    if (e.pointerType !== "mouse") setHover(null);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === "INPUT") return;
      if (e.key === "Escape") cancelPending();
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") (e.preventDefault(), e.shiftKey ? redo() : undo());
      if ((e.key === "Delete" || e.key === "Backspace") && selectedId) {
        commit(elements.filter((x) => x.id !== selectedId));
        setSelectedId(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // Cambiar de herramienta cancela el trazo a medias
  useEffect(() => {
    cancelPending();
    setHover(null);
    if (tool !== "select") setSelectedId(null);
  }, [tool]);

  /* --------------------------------------------- evaluación del paso */
  const results = useMemo(() => (step ? evaluateTargets(elements, step.targets) : []), [elements, step]);
  const allOk = !!step && results.length > 0 && results.every((r) => r === "ok");
  const styleIssue = !!step && results.some((r) => r === "style");

  useEffect(() => {
    if (!allOk || advancing.current) return;
    advancing.current = true;
    playChime("success");
    const last = stepIdx === ex.steps.length - 1;
    setToast(last ? "¡Ejercicio terminado!" : "¡Paso completado!");
    const t = setTimeout(() => {
      setStepIdx((i) => i + 1);
      if (last) {
        setBurst((b) => b + 1);
        if (REAL_FOR_EXERCISE[exId]) setTimeout(() => setRealOpen(true), 900);
      }
      setToast(null);
      advancing.current = false;
    }, 1100);
    return () => {
      clearTimeout(t);
      advancing.current = false;
    };
  }, [allOk, stepIdx, ex.steps.length, exId]);

  // «Ver cómo se hace»: la demostración se oculta sola
  useEffect(() => {
    if (!howKey) return;
    const t = setTimeout(() => setHowKey(0), 3200 + (step?.targets.length ?? 0) * 350);
    return () => clearTimeout(t);
  }, [howKey, step]);

  /* --------------------------------------------- vista previa */
  const previewPts = hover && TOOL[tool].needs ? [...pending, hover.p] : pending;
  const preview = previewPts.length >= TOOL[tool].needs ? build(tool, previewPts, style) : null;
  const partial: Shape | null =
    !preview && previewPts.length === 2 && (tool === "arc" || tool === "dim")
      ? tool === "arc"
        ? { kind: "circle", c: previewPts[0], r: dist(previewPts[0], previewPts[1]), style: "fina" }
        : { kind: "line", a: previewPts[0], b: previewPts[1], style: "fina" }
      : null;
  const live = readout(tool, previewPts);
  const selected = elements.find((x) => x.id === selectedId) ?? null;

  const meta = { title: ex.title, name: userName, sheetNo: EXERCISES.findIndex((e) => e.id === exId) + 1, date };

  const resetSheet = () => {
    if (!elements.length || window.confirm("¿Borrar todo lo dibujado en esta hoja?")) {
      commit([]);
      setStepIdx(0);
    }
  };

  const real = REAL_FOR_EXERCISE[exId];
  const sheetNo = EXERCISES.findIndex((e) => e.id === exId) + 1;
  const okCount = results.filter((r) => r === "ok").length;

  /* --------------------------------------------- estuche */
  const placedKinds = useMemo(() => new Set<TrayKind>(instruments.map((i) => i.kind)), [instruments]);
  const activeTray: TrayKind | null = tool === "line" ? "portaminas" : tool === "erase" ? "goma" : null;
  const setInst = (list: Instrument[], save = true) => {
    setInstruments(list);
    if (save) saveInstruments(list);
  };
  const pickTray = (k: TrayKind, toggle = true) => {
    if (k === "portaminas") return setTool("line");
    if (k === "goma") return setTool("erase");
    const kind = k as InstrumentKind;
    const existing = instruments.find((i) => i.kind === kind);
    if (existing) {
      if (!toggle) return setSelInst(existing.id);
      setInst(instruments.filter((i) => i.id !== existing.id));
      if (selInst === existing.id) setSelInst(null);
      return;
    }
    const ins: Instrument = { id: newId(), ...defaultPlacement(kind) };
    setInst([...instruments, ins]);
    setSelInst(ins.id);
  };
  const selectedInst = instruments.find((i) => i.id === selInst) ?? null;
  const updInst = (ins: Instrument) => setInst(instruments.map((x) => (x.id === ins.id ? ins : x)));

  const finishedSlot = (
    <div className="space-y-3">
      <p className="text-sm text-parchment-dim">Mira tu lámina trazo a trazo o compárala con la pieza real.</p>
      <div className="flex flex-wrap gap-2">
        <button onClick={() => setReplay(true)} className="inline-flex h-10 items-center gap-2 rounded-full bg-accent px-4 text-sm font-semibold text-on-accent">
          <Film size={16} /> Ver paso a paso
        </button>
        {real && (
          <button onClick={() => setRealOpen(true)} className="inline-flex h-10 items-center gap-2 rounded-full border border-line px-4 text-sm">
            <Box size={16} /> Pieza real
          </button>
        )}
        <button onClick={resetSheet} className="inline-flex h-10 items-center rounded-full border border-line px-4 text-sm">
          Repetir
        </button>
      </div>
    </div>
  );

  const notesProps = {
    ex,
    stepIdx,
    finished,
    okCount,
    total: results.length,
    styleIssue,
    feedback,
    placed: placedKinds,
    onPlace: (k: TrayKind) => pickTray(k, false),
    onHow: () => setHowKey((k) => k + 1),
    showGuide,
    onToggleGuide: () => setShowGuide((g) => !g),
    onPrev: () => setStepIdx((i) => Math.max(0, i - 1)),
    onNext: () => setStepIdx((i) => Math.min(ex.steps.length, i + 1)),
    onGoto: (i: number) => setStepIdx(i),
    finishedSlot,
  };

  return (
    <div className="md:grid md:grid-cols-[minmax(0,1fr)_300px] md:items-start md:gap-5">
      <div className="min-w-0 space-y-2.5">
        {/* Selector de ejercicio + accesos */}
        <div className="flex items-center gap-2">
          <button onClick={() => setPicker(true)} className="flex h-11 min-w-0 flex-1 items-center gap-2 rounded-full border border-line bg-surface px-4 text-left text-sm transition hover:border-accent/60" aria-haspopup="dialog">
            <ListChecks size={16} className="shrink-0 text-accent-deep" />
            <span className="min-w-0 flex-1 truncate font-semibold">{ex.title}</span>
            <span className="shrink-0 text-xs text-parchment-dim">{ex.steps.length ? `${ex.steps.length} pasos` : "libre"}</span>
            <ChevronDown size={16} className="shrink-0 text-parchment-dim" />
          </button>
          {real && (
            <button onClick={() => setRealOpen(true)} className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-full border border-line bg-surface px-3 text-sm" aria-label="Ver la pieza real">
              <Box size={16} className="text-terra-deep" /> <span className="hidden sm:inline">Pieza real</span>
            </button>
          )}
        </div>

        {/* Hoja (lámina) */}
        <div className="relative overflow-hidden rounded-2xl bg-[#CFC6B6] p-1.5 shadow-soft dark:bg-[#3A3530]">
          <MesaArrival />
          <div ref={scrollRef} className="no-scrollbar max-h-[64dvh] overflow-auto rounded-lg">
            <svg
              ref={svgRef}
              viewBox={`0 0 ${SHEET.w} ${SHEET.h}`}
              style={{ width: `${zoom * 100}%`, touchAction: "none", cursor: tool === "pan" ? "grab" : tool === "select" || tool === "erase" ? "pointer" : "crosshair" }}
              className="block select-none"
              onPointerDown={onDown}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerLeave={(e) => e.pointerType === "mouse" && setHover(null)}
              role="application"
              aria-label="Lámina de dibujo"
            >
              <SheetBackground grid={grid} title={ex.title} name={userName} sheetNo={sheetNo} date={date} european={exId === "vistas"} />

              {/* guía del paso actual */}
              {step &&
                showGuide &&
                step.targets.map((t, i) => <ShapeView key={`g${stepIdx}-${i}`} s={t} guide color={results[i] === "ok" ? PAPER.guideDone : PAPER.guide} opacity={results[i] === "ok" ? 0.45 : 0.85} />)}

              {/* dibujo del estudiante */}
              {elements.map((e) => (
                <ShapeView key={e.id} s={e} color={e.id === selectedId ? PAPER.select : PAPER.ink} widthScale={e.id === selectedId ? 1.6 : 1} />
              ))}

              {/* demostración */}
              {howKey > 0 && step && (
                <g key={howKey}>
                  {step.targets.map((t, i) => (
                    <ShapeView key={i} s={t} animate delay={i * 0.35} color={PAPER.guide} widthScale={1.4} />
                  ))}
                </g>
              )}

              {/* instrumentos físicos */}
              <Instruments
                items={instruments}
                onChange={(list) => setInst(list, false)}
                onCommit={(list) => saveInstruments(list)}
                toMm={toMm}
                mmPerPx={mmPerPx}
                snapPoint={snapNeedle}
                onArc={(shape) => {
                  commit([...elements, { ...shape, id: newId() } as MEl]);
                  if (step) setFeedback(nearMiss(shape, step.targets, results));
                }}
                arcStyle={step && (step.tool === "circle" || step.tool === "arc") ? step.style : style}
                onReadout={setInstReadout}
                selectedId={selInst}
                onSelect={setSelInst}
                onTapThrough={(raw) => {
                  if (tool === "pan") return;
                  if (tool === "select" || tool === "erase") {
                    const hit = hitTest(elements, raw, 12 / pxPerMm());
                    if (tool === "erase") {
                      if (hit) commit(elements.filter((x) => x.id !== hit.id));
                    } else setSelectedId(hit?.id ?? null);
                    return;
                  }
                  const sp = snapAt(raw);
                  setHover(sp);
                  addPoint(sp.p);
                }}
              />

              {/* vista previa */}
              {partial && <ShapeView s={partial} color={PAPER.guide} opacity={0.6} guide />}
              {preview && <ShapeView s={preview} color={PAPER.guide} />}
              {pending.map((p, i) => (
                <circle key={i} cx={p.x} cy={p.y} r={0.9} fill={PAPER.snap} />
              ))}

              {/* punto de enganche */}
              {hover && TOOL[tool].needs > 0 && (
                <g pointerEvents="none">
                  {hover.kind !== "libre" && hover.kind !== "cuadrícula" ? (
                    <rect x={hover.p.x - 1.4} y={hover.p.y - 1.4} width={2.8} height={2.8} fill="none" stroke={PAPER.snap} strokeWidth={0.35} />
                  ) : (
                    <circle cx={hover.p.x} cy={hover.p.y} r={0.7} fill={PAPER.snap} />
                  )}
                  {hover.kind !== "libre" && (
                    <text x={hover.p.x + 2} y={hover.p.y - 2} fontSize={2.6} fill={PAPER.snap} style={{ fontFamily: "var(--font-sans)" }}>
                      {hover.kind}
                    </text>
                  )}
                </g>
              )}
            </svg>
          </div>

          {/* lectura de medidas */}
          {(instReadout ?? live) && <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-[#FBF8F1]/95 px-3 py-1 font-mono text-xs font-semibold text-[#3F7A66] shadow-soft">{instReadout ?? live}</span>}
          {/* deshacer / rehacer a mano */}
          <div className="absolute right-3 top-3 flex gap-1">
            <button onClick={undo} disabled={!past.length && !pending.length} className="grid h-8 w-8 place-items-center rounded-full bg-[#FBF8F1]/95 text-[#2B2D33] shadow-soft disabled:opacity-35" aria-label="Deshacer">
              <Undo2 size={15} />
            </button>
            <button onClick={redo} disabled={!future.length} className="grid h-8 w-8 place-items-center rounded-full bg-[#FBF8F1]/95 text-[#2B2D33] shadow-soft disabled:opacity-35" aria-label="Rehacer">
              <Redo2 size={15} />
            </button>
          </div>
          <AnimatePresence>
            {toast && (
              <motion.div initial={{ opacity: 0, y: 10, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0 }} className="pointer-events-none absolute inset-x-0 top-1/3 flex justify-center">
                <span className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-semibold text-on-accent shadow-glow">
                  <Check size={18} /> {toast}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Nota del paso (móvil): plegada justo bajo la hoja, sin taparla */}
        <div className="md:hidden">
          <StepNotes {...notesProps} compact />
        </div>

        {/* Instrumento seleccionado */}
        {selectedInst && (
          <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-accent/40 bg-accent-soft/50 px-2.5 py-1.5 text-xs">
            <span className="mr-auto font-semibold text-accent-deep">
              {TRAY[selectedInst.kind].name}
              <span className="ml-1.5 font-normal text-parchment-dim">{selectedInst.kind === "compas" ? `abertura ${fmt(selectedInst.open ?? 30)} mm` : `giro ${fmt(((selectedInst.rot % 360) + 360) % 360)}°`}</span>
            </span>
            {selectedInst.kind !== "compas" && (
              <>
                <button onClick={() => updInst({ ...selectedInst, rot: selectedInst.rot - 90 })} className="h-8 rounded-full border border-line bg-surface px-2.5">
                  Girar 90°
                </button>
                <button onClick={() => updInst({ ...selectedInst, locked: !selectedInst.locked })} aria-pressed={!!selectedInst.locked} className={clsx("h-8 rounded-full border px-2.5", selectedInst.locked ? "border-accent bg-accent text-on-accent" : "border-line bg-surface")}>
                  {selectedInst.locked ? "Fijada (toca ⟳ para soltar)" : "Fijar con la mano"}
                </button>
              </>
            )}
            <button onClick={() => pickTray(selectedInst.kind)} className="h-8 rounded-full border border-line bg-surface px-2.5">
              Guardar en el estuche
            </button>
          </div>
        )}

        {/* Estuche */}
        <Tray needed={ex.tools} placed={placedKinds} active={activeTray} onPick={(k) => pickTray(k)} />

        {/* Herramientas (justo bajo la hoja) */}
        <div className="no-scrollbar -mx-1 flex gap-1 overflow-x-auto px-1">
          {TOOLS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTool(t.id)}
              aria-pressed={tool === t.id}
              title={t.hint}
              className={clsx(
                "flex h-[52px] min-w-[58px] shrink-0 flex-col items-center justify-center gap-0.5 rounded-xl border text-[0.66rem] font-medium transition",
                tool === t.id ? "border-transparent bg-accent text-on-accent" : "border-line bg-surface text-parchment-dim hover:text-parchment",
              )}
            >
              <t.icon size={18} strokeWidth={1.8} />
              {t.label}
            </button>
          ))}
        </div>
        <div className="no-scrollbar -mx-1 flex gap-1 overflow-x-auto px-1">
          {STYLES.map((s) => (
            <button
              key={s}
              onClick={() => {
                setStyle(s);
                if (selected && selected.kind !== "dim") commit(elements.map((x) => (x.id === selected.id ? ({ ...x, style: s } as MEl) : x)));
              }}
              aria-pressed={style === s}
              title={STYLE_INFO[s].use}
              className={clsx("flex h-9 shrink-0 items-center gap-2 rounded-full border px-3 text-xs font-medium transition", style === s ? "border-accent bg-accent-soft text-accent-deep" : "border-line bg-surface text-parchment-dim")}
            >
              <StyleSample s={s} />
              {STYLE_INFO[s].name}
            </button>
          ))}
        </div>
        <p className="px-1 text-xs leading-snug text-parchment-dim">{selected ? describe(selected) : TOOL[tool].hint}</p>


        {/* Figura seleccionada */}
        {selected && (
          <button
            onClick={() => {
              commit(elements.filter((x) => x.id !== selected.id));
              setSelectedId(null);
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-terra/40 bg-terra-soft px-3 py-1.5 text-sm text-terra-deep"
          >
            <Trash size={14} /> Borrar figura seleccionada
          </button>
        )}

        {/* Opciones */}
        <div className="flex flex-wrap gap-1.5">
          <button onClick={() => setGrid((g) => !g)} aria-pressed={grid} className={clsx("inline-flex h-9 items-center gap-1.5 rounded-full border px-3 text-xs font-medium", grid ? "border-accent bg-accent-soft text-accent-deep" : "border-line text-parchment-dim")}>
            <Grid3x3 size={14} /> Cuadrícula
          </button>
          <button onClick={() => setEscuadra((v) => !v)} aria-pressed={escuadra} className={clsx("inline-flex h-9 items-center gap-1.5 rounded-full border px-3 text-xs font-medium", escuadra ? "border-accent bg-accent-soft text-accent-deep" : "border-line text-parchment-dim")}>
            <Triangle size={14} /> Escuadra 15°
          </button>
          <button onClick={() => setZoom((z) => Math.max(1, z - 0.5))} disabled={zoom <= 1} className="grid h-9 w-9 place-items-center rounded-full border border-line disabled:opacity-35" aria-label="Alejar">
            <ZoomOut size={14} />
          </button>
          <span className="grid h-9 min-w-[2.6rem] place-items-center font-mono text-xs text-parchment-dim">{Math.round(zoom * 100)}%</span>
          <button onClick={() => setZoom((z) => Math.min(3, z + 0.5))} className="grid h-9 w-9 place-items-center rounded-full border border-line" aria-label="Acercar">
            <ZoomIn size={14} />
          </button>
          <button onClick={resetSheet} className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line px-3 text-xs text-terra-deep">
            <Trash size={14} /> Limpiar
          </button>
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          <button onClick={() => setReplay(true)} disabled={!elements.length} className="inline-flex h-11 items-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-on-accent shadow-glow disabled:opacity-40">
            <Film size={17} /> Ver paso a paso
          </button>
          <button onClick={() => downloadPNG(elements, `lumen-${exId}`, meta)} disabled={!elements.length} className="inline-flex h-11 items-center gap-2 rounded-full border border-line bg-surface px-4 text-sm disabled:opacity-40">
            <Download size={16} /> PNG
          </button>
          <button onClick={() => downloadSVG(elements, `lumen-${exId}`, meta)} disabled={!elements.length} className="inline-flex h-11 items-center gap-2 rounded-full border border-line bg-surface px-4 text-sm disabled:opacity-40">
            <Download size={16} /> SVG
          </button>
        </div>
        <p className="text-xs text-parchment-faint">Consejo: los puntos se enganchan solos a extremos, centros, puntos medios e intersecciones (marca cuadrada). Tu lámina se guarda automáticamente en este dispositivo.</p>
      </div>

      {/* Panel lateral (escritorio) */}
      <aside className="hidden space-y-3 md:sticky md:top-20 md:block">
        <StepNotes {...notesProps} />
        {real && finished && <RealPieceCard id={real} />}
      </aside>

      {/* Selector de ejercicios */}
      <Sheet open={picker} onClose={() => setPicker(false)} title="Elige una lámina">
        <div className="space-y-2">
          {EXERCISES.map((e, i) => (
            <button
              key={e.id}
              onClick={() => {
                setExId(e.id);
                setPicker(false);
              }}
              className={clsx("flex w-full items-center gap-3 rounded-2xl border p-3 text-left transition", exId === e.id ? "border-accent bg-accent-soft" : "border-line hover:border-accent/60")}
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#FBF8F1] font-mono text-xs font-bold text-[#2B2D33] shadow-sm">N°{i + 1}</span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold">{e.title}</span>
                <span className="block text-xs text-parchment-dim">{e.subtitle}</span>
              </span>
              <span className="shrink-0 text-xs text-parchment-dim">{e.steps.length ? `${e.steps.length} pasos` : "libre"}</span>
            </button>
          ))}
        </div>
      </Sheet>

      {/* Pieza real */}
      <Sheet open={realOpen} onClose={() => setRealOpen(false)} title="Así se vería en la vida real">
        {real && <RealPieceCard id={real} />}
      </Sheet>

      <AnimatePresence>{replay && <Replay elements={elements} meta={meta} onClose={() => setReplay(false)} />}</AnimatePresence>
      <Confetti fire={burst} />
    </div>
  );
}
