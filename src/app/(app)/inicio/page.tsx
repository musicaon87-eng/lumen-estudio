"use client";

import clsx from "clsx";
import { motion } from "framer-motion";
import { BellRing, BookMarked, CalendarClock, ChevronRight, Flame, GraduationCap, NotebookPen, Pin, Settings, Timer, Zap } from "lucide-react";
import { useUpcomingReminders, whenText } from "@/components/ExamReminders";
import { UserAvatar } from "@/components/profile/Avatar";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Calendar, type DayMarks } from "@/components/dashboard/Calendar";
import { SceneHero, SceneSky, TreeCard } from "@/components/scene/SceneHero";
import { EntryLeaves, LEAF_LAND } from "@/components/scene/EntryLeaves";

/** Las tarjetas entran con la ráfaga (desde la izquierda) justo cuando aterriza su hoja. */
const landing = (i: number) => ({
  initial: { opacity: 0, x: -36, y: 10, rotate: -1.5 },
  animate: { opacity: 1, x: 0, y: 0, rotate: 0 },
  transition: { duration: 0.7, delay: LEAF_LAND[i], ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
});
import { SubjectIcon } from "@/components/SubjectIcon";
import { ProgressRing, fadeUp } from "@/components/ui";
import { getSubject } from "@/lib/data/subjects";
import { computeStreak, daysBetween, fromKey, shortDate, todayKey } from "@/lib/dates";
import { planTopic, type SavedPlanDay } from "@/lib/plan";
import { currentTopicIndex, pct, seenCount, subjectProgress } from "@/lib/progress";
import { useApp } from "@/lib/store";
import type { JournalEntry, PostIt, ExamNote } from "@/lib/types";

const LONG_DAYS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
const LONG_MONTHS = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? "Buenos días" : h < 19 ? "Buenas tardes" : "Buenas noches";
}

const pomos = (n: number) => `${n} ${n === 1 ? "pomodoro" : "pomodoros"}`;
const sessionText = (day: SavedPlanDay) =>
  day.kind === "review"
    ? Array.from(new Set(day.items.map((it) => getSubject(it.subjectId)?.name))).join(", ")
    : day.items
        .map((it) => planTopic(it)?.title)
        .filter(Boolean)
        .join(", ");
const inDays = (n: number) => (n === 0 ? "hoy" : n === 1 ? "mañana" : `en ${n} días`);

function Card({ title, icon, children, action, className }: { title: string; icon: React.ReactNode; children: React.ReactNode; action?: React.ReactNode; className?: string }) {
  return (
    <motion.section {...fadeUp} className={clsx("card p-5", className)}>
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 font-serif text-xl">
          <span className="text-accent-deep">{icon}</span>
          {title}
        </h2>
        {action}
      </div>
      {children}
    </motion.section>
  );
}

