"use client";

import clsx from "clsx";
import { Star } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui";
import { getSubject } from "@/lib/data/subjects";
import { shortDate, fromKey, todayKey } from "@/lib/dates";
import { useApp } from "@/lib/store";
import type { ExamNote, JournalEntry, Mood, NoteColor, PostIt, SubjectId } from "@/lib/types";
import { MOODS, PAPER, newId } from "./notebook";

function SubjectPicker({ value, onChange, allowGeneral, multiple }: { value: (SubjectId | null)[]; onChange: (v: (SubjectId | null)[]) => void; allowGeneral?: boolean; multiple?: boolean }) {
  const subjects = useApp((s) => s.subjects);
  const opts: (SubjectId | null)[] = [...(allowGeneral ? [null] : []), ...subjects];
  return (
    <div className="flex flex-wrap gap-2">
      {opts.map((id) => {
        const s = id ? getSubject(id) : undefined;
        const on = value.includes(id);
        return (
          <button
            type="button"
            key={id ?? "general"}
            onClick={() => onChange(multiple ? (on ? value.filter((x) => x !== id) : [...value, id]) : [id])}
            className={clsx("rounded-full border px-3 py-1.5 text-sm transition", on ? "text-parchment" : "border-line text-parchment-dim")}
            style={on ? { background: s?.accent ?? "rgb(var(--text-dim))", borderColor: "transparent" } : undefined}
          >
            {s?.name ?? "General"}
          </button>
        );
      })}
    </div>
  );
}

const Label = ({ children }: { children: React.ReactNode }) => <span className="mb-1.5 block text-sm text-parchment-dim">{children}</span>;

export function PostItComposer({ initial, onDone }: { initial?: PostIt; onDone: () => void }) {
  const add = useApp((s) => s.addNote);
  const update = useApp((s) => s.updateNote);
  const remove = useApp((s) => s.removeNote);
  const [body, setBody] = useState(initial?.body ?? "");
  const [color, setColor] = useState<NoteColor>(initial?.color ?? "accent");
  const [subject, setSubject] = useState<SubjectId | null>(initial?.subjectId ?? null);

  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        if (!body.trim()) return;
        if (initial) update(initial.id, { body: body.trim(), color, subjectId: subject });
        else add({ id: newId(), kind: "postit", body: body.trim(), color, subjectId: subject, date: todayKey(), createdAt: new Date().toISOString() });
        onDone();
      }}
    >
      <textarea
        autoFocus
        rows={4}
        maxLength={220}
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder="Algo que no quieres olvidar…"
        className="w-full resize-none rounded-md p-4 font-hand text-2xl text-[#2C2A28] shadow-soft outline-none placeholder:text-[#2C2A28]/50"
        style={{ background: PAPER[color].bg }}
      />
      <div>
        <Label>Color</Label>
        <div className="flex gap-2">
          {(Object.keys(PAPER) as NoteColor[]).map((c) => (
            <button
              type="button"
              key={c}
              aria-label={PAPER[c].label}
              onClick={() => setColor(c)}
              className={clsx("h-9 w-9 rounded-full ring-offset-2 ring-offset-surface transition", color === c && "ring-2 ring-accent")}
              style={{ background: PAPER[c].bg }}
            />
          ))}
        </div>
      </div>
      <div>
        <Label>Materia</Label>
        <SubjectPicker value={[subject]} onChange={(v) => setSubject(v[0] ?? null)} allowGeneral />
      </div>
      <div className="flex gap-2">
        {initial && (
          <Button type="button" variant="danger" onClick={() => (remove(initial.id), onDone())}>
            Eliminar
          </Button>
        )}
        <Button type="submit" className="flex-1" disabled={!body.trim()}>
          {initial ? "Guardar" : "Pegar post-it"}
        </Button>
      </div>
    </form>
  );
}

