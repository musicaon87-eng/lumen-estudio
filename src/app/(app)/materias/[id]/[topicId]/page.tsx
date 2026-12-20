"use client";

import clsx from "clsx";
import { motion } from "framer-motion";
import { ArrowLeft, BookOpen, Sigma, Check, ChevronLeft, ChevronRight, Dumbbell, Flame, Microscope, PlayCircle, Sparkles, Zap, Briefcase, Clapperboard, FlaskConical, PenTool, Cpu } from "lucide-react";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { Fragment, useState, type ReactNode, useEffect } from "react";
import { StepDrawing } from "@/components/drawing/StepDrawing";
import { hasTopicDrawing } from "@/components/drawing/catalog";
import { LessonPlayer } from "@/components/lesson/LessonPlayer";
import { EjerciciosPropuestos } from "@/components/lesson/EjerciciosPropuestos";
import { PracticalExample } from "@/components/topic/PracticalExample";
import { ModoFacilSwitch, SimpleExplain, useModoFacil } from "@/components/topic/SimpleExplain";
import { TOPIC_SIMPLE } from "@/lib/data/simple";
import { TOPIC_EXTRAS } from "@/lib/data/lessons";
import { TOPIC_LABS } from "@/lib/labs";
import { LabPlayer } from "@/components/lab/LabPlayer";
import { Confetti, playChime } from "@/components/Celebrate";
import { FocusToggle } from "@/components/FocusToggle";
import { DeepExplanation } from "@/components/topic/DeepExplanation";
import { ExerciseCard } from "@/components/topic/ExerciseCard";
import { VideoCard } from "@/components/topic/VideoCard";
import { Button, Chip, Difficulty, ProgressBar } from "@/components/ui";
import { TopicVisual } from "@/components/visuals";
import { MethodBlocks } from "@/components/topic/StudyExtras";
import { TopicSupport } from "@/components/visuals/Apoyos";
import { Formulario } from "@/components/topic/Formulario";
import { getFormulario } from "@/lib/data/formulario";
import { methodFor } from "@/lib/studyMethod";
import { videosFor } from "@/lib/data/videos";
import { getSubject } from "@/lib/data/subjects";
import { canConfirmTopic, isTopicComplete, topicProgress, topicRequirements } from "@/lib/progress";
import { useApp } from "@/lib/store";

type SectionKey = "leccion" | "lab" | "teoria" | "ejemplo" | "visual" | "videos" | "ejercicios";

/**
 * Orden fijo de las secciones (igual para todos los estilos):
 * explicación animada → fórmulas del tema → teoría → laboratorio → ejemplo práctico →
 * (clase personalizada) → visual → videos → ejercicios (+ ejercicios propuestos).
 */
const ORDER: SectionKey[] = ["leccion", "teoria", "lab", "ejemplo", "visual", "videos", "ejercicios"];

/** Color de cada sección (índice de la paleta de la escena, ver globals.css). */
const TONE: Record<SectionKey | "formulario", number> = { leccion: 1, formulario: 4, teoria: 2, lab: 6, ejemplo: 5, visual: 7, videos: 3, ejercicios: 1 };

