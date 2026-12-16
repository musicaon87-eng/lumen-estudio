"use client";

import { AnimatePresence, motion } from "framer-motion";
import clsx from "clsx";
import { Check, ChevronLeft, ChevronRight, Eraser, Eye, HelpCircle, Minimize2, MoreHorizontal, Ruler, Undo2, X } from "lucide-react";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { Drawing } from "@/lib/data/drawings";
import { Button } from "@/components/ui";
import { ArrowDefs, Element } from "./DrawingElements";
import { Lamina } from "./Lamina";
import { PAPER } from "@/components/mesa/paper";
import { Instruments } from "@/components/mesa/tools/Instruments";
import { TrayIcon } from "@/components/mesa/tools/Tray";
import { TRAY, defaultPlacement, edgeSnap, type Instrument, type InstrumentKind, type TrayKind } from "@/lib/mesa/instruments";

const ALL_TOOLS: InstrumentKind[] = ["regla", "escuadra", "cartabon", "transportador", "compas"];
import type { Shape } from "@/lib/mesa/types";
import { stepTools, unitsPerMm } from "./catalog";

type Pt = { x: number; y: number };
type Box = { left: number; top: number; right: number; bottom: number };

/** Puntos notables de un trazo (vértices de M/L/A) para enganchar la aguja del compás. */
function pathPoints(d: string): Pt[] {
  const out: Pt[] = [];
  const re = /([MLA])\s*([^MLAZ]*)/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(d))) {
    const n = m[2].trim().split(/[\s,]+/).map(Number).filter((v) => !Number.isNaN(v));
    if (m[1].toUpperCase() === "A" && n.length >= 7) out.push({ x: n[5], y: n[6] });
    else if (n.length >= 2) out.push({ x: n[0], y: n[1] });
  }
  return out;
}

/** Puntos (en unidades del dibujo) de un arco o circunferencia trazados con el compás (en mm). */
function shapeToPoints(s: Shape, upm: number): Pt[] {
  if (s.kind !== "arc" && s.kind !== "circle") return [];
  const a0 = s.kind === "arc" ? s.a0 : 0;
  const d = s.kind === "arc" ? s.d : Math.PI * 2;
  const n = Math.max(8, Math.ceil((Math.abs(d) * s.r) / 1.5));
  return Array.from({ length: n + 1 }, (_, i) => {
    const a = a0 + (d * i) / n;
    return { x: (s.c.x + s.r * Math.cos(a)) * upm, y: (s.c.y + s.r * Math.sin(a)) * upm };
  });
}

/**
 * «Dibujar conmigo»: el estudiante calca la guía del paso con instrumentos reales.
 * En cada paso se entregan solo los instrumentos que ese paso necesita (los demás se guardan en el estuche)
 * y una pestaña flotante frente a la lámina explica qué hacer, qué medida usar y por qué.
 */
