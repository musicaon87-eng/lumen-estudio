"use client";

import { PageTurn } from "@/components/scene/Openers";

import clsx from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import { BookMarked, CalendarDays, Clock, GraduationCap, Layers, Pin, Plus, StickyNote, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { ExamNoteComposer, JournalComposer, PostItComposer } from "@/components/notebook/Composers";
import { MOODS, PAPER, groupNotes, matchesFilter, tilt, type Filter, type GroupMode } from "@/components/notebook/notebook";
import { Sheet } from "@/components/Sheet";
import { Button } from "@/components/ui";
import { getSubject } from "@/lib/data/subjects";
import { daysBetween, fromKey, shortDate, todayKey } from "@/lib/dates";
import { useApp } from "@/lib/store";
import type { ExamNote, JournalEntry, Mood, Note, PostIt } from "@/lib/types";

type Tab = "postits" | "examenes" | "diario";
const TABS: { id: Tab; label: string; icon: typeof StickyNote }[] = [
  { id: "postits", label: "Post-its", icon: StickyNote },
  { id: "examenes", label: "Notas de examen", icon: GraduationCap },
  { id: "diario", label: "Diario", icon: BookMarked },
];

function SubjectTag({ id }: { id: string | null }) {
  const s = id ? getSubject(id) : undefined;
  return (
    <span className="inline-flex items-center gap-1.5 text-xs">
      <span className="h-2 w-2 rounded-full" style={{ background: s?.accent ?? "rgb(var(--text-faint))" }} />
      {s?.name ?? "General"}
    </span>
  );
}

function PostItCard({ note, onOpen }: { note: PostIt; onOpen: () => void }) {
  const togglePin = useApp((s) => s.updateNote);
  return (
    <motion.div layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="mb-2 break-inside-avoid pt-3">
      <div
        role="button"
        tabIndex={0}
        onClick={onOpen}
        onKeyDown={(e) => e.key === "Enter" && onOpen()}
        className="relative cursor-pointer rounded-sm px-4 pb-4 pt-6 text-[#2C2A28] shadow-[0_12px_24px_-10px_rgb(var(--text) / 0.16)] transition hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
        style={{ background: PAPER[note.color].bg, transform: `rotate(${tilt(note.id)}deg)` }}
      >
        {/* cinta adhesiva */}
        <span aria-hidden className="absolute -top-2 left-1/2 h-5 w-16 -translate-x-1/2 rotate-[-3deg] rounded-sm bg-white/70 shadow-sm" />
        <button
          onClick={(e) => {
            e.stopPropagation();
            togglePin(note.id, { pinned: !note.pinned });
          }}
          className={clsx("absolute right-2 top-2 rounded-full p-1.5 transition", note.pinned ? "text-[#A86A5C]" : "text-[#2C2A28]/30 hover:text-[#2C2A28]/70")}
          aria-label={note.pinned ? "Desfijar" : "Fijar"}
        >
          <Pin size={15} fill={note.pinned ? "currentColor" : "none"} />
        </button>
        <p className="whitespace-pre-wrap pr-4 font-hand text-[1.45rem] leading-[1.15]">{note.body}</p>
        <div className="mt-3 flex items-center justify-between text-[#2C2A28]/70">
          <SubjectTag id={note.subjectId} />
          <span className="text-[0.7rem]">{shortDate(fromKey(note.date))}</span>
        </div>
      </div>
    </motion.div>
  );
}

function ExamNoteCard({ note, onOpen }: { note: ExamNote; onOpen: () => void }) {
  const d = fromKey(note.date);
  const n = daysBetween(new Date(), d);
  const s = getSubject(note.subjectId);
  return (
    <motion.button layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} onClick={onOpen} className="card flex w-full gap-4 p-4 text-left transition hover:border-accent/40">
      <span className="grid h-16 w-14 shrink-0 place-items-center rounded-xl text-center leading-none" style={{ background: `color-mix(in srgb, ${s?.accent ?? "rgb(var(--surface-3))"} 33%, transparent)` }}>
        <span>
          <span className="block font-serif text-2xl">{d.getDate()}</span>
          <span className="text-[0.65rem] uppercase text-parchment-dim">{shortDate(d).split(" ")[2]}</span>
        </span>
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-start justify-between gap-2">
          <span className="font-serif text-lg leading-tight">{note.title}</span>
          {note.important && <Star size={16} className="mt-1 shrink-0 text-accent-deep" fill="currentColor" />}
        </span>
        <span className="mt-1 block whitespace-pre-wrap text-sm text-parchment/85">{note.body}</span>
        <span className="mt-2 flex items-center justify-between text-parchment-dim">
          <SubjectTag id={note.subjectId} />
          <span className={clsx("text-xs", n < 0 ? "text-parchment-faint" : n <= 3 ? "text-terra-deep" : "text-accent-deep")}>
            {n < 0 ? "pasado" : n === 0 ? "hoy" : n === 1 ? "mañana" : `en ${n} días`}
          </span>
        </span>
      </span>
    </motion.button>
  );
}