export default function Dashboard() {
  const user = useApp((s) => s.user)!;
  const avatar = useApp((s) => s.avatar);
  const dueReminders = useUpcomingReminders();
  const subjectIds = useApp((s) => s.subjects);
  const topics = useApp((s) => s.topics);
  const exams = useApp((s) => s.exams);
  const notes = useApp((s) => s.notes);
  const studyLog = useApp((s) => s.studyLog);
  const [selected, setSelected] = useState(todayKey());

  const subjects = subjectIds.map(getSubject).filter((s): s is NonNullable<typeof s> => !!s);
  const today = todayKey();
  const now = new Date();
  const streak = computeStreak(studyLog);

  // El plan solo existe si el alumno lo pidió en Exámenes → «Plan de estudio».
  const studyPlan = useApp((s) => s.studyPlan);
  const planDays = useMemo(() => (studyPlan?.days ?? []).filter((d) => d.kind !== "exam"), [studyPlan]);
  const journal = notes.filter((n): n is JournalEntry => n.kind === "journal");
  const examNotes = notes.filter((n): n is ExamNote => n.kind === "exam");
  const pinned = notes.find((n): n is PostIt => n.kind === "postit" && !!n.pinned);
  const lastEntry = [...journal].sort((a, b) => b.date.localeCompare(a.date))[0];

  const marks = useMemo(() => {
    const m: Record<string, DayMarks> = {};
    const mark = (k: string, key: keyof DayMarks) => ((m[k] ??= {})[key] = true);
    exams.forEach((e) => mark(e.date, "exam"));
    planDays.forEach((d) => mark(d.date, "planned"));
    Object.keys(studyLog).forEach((k) => mark(k, "study"));
    journal.forEach((j) => mark(j.date, "journal"));
    return m;
  }, [exams, planDays, studyLog, journal]);

  // Detalle del día seleccionado
  const dayExams = exams.filter((e) => e.date === selected);
  const daySessions = planDays.filter((d) => d.date === selected);
  const dayNotes = examNotes.filter((n) => n.date === selected && !dayExams.some((e) => e.title === n.title));
  const dayJournal = journal.filter((j) => j.date === selected);
  const dayMinutes = studyLog[selected] ?? 0;

  // Próximos eventos
  const upcoming = [
    ...exams.map((e) => ({ id: e.id, date: e.date, title: e.title, kind: "exam" as const, subjectId: e.subjectId, href: "/examenes" })),
    ...examNotes.filter((n) => !exams.some((e) => e.title === n.title && e.date === n.date)).map((n) => ({ id: n.id, date: n.date, title: n.title, kind: "note" as const, subjectId: n.subjectId, href: "/cuaderno#examenes" })),
  ]
    .filter((x) => x.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 5);

  const todaySessions = planDays.filter((d) => d.date === today);

  return (
    <div className="scene-page space-y-6">
      <SceneHero />

      <motion.header {...fadeUp} className="scene-ink relative -mt-16 flex flex-wrap items-end justify-between gap-4 md:-mt-20">
        <div>
          <p className="text-sm text-parchment-dim">
            {LONG_DAYS[now.getDay()][0].toUpperCase() + LONG_DAYS[now.getDay()].slice(1)} {now.getDate()} de {LONG_MONTHS[now.getMonth()]}
          </p>
          <h1 className="font-serif text-4xl leading-tight">
            {greeting()}, <em className="text-accent-deep">{user.name.split(" ")[0]}</em>
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-terra-deep/40 bg-terra/30 px-3 py-1.5 text-sm">
            <Flame size={15} className="text-accent-deep" fill="currentColor" /> {streak} {streak === 1 ? "día" : "días"} de racha
          </span>
          <Link href="/ajustes" aria-label="Ajustes" className="grid h-10 w-10 place-items-center rounded-full border border-line bg-surface text-parchment-dim transition hover:text-accent-deep">
            <Settings size={18} />
          </Link>
          <Link href="/perfil" aria-label="Perfil">
            <UserAvatar avatar={avatar} size={42} />
          </Link>
        </div>
      </motion.header>

      {/* Recordatorios de exámenes */}
      {dueReminders.length > 0 && (
        <motion.section {...fadeUp} className="flex flex-wrap items-center gap-3 rounded-2xl border border-terra/40 bg-terra-soft px-4 py-3 text-sm">
          <BellRing size={18} className="shrink-0 text-terra-deep" />
          <span className="font-medium text-terra-deep">Recordatorio:</span>
          {dueReminders.map(({ exam, days }) => (
            <Link key={exam.id} href="/examenes" className="rounded-full bg-surface/70 px-3 py-1 text-parchment hover:bg-surface">
              {exam.title} {whenText(days)}
            </Link>
          ))}
        </motion.section>
      )}

      {/* El árbol de la escena crece con tus pomodoros */}
      <motion.div {...landing(0)}>
        <TreeCard />
      </motion.div>

      {/* Avance por materia */}
      <motion.section {...landing(1)}>
        <div className="mb-3 flex items-baseline justify-between">
          <h2 className="font-serif text-xl">Tu avance</h2>
          <Link href="/materias" className="text-sm text-accent-deep">
            Ver materias
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {subjects.map((s, i) => {
            const p = subjectProgress(s, topics);
            const next = s.topics[currentTopicIndex(s, topics)];
            const done = seenCount(s, topics);
            return (
              <motion.div key={s.id} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.05 }}>
                <Link href={`/materias/${s.id}`} className="card flex h-full flex-col gap-3 p-4 transition hover:border-accent/40">
                  <div className="flex items-start justify-between">
                    <SubjectIcon subject={s} size={38} />
                    <ProgressRing value={p} size={52} color={s.accent}>
                      {pct(p)}
                    </ProgressRing>
                  </div>
                  <div>
                    <p className="font-serif text-lg leading-tight">{s.name}</p>
                    <p className="text-xs text-parchment-faint">
                      {done}/{s.topics.length} temas vistos
                    </p>
                  </div>
                  <p className="mt-auto truncate text-xs text-parchment-dim">Sigue: {next.title}</p>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </motion.section>

      <motion.div {...landing(2)} className="grid gap-6 lg:grid-cols-[1.15fr_1fr]">
        {/* Calendario */}
        <Card title="Calendario" icon={<CalendarClock size={20} />}>
          <Calendar marks={marks} selected={selected} onSelect={setSelected} />
          <div className="mt-5 border-t border-line pt-4">
            <p className="mb-2 text-sm font-semibold">{selected === today ? "Hoy" : shortDate(fromKey(selected))}</p>
            {!dayExams.length && !daySessions.length && !dayNotes.length && !dayJournal.length && !dayMinutes && (
              <p className="text-sm text-parchment-faint">Día libre. Buen momento para un Repaso Flash.</p>
            )}
            <ul className="space-y-2 text-sm">
              {dayExams.map((e) => (
                <li key={e.id} className="flex items-center gap-2 rounded-lg bg-terra/25 px-3 py-2">
                  <GraduationCap size={16} className="shrink-0 text-terra-deep" /> {e.title}
                </li>
              ))}
              {daySessions.map((day) => (
                <li key={day.date + day.kind} className="rounded-lg bg-accent/10 px-3 py-2">
                  <span className="text-accent-deep">{day.kind === "review" ? "Repaso del plan" : "Sesión del plan"}</span>
                  <span className="block text-parchment-dim">{sessionText(day)} · {pomos(day.pomodoros)}</span>
                </li>
              ))}
              {dayNotes.map((n) => (
                <li key={n.id} className="rounded-lg bg-ink/50 px-3 py-2">
                  <span className="text-parchment-dim">Nota:</span> {n.body}
                </li>
              ))}
              {dayJournal.map((j) => (
                <li key={j.id}>
                  <Link href="/cuaderno#diario" className="block rounded-lg bg-lavender/20 px-3 py-2">
                    <span className="text-lavender-deep">Diario:</span> {j.title}
                  </Link>
                </li>
              ))}
              {dayMinutes > 0 && <li className="px-1 text-accent-deep">Estudiaste {dayMinutes} min este día.</li>}
            </ul>
          </div>
        </Card>

        <div className="space-y-6">
          {/* Próximos */}
          <Card title="Próximos exámenes y eventos" icon={<GraduationCap size={20} />} action={<Link href="/examenes" className="text-sm text-accent-deep">Plan de estudio</Link>}>
            {upcoming.length === 0 ? (
              <p className="text-sm text-parchment-dim">
                Nada en el horizonte. <Link href="/examenes" className="text-accent-deep underline-offset-2 hover:underline">Agrega un examen</Link>. Si quieres, después armas un plan de estudio.
              </p>
            ) : (
              <ul className="space-y-2">
                {upcoming.map((u) => {
                  const n = daysBetween(now, fromKey(u.date));
                  const s = getSubject(u.subjectId);
                  const d = fromKey(u.date);
                  return (
                    <li key={u.id}>
                      <Link href={u.href} className="flex items-center gap-3 rounded-xl bg-ink/40 p-3 transition hover:bg-ink/60">
                        <span className={clsx("grid h-12 w-12 shrink-0 place-items-center rounded-xl text-center leading-none", u.kind === "exam" ? "bg-terra/50" : "bg-surface-2")}>
                          <span>
                            <span className="block font-serif text-lg">{d.getDate()}</span>
                            <span className="text-[0.6rem] uppercase text-parchment-dim">{LONG_MONTHS[d.getMonth()].slice(0, 3)}</span>
                          </span>
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate font-medium">{u.title}</span>
                          <span className="text-xs text-parchment-dim">
                            {s?.name} · {u.kind === "exam" ? "examen" : "nota"}
                          </span>
                        </span>
                        <span className={clsx("shrink-0 text-xs", n <= 3 ? "text-terra-deep" : "text-accent-deep")}>{inDays(n)}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
            {todaySessions.length > 0 && (
              <div className="mt-4 rounded-xl border border-accent/25 bg-accent/10 p-3 text-sm">
                <p className="font-semibold text-accent-deep">Hoy toca</p>
                {todaySessions.map((day) => (
                  <p key={day.date + day.kind} className="text-parchment/90">
                    {day.kind === "review" ? "Repaso: " : ""}
                    {sessionText(day)} ({pomos(day.pomodoros)})
                  </p>
                ))}
              </div>
            )}
          </Card>

          {/* Acceso rápido */}
          <section className="grid grid-cols-2 gap-3">
            <Link href="/estudio" className="card-raised flex flex-col gap-2 p-4 transition hover:border-accent/40">
              <Timer className="text-accent-deep" />
              <span className="font-semibold">Sesión de estudio</span>
              <span className="text-xs text-parchment-dim">Pomodoro y temporizador</span>
            </Link>
            <div className="card-raised flex flex-col gap-2 p-4">
              <Zap className="text-lavender-deep" />
              <span className="font-semibold">Repaso Flash</span>
              <div className="flex flex-wrap gap-1.5">
                {subjects.map((s) => (
                  <Link key={s.id} href={`/materias/${s.id}/flash`} className="rounded-full border px-2 py-0.5 text-xs" style={{ borderColor: `color-mix(in srgb, ${s.accent} 53%, transparent)` }}>
                    {s.name.split(" ")[0]}
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* Del cuaderno */}
          <Card title="Del cuaderno" icon={<NotebookPen size={20} />} action={<Link href="/cuaderno" className="text-sm text-accent-deep">Abrir</Link>}>
            <div className="grid gap-3 sm:grid-cols-2">
              {pinned && (
                <Link href="/cuaderno" className="relative block -rotate-1 rounded-md bg-[#FFF4D9] p-4 pt-5 font-hand text-xl leading-tight text-[#2C2A28] shadow-soft">
                  <Pin size={14} className="absolute right-2 top-2 text-terra" />
                  {pinned.body}
                </Link>
              )}
              {lastEntry && (
                <Link href="/cuaderno#diario" className="block rounded-xl bg-ink/40 p-4 text-sm">
                  <span className="flex items-center gap-1.5 text-xs text-parchment-dim">
                    <BookMarked size={13} /> Diario · {shortDate(fromKey(lastEntry.date))}
                  </span>
                  <span className="mt-1 block font-serif text-base">{lastEntry.title}</span>
                  <span className="mt-1 line-clamp-2 text-parchment-dim">{lastEntry.body}</span>
                </Link>
              )}
              {!pinned && !lastEntry && (
                <Link href="/cuaderno" className="flex items-center justify-between rounded-xl bg-ink/40 p-4 text-sm text-parchment-dim sm:col-span-2">
                  Escribe tu primera nota o entrada de diario <ChevronRight size={16} />
                </Link>
              )}
            </div>
          </Card>
        </div>
      </motion.div>
      <SceneSky />
      <EntryLeaves />
    </div>
  );
}