export function ExamNoteComposer({ initial, onDone }: { initial?: ExamNote; onDone: () => void }) {
  const subjects = useApp((s) => s.subjects);
  const exams = useApp((s) => s.exams);
  const add = useApp((s) => s.addNote);
  const update = useApp((s) => s.updateNote);
  const remove = useApp((s) => s.removeNote);
  const [title, setTitle] = useState(initial?.title ?? "");
  const [body, setBody] = useState(initial?.body ?? "");
  const [date, setDate] = useState(initial?.date ?? todayKey());
  const [subject, setSubject] = useState<SubjectId>(initial?.subjectId ?? subjects[0]);
  const [important, setImportant] = useState(initial?.important ?? false);
  const upcoming = exams.filter((e) => e.date >= todayKey());

  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        if (!title.trim() || !body.trim()) return;
        const data = { title: title.trim(), body: body.trim(), date, subjectId: subject, important };
        if (initial) update(initial.id, data);
        else add({ id: newId(), kind: "exam", createdAt: new Date().toISOString(), ...data });
        onDone();
      }}
    >
      {!initial && upcoming.length > 0 && (
        <div>
          <Label>Vincular a un examen registrado</Label>
          <div className="flex flex-wrap gap-2">
            {upcoming.map((ex) => (
              <button
                type="button"
                key={ex.id}
                onClick={() => {
                  setSubject(ex.subjectId);
                  setDate(ex.date);
                  if (!title) setTitle(ex.title);
                }}
                className="rounded-full border border-accent/40 px-3 py-1.5 text-xs text-accent-deep"
              >
                {ex.title} · {shortDate(fromKey(ex.date))}
              </button>
            ))}
          </div>
        </div>
      )}
      <label className="block">
        <Label>Título</Label>
        <input className="input" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Ej. Qué entra en el parcial" />
      </label>
      <label className="block">
        <Label>Nota</Label>
        <textarea className="input min-h-[6rem] resize-y" value={body} onChange={(e) => setBody(e.target.value)} placeholder="Temas, materiales permitidos, sala, horario…" />
      </label>
      <div className="grid grid-cols-2 gap-3">
        <label className="block">
          <Label>Fecha</Label>
          <input className="input" type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
        </label>
        <div>
          <Label>Importancia</Label>
          <button
            type="button"
            onClick={() => setImportant((v) => !v)}
            className={clsx("flex h-[50px] w-full items-center justify-center gap-2 rounded-xl border text-sm transition", important ? "border-accent bg-accent/20 text-accent-deep" : "border-line text-parchment-dim")}
          >
            <Star size={16} fill={important ? "currentColor" : "none"} /> {important ? "Importante" : "Normal"}
          </button>
        </div>
      </div>
      <div>
        <Label>Materia</Label>
        <SubjectPicker value={[subject]} onChange={(v) => v[0] && setSubject(v[0])} />
      </div>
      <div className="flex gap-2">
        {initial && (
          <Button type="button" variant="danger" onClick={() => (remove(initial.id), onDone())}>
            Eliminar
          </Button>
        )}
        <Button type="submit" className="flex-1" disabled={!title.trim() || !body.trim()}>
          Guardar nota
        </Button>
      </div>
    </form>
  );
}

const PROMPTS = ["¿Qué entendí hoy que antes no?", "¿Qué me costó y por qué?", "¿Qué haré mañana?", "¿Qué técnica me funcionó?"];

export function JournalComposer({ initial, onDone }: { initial?: JournalEntry; onDone: () => void }) {
  const add = useApp((s) => s.addNote);
  const update = useApp((s) => s.updateNote);
  const remove = useApp((s) => s.removeNote);
  const [title, setTitle] = useState(initial?.title ?? "");
  const [body, setBody] = useState(initial?.body ?? "");
  const [mood, setMood] = useState<Mood>(initial?.mood ?? "tranquilo");
  const [minutes, setMinutes] = useState(initial?.minutes ?? 50);
  const [subjects, setSubjects] = useState<SubjectId[]>(initial?.subjectIds ?? []);
  const [date, setDate] = useState(initial?.date ?? todayKey());

  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        if (!body.trim()) return;
        const data = { title: title.trim() || "Sin título", body: body.trim(), mood, minutes, subjectIds: subjects, date };
        if (initial) update(initial.id, data);
        else add({ id: newId(), kind: "journal", createdAt: new Date().toISOString(), ...data });
        onDone();
      }}
    >
      <div>
        <Label>¿Cómo te sentiste?</Label>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(MOODS) as Mood[]).map((m) => (
            <button
              type="button"
              key={m}
              onClick={() => setMood(m)}
              className={clsx("inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm transition", mood === m ? "border-transparent text-parchment" : "border-line text-parchment-dim")}
              style={mood === m ? { background: MOODS[m].color } : undefined}
            >
              <span className="h-2 w-2 rounded-full" style={{ background: mood === m ? "rgb(var(--ink))" : MOODS[m].color }} />
              {MOODS[m].label}
            </button>
          ))}
        </div>
      </div>
      <label className="block">
        <Label>Título</Label>
        <input className="input" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Ej. Por fin entendí la regla de la cadena" />
      </label>
      <div>
        <Label>Lo que estudiaste y cómo te fue</Label>
        <div className="no-scrollbar mb-2 flex gap-2 overflow-x-auto">
          {PROMPTS.map((p) => (
            <button type="button" key={p} onClick={() => setBody((b) => (b ? `${b}\n\n${p} ` : `${p} `))} className="shrink-0 rounded-full bg-parchment/10 px-3 py-1 text-xs text-parchment-dim hover:text-parchment">
              {p}
            </button>
          ))}
        </div>
        <textarea className="input min-h-[8rem] resize-y font-serif text-[1.05rem] leading-relaxed" value={body} onChange={(e) => setBody(e.target.value)} placeholder="Hoy estudié…" />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <label className="block">
          <Label>Fecha</Label>
          <input className="input" type="date" value={date} max={todayKey()} onChange={(e) => setDate(e.target.value)} />
        </label>
        <label className="block">
          <Label>Minutos estudiados</Label>
          <input className="input" type="number" min={0} max={600} step={5} value={minutes} onChange={(e) => setMinutes(Math.max(0, Number(e.target.value) || 0))} />
        </label>
      </div>
      <div>
        <Label>Materias</Label>
        <SubjectPicker value={subjects} onChange={(v) => setSubjects(v.filter((x): x is SubjectId => !!x))} multiple />
      </div>
      <div className="flex gap-2">
        {initial && (
          <Button type="button" variant="danger" onClick={() => (remove(initial.id), onDone())}>
            Eliminar
          </Button>
        )}
        <Button type="submit" className="flex-1" disabled={!body.trim()}>
          Guardar en el diario
        </Button>
      </div>
    </form>
  );
}