function JournalCard({ entry, onOpen }: { entry: JournalEntry; onOpen: () => void }) {
  const mood = MOODS[entry.mood];
  return (
    <motion.article layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="relative pl-7">
      <span className="absolute left-0 top-2 h-3.5 w-3.5 rounded-full ring-4 ring-ink" style={{ background: mood.color }} />
      <button onClick={onOpen} className="block w-full rounded-xl2 border border-line bg-surface p-5 text-left shadow-soft transition hover:border-accent/40" style={{ backgroundImage: "repeating-linear-gradient(transparent 0 27px, rgba(123,155,176,0.16) 27px 28px)" }}>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-parchment-dim">
          <span>{shortDate(fromKey(entry.date))}</span>
          <span className="inline-flex items-center gap-1" style={{ color: mood.color }}>
            ● {mood.label}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock size={12} /> {entry.minutes} min
          </span>
        </div>
        <h3 className="mt-2 font-serif text-xl leading-tight">{entry.title}</h3>
        <p className="mt-2 whitespace-pre-wrap font-serif leading-[28px] text-parchment/90">{entry.body}</p>
        {entry.subjectIds.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-3 text-parchment-dim">
            {entry.subjectIds.map((s) => (
              <SubjectTag key={s} id={s} />
            ))}
          </div>
        )}
      </button>
    </motion.article>
  );
}

