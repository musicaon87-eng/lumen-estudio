"use client";

import clsx from "clsx";
import { Search, Shuffle } from "lucide-react";
import { useMemo, useState } from "react";
import { ALL_SYMBOLS, SYMBOL_GROUPS, type SymbolInfo } from "@/lib/data/taller/diagramas-simbolos";
import { SymbolTile, type SymStyle } from "./SymbolLib";

const norm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

function SymbolCard({ s, style, open, onToggle }: { s: SymbolInfo; style: SymStyle; open: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      aria-expanded={open}
      className={clsx("flex min-w-0 flex-col rounded-2xl border p-3 text-left transition", open ? "border-accent bg-accent-soft" : "border-line bg-surface hover:border-accent/50")}
    >
      {open && s.differs ? (
        <div className="grid grid-cols-2 gap-1">
          {(["iec", "ansi"] as const).map((st) => (
            <span key={st} className="rounded-xl bg-surface px-1 pt-1 text-center text-parchment">
              <SymbolTile k={s.k} style={st} className="h-14 w-full" />
              <span className="block pb-1 text-[0.65rem] font-semibold uppercase text-parchment-dim">{st}</span>
            </span>
          ))}
        </div>
      ) : (
        <span className="block rounded-xl bg-ink/60 px-1 text-parchment">
          <SymbolTile k={s.k} style={style} className="h-16 w-full" />
        </span>
      )}
      <span className="mt-2 flex flex-wrap items-center gap-1.5">
        <span className={clsx("font-semibold leading-tight", open && "text-accent-deep")}>{s.name}</span>
        <span className="rounded-md bg-surface-2 px-1.5 py-0.5 font-mono text-[0.68rem] text-parchment-dim">{s.ref}</span>
        {s.differs && <span className="rounded-md bg-lavender-soft px-1.5 py-0.5 text-[0.65rem] font-semibold text-lavender-deep">IEC ≠ ANSI</span>}
      </span>
      <span className="mt-1 text-sm text-parchment-dim">{s.desc}</span>
      {open && (
        <span className="mt-2 block rounded-xl bg-surface px-2.5 py-2 text-sm">
          <b>Cómo reconocerlo:</b> {s.hint}
          {s.differs && <span className="mt-1 block text-xs text-lavender-deep">{s.differs}</span>}
        </span>
      )}
    </button>
  );
}

/** «¿Qué símbolo es?»: muestra uno al azar y cuatro nombres. */
function SymbolQuiz({ style }: { style: SymStyle }) {
  const pick = () => {
    const s = ALL_SYMBOLS[Math.floor(Math.random() * ALL_SYMBOLS.length)];
    const others = ALL_SYMBOLS.filter((x) => x.k !== s.k).sort(() => Math.random() - 0.5).slice(0, 3);
    return { s, options: [s, ...others].sort(() => Math.random() - 0.5) };
  };
  const [q, setQ] = useState<ReturnType<typeof pick> | null>(null);
  const [ans, setAns] = useState<string | null>(null);
  const [score, setScore] = useState({ ok: 0, total: 0 });
  const next = () => (setQ(pick()), setAns(null));
  if (!q)
    return (
      <button onClick={next} className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-on-accent">
        <Shuffle size={16} /> ¿Qué símbolo es? — practicar
      </button>
    );
  return (
    <div className="rounded-2xl border-2 border-accent/40 bg-accent-soft p-4">
      <div className="flex items-center justify-between text-sm">
        <b>¿Qué símbolo es?</b>
        <span className="text-parchment-dim">
          {score.ok}/{score.total} correctas
        </span>
      </div>
      <div className="mx-auto mt-2 max-w-[220px] rounded-xl bg-surface p-2 text-parchment">
        <SymbolTile k={q.s.k} style={style} className="h-24 w-full" />
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {q.options.map((o) => {
          const right = o.k === q.s.k;
          return (
            <button
              key={o.k}
              disabled={!!ans}
              onClick={() => {
                setAns(o.k);
                setScore((sc) => ({ ok: sc.ok + (right ? 1 : 0), total: sc.total + 1 }));
              }}
              className={clsx(
                "rounded-xl border px-3 py-2 text-sm font-medium",
                !ans && "border-line bg-surface hover:border-accent",
                ans && right && "border-accent bg-surface text-accent-deep",
                ans === o.k && !right && "border-terra bg-terra-soft text-terra-deep",
                ans && ans !== o.k && !right && "border-line bg-surface opacity-60",
              )}
            >
              {o.name}
            </button>
          );
        })}
      </div>
      {ans && (
        <div className="mt-3 text-center text-sm">
          <p>{ans === q.s.k ? "¡Correcto! " : `Era: ${q.s.name}. `}{q.s.hint}</p>
          <button onClick={next} className="mt-2 rounded-full bg-accent px-4 py-1.5 font-semibold text-on-accent">
            Otro símbolo
          </button>
        </div>
      )}
    </div>
  );
}

export function SymbolGallery({ style }: { style: SymStyle }) {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<string | null>(null);
  const groups = useMemo(() => {
    const n = norm(q.trim());
    if (!n) return SYMBOL_GROUPS;
    return SYMBOL_GROUPS.map((g) => ({ ...g, items: g.items.filter((s) => norm(`${s.name} ${s.desc} ${s.ref}`).includes(n)) })).filter((g) => g.items.length);
  }, [q]);
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <label className="relative min-w-[200px] flex-1">
          <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-parchment-faint" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar símbolo (diodo, relé, AND…)" className="input !py-2.5 pl-9" />
        </label>
        <SymbolQuiz style={style} />
      </div>
      <p className="text-sm text-parchment-dim">
        {ALL_SYMBOLS.length} símbolos. Toca uno para ver cómo reconocerlo; si dice <b className="text-lavender-deep">IEC ≠ ANSI</b>, verás las dos formas lado a lado.
      </p>
      {groups.map((g) => (
        <section key={g.id}>
          <h4 className="mb-2 font-serif text-lg">{g.title}</h4>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
            {g.items.map((s) => (
              <SymbolCard key={s.k} s={s} style={style} open={open === s.k} onToggle={() => setOpen(open === s.k ? null : s.k)} />
            ))}
          </div>
        </section>
      ))}
      {!groups.length && <p className="text-center text-parchment-dim">No encontré ese símbolo.</p>}
    </div>
  );
}