export function DrawWithMe({ drawing, initialStep, onClose }: { drawing: Drawing; initialStep: number; onClose: () => void }) {
  const upm = unitsPerMm(drawing);
  const [, , vw, vh] = drawing.viewBox.split(/\s+/).map(Number);
  const sheetMm = { w: vw / upm, h: vh / upm };
  const total = drawing.steps.length;

  const [step, setStep] = useState(Math.min(initialStep, total - 1));
  const [strokes, setStrokes] = useState<Record<number, Pt[][]>>({});
  const [current, setCurrent] = useState<Pt[] | null>(null);
  const straight = useRef<{ start: Pt } | null>(null);
  const [demo, setDemo] = useState(0);
  const [items, setItems] = useState<Instrument[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [readout, setReadout] = useState<string | null>(null);
  const [eraser, setEraser] = useState(false);
  const [tabMin, setTabMin] = useState(false);
  const [moreText, setMoreText] = useState(false);
  const [moreTools, setMoreTools] = useState(false);
  const [mmPerPx, setMmPerPx] = useState(0.3);
  const svgRef = useRef<SVGSVGElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const tabRef = useRef<HTMLDivElement>(null);
  const guideRefs = useRef<(SVGPathElement | null)[]>([]);
  const [samples, setSamples] = useState<Pt[]>([]);
  const [focus, setFocus] = useState<Box | null>(null);
  const [sheetBottom, setSheetBottom] = useState(0);
  const [sheetRight, setSheetRight] = useState(0);
  const [wrapSize, setWrapSize] = useState({ w: 0, h: 0 });
  const [tabH, setTabH] = useState(160);

  const stepData = drawing.steps[step];
  const myStrokes = strokes[step] ?? [];
  const guidePaths = stepData.elements.filter((e) => e.kind === "path");
  const needed = useMemo(() => stepTools(stepData), [stepData]);

  /* ---------- instrumentos según el paso: se entregan los del paso, se guardan los demás */
  useEffect(() => {
    const firstPoint = stepData.points?.[0];
    setItems((prev) => {
      const keep = prev.filter((i) => needed.includes(i.kind));
      const add = needed
        .filter((k) => !keep.some((i) => i.kind === k))
        .map((k, n): Instrument => {
          const base = defaultPlacement(k);
          const place: Record<InstrumentKind, Partial<Instrument>> = {
            regla: { x: Math.max(2, sheetMm.w * 0.04), y: sheetMm.h * 0.84, rot: 0 },
            escuadra: { x: sheetMm.w * 0.04, y: sheetMm.h * 0.8, rot: 0 },
            cartabon: { x: sheetMm.w * 0.42, y: sheetMm.h * 0.8, rot: 0 },
            transportador: { x: sheetMm.w * 0.5, y: sheetMm.h * 0.62, rot: 0 },
            compas: { x: (firstPoint?.x ?? vw / 2) / upm, y: (firstPoint?.y ?? vh / 2) / upm, rot: -30, open: 20 },
          };
          return { ...base, ...place[k], id: `${k}-${step}-${n}` } as Instrument;
        });
      return [...keep, ...add];
    });
    setSelectedId(null);
    setEraser(false);
    setMoreText(false);
    setMoreTools(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  /* ---------- geometría de la guía: precisión y foco de la pestaña */
  const measure = useCallback(() => {
    const svg = svgRef.current,
      wrap = wrapRef.current;
    if (!svg || !wrap) return;
    const ctm = svg.getScreenCTM();
    if (!ctm) return;
    setMmPerPx(1 / ctm.a / upm);
    const wr = wrap.getBoundingClientRect();
    setWrapSize({ w: wr.width, h: wr.height });
    const paper = svg.querySelector("rect");
    if (paper) {
      const pr = paper.getBoundingClientRect();
      setSheetBottom(pr.bottom - wr.top);
      setSheetRight(pr.right - wr.left);
    }
    let box: Box | null = null as Box | null;
    guideRefs.current.forEach((p) => {
      if (!p) return;
      const b = p.getBBox();
      const c = [new DOMPoint(b.x, b.y), new DOMPoint(b.x + b.width, b.y + b.height)].map((q) => q.matrixTransform(ctm));
      const bx: Box = { left: Math.min(c[0].x, c[1].x) - wr.left, top: Math.min(c[0].y, c[1].y) - wr.top, right: Math.max(c[0].x, c[1].x) - wr.left, bottom: Math.max(c[0].y, c[1].y) - wr.top };
      box = box ? { left: Math.min(box.left, bx.left), top: Math.min(box.top, bx.top), right: Math.max(box.right, bx.right), bottom: Math.max(box.bottom, bx.bottom) } : bx;
    });
    setFocus(box);
  }, [upm]);

  useLayoutEffect(() => {
    const pts: Pt[] = [];
    guideRefs.current.forEach((p) => {
      if (!p) return;
      const len = p.getTotalLength();
      for (let d = 0; d <= len; d += 3) {
        const q = p.getPointAtLength(d);
        pts.push({ x: q.x, y: q.y });
      }
    });
    setSamples(pts);
    measure();
  }, [step, measure]);

  useEffect(() => {
    const on = () => measure();
    window.addEventListener("resize", on);
    const t = setTimeout(measure, 350);
    return () => {
      window.removeEventListener("resize", on);
      clearTimeout(t);
    };
  }, [measure]);

  useEffect(() => {
    const el = tabRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setTabH(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, [tabMin, step]);

  /* ---------- coordenadas */
  const toUnits = useCallback((cx: number, cy: number): Pt | null => {
    const ctm = svgRef.current?.getScreenCTM();
    if (!ctm) return null;
    const p = new DOMPoint(cx, cy).matrixTransform(ctm.inverse());
    return { x: p.x, y: p.y };
  }, []);
  const toMm = useCallback(
    (cx: number, cy: number): Pt | null => {
      const u = toUnits(cx, cy);
      return u ? { x: u.x / upm, y: u.y / upm } : null;
    },
    [toUnits, upm],
  );

  const notable = useMemo(() => {
    const pts: Pt[] = [];
    drawing.steps.slice(0, step + 1).forEach((s) => {
      s.points?.forEach((p) => pts.push(p));
      s.elements.forEach((e) => e.kind === "path" && pts.push(...pathPoints(e.d)));
    });
    return pts.map((p) => ({ x: p.x / upm, y: p.y / upm }));
  }, [drawing, step, upm]);

  const snapPoint = useCallback(
    (p: Pt): Pt => {
      let best: Pt | null = null;
      let bd = 3;
      for (const q of notable) {
        const d = Math.hypot(q.x - p.x, q.y - p.y);
        if (d < bd) {
          bd = d;
          best = q;
        }
      }
      return best ?? p;
    },
    [notable],
  );

  const edgeItems = items.filter((i) => i.kind !== "compas");

  /* ---------- precisión */
  const accuracy = (() => {
    const all = myStrokes.flat();
    if (!all.length || !samples.length) return null;
    const tol = 4 * upm;
    const within = all.filter((p) => samples.some((s) => (s.x - p.x) ** 2 + (s.y - p.y) ** 2 < tol * tol)).length;
    const covered = samples.filter((s) => all.some((p) => (s.x - p.x) ** 2 + (s.y - p.y) ** 2 < tol * tol * 1.6)).length;
    return { precision: within / all.length, coverage: covered / samples.length };
  })();

  const message = !accuracy
    ? needed.length
      ? `Usa ${needed.map((k) => TRAY[k].short.toLowerCase()).join(" y ")} para calcar la guía verde.`
      : "Calca la guía verde con el dedo o el ratón."
    : accuracy.coverage < 0.5
      ? "Buen inicio: sigue recorriendo el resto de la guía."
      : accuracy.precision > 0.8
        ? "¡Trazo preciso! Puedes pasar al siguiente paso."
        : accuracy.precision > 0.55
          ? "Vas bien. Apoya el portaminas en el borde de la regla para que la línea salga recta."
          : "Te alejas de la guía. Usa «Ver cómo se hace» y vuelve a intentarlo.";

  /* ---------- lápiz sobre la hoja */
  const onDown = (e: React.PointerEvent<SVGSVGElement>) => {
    const mm = toMm(e.clientX, e.clientY);
    if (!mm) return;
    setSelectedId(null);
    if (eraser) {
      const u = { x: mm.x * upm, y: mm.y * upm };
      const idx = myStrokes.findIndex((st) => st.some((p) => Math.hypot(p.x - u.x, p.y - u.y) < 5 * upm));
      if (idx >= 0) setStrokes((s) => ({ ...s, [step]: (s[step] ?? []).filter((_, i) => i !== idx) }));
      return;
    }
    e.currentTarget.setPointerCapture(e.pointerId);
    const snap = edgeSnap(mm, edgeItems, 3, null);
    if (snap) {
      straight.current = { start: snap.p };
      const u = { x: snap.p.x * upm, y: snap.p.y * upm };
      setCurrent([u, u]);
      setReadout(`Apoyado en el ${snap.label}`);
    } else {
      straight.current = null;
      setCurrent([{ x: mm.x * upm, y: mm.y * upm }]);
    }
  };
  const onMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!current) return;
    const mm = toMm(e.clientX, e.clientY);
    if (!mm) return;
    if (straight.current) {
      const r = edgeSnap(mm, edgeItems, 8, straight.current.start);
      if (r && r.len !== undefined) {
        const s0 = straight.current.start;
        setCurrent([{ x: s0.x * upm, y: s0.y * upm }, { x: r.p.x * upm, y: r.p.y * upm }]);
        setReadout(`${r.len} mm a lo largo del ${r.label}`);
      }
      return;
    }
    setCurrent((c) => (c ? [...c, { x: mm.x * upm, y: mm.y * upm }] : c));
  };
  const onUp = () => {
    if (current && current.length > 1 && Math.hypot(current[current.length - 1].x - current[0].x, current[current.length - 1].y - current[0].y) > 0.5)
      setStrokes((s) => ({ ...s, [step]: [...(s[step] ?? []), current] }));
    setCurrent(null);
    straight.current = null;
    setReadout(null);
  };

  const pick = (k: TrayKind) => {
    if (k === "goma") return setEraser((v) => !v);
    if (k === "portaminas") return setEraser(false);
    setItems((prev) => (prev.some((i) => i.kind === k) ? prev.filter((i) => i.kind !== k) : [...prev, { ...defaultPlacement(k), x: sheetMm.w * 0.3, y: sheetMm.h * 0.6, id: `${k}-x${Date.now()}` } as Instrument]));
  };

  const go = (d: number) => {
    setDemo(0);
    setCurrent(null);
    const n = step + d;
    if (n < 0) return;
    if (n >= total) return onClose();
    setStep(n);
  };

  /* ---------- posición de la pestaña frente a la lámina */
  const tabW = Math.min(300, Math.max(220, wrapSize.w - 24));
  const tabPos = (() => {
    if (!focus || !wrapSize.w) return { left: 12, top: 8, arrow: null as null | { x: number; up: boolean } };
    const cx = (focus.left + focus.right) / 2;
    const left = Math.max(8, Math.min(wrapSize.w - tabW - 8, cx - tabW / 2));
    const below = wrapSize.h - focus.bottom - 14;
    const above = focus.top - 14;
    const h = tabMin ? 44 : tabH;
    // 1) debajo de la hoja, si hay sitio: no tapa nada
    if (sheetBottom && wrapSize.h - sheetBottom - 8 >= h) return { left, top: sheetBottom + 8, arrow: { x: cx - left, up: true } };
    // 2) a la derecha de la hoja (pantallas anchas)
    if (sheetRight && wrapSize.w - sheetRight - 16 >= tabW) return { left: sheetRight + 16, top: Math.max(8, Math.min(wrapSize.h - h - 8, focus.top)), arrow: null };
    // 3) junto a la zona de trabajo del paso
    if (below >= h) return { left, top: focus.bottom + 12, arrow: { x: cx - left, up: true } };
    if (above >= h) return { left, top: focus.top - 12 - h, arrow: { x: cx - left, up: false } };
    // no cabe fuera de la zona de trabajo: se pega al borde con más espacio
    return below >= above ? { left, top: Math.max(8, wrapSize.h - h - 8), arrow: null } : { left, top: 8, arrow: null };
  })();

  const placed = new Set<TrayKind>(items.map((i) => i.kind));

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex select-none flex-col bg-ink/95 backdrop-blur-md" role="dialog" aria-label="Dibujar conmigo">
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-2.5">
        <div className="min-w-0">
          <p className="eyebrow">
            Dibujar conmigo{drawing.level === "reto" ? " · reto avanzado" : ""} · paso {step + 1}/{total}
          </p>
          <p className="truncate font-serif text-lg leading-tight">{drawing.title}</p>
        </div>
        <button onClick={onClose} aria-label="Cerrar" className="shrink-0 rounded-full p-2 hover:bg-parchment/10">
          <X />
        </button>
      </div>

      {/* lámina + pestaña flotante */}
      <div ref={wrapRef} className="relative flex min-h-0 flex-1 items-start justify-center overflow-hidden p-2">
        <Lamina
          ref={svgRef}
          viewBox={drawing.viewBox}
          title={drawing.title}
          preserveAspectRatio="xMidYMin meet"
          className={clsx("h-full max-h-full w-full max-w-2xl touch-none", eraser && "cursor-cell")}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
        >
          <ArrowDefs />
          {drawing.steps.slice(0, step).map((s, si) => s.elements.map((el, ei) => <Element key={`p${si}-${ei}`} el={el} faded />))}
          {guidePaths.map((el, i) => (
            <path
              key={`g${step}-${i}`}
              ref={(r) => {
                guideRefs.current[i] = r;
              }}
              d={el.kind === "path" ? el.d : ""}
              fill="none"
              stroke={PAPER.guide}
              strokeOpacity={0.5}
              strokeWidth={6}
              strokeDasharray="1 7"
              strokeLinecap="round"
            />
          ))}
          {/* letras y cifras del paso como referencia tenue */}
          {stepData.elements
            .filter((e) => e.kind === "text")
            .map((el, i) => (
              <Element key={`t${step}-${i}`} el={el} faded />
            ))}
          {stepData.points?.map((p, i) => (
            <g key={`pt${step}-${i}`} pointerEvents="none">
              <circle cx={p.x} cy={p.y} r={3.2} fill={PAPER.guide} fillOpacity={0.85} />
              {p.label && (
                <text x={p.x + 5} y={p.y - 5} fontSize={11} fill={PAPER.guide} style={{ fontFamily: "var(--font-sans)", fontWeight: 700 }}>
                  {p.label}
                </text>
              )}
            </g>
          ))}
          {demo > 0 && stepData.elements.map((el, i) => <Element key={`d${demo}-${i}`} el={el} animate delay={i * 0.35} />)}
          {[...myStrokes, ...(current ? [current] : [])].map((st, i) => (
            <polyline key={i} points={st.map((p) => `${p.x},${p.y}`).join(" ")} fill="none" stroke={PAPER.ink} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" pointerEvents="none" />
          ))}
          {/* instrumentos en milímetros reales */}
          <motion.g key={`ins-${step}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45 }}>
            <g transform={`scale(${upm})`}>
              <Instruments
                items={items}
                onChange={setItems}
                toMm={toMm}
                mmPerPx={mmPerPx}
                snapPoint={snapPoint}
                onArc={(s) => setStrokes((st) => ({ ...st, [step]: [...(st[step] ?? []), shapeToPoints(s, upm)] }))}
                arcStyle="fina"
                onReadout={setReadout}
                selectedId={selectedId}
                onSelect={setSelectedId}
              />
            </g>
          </motion.g>
        </Lamina>

        <AnimatePresence>
          {readout && (
            <motion.span key="ro" initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="pointer-events-none absolute right-3 top-2 z-20 rounded-full bg-[#FBF8F1]/95 px-3 py-1 font-mono text-xs text-[#2B2D33] shadow-soft">
              {readout}
            </motion.span>
          )}
        </AnimatePresence>

        {/* pestaña del paso, frente a la lámina, apuntando a la zona de trabajo */}
        <motion.div
          ref={tabRef}
          key={`tab-${step}-${tabMin}`}
          initial={{ opacity: 0, scale: 0.94, left: tabPos.left, top: tabPos.top }}
          animate={{ opacity: 1, scale: 1, left: tabPos.left, top: tabPos.top }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="absolute z-30"
          style={{ width: tabMin ? "auto" : tabW }}
          data-testid="step-tab"
        >
          {tabPos.arrow && !tabMin && (
            <span
              aria-hidden
              className="absolute h-3 w-3 rotate-45 border-line bg-surface"
              style={{ left: Math.max(14, Math.min(tabW - 26, tabPos.arrow.x - 6)), ...(tabPos.arrow.up ? { top: -6, borderLeftWidth: 1, borderTopWidth: 1 } : { bottom: -6, borderRightWidth: 1, borderBottomWidth: 1 }) }}
            />
          )}
          {tabMin ? (
            <button onClick={() => setTabMin(false)} className="inline-flex max-w-[80vw] items-center gap-2 rounded-full border border-line bg-surface/95 px-3 py-2 text-sm font-semibold shadow-soft">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent text-xs text-on-accent">{step + 1}</span>
              <span className="truncate">{stepData.title}</span>
            </button>
          ) : (
            <div className="relative rounded-2xl border border-line bg-surface/95 px-3 py-2.5 text-sm shadow-soft backdrop-blur">
              <div className="flex items-center gap-2">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent text-xs font-bold text-on-accent">{step + 1}</span>
                <p className="min-w-0 flex-1 truncate text-[0.86rem] font-semibold leading-tight">{stepData.title}</p>
                <button onClick={() => go(-1)} disabled={step === 0} aria-label="Paso anterior" className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-line disabled:opacity-40">
                  <ChevronLeft size={15} />
                </button>
                <button onClick={() => go(1)} aria-label={step < total - 1 ? "Paso siguiente" : "Terminar"} className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent text-on-accent">
                  <ChevronRight size={15} />
                </button>
                <button onClick={() => setTabMin(true)} aria-label="Minimizar pestaña" className="-mr-1 grid h-7 w-6 shrink-0 place-items-center rounded-full text-parchment-dim hover:bg-parchment/10">
                  <Minimize2 size={14} />
                </button>
              </div>
              <button onClick={() => setMoreText((v) => !v)} className="mt-1.5 block w-full text-left" aria-expanded={moreText}>
                <p className={clsx("text-[0.8rem] leading-snug text-parchment/90", !moreText && "line-clamp-2")}>
                  <b className="font-semibold">Qué hacer: </b>
                  {stepData.explanation}
                </p>
                {stepData.measure && (
                  <div className="mt-1.5 rounded-lg bg-lavender-soft px-2 py-1">
                    <p className="flex items-center gap-1.5 text-[0.78rem] font-semibold text-lavender-deep">
                      <Ruler size={12} className="shrink-0" /> {stepData.measure}
                    </p>
                    {stepData.why && (
                      <p className={clsx("mt-0.5 text-[0.74rem] leading-snug text-parchment/85", !moreText && "line-clamp-2")}>
                        <HelpCircle size={12} className="-mt-0.5 mr-1 inline text-lavender-deep" />
                        <b className="font-semibold">Por qué: </b>
                        {stepData.why}
                      </p>
                    )}
                  </div>
                )}
                {!moreText && <span className="mt-0.5 block text-[0.7rem] font-semibold text-accent-deep">Toca para leer todo</span>}
              </button>
            </div>
          )}
        </motion.div>
      </div>

      <div className="mx-auto w-full max-w-2xl space-y-2 px-3 pb-[calc(env(safe-area-inset-bottom)+0.6rem)]">
        <div className="flex items-center gap-2 rounded-xl border border-line bg-surface/80 px-3 py-1.5">
          {accuracy && <span className="font-mono text-lg text-accent-deep">{Math.round(accuracy.precision * 100)}%</span>}
          <p className="text-[0.8rem] leading-snug text-parchment-dim">{eraser ? "Goma activa: toca un trazo para borrarlo." : message}</p>
        </div>
        {/* estuche del paso: solo lo que se necesita ahora; lo demás, en «Más» */}
        <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto" aria-label="Herramientas de este paso">
          <span className="shrink-0 pr-0.5 text-[0.68rem] font-semibold uppercase tracking-wide text-parchment-faint">Paso {step + 1}</span>
          {[...needed, ...(moreTools ? ALL_TOOLS.filter((k) => !needed.includes(k)) : [])].map((k) => {
            const on = placed.has(k);
            return (
              <button key={k} onClick={() => pick(k)} aria-pressed={on} title={TRAY[k].use} className={clsx("relative flex h-11 shrink-0 items-center gap-1 rounded-xl border px-2 text-[0.72rem] font-medium transition", on ? "border-accent bg-accent-soft text-accent-deep" : "border-line bg-surface text-parchment-dim", !needed.includes(k) && "border-dashed")}>
                <TrayIcon kind={k} size={22} /> {TRAY[k].short}
                {on && <Check size={11} strokeWidth={3} className="text-accent-deep" />}
              </button>
            );
          })}
          <button onClick={() => pick(eraser ? "portaminas" : "goma")} aria-pressed={eraser} className={clsx("flex h-11 shrink-0 items-center gap-1 rounded-xl border px-2 text-[0.72rem] font-medium", eraser ? "border-accent bg-accent-soft text-accent-deep" : "border-line bg-surface text-parchment-dim")}>
            <TrayIcon kind={eraser ? "goma" : "portaminas"} size={22} /> {eraser ? "Goma" : "Portaminas"}
          </button>
          <button onClick={() => setMoreTools((v) => !v)} aria-expanded={moreTools} aria-label="Más herramientas" className="grid h-11 w-9 shrink-0 place-items-center rounded-xl border border-line text-parchment-dim">
            <MoreHorizontal size={16} />
          </button>
        </div>
        <div className="flex gap-1.5">
          <Button variant="secondary" className="!px-3 !py-2" aria-label="Deshacer" onClick={() => setStrokes((s) => ({ ...s, [step]: (s[step] ?? []).slice(0, -1) }))}>
            <Undo2 size={18} />
          </Button>
          <Button variant="secondary" className="!px-3 !py-2" aria-label="Borrar paso" onClick={() => setStrokes((s) => ({ ...s, [step]: [] }))}>
            <Eraser size={18} />
          </Button>
          <Button variant="secondary" className="whitespace-nowrap !px-3 !py-2" onClick={() => setDemo((d) => d + 1)}>
            <Eye size={18} /> Ver cómo
          </Button>
          <Button className="ml-auto whitespace-nowrap !px-4 !py-2" onClick={() => go(1)}>
            {step < total - 1 ? "Siguiente" : "Terminar"} <ChevronRight size={18} />
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
