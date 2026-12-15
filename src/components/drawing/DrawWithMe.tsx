"use client";

import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Eraser, Eye, Undo2, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { DRAWINGS } from "@/lib/data/drawings";
import type { DrawingId } from "@/lib/types";
import { Button } from "@/components/ui";
import { ArrowDefs, Element } from "./DrawingElements";
import { Lamina } from "./Lamina";
import { PAPER } from "@/components/mesa/paper";

type Pt = { x: number; y: number };

/**
 * Modo «Dibujar conmigo»: el estudiante calca con el dedo/ratón la guía punteada del paso actual.
 * Al terminar cada trazo se calcula la precisión: % de puntos dibujados a menos de 8 unidades de la guía.
 */
export function DrawWithMe({ drawingId, initialStep, onClose }: { drawingId: DrawingId; initialStep: number; onClose: () => void }) {
  const drawing = DRAWINGS[drawingId];
  const [step, setStep] = useState(initialStep);
  const [strokes, setStrokes] = useState<Record<number, Pt[][]>>({});
  const [current, setCurrent] = useState<Pt[] | null>(null);
  const [demo, setDemo] = useState(0);
  const svgRef = useRef<SVGSVGElement>(null);
  const guideRefs = useRef<(SVGPathElement | null)[]>([]);
  const [samples, setSamples] = useState<Pt[]>([]);

  const stepData = drawing.steps[step];
  const myStrokes = strokes[step] ?? [];
  const guidePaths = stepData.elements.filter((e) => e.kind === "path");

  // Muestrea la geometría de la guía para medir precisión.
  useEffect(() => {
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
  }, [step]);

  const toSvg = useCallback((e: React.PointerEvent): Pt | null => {
    const svg = svgRef.current;
    if (!svg) return null;
    const ctm = svg.getScreenCTM();
    if (!ctm) return null;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(ctm.inverse());
    return { x: p.x, y: p.y };
  }, []);

  const accuracy = (() => {
    const all = myStrokes.flat();
    if (!all.length || !samples.length) return null;
    const within = all.filter((p) => samples.some((s) => (s.x - p.x) ** 2 + (s.y - p.y) ** 2 < 64)).length;
    // Cobertura: qué parte de la guía fue recorrida.
    const covered = samples.filter((s) => all.some((p) => (s.x - p.x) ** 2 + (s.y - p.y) ** 2 < 100)).length;
    return { precision: within / all.length, coverage: covered / samples.length };
  })();

  const message = !accuracy
    ? "Calca la guía punteada con el dedo o el ratón."
    : accuracy.coverage < 0.5
      ? "Buen inicio: sigue recorriendo el resto de la guía."
      : accuracy.precision > 0.8
        ? "¡Trazo preciso! Puedes pasar al siguiente paso."
        : accuracy.precision > 0.55
          ? "Vas bien. Intenta trazar más despacio y sin levantar el lápiz."
          : "Te alejas de la guía. Usa «Ver cómo se hace» y vuelve a intentarlo.";

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex select-none flex-col bg-ink/95 backdrop-blur-md"
      role="dialog"
      aria-label="Dibujar conmigo"
    >
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <div>
          <p className="eyebrow">Dibujar conmigo · paso {step + 1}/{drawing.steps.length}</p>
          <p className="font-serif text-lg">{stepData.title}</p>
        </div>
        <button onClick={onClose} aria-label="Cerrar" className="rounded-full p-2 hover:bg-parchment/10">
          <X />
        </button>
      </div>

      <div className="flex flex-1 items-center justify-center overflow-hidden p-3">
        <Lamina
          ref={svgRef}
          viewBox={drawing.viewBox}
          title={drawing.title}
          className="h-full max-h-[60dvh] w-full max-w-xl touch-none rounded-lg shadow-soft"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            const p = toSvg(e);
            if (p) setCurrent([p]);
          }}
          onPointerMove={(e) => {
            if (!current) return;
            const p = toSvg(e);
            if (p) setCurrent((c) => (c ? [...c, p] : c));
          }}
          onPointerUp={() => {
            if (current && current.length > 1) setStrokes((s) => ({ ...s, [step]: [...(s[step] ?? []), current] }));
            setCurrent(null);
          }}
        >
          <ArrowDefs />
          {/* pasos anteriores ya terminados */}
          {drawing.steps.slice(0, step).map((s, si) => s.elements.map((el, ei) => <Element key={`p${si}-${ei}`} el={el} faded />))}
          {/* guía del paso actual */}
          {guidePaths.map((el, i) => (
            <path
              key={`g${step}-${i}`}
              ref={(r) => {
                guideRefs.current[i] = r;
              }}
              d={el.kind === "path" ? el.d : ""}
              fill="none"
              stroke={PAPER.guide}
              strokeOpacity={0.45}
              strokeWidth={6}
              strokeDasharray="1 7"
              strokeLinecap="round"
            />
          ))}
          {demo > 0 && stepData.elements.map((el, i) => <Element key={`d${demo}-${i}`} el={el} animate delay={i * 0.35} />)}
          {/* trazos del estudiante */}
          {[...myStrokes, ...(current ? [current] : [])].map((st, i) => (
            <polyline key={i} points={st.map((p) => `${p.x},${p.y}`).join(" ")} fill="none" stroke={PAPER.ink} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
          ))}
        </Lamina>
      </div>

      <div className="mx-auto w-full max-w-xl space-y-3 px-5 pb-[calc(env(safe-area-inset-bottom)+1rem)]">
        <p className="text-sm leading-relaxed text-parchment/90">{stepData.explanation}</p>
        <div className="flex items-center gap-3 rounded-xl border border-line bg-surface/80 px-4 py-3">
          {accuracy && (
            <span className="font-mono text-2xl text-accent-deep">{Math.round(accuracy.precision * 100)}%</span>
          )}
          <p className="text-sm text-parchment-dim">{message}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" className="!px-3" aria-label="Paso anterior" disabled={step === 0} onClick={() => setStep((s) => s - 1)}>
            <ChevronLeft size={18} />
          </Button>
          <Button variant="secondary" className="!px-3" aria-label="Deshacer" onClick={() => setStrokes((s) => ({ ...s, [step]: (s[step] ?? []).slice(0, -1) }))}>
            <Undo2 size={18} />
          </Button>
          <Button variant="secondary" className="!px-3" aria-label="Borrar" onClick={() => setStrokes((s) => ({ ...s, [step]: [] }))}>
            <Eraser size={18} />
          </Button>
          <Button variant="secondary" onClick={() => setDemo((d) => d + 1)}>
            <Eye size={18} /> Ver cómo se hace
          </Button>
          <Button
            className="ml-auto"
            onClick={() => {
              setDemo(0);
              if (step < drawing.steps.length - 1) setStep((s) => s + 1);
              else onClose();
            }}
          >
            {step < drawing.steps.length - 1 ? "Siguiente" : "Terminar"} <ChevronRight size={18} />
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
