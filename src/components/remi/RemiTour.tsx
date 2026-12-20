"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, BookOpen, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useMemo, useState } from "react";
import { getSubject } from "@/lib/data/subjects";
import { useApp } from "@/lib/store";
import { RemiBubble, RemiCharacter, type RemiMood, type RemiPose } from "./RemiCharacter";

/**
 * Recorrido de bienvenida: la primera vez que se entra a Inicio, Remi aparece en medio de la pantalla,
 * se presenta y explica cada parte de la app al lado de ella. Mientras «habla» el texto aparece letra por
 * letra, mueve la boca y señala con la pata hacia lo que explica. El recorrido entra a Materias y a un tema
 * para contar cómo se enseña y qué trae cada parte.
 * Las partes se marcan con data-tour="…" o con el id de la sección del tema (#leccion, #teoria…).
 */
interface Step {
  /** Página donde ocurre el paso: «inicio», «materias» o «tema» (el primer tema de la primera materia). */
  page: "inicio" | "materias" | "tema";
  /** Elemento a señalar: data-tour="…" o «#id». */
  target?: string;
  title: string;
  text: (name: string) => string;
  /** Cara al terminar de hablar. */
  mood: RemiMood;
  pose: RemiPose;
}

const STEPS: Step[] = [
  { page: "inicio", title: "¡Hola!", text: (n) => `¡Hola${n ? `, ${n}` : ""}! Soy Remi, tu animador de estudio personal. Tranqui, que aquí nadie estudia solo: yo te acompaño en cada tema. ¿Te muestro cómo funciona esto? Son unos minutitos.`, mood: "wave", pose: "bounce" },
  { page: "inicio", target: "hero", title: "Tu mirador", text: () => "Este es tu mirador. Arriba tienes la cita del día de alguien que también se quemó las pestañas estudiando; tócala y te cuento su historia. Arriba a la derecha eliges la luz: amanecer, mediodía, atardecer o noche.", mood: "happy", pose: "lean" },
  { page: "inicio", target: "tree", title: "El árbol crece contigo", text: () => "Cada pomodoro que completas riega el árbol: con el primero nace y a los 40 ya tiene copa, faroles… ¡y un columpio para mí! Yo me encargo del riego, tú del estudio.", mood: "happy", pose: "sway" },
  { page: "inicio", target: "nav/materias", title: "Materias", text: () => "Aquí está lo más importante: tus materias. Vamos a entrar juntos para que veas cómo se aprende en Lumen.", mood: "happy", pose: "tilt" },
  { page: "materias", title: "El sendero", text: () => "Cada materia es un cartel en este sendero hacia la cima. Desliza o toca «Seguir» para caminar, y toca un cartel para entrar. Adentro están sus temas, en el orden en que se suelen ver en la universidad.", mood: "talk", pose: "sway" },
  { page: "tema", target: "#leccion", title: "1 · La lección animada", text: () => "Todo tema empieza aquí: una lección corta con dibujos que se mueven y voz. Primero entiendes la idea con los ojos y los oídos; las fórmulas vienen después.", mood: "happy", pose: "lean" },
  { page: "tema", target: "#formulario", title: "2 · Fórmulas a la mano", text: () => "Luego tienes juntas las fórmulas, constantes y unidades del tema. Es tu chuleta: ideal para repasar antes de un examen.", mood: "wink", pose: "tilt" },
  { page: "tema", target: "#teoria", title: "3 · La teoría", text: () => "La teoría lo explica completo, con una explicación profunda opcional de dónde sale cada cosa. Cuando la termines, márcala como leída.", mood: "focus", pose: "still" },
  { page: "tema", target: "#lab", title: "4 · El laboratorio", text: () => "¡Mi parte favorita! Mueves los valores y ves qué pasa al instante. Equivocarse aquí es gratis, así que juega todo lo que quieras.", mood: "party", pose: "hop" },
  { page: "tema", target: "#ejemplo", title: "5 · Ejemplo práctico", text: () => "Después ves el tema en un caso real de ingeniería, resuelto paso a paso, para que sepas para qué te sirve.", mood: "happy", pose: "sway" },
  { page: "tema", target: "#personal", title: "6 · Tu clase personalizada", text: () => "Esta parte la armé solo para ti, según tu test: si eres auditivo hay diálogos con voces; si eres práctico, actividades con las manos; si eres musical, ritmos para memorizar. Cada actividad te dice qué hacer y para qué sirve.", mood: "wave", pose: "bounce" },
  { page: "tema", target: "#ejercicios", title: "7 · A practicar", text: () => "Al final vienen videos y ejercicios. Si te trabas, te muestro la solución paso a paso. Y abajo hay 30 ejercicios más, de básico a nivel parcial, para imprimir.", mood: "focus", pose: "tilt" },
  { page: "inicio", target: "nav/cuaderno", title: "Cuaderno", text: () => "De vuelta en Inicio: el Cuaderno es tuyo. Post-its, notas para el examen y un diario de estudio, guardaditos en este dispositivo.", mood: "wink", pose: "still" },
  { page: "inicio", target: "nav/estudio", title: "Estudiar", text: () => "Aquí está el pomodoro: 25 minutos de foco y 5 de descanso. Pones una meta chiquita, le das play y yo me pongo serio contigo. Bueno… un poquito.", mood: "focus", pose: "still" },
  { page: "inicio", target: "nav/examenes", title: "Exámenes", text: () => "Anota tus exámenes y cuelgan del árbol como farolitos. El calendario arranca las hojas hasta hoy para que sepas cuánto falta. ¡Sin sustos de último minuto!", mood: "surprised", pose: "hop" },
  { page: "inicio", target: "nav/biblioteca", title: "Biblioteca", text: () => "En la Biblioteca hay guías para repasar lo básico, libros gratis recomendados e inglés por situaciones: la cafetería, la universidad, la frutería…", mood: "talk", pose: "sway" },
  { page: "inicio", target: "perfil", title: "Tu perfil y ajustes", text: () => "Aquí ves tu estilo de aprendizaje y tus 7 inteligencias. Si cambias algo en Ajustes, tus clases cambian contigo.", mood: "happy", pose: "tilt" },
  { page: "inicio", title: "¡Listo!", text: () => "¡Eso es todo! Si quieres saber más, en la Biblioteca está el «Manual de Lumen», con cada parte explicada con calma. Y si un día te sientes perdido, me buscas en el árbol. ¡Vamos con todo!", mood: "party", pose: "spin" },
];

