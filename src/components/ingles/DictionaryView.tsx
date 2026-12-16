"use client";

import clsx from "clsx";
import { ArrowLeft, ArrowRightLeft, Search, Star, Volume2, X } from "lucide-react";
import Link from "next/link";
import { useDeferredValue, useMemo, useState } from "react";
import { DICT_TOPICS, DICTIONARY, POS_LABEL, fold, type DictEntry, type DictTopic } from "@/lib/data/ingles/diccionario";
import { useFavorites } from "./progress";
import { speakEn } from "./speak";

type Dir = "en-es" | "es-en";
const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

/** Diccionario inglés ↔ español con índice alfabético, búsqueda, pronunciación y favoritas. */
export function DictionaryView() {
  const [query, setQuery] = useState("");
  const q = useDeferredValue(fold(query.trim()));
  const [dir, setDir] = useState<Dir>("en-es");
  const [topic, setTopic] = useState<DictTopic | "todas" | "favs">("todas");
  const { favs, toggle } = useFavorites();

  const head = (e: DictEntry) => (dir === "en-es" ? e.en : e.es.split(",")[0].trim());

  const groups = useMemo(() => {
    const list = DICTIONARY.filter((e) => {
      if (topic === "favs" && !favs.includes(e.id)) return false;
      if (topic !== "todas" && topic !== "favs" && e.topic !== topic) return false;
      if (!q) return true;
      return fold(e.en).includes(q) || fold(e.es).includes(q);
    })
      .map((e) => ({ e, key: fold(dir === "en-es" ? e.en : e.es.split(",")[0].trim()) }))
      .sort((a, b) => {
        if (q) {
          // primero las coincidencias que empiezan por lo buscado
          const sa = a.key.startsWith(q) ? 0 : 1;
          const sb = b.key.startsWith(q) ? 0 : 1;
          if (sa !== sb) return sa - sb;
        }
        return a.key.localeCompare(b.key);
      });
    const out = new Map<string, DictEntry[]>();
    for (const { e, key } of list) {
      const L = q ? "Resultados" : key[0].toUpperCase();
      if (!out.has(L)) out.set(L, []);
      out.get(L)!.push(e);
    }
    return out;
  }, [q, dir, topic, favs]);

  const total = [...groups.values()].reduce((n, g) => n + g.length, 0);
  const jump = (L: string) => document.getElementById(`letra-${L}`)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <header className="space-y-3">
        <Link href="/biblioteca/ingles" className="inline-flex items-center gap-1.5 text-sm text-parchment-dim hover:text-parchment">
          <ArrowLeft size={16} /> Inglés
        </Link>
        <div>
          <p className="text-sm font-semibold text-accent-deep">{DICTIONARY.length} palabras · inglés de EE. UU.</p>
          <h1 className="font-serif text-4xl">Diccionario</h1>
          <p className="text-parchment-dim">Cada palabra con su categoría, pronunciación, traducción y un ejemplo. Toca el parlante para escucharla.</p>
        </div>
      </header>

      <div className="sticky top-0 z-20 -mx-5 space-y-3 border-b border-line bg-ink/90 px-5 pb-3 pt-2 backdrop-blur md:mx-0 md:rounded-b-2xl md:px-4">
        <div className="flex gap-2">
          <label className="relative flex-1">
            <Search size={18} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-parchment-faint" />
            <input className="input !pl-11 !pr-10" placeholder={dir === "en-es" ? "Busca en inglés o en español" : "Busca en español o en inglés"} value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Buscar palabra" />
            {query && (
              <button onClick={() => setQuery("")} className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-parchment-faint hover:text-parchment" aria-label="Borrar búsqueda">
                <X size={16} />
              </button>
            )}
          </label>
          <button
            onClick={() => setDir((d) => (d === "en-es" ? "es-en" : "en-es"))}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-line bg-surface px-3 text-sm font-semibold"
            aria-label="Cambiar dirección del diccionario"
          >
            {dir === "en-es" ? "EN" : "ES"} <ArrowRightLeft size={15} /> {dir === "en-es" ? "ES" : "EN"}
          </button>
        </div>
        <div className="no-scrollbar flex gap-2 overflow-x-auto">
          {([["todas", "Todas"], ...DICT_TOPICS.map((t) => [t.id, t.label]), ["favs", "★ Favoritas"]] as [string, string][]).map(([id, label]) => (
            <button
              key={id}
              onClick={() => setTopic(id as typeof topic)}
              className={clsx("shrink-0 rounded-full px-3.5 py-1.5 text-sm transition", topic === id ? "bg-accent text-on-accent" : "border border-line bg-surface text-parchment-dim hover:text-parchment")}
            >
              {label}
              {id === "favs" && favs.length > 0 && ` (${favs.length})`}
            </button>
          ))}
        </div>
        {!q && (
          <nav className="no-scrollbar flex gap-0.5 overflow-x-auto" aria-label="Índice alfabético">
            {LETTERS.map((L) => (
              <button
                key={L}
                onClick={() => jump(L)}
                disabled={!groups.has(L)}
                className="grid h-8 min-w-[1.9rem] shrink-0 place-items-center rounded-lg font-serif text-base font-semibold text-accent-deep hover:bg-accent-soft disabled:text-parchment-faint/40 disabled:hover:bg-transparent"
              >
                {L}
              </button>
            ))}
          </nav>
        )}
      </div>

      <p className="text-sm text-parchment-faint">{total === 1 ? "1 palabra" : `${total} palabras`}</p>

      {total === 0 && (
        <div className="card p-8 text-center text-parchment-dim">
          {topic === "favs" ? "Aún no tienes favoritas. Toca la estrella de una palabra para guardarla aquí." : "No encontramos esa palabra. Prueba con otra forma o en el otro idioma."}
        </div>
      )}

      {[...groups.entries()].map(([L, list]) => (
        <section key={L} id={`letra-${L}`} className="scroll-mt-48">
          <h2 className="mb-2 flex items-center gap-3 font-serif text-3xl text-accent-deep">
            {L}
            <span className="h-px flex-1 bg-line" />
          </h2>
          <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
            {list.map((e) => (
              <article key={e.id} className="flex gap-3 p-4">
                <div className="min-w-0 flex-1">
                  <p className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                    <span className="font-serif text-xl font-semibold">{head(e)}</span>
                    <abbr title={POS_LABEL[e.pos]} className="text-sm italic text-parchment-dim no-underline">
                      {e.pos}
                    </abbr>
                    <span className="font-mono text-sm text-parchment-faint">/{e.ipa}/</span>
                  </p>
                  <p className="mt-0.5 text-[1.02rem]">
                    <span className="text-parchment-dim">→ </span>
                    {dir === "en-es" ? e.es : e.en}
                  </p>
                  <p className="mt-1.5 flex items-start gap-1.5 text-sm italic text-parchment-dim">
                    <span>«{e.ex}»</span>
                    <button onClick={() => speakEn(e.ex)} className="shrink-0 text-parchment-faint hover:text-accent-deep" aria-label="Escuchar el ejemplo">
                      <Volume2 size={14} />
                    </button>
                  </p>
                </div>
                <div className="flex shrink-0 flex-col gap-1">
                  <button onClick={() => speakEn(e.en)} className="grid h-10 w-10 place-items-center rounded-full bg-accent-soft text-accent-deep" aria-label={`Escuchar ${e.en}`}>
                    <Volume2 size={18} />
                  </button>
                  <button
                    onClick={() => toggle(e.id)}
                    className={clsx("grid h-10 w-10 place-items-center rounded-full", favs.includes(e.id) ? "" : "text-parchment-faint hover:text-parchment")}
                    aria-label={favs.includes(e.id) ? "Quitar de favoritas" : "Guardar en favoritas"}
                    aria-pressed={favs.includes(e.id)}
                  >
                    <Star size={18} fill={favs.includes(e.id) ? "#E3B85C" : "none"} color={favs.includes(e.id) ? "#C99A3A" : "currentColor"} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
