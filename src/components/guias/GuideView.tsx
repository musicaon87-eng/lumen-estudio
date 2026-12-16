"use client";

import clsx from "clsx";
import { ArrowLeft, Check, ClipboardCheck, Clock, Lightbulb, Printer, ScrollText } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useGuideProgress } from "@/lib/data/guias/progress";
import type { Guide, GuideBlock } from "@/lib/data/guias/types";
import { GuideIcon } from "./GuideIcon";
import { GuideIllustration } from "./Illustrations";
import { GuideQuiz } from "./GuideQuiz";

function Block({ b }: { b: GuideBlock }) {
  switch (b.t) {
    case "p":
      return <p className="text-[1.02rem] leading-[1.7] text-parchment/90">{b.text}</p>;
    case "list":
      return (
        <ul className="space-y-2">
          {b.items.map((it, i) => (
            <li key={i} className="flex gap-2.5 leading-relaxed text-parchment/90">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              <span>{it}</span>
            </li>
          ))}
        </ul>
      );
    case "table":
      return (
        <div className="overflow-x-auto rounded-xl border border-line">
          <table className="w-full min-w-0 border-collapse text-sm">
            <thead>
              <tr className="bg-accent-soft text-left text-accent-deep">
                {b.head.map((h) => (
                  <th key={h} className="px-3 py-2 font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((r, i) => (
                <tr key={i} className="border-t border-line odd:bg-surface even:bg-ink/40">
                  {r.map((c, j) => (
                    <td key={j} className={clsx("px-3 py-2 align-top", j === 0 && "whitespace-nowrap font-serif text-base font-semibold")}>
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "formula":
      return (
        <div className="rounded-xl border border-accent/30 bg-accent-soft/60 px-4 py-3 text-center">
          <p className="font-serif text-xl text-accent-deep">{b.text}</p>
          {b.read && <p className="mt-1 text-sm text-parchment-dim">{b.read}</p>}
        </div>
      );
    case "example":
      return (
        <div className="rounded-xl border border-terra/40 bg-terra-soft/50 p-4">
          <p className="mb-2 text-sm font-semibold text-terra-deep">Ejemplo · {b.title}</p>
          <ol className="space-y-1.5">
            {b.steps.map((s, i) => (
              <li key={i} className="flex gap-2.5 text-sm leading-relaxed">
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-surface text-[0.7rem] font-semibold text-terra-deep">{i + 1}</span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
          {b.result && <p className="mt-2 text-sm font-medium text-accent-deep">→ {b.result}</p>}
        </div>
      );
    case "tip":
      return (
        <p className="flex gap-2.5 rounded-xl bg-sky-soft px-4 py-3 text-sm leading-relaxed text-parchment/90">
          <Lightbulb size={18} className="mt-0.5 shrink-0 text-sky-deep" />
          {b.text}
        </p>
      );
    case "svg":
      return (
        <figure className="rounded-xl border border-line bg-surface p-3">
          <GuideIllustration id={b.id} />
          {b.caption && <figcaption className="mt-1 text-center text-xs text-parchment-dim">{b.caption}</figcaption>}
        </figure>
      );
  }
}

/** Vista de lectura de una guía: índice fijo, secciones, chuleta y mini test. */
export function GuideView({ guide }: { guide: Guide }) {
  const progress = useGuideProgress()[guide.id];
  const [active, setActive] = useState(guide.sections[0]?.id);

  useEffect(() => {
    const els = [...guide.sections.map((s) => s.id), "chuleta", "test"].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (vis) setActive(vis.target.id);
      },
      { rootMargin: "-80px 0px -60% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [guide]);

  const navRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const box = navRef.current;
    const chip = box?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    if (box && chip) box.scrollTo({ left: chip.offsetLeft - box.clientWidth / 2 + chip.clientWidth / 2, behavior: "smooth" });
  }, [active]);

  const index = [...guide.sections.map((s) => ({ id: s.id, title: s.title })), { id: "chuleta", title: "Chuleta" }, { id: "test", title: "Test" }];

  return (
    <article className="guide-print mx-auto max-w-2xl">
      <Link href="/biblioteca" className="no-print mb-5 inline-flex items-center gap-2 text-sm text-parchment-dim hover:text-parchment">
        <ArrowLeft size={16} /> Biblioteca
      </Link>

      <header className="mb-5 flex items-start gap-4">
        <GuideIcon icon={guide.icon} color={guide.color} size={56} />
        <div className="min-w-0 flex-1">
          <p className="text-sm text-accent-deep">Antes de empezar</p>
          <h1 className="font-serif text-3xl leading-tight sm:text-4xl">{guide.title}</h1>
          <p className="mt-1 text-parchment-dim">{guide.subtitle}</p>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1 rounded-full bg-parchment/10 px-2.5 py-1">
              <Clock size={12} /> {guide.minutes} min de lectura
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-parchment/10 px-2.5 py-1">
              <ClipboardCheck size={12} /> {guide.quiz.length} preguntas
            </span>
            {progress && (
              <span className={clsx("inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-semibold", progress.completed ? "bg-accent-soft text-accent-deep" : "bg-terra-soft text-terra-deep")}>
                {progress.completed && <Check size={12} />} Mejor puntaje {Math.round(progress.best * 100)}%
              </span>
            )}
          </div>
        </div>
      </header>

      <div className="no-print mb-6 flex flex-wrap gap-2">
        <a href="#test" className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-on-accent">
          <ClipboardCheck size={16} /> Hacer el test
        </a>
        <a href="#chuleta" className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-4 py-2.5 text-sm">
          <ScrollText size={16} /> Ver chuleta
        </a>
        <button onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-4 py-2.5 text-sm">
          <Printer size={16} /> Guardar como PDF
        </button>
      </div>

      {/* índice fijo */}
      <nav className="no-print sticky top-0 z-20 -mx-5 mb-6 border-b border-line bg-ink/90 px-5 py-2 backdrop-blur-md md:top-[57px] md:mx-0 md:rounded-xl md:border" aria-label="Índice">
        <div ref={navRef} className="no-scrollbar relative flex gap-1.5 overflow-x-auto">
          {index.map((s) => (
            <a
              key={s.id}
              data-id={s.id}
              href={`#${s.id}`}
              className={clsx("shrink-0 rounded-full px-3 py-1 text-sm transition", active === s.id ? "bg-accent-soft font-medium text-accent-deep" : "text-parchment-dim hover:text-parchment")}
            >
              {s.title}
            </a>
          ))}
        </div>
      </nav>

      <div className="space-y-10">
        {guide.sections.map((s, i) => (
          <section key={s.id} id={s.id} className="scroll-mt-28">
            <h2 className="mb-4 flex items-baseline gap-3 font-serif text-2xl">
              <span className="font-sans text-sm text-parchment-faint">{String(i + 1).padStart(2, "0")}</span>
              {s.title}
            </h2>
            <div className="space-y-4">
              {s.blocks.map((b, k) => (
                <Block key={k} b={b} />
              ))}
            </div>
          </section>
        ))}

        <section id="chuleta" className="scroll-mt-28">
          <h2 className="mb-1 font-serif text-2xl">Chuleta</h2>
          <p className="mb-4 text-sm text-parchment-dim">Todo lo esencial en una pantalla. Repásala antes del test o de un examen.</p>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {guide.cheat.map(([k, v]) => (
              <div key={k} className="flex items-baseline justify-between gap-3 rounded-xl border border-line bg-surface px-3 py-2">
                <span className="font-serif text-base font-semibold" style={{ color: `color-mix(in srgb, ${guide.color} 70%, rgb(var(--text)))` }}>
                  {k}
                </span>
                <span className="text-right text-sm text-parchment/85">{v}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="test" className="no-print scroll-mt-28 pb-6">
          <h2 className="mb-1 font-serif text-2xl">Mini test de repaso</h2>
          <p className="mb-4 text-sm text-parchment-dim">Responde sin mirar arriba. Con 80 % o más la guía queda completada.</p>
          <GuideQuiz guide={guide} />
        </section>
      </div>

      <style>{`@media print {
        .no-print, nav, header.sticky, [aria-label="Índice"] { display: none !important; }
        body { background: #fff !important; color: #111 !important; }
        .guide-print { max-width: 100% !important; }
        .card, figure { box-shadow: none !important; }
      }`}</style>
    </article>
  );
}