function findTarget(key?: string): HTMLElement | null {
  if (!key) return null;
  const els = key.startsWith("#") ? [document.getElementById(key.slice(1))].filter(Boolean) as HTMLElement[] : [...document.querySelectorAll<HTMLElement>(`[data-tour="${key}"]`)];
  return els.find((e) => e.offsetParent !== null && e.getBoundingClientRect().width > 0) ?? null;
}

/** Texto que aparece letra por letra (Remi «habla»); devuelve lo visible y si terminó. */
function useTypewriter(text: string, key: number) {
  const [n, setN] = useState(0);
  useEffect(() => {
    setN(0);
    const id = window.setInterval(() => setN((k) => (k >= text.length ? k : k + 2)), 28);
    return () => window.clearInterval(id);
  }, [text, key]);
  return { shown: text.slice(0, n), done: n >= text.length, finish: () => setN(text.length) };
}

export function RemiTour() {
  const router = useRouter();
  const pathname = usePathname();
  const tourDone = useApp((s) => s.tourDone);
  const setTourDone = useApp((s) => s.setTourDone);
  const name = useApp((s) => s.user?.name.split(" ")[0] ?? "");
  const subjects = useApp((s) => s.subjects);
  const [i, setI] = useState(0);
  const [started, setStarted] = useState(false);
  const [rect, setRect] = useState<DOMRect | null>(null);
  const [vw, setVw] = useState({ w: 400, h: 800 });

  // la página del tema de ejemplo: el primer tema de la primera materia elegida
  const paths = useMemo(() => {
    const s = getSubject(subjects[0] ?? "fisica") ?? getSubject("fisica")!;
    return { inicio: "/inicio", materias: "/materias", tema: `/materias/${s.id}/${s.topics[0].id}` };
  }, [subjects]);

  const pending = tourDone === false || tourDone === undefined;
  // empieza solo en Inicio; una vez empezado, acompaña a Materias y al tema
  useEffect(() => {
    if (pending && pathname.startsWith("/inicio")) setStarted(true);
  }, [pending, pathname]);
  const open = pending && started;
  const step = STEPS[i];
  const onPage = !!step && pathname === paths[step.page];

  // si el paso es en otra página, ir allá
  useEffect(() => {
    if (open && step && !onPage) router.push(paths[step.page]);
  }, [open, step, onPage, paths, router]);

  const measure = useCallback(() => {
    setVw({ w: window.innerWidth, h: window.innerHeight });
    const el = findTarget(step?.target);
    setRect(el ? el.getBoundingClientRect() : null);
  }, [step]);

  // ubicar el elemento (espera a que la página lo dibuje) y llevarlo a la vista
  useLayoutEffect(() => {
    if (!open || !step || !onPage) return;
    let tries = 0;
    let t = 0;
    const seek = () => {
      const el = findTarget(step.target);
      if (step.target && !el && tries++ < 20) {
        t = window.setTimeout(seek, 150);
        return;
      }
      if (el) {
        const r = el.getBoundingClientRect();
        const tall = r.height > window.innerHeight * 0.45;
        if (tall || r.top < 70 || r.bottom > window.innerHeight - 90) {
          window.scrollTo({ top: window.scrollY + r.top - (tall ? 90 : window.innerHeight / 2 - r.height / 2), behavior: "smooth" });
        }
      } else window.scrollTo({ top: 0, behavior: "smooth" });
      measure();
      t = window.setTimeout(measure, 600);
    };
    seek();
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", measure, { passive: true });
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", measure);
    };
  }, [open, step, onPage, measure]);

  const text = step ? step.text(name) : "";
  const { shown, done, finish } = useTypewriter(text, i);

  if (!open || !step) return null;
  const last = i >= STEPS.length - 1;
  const close = () => {
    setTourDone(true);
    if (!pathname.startsWith("/inicio")) router.push("/inicio");
  };
  const go = (d: number) => {
    setRect(null);
    setI((k) => Math.max(0, Math.min(STEPS.length - 1, k + d)));
  };

  // foco: solo la parte visible del elemento (las secciones del tema son altas)
  const pad = 10;
  const spot = rect && onPage ? { top: Math.max(rect.top, 8), bottom: Math.min(rect.bottom, vw.h - 8), left: rect.left, right: rect.right } : null;
  const hasSpot = spot && spot.bottom - spot.top > 20;
  // Remi va en medio de la pantalla, del lado contrario a lo que señala (arriba o abajo)
  const spotMid = hasSpot ? (spot!.top + spot!.bottom) / 2 : vw.h / 2;
  // si la sección ocupa casi toda la pantalla, Remi se va abajo y señala hacia arriba
  const tallSpot = hasSpot && spot!.bottom - spot!.top > vw.h * 0.5;
  const below = hasSpot ? tallSpot || spotMid < vw.h / 2 : false;
  const panelH = 300;
  const panelTop = hasSpot ? (tallSpot ? vw.h - panelH - 70 : below ? Math.min(spot!.bottom + 16, vw.h - panelH) : Math.max(12, spot!.top - panelH - 6)) : Math.max(16, vw.h / 2 - 190);
  // mientras habla señala con la pata (hacia arriba o abajo); si lo que explica queda a la izquierda, se da vuelta
  const targetX = hasSpot ? (spot!.left + spot!.right) / 2 : vw.w / 2;
  const panelLeft = Math.max(0, (vw.w - Math.min(vw.w, 512)) / 2);
  const flip = !!hasSpot && targetX < panelLeft + 40;
  const talking = !done;
  const mood: RemiMood = talking ? (hasSpot ? (below ? "point-up" : "point-down") : "talk") : step.mood;
  const pose: RemiPose = talking ? "still" : step.pose;

  return (
    <div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-label="Recorrido de bienvenida con Remi">
      {hasSpot ? (
        <div className="tour-spot" style={{ left: spot!.left - pad, top: spot!.top - pad, width: spot!.right - spot!.left + pad * 2, height: spot!.bottom - spot!.top + pad * 2 }} />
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
          <RemiCharacter mood={mood} pose={pose} flip={flip} size={112} className="shrink-0" />
          <RemiBubble side="left" className="mb-6 flex-1">
            <button type="button" onClick={finish} className="block w-full text-left" aria-label="Mostrar todo el texto">
              <p className="mb-1 font-serif text-lg leading-tight">{step.title}</p>
              {/* el alto se reserva con el texto completo invisible, para que la burbuja no salte mientras Remi habla */}
              <p className="relative">
                <span className="invisible">{text}</span>
                <span className="absolute inset-0">
                  {shown}
                  {talking && <span className="ml-0.5 inline-block h-3.5 w-1.5 animate-pulse rounded-sm bg-accent align-middle" />}
                </span>
              </p>
            </button>
            <div className="mt-3 flex flex-wrap items-center justify-end gap-2">
              <span className="mr-auto font-mono text-[0.7rem] text-parchment-faint">
                {i + 1}/{STEPS.length}
              </span>
              {i > 0 && (
                <button onClick={() => go(-1)} className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-sm text-parchment-dim hover:text-parchment">
                  <ArrowLeft size={14} /> Atrás
                </button>
              )}
              {last ? (
                <>
                  <Link href="/biblioteca/guias/manual-lumen" onClick={() => setTourDone(true)} className="inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-line px-3 py-1.5 text-sm text-parchment hover:bg-surface-2">
                    <BookOpen size={14} /> Abrir el manual
                  </Link>
                  <button onClick={close} className="whitespace-nowrap rounded-full bg-accent px-4 py-1.5 text-sm font-semibold text-ink">
                    ¡A estudiar!
                  </button>
                </>
              ) : (
                <button onClick={() => go(1)} className="inline-flex items-center gap-1 rounded-full bg-accent px-4 py-1.5 text-sm font-semibold text-ink">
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
