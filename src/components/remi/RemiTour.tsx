"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, BookOpen, X } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import { useApp } from "@/lib/store";
import { RemiBubble, RemiCharacter, type RemiMood, type RemiPose } from "./RemiCharacter";

/**
 * Recorrido de bienvenida: la primera vez que se entra a Inicio, Remi aparece en medio de la pantalla,
 * se presenta y explica cada parte de la app al lado de ella, con burbujas de texto, caras y poses distintas.
 * Las partes se marcan con data-tour="…" (en el celular y en la computadora pueden ser elementos distintos).
 */
interface Step {
  /** Elemento a señalar: se busca el primero visible con este data-tour. */
  target?: string;
  title: string;
  text: (name: string) => string;
  mood: RemiMood;
  pose: RemiPose;
}

const STEPS: Step[] = [
  {
    title: "¡Hola!",
    text: (n) => `¡Hola${n ? `, ${n}` : ""}! Soy Remi, tu animador de estudio personal. Tranqui, que aquí nadie estudia solo: yo te acompaño en cada tema. ¿Te muestro cómo funciona esto? Son dos minutitos.`,
    mood: "wave",
    pose: "bounce",
  },
  {
    target: "hero",
    title: "Tu mirador",
    text: () => "Este es tu mirador. Arriba tienes la cita del día de alguien que también se quemó las pestañas estudiando. Toca la cita y te cuento su historia. Arriba a la derecha eliges la luz: amanecer, mediodía, atardecer o noche.",
    mood: "happy",
    pose: "lean",
  },
  {
    target: "tree",
    title: "El árbol crece contigo",
    text: () => "¿Ves esa colina? Cada pomodoro que completas riega el árbol: con el primero nace, y a los 40 ya tiene copa, faroles… ¡y un columpio para mí! Yo me encargo del riego, tú del estudio.",
    mood: "point",
    pose: "sway",
  },
  {
    target: "nav/materias",
    title: "Materias",
    text: () => "En Materias subes un sendero hasta la cima. Cada tema trae una lección animada con voz, fórmulas, teoría, un laboratorio para jugar, un ejemplo práctico, tu clase personalizada y ejercicios con la solución paso a paso.",
    mood: "talk",
    pose: "tilt",
  },
  {
    target: "nav/cuaderno",
    title: "Cuaderno",
    text: () => "El Cuaderno es tuyo: post-its, notas para el examen y un diario de estudio. Lo que escribas ahí se queda en este dispositivo, guardadito.",
    mood: "wink",
    pose: "still",
  },
  {
    target: "nav/estudio",
    title: "Estudiar",
    text: () => "Aquí está el temporizador pomodoro: 25 minutos de foco y 5 de descanso. Pones una meta chiquita, le das play y yo me pongo serio contigo. Bueno… un poquito.",
    mood: "focus",
    pose: "still",
  },
  {
    target: "nav/examenes",
    title: "Exámenes",
    text: () => "Anota tus exámenes y cuelgan del árbol como farolitos. El calendario te arranca las hojas hasta hoy para que sepas cuánto falta. ¡Sin sustos de último minuto!",
    mood: "surprised",
    pose: "hop",
  },
  {
    target: "nav/biblioteca",
    title: "Biblioteca",
    text: () => "En la Biblioteca hay guías para repasar lo básico, libros gratis recomendados e inglés por situaciones: la cafetería, la universidad, la frutería…",
    mood: "talk",
    pose: "sway",
  },
  {
    target: "perfil",
    title: "Tu perfil y ajustes",
    text: () => "Aquí ves tu estilo de aprendizaje y tus 7 inteligencias. Las clases se arman según cómo aprendes; si cambias algo en Ajustes, tus clases cambian contigo.",
    mood: "happy",
    pose: "tilt",
  },
  {
    title: "¡Listo!",
    text: () => "¡Eso es todo! Si quieres saber más, en la Biblioteca está el «Manual de Lumen», con cada parte explicada con calma. Y si un día te sientes perdido, me buscas en el árbol. ¡Vamos con todo!",
    mood: "party",
    pose: "spin",
  },
];

function findTarget(key?: string): HTMLElement | null {
  if (!key) return null;
  const els = [...document.querySelectorAll<HTMLElement>(`[data-tour="${key}"]`)];
  return els.find((e) => e.offsetParent !== null && e.getBoundingClientRect().width > 0) ?? null;
}