function MoodStrip({ entries }: { entries: JournalEntry[] }) {
  const last = [...entries].sort((a, b) => a.date.localeCompare(b.date)).slice(-10);
  if (!last.length) return null;
  const counts = last.reduce<Record<string, number>>((acc, e) => ((acc[e.mood] = (acc[e.mood] ?? 0) + 1), acc), {});
  const total = last.reduce((a, e) => a + e.minutes, 0);
  return (
    <div className="card mb-6 p-4">
      <div className="mb-2 flex items-baseline justify-between">
        <p className="text-sm font-semibold">Cómo te has sentido</p>
        <p className="text-xs text-parchment-dim">
          {last.length} entradas · {Math.round(total / 60)} h estudiadas
        </p>
      </div>
      <div className="flex h-3 overflow-hidden rounded-full">
        {(Object.keys(MOODS) as Mood[]).filter((m) => counts[m]).map((m) => (
          <span key={m} style={{ width: `${(counts[m] / last.length) * 100}%`, background: MOODS[m].color }} title={MOODS[m].label} />
        ))}
      </div>
      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-parchment-dim">
        {(Object.keys(MOODS) as Mood[]).filter((m) => counts[m]).map((m) => (
          <span key={m} className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full" style={{ background: MOODS[m].color }} /> {MOODS[m].label} · {counts[m]}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Cuaderno() {
  const notes = useApp((s) => s.notes);
  const subjects = useApp((s) => s.subjects);
  const [tab, setTab] = useState<Tab>("postits");
  const [mode, setMode] = useState<GroupMode>("materia");
  const [filter, setFilter] = useState<Filter>("todas");
  const [editing, setEditing] = useState<Note | "new" | null>(null);

  useEffect(() => {
    const h = window.location.hash.slice(1) as Tab;
    if (TABS.some((t) => t.id === h)) setTab(h);
  }, []);
  const changeTab = (t: Tab) => {
    setTab(t);
    setMode(t === "postits" ? "materia" : "fecha");
    history.replaceState(null, "", `#${t}`);
  };

  const kind = tab === "postits" ? "postit" : tab === "examenes" ? "exam" : "journal";
  const visible = notes.filter((n) => n.kind === kind && matchesFilter(n, filter));
  const sorted = [...visible].sort((a, b) => {
    if (a.kind === "postit" && b.kind === "postit" && !!a.pinned !== !!b.pinned) return a.pinned ? -1 : 1;
    if (kind === "exam") {
      const t = todayKey();
      const fa = a.date >= t, fb = b.date >= t;
      if (fa !== fb) return fa ? -1 : 1;
      return fa ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date);
    }
    return b.date.localeCompare(a.date);
  });
  const groups = groupNotes(sorted, mode);
  const count = (k: Note["kind"]) => notes.filter((n) => n.kind === k).length;

  const sheetTitle = editing === "new" ? (tab === "postits" ? "Nuevo post-it" : tab === "examenes" ? "Nota de examen" : "Nueva entrada de diario") : editing ? "Editar" : "";
  const close = () => setEditing(null);

  return (
    <div>
      <PageTurn />
      <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-parchment-dim">Tus notas, recordatorios y reflexiones</p>
          <h1 className="font-serif text-4xl">Cuaderno</h1>
        </div>
        <Button onClick={() => setEditing("new")}>
          <Plus size={18} /> {tab === "postits" ? "Post-it" : tab === "examenes" ? "Nota de examen" : "Escribir"}
        </Button>
      </header>

      {/* Pestañas */}
      <div className="no-scrollbar -mx-5 mb-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:px-0" role="tablist">
        {TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => changeTab(t.id)}
            className={clsx(
              "inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm transition",
              tab === t.id ? "border-accent bg-accent/20 text-parchment" : "border-line bg-surface/60 text-parchment-dim hover:text-parchment",
            )}
          >
            <t.icon size={16} /> {t.label}
            <span className="rounded-full bg-parchment/10 px-1.5 text-xs">{count(t.id === "postits" ? "postit" : t.id === "examenes" ? "exam" : "journal")}</span>
          </button>
        ))}
      </div>

      {/* La hoja del cuaderno: el papel rayado va de fondo donde están las notas */}
      <div className="notebook-paper -mx-5 px-5 pb-12 pl-12 pt-6 md:mx-0 md:rounded-2xl md:pl-20 md:pr-8">
      {/* Organización */}
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <div className="inline-flex rounded-full border border-line bg-surface/60 p-1 text-sm">
          {(
            [
              { id: "materia", label: "Por materia", icon: Layers },
              { id: "fecha", label: "Por fecha", icon: CalendarDays },
            ] as const
          ).map((m) => (
            <button key={m.id} onClick={() => setMode(m.id)} className={clsx("inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 transition", mode === m.id ? "bg-accent-soft text-accent-deep font-medium" : "text-parchment-dim")}>
              <m.icon size={14} /> {m.label}
            </button>
          ))}
        </div>
        <select className="input !w-auto !rounded-full !py-2 text-sm" value={filter} onChange={(e) => setFilter(e.target.value as Filter)} aria-label="Filtrar por materia">
          <option value="todas">Todas las materias</option>
          {subjects.map((s) => (
            <option key={s} value={s}>
              {getSubject(s)?.name}
            </option>
          ))}
          {tab !== "examenes" && <option value="general">General</option>}
        </select>
      </div>

      {tab === "diario" && <MoodStrip entries={visible as JournalEntry[]} />}

      {groups.length === 0 && (
        <div className="card p-10 text-center">
          <p className="font-serif text-xl">Aún no hay nada aquí</p>
          <p className="mt-1 text-sm text-parchment-dim">
            {tab === "postits" ? "Pega un post-it con algo que no quieras olvidar." : tab === "examenes" ? "Anota qué entra, materiales permitidos o la sala del examen." : "Escribe qué estudiaste hoy y cómo te sentiste."}
          </p>
          <Button className="mt-5" onClick={() => setEditing("new")}>
            <Plus size={18} /> Crear
          </Button>
        </div>
      )}

      <div className="space-y-8">
        {groups.map((g) => (
          <section key={g.key}>
            <h2 className="mb-4 flex items-center gap-2 font-serif text-xl capitalize">
              {g.color && <span className="h-2.5 w-2.5 rounded-full" style={{ background: g.color }} />}
              {g.label}
              <span className="text-sm text-parchment-faint">· {g.items.length}</span>
            </h2>
            {tab === "postits" ? (
              <div className="columns-2 gap-4 md:columns-3 lg:columns-4">
                <AnimatePresence>
                  {g.items.map((n) => (
                    <PostItCard key={n.id} note={n as PostIt} onOpen={() => setEditing(n)} />
                  ))}
                </AnimatePresence>
              </div>
            ) : tab === "examenes" ? (
              <div className="grid gap-3 md:grid-cols-2">
                {g.items.map((n) => (
                  <ExamNoteCard key={n.id} note={n as ExamNote} onOpen={() => setEditing(n)} />
                ))}
              </div>
            ) : (
              <div className="relative space-y-4 before:absolute before:bottom-2 before:left-[6px] before:top-2 before:w-px before:bg-parchment/15">
                {g.items.map((n) => (
                  <JournalCard key={n.id} entry={n as JournalEntry} onOpen={() => setEditing(n)} />
                ))}
              </div>
            )}
          </section>
        ))}
      </div>
      </div>

      <Sheet open={editing !== null} onClose={close} title={sheetTitle}>
        {tab === "postits" && <PostItComposer key={editing === "new" ? "new" : (editing as Note | null)?.id} initial={editing !== "new" ? (editing as PostIt) : undefined} onDone={close} />}
        {tab === "examenes" && <ExamNoteComposer key={editing === "new" ? "new" : (editing as Note | null)?.id} initial={editing !== "new" ? (editing as ExamNote) : undefined} onDone={close} />}
        {tab === "diario" && <JournalComposer key={editing === "new" ? "new" : (editing as Note | null)?.id} initial={editing !== "new" ? (editing as JournalEntry) : undefined} onDone={close} />}
      </Sheet>
    </div>
  );
}