function Section({ icon, title, children, id }: { icon: ReactNode; title: string; children: ReactNode; id: string }) {
  const tone = TONE[id as SectionKey] ?? 1;
  return (
    <motion.section id={id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className={`tone tone-${tone} scroll-mt-24`}>
      <h2 className="mb-1.5 flex items-center gap-3 font-serif text-2xl">
        <span className="tone-badge h-10 w-10 shrink-0">{icon}</span> {title}
      </h2>
      <div className="tone-bar mb-4 ml-[3.25rem] w-40" />
      {children}
    </motion.section>
  );
}

export default function TopicPage() {
  const { id, topicId } = useParams<{ id: string; topicId: string }>();
  const subject = getSubject(id);
  const topic = subject?.topics.find((t) => t.id === topicId);
  const state = useApp((s) => s.topics[topicId]);
  const profile = useApp((s) => s.profile)!;
  const method = methodFor(profile);
  const deepByDefault = useApp((s) => s.deepByDefault);
  const markTheory = useApp((s) => s.markTheory);
  const recordExercise = useApp((s) => s.recordExercise);
  const toggleComplete = useApp((s) => s.toggleTopicComplete);
  const [deepOpen, setDeepOpen] = useState(() => !!topic?.hard && deepByDefault);
  const [burst, setBurst] = useState(0);
  const [facil, setFacil] = useModoFacil();
  const simple = topic ? TOPIC_SIMPLE[topic.id] : undefined;
  // En modo fácil la explicación profunda empieza cerrada (se puede abrir igual).
  useEffect(() => {
    setDeepOpen(facil ? false : !!topic?.hard && deepByDefault);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [facil]);

  if (!subject || !topic) notFound();

  const idx = subject.topics.findIndex((t) => t.id === topic.id);
  const prev = subject.topics[idx - 1];
  const next = subject.topics[idx + 1];
  const progress = topicProgress(topic, state);
  const hasDraw = hasTopicDrawing(topic.drawing, topic.id);
  const hasVisual = hasDraw || (!!topic.visual && !TOPIC_LABS[topic.id]);
  const extras = TOPIC_EXTRAS[topic.id];
  const order = ORDER.filter((k) => (k !== "visual" || hasVisual) && ((k !== "leccion" && k !== "ejemplo") || !!extras) && (k !== "lab" || !!TOPIC_LABS[topic.id]));

  const personalAfter = [...order].reverse().find((k) => k === "ejemplo" || k === "lab" || k === "teoria");
  const formulario = getFormulario(topic.id) ? (
    <Section id="formulario" icon={<Sigma size={20} />} title={topic.id.startsWith("ing-") ? "Estructuras y palabras clave" : topic.id.startsWith("pro-") ? "Sintaxis a mano" : "Fórmulas, constantes y unidades"}>
      <Formulario topicId={topic.id} />
    </Section>
  ) : null;

  const sections: Record<SectionKey, ReactNode> = {
    leccion: extras ? (
      <Section id="leccion" icon={<Clapperboard size={20} />} title="Lección animada">
        <LessonPlayer scenes={extras.lesson} title={topic.title} />
      </Section>
    ) : null,
    lab: TOPIC_LABS[topic.id] ? (
      <Section id="lab" icon={<FlaskConical size={20} />} title="Laboratorio: pruébalo tú">
        <LabPlayer lab={TOPIC_LABS[topic.id]} />
        {subject.id === "circuitos" && (
          <Link href="/materias/circuitos/taller" className="card mt-4 flex items-center gap-3 p-4 transition hover:border-accent">
            <Cpu size={20} className="shrink-0 text-accent-deep" />
            <span className="flex-1">
              <span className="block font-medium">Taller de componentes</span>
              <span className="block text-sm text-parchment-dim">Mira cómo son en la realidad y en el diagrama.</span>
            </span>
            <ChevronRight size={18} className="text-parchment-faint" />
          </Link>
        )}
      </Section>
    ) : null,
    ejemplo: extras ? (
      <Section id="ejemplo" icon={<Briefcase size={20} />} title="Ejemplo práctico">
        <PracticalExample example={extras.example} />
      </Section>
    ) : null,
    teoria: (
      <Section id="teoria" icon={<BookOpen size={20} />} title="Teoría">
        <div className="card space-y-4 p-5">
          {facil && simple && (
            <p className="rounded-xl bg-accent-soft px-4 py-2.5 text-sm leading-relaxed text-accent-deep">
              <b>En simple:</b> {simple.oneLiner}
            </p>
          )}
          {topic.keyFormula && (
            <div className="tone-formula rounded-xl px-4 py-4 text-center font-serif text-xl">{topic.keyFormula}</div>
          )}
          <div className="prose-clara space-y-3">
            {topic.theory.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          {topic.deep && (
            <div className="rounded-xl border border-lavender/30 bg-lavender/10 p-4">
              <button className="flex w-full items-center justify-between gap-3 text-left" onClick={() => setDeepOpen((o) => !o)} aria-expanded={deepOpen}>
                <span className="flex items-center gap-2">
                  <Microscope size={18} className="text-lavender-deep" />
                  <span className="font-serif text-lg">Explicación profunda</span>
                  {topic.hard && <span className="text-xs text-lavender-deep">(activa por defecto)</span>}
                </span>
                <span className={clsx("relative h-6 w-11 shrink-0 rounded-full transition", deepOpen ? "bg-lavender-deep" : "bg-parchment/20")}>
                  <span className={clsx("absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all", deepOpen ? "left-[1.4rem]" : "left-0.5")} />
                </span>
              </button>
              <DeepExplanation deep={topic.deep} open={deepOpen} />
            </div>
          )}

          <Button variant={state?.theoryRead ? "ghost" : "secondary"} full onClick={() => markTheory(topic.id)} disabled={state?.theoryRead}>
            <Check size={18} /> {state?.theoryRead ? "Teoría leída" : "Marcar teoría como leída"}
          </Button>
        </div>
        <TopicSupport topicId={topic.id} />
      </Section>
    ),
    visual: (
      <Section id="visual" icon={<Sparkles size={20} />} title={hasDraw ? "Dibújalo paso a paso" : "Míralo en acción"}>
        <div className="space-y-4">
          {hasDraw && <StepDrawing id={topic.drawing} topicId={topic.id} />}
          {topic.drawing && (
            <Link href={`/materias/dibujo/mesa?ejercicio=${topic.drawing}`} className="card flex items-center gap-3 p-4 transition hover:border-accent">
              <PenTool size={20} className="shrink-0 text-accent-deep" />
              <span className="flex-1">
                <span className="block font-medium">Hazlo tú en la Mesa de dibujo</span>
                <span className="block text-sm text-parchment-dim">Con regla, escuadra, compás y cotas, paso a paso.</span>
              </span>
              <ChevronRight size={18} className="text-parchment-faint" />
            </Link>
          )}
          {topic.visual && <TopicVisual id={topic.visual} />}
        </div>
      </Section>
    ),
    videos: (
      <Section id="videos" icon={<PlayCircle size={20} />} title="Videos">
        <p className="mb-3 text-sm text-parchment-dim">Videos de demostración y explicación de otros canales. Abre el resumen para saber qué vas a ver antes de entrar; cada uno abre una búsqueda en YouTube.</p>
        <div className="grid gap-3 md:grid-cols-2">
          {videosFor(topic, subject.name).map((v, i) => (
            <VideoCard key={v.title} video={v} accent={subject.accent} thumb={videoThumb(topic.id, i)} />
          ))}
        </div>
      </Section>
    ),
    ejercicios: (
      <Section id="ejercicios" icon={<Dumbbell size={20} />} title="Ejercicios">
        <div className="space-y-4">
          {topic.exercises.map((e, i) => (
            <ExerciseCard key={e.id} exercise={e} index={i} solved={state?.exercises[e.id]} onResult={(ok) => recordExercise(topic.id, e.id, ok)} />
          ))}
        </div>
      </Section>
    ),
  };

  return (
    <div className="mx-auto max-w-2xl">
      <Link href={`/materias/${subject.id}`} className="mb-5 inline-flex items-center gap-2 text-sm text-parchment-dim hover:text-parchment">
        <ArrowLeft size={16} /> {subject.name}
      </Link>

      <header className="tone-hero -mx-3 mb-6 rounded-3xl px-3 py-4">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <span className="eyebrow">Tema {idx + 1}</span>
          {topic.hard && (
            <Chip color="rgb(var(--terra-deep))">
              <Flame size={11} /> Tema difícil
            </Chip>
          )}
          <Difficulty level={topic.difficulty} />
          <span className="text-xs text-parchment-faint">{topic.minutes} min</span>
        </div>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h1 className="tone-title font-serif text-4xl leading-tight">{topic.title}</h1>
          <FocusToggle />
        </div>
        <p className="mt-2 text-lg text-parchment-dim">{topic.summary}</p>
        {simple && (
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <ModoFacilSwitch on={facil} onChange={setFacil} />
          </div>
        )}
        <div className="mt-4 flex items-center gap-3">
          <ProgressBar value={progress} color={subject.accent} className="flex-1" />
          <span className="font-mono text-xs text-parchment-dim">{Math.round(progress * 100)}%</span>
        </div>
      </header>

      {/* Navegación rápida + aviso de personalización */}
      <div className="sticky top-0 z-20 -mx-5 mb-8 border-b border-line bg-ink/80 px-5 py-2 backdrop-blur-md md:top-[57px] md:mx-0 md:rounded-xl md:border">
        <div className="no-scrollbar flex gap-2 overflow-x-auto">
          {order.map((k) => (
            <Fragment key={k}>
              {k === "teoria" && getFormulario(topic.id) && (
                <a href="#formulario" className={`tone-${TONE.formulario} tone-pill inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1 text-sm`}>
                  <Sigma size={13} /> Fórmulas
                </a>
              )}
              <a href={`#${k}`} className={`tone-${TONE[k]} tone-pill shrink-0 rounded-full px-3 py-1 text-sm capitalize`}>
                {({ leccion: "Lección", lab: "Laboratorio", teoria: "Teoría", ejemplo: "Ejemplo", visual: hasDraw ? "Dibujo" : "Visual", videos: "Videos", ejercicios: "Ejercicios" } as Record<SectionKey, string>)[k]}
              </a>
            </Fragment>
          ))}
          <Link href={`/materias/${subject.id}/flash`} className="inline-flex shrink-0 items-center gap-1 rounded-full bg-lavender/25 px-3 py-1 text-sm text-lavender-deep">
            <Zap size={13} /> Flash
          </Link>
        </div>
      </div>
      <div className="-mt-4 mb-8 flex flex-wrap items-center gap-2 rounded-2xl border border-line bg-surface/60 px-4 py-3 text-sm">
        <Sparkles size={18} className="shrink-0 text-accent-deep" />
        <span className="min-w-0 flex-1 text-parchment-dim">
          Clase armada para ti: <b className="text-parchment">{method.reasons.join(" · ")}</b>.
        </span>
        <Link href="/ajustes#estilo" className="shrink-0 text-xs font-semibold text-accent-deep">
          Cambiar en Ajustes
        </Link>
      </div>

      <div className="space-y-12">
        {facil && simple && <SimpleExplain key={topic.id} data={simple} />}
        {order.map((k) => (
          <Fragment key={k}>
            {/* fórmulas, constantes y unidades: entre la explicación animada y la teoría */}
            {k === "teoria" && formulario}
            {sections[k]}
            {/* la clase personalizada va después del ejemplo práctico (o del lab / la teoría si el tema no lo tiene) */}
            {k === personalAfter && (
              <div id="personal" className="scroll-mt-24 space-y-12">
                <MethodBlocks where="top" extras={method.extras} topic={topic} subject={subject} sections={order} />
                <MethodBlocks where="bottom" extras={method.extras} topic={topic} subject={subject} sections={order} />
              </div>
            )}
          </Fragment>
        ))}
        <EjerciciosPropuestos subjectId={subject.id} subjectName={subject.name} topicId={topic.id} topicTitle={topic.title} />
      </div>

      <div className="mt-12 space-y-4 border-t border-line pt-8">
        {/* Un tema solo cuenta como «visto» cuando de verdad se completó: teoría leída + todos los ejercicios bien. */}
        {(() => {
          const req = topicRequirements(topic, state);
          if (isTopicComplete(topic, state))
            return (
              <div className="flex items-center justify-center gap-2 rounded-xl border border-accent/40 bg-accent-soft p-3 font-semibold text-accent-deep">
                <Check size={18} /> Tema visto por completo
                {topic.exercises.length === 0 && (
                  <button onClick={() => toggleComplete(topic.id)} className="ml-2 text-xs font-normal underline">
                    deshacer
                  </button>
                )}
              </div>
            );
          if (canConfirmTopic(topic, state))
            return (
              <Button
                full
                onClick={() => {
                  setBurst((b) => b + 1);
                  playChime("success");
                  toggleComplete(topic.id);
                }}
              >
                <Check size={18} /> Marcar como visto
              </Button>
            );
          return (
            <div className="rounded-xl border border-line bg-surface-2 p-4 text-sm">
              <p className="font-semibold">Tema en progreso · {Math.round(progress * 100)}%</p>
              <p className="mt-1 text-parchment-dim">Para marcarlo como visto te falta:</p>
              <ul className="mt-2 space-y-1">
                <li className={req.theory ? "text-accent-deep" : ""}>{req.theory ? "✓" : "○"} Leer la teoría</li>
                {req.total > 0 && (
                  <li className={req.solved === req.total ? "text-accent-deep" : ""}>
                    {req.solved === req.total ? "✓" : "○"} Resolver bien los ejercicios ({req.solved}/{req.total})
                  </li>
                )}
              </ul>
            </div>
          );
        })()}
        <div className="grid grid-cols-2 gap-3">
          {prev ? (
            <Link href={`/materias/${subject.id}/${prev.id}`} className="card flex items-center gap-2 p-3 text-sm hover:border-accent/40">
              <ChevronLeft size={16} className="shrink-0" /> <span className="truncate">{prev.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link href={`/materias/${subject.id}/${next.id}`} className="card flex items-center justify-end gap-2 p-3 text-right text-sm hover:border-accent/40">
              <span className="truncate">{next.title}</span> <ChevronRight size={16} className="shrink-0" />
            </Link>
          )}
        </div>
      </div>
      <Confetti fire={burst} />
    </div>
  );
}

/** Miniatura de un video: el laboratorio del tema en otro momento y con otro encuadre en cada tarjeta. */
function videoThumb(topicId: string, i: number) {
  const lab = TOPIC_LABS[topicId];
  if (!lab) return undefined;
  const v = Object.fromEntries(lab.vars.map((x) => [x.key, x.value]));
  const frames = [
    { t: 0.3, box: "0 0 320 180" },
    { t: 0.65, box: "30 15 250 141" },
    { t: 0.95, box: "60 25 200 113" },
  ];
  const f = frames[i % frames.length];
  try {
    return (
      <svg viewBox={f.box} preserveAspectRatio="xMidYMid slice" className="h-full w-full">
        {lab.render(v as never, f.t)}
      </svg>
    );
  } catch {
    return undefined;
  }
}