export function RemiTour() {
  const tourDone = useApp((s) => s.tourDone);
  const setTourDone = useApp((s) => s.setTourDone);
  const name = useApp((s) => s.user?.name.split(" ")[0] ?? "");
  const [i, setI] = useState(0);
  const [rect, setRect] = useState<DOMRect | null>(null);
  const [vh, setVh] = useState(800);
  const open = tourDone === false || tourDone === undefined;
  // los pasos cuyo elemento no existe en esta pantalla (por ejemplo, la Biblioteca en el celular) se saltan
  const [steps, setSteps] = useState<Step[]>(STEPS);
  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => setSteps(STEPS.filter((s) => !s.target || findTarget(s.target))), 400);
    return () => window.clearTimeout(t);
  }, [open]);
  const step = steps[Math.min(i, steps.length - 1)];

  const measure = useCallback(() => {
    setVh(window.innerHeight);
    const el = findTarget(step?.target);
    setRect(el ? el.getBoundingClientRect() : null);
  }, [step]);

  useLayoutEffect(() => {
    if (!open || !step) return;
    const el = findTarget(step.target);
    if (el) {
      const r = el.getBoundingClientRect();
      if (r.top < 70 || r.bottom > window.innerHeight - 90) el.scrollIntoView({ block: "center", behavior: "smooth" });
    }
    measure();
    const t = window.setTimeout(measure, 450);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", measure, { passive: true });
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", measure);
    };
  }, [open, step, measure]);

  if (!open || !step) return null;
  const last = i >= steps.length - 1;
  const close = () => setTourDone(true);
  // Remi va en medio de la pantalla, del lado contrario a lo que señala (arriba o abajo)
  const pad = 10;
  const below = rect ? rect.top + rect.height / 2 < vh / 2 : false;
  const panelTop = rect ? (below ? Math.min(rect.bottom + 18, vh - 330) : Math.max(16, rect.top - 330)) : Math.max(16, vh / 2 - 190);

  return (
    <div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-label="Recorrido de bienvenida con Remi">
      {rect ? (
        <div className="tour-spot" style={{ left: rect.left - pad, top: rect.top - pad, width: rect.width + pad * 2, height: rect.height + pad * 2 }} />
      ) : (
        <div className="fixed inset-0 bg-[rgba(12,16,32,0.55)]" />
      )}
      <button onClick={close} className="fixed right-4 top-4 z-[62] inline-flex items-center gap-1.5 rounded-full bg-surface/90 px-3 py-1.5 text-xs text-parchment-dim shadow-soft backdrop-blur hover:text-parchment">
        <X size={14} /> Saltar
      </button>
      <AnimatePresence mode="wait">
        <motion.div
          key={i}
          className="fixed inset-x-0 z-[61] mx-auto flex w-full max-w-lg items-end gap-2 px-4"
          style={{ top: panelTop }}
          initial={{ opacity: 0, y: below ? -16 : 16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: below ? 16 : -16 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <RemiCharacter mood={step.mood} pose={step.pose} size={112} className="shrink-0" />
          <RemiBubble side="left" className="mb-6 flex-1">
            <p className="mb-1 font-serif text-lg leading-tight">{step.title}</p>
            <p>{step.text(name)}</p>
            <div className="mt-3 flex flex-wrap items-center justify-end gap-2">
              <span className="mr-auto font-mono text-[0.7rem] text-parchment-faint">
                {i + 1}/{steps.length}
              </span>
              {i > 0 && (
                <button onClick={() => setI((k) => k - 1)} className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-sm text-parchment-dim hover:text-parchment">
                  <ArrowLeft size={14} /> Atrás
                </button>
              )}
              {last ? (
                <>
                  <Link href="/biblioteca/guias/manual-lumen" onClick={close} className="inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-line px-3 py-1.5 text-sm text-parchment hover:bg-surface-2">
                    <BookOpen size={14} /> Abrir el manual
                  </Link>
                  <button onClick={close} className="whitespace-nowrap rounded-full bg-accent px-4 py-1.5 text-sm font-semibold text-ink">
                    ¡A estudiar!
                  </button>
                </>
              ) : (
                <button onClick={() => setI((k) => k + 1)} className="inline-flex items-center gap-1 rounded-full bg-accent px-4 py-1.5 text-sm font-semibold text-ink">
                  {i === 0 ? "¡Dale!" : "Siguiente"} <ArrowRight size={14} />
                </button>
              )}
            </div>
          </RemiBubble>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
