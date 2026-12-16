"use client";

import clsx from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Check, Eye, GraduationCap, Maximize2, Minimize2, RotateCcw, Shuffle, Trophy, Volume2, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { Confetti, playChime } from "@/components/Celebrate";
import { Button, ProgressBar } from "@/components/ui";
import { getScene, type SceneId } from "@/lib/data/ingles/escenas";
import { saveSceneScore, useSceneScores } from "./progress";
import { SceneFrame } from "./art";
import { SCENE_ART } from "./scenes";
import type { SceneItem } from "./scenes/types";
import { speakEn } from "./speak";

const ROUND = 10;

function norm(s: string) {
  return s
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z ]+/g, " ")
    .replace(/\b(the|a|an)\b/g, " ")
    .replace(/\s+/g, "");
}

function shuffle<T>(arr: T[]) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Lámina interactiva: dibujo con números + lista de palabras + modo práctica. */
export function SceneView({ id }: { id: SceneId }) {
  const meta = getScene(id)!;
  const { Art, items } = SCENE_ART[id];
  const [mode, setMode] = useState<"explorar" | "practicar">("explorar");
  const [active, setActive] = useState<number | null>(null);
  const [zoom, setZoom] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const best = useSceneScores()[id];

  const select = (i: number, from: "scene" | "list") => {
    setActive((cur) => (cur === i && from === "scene" ? null : i));
    if (from === "list") {
      const r = sceneRef.current?.getBoundingClientRect();
      if (r && (r.bottom < 80 || r.top > window.innerHeight - 120)) sceneRef.current?.scrollIntoView({ block: "center", behavior: "smooth" });
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <header className="space-y-3">
        <Link href="/biblioteca/ingles" className="inline-flex items-center gap-1.5 text-sm text-parchment-dim hover:text-parchment">
          <ArrowLeft size={16} /> Inglés
        </Link>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-sm font-semibold" style={{ color: meta.color }}>
              Diccionario visual · {items.length} palabras
            </p>
            <h1 className="font-serif text-4xl leading-tight">{meta.title}</h1>
            <p className="font-serif text-lg italic text-parchment-dim">{meta.en}</p>
          </div>
          <div className="flex rounded-full border border-line bg-surface p-1" role="tablist" aria-label="Modo">
            {(["explorar", "practicar"] as const).map((m) => (
              <button
                key={m}
                role="tab"
                aria-selected={mode === m}
                onClick={() => (setMode(m), setActive(null))}
                className={clsx("inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition", mode === m ? "bg-accent text-on-accent" : "text-parchment-dim hover:text-parchment")}
              >
                {m === "explorar" ? <Eye size={16} /> : <GraduationCap size={16} />}
                {m === "explorar" ? "Explorar" : "Practicar"}
              </button>
            ))}
          </div>
        </div>
        {mode === "explorar" && <p className="text-sm text-parchment-dim">Toca un número en el dibujo o una palabra de la lista. Con el parlante escuchas cómo se pronuncia.</p>}
      </header>

      <div ref={sceneRef} className="card relative overflow-hidden p-2 sm:p-3">
        <div className={clsx("relative", zoom && "overflow-x-auto")}>
          <svg
            viewBox="0 0 400 300"
            className={clsx("block h-auto w-full select-none rounded-xl", zoom && "min-w-[680px]")}
            role="img"
            aria-label={`Ilustración: ${meta.title}, con ${items.length} objetos numerados`}
          >
            <SceneFrame>
              <Art />
            </SceneFrame>
            <Markers items={items} active={active} onPick={(i) => mode === "explorar" && select(i, "scene")} color={meta.color} />
          </svg>
        </div>
        <button
          onClick={() => setZoom((z) => !z)}
          className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-surface/90 px-2.5 py-1.5 text-xs font-semibold shadow-soft sm:hidden"
        >
          {zoom ? <Minimize2 size={14} /> : <Maximize2 size={14} />} {zoom ? "Ajustar" : "Ampliar"}
        </button>
        {mode === "explorar" && (
          <div className="mt-2 flex min-h-[3.75rem] items-center justify-center px-1" aria-live="polite">
            <AnimatePresence mode="wait">
              {active !== null ? (
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.18 }}
                  className="flex w-full max-w-md items-center gap-3 rounded-2xl px-3 py-2"
                  style={{ background: `color-mix(in srgb, ${meta.color} 12%, transparent)` }}
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm font-bold text-white" style={{ background: meta.color }}>
                    {active + 1}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-serif text-xl font-semibold leading-tight">{items[active].en}</span>
                    <span className="block truncate text-sm text-parchment-dim">{items[active].es}</span>
                  </span>
                  <button onClick={() => speakEn(items[active].en)} className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-surface text-accent-deep shadow-soft" aria-label={`Escuchar ${items[active].en}`}>
                    <Volume2 size={18} />
                  </button>
                </motion.div>
              ) : (
                <motion.p key="hint" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-sm text-parchment-faint">
                  Toca un número del dibujo para ver la palabra
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>

      {mode === "practicar" && <Practice id={id} items={items} color={meta.color} onFocus={setActive} best={best} />}

      <section>
        <h2 className="mb-3 font-serif text-2xl">{mode === "explorar" ? "Las palabras" : "Las palabras en español"}</h2>
        <div ref={listRef} className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it, i) => (
            <div
              key={it.en}
              data-n={i + 1}
              className={clsx(
                "flex items-center gap-3 rounded-xl border p-2.5 transition",
                active === i ? "border-transparent bg-accent-soft shadow-soft" : "border-line bg-surface hover:border-accent/40",
              )}
            >
              <button onClick={() => mode === "explorar" && select(i, "list")} className="flex min-w-0 flex-1 items-center gap-3 text-left">
                <span
                  className={clsx("grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm font-bold", active === i ? "text-white" : "border-2 bg-surface")}
                  style={active === i ? { background: meta.color } : { borderColor: meta.color, color: meta.color }}
                >
                  {i + 1}
                </span>
                <span className="min-w-0">
                  {mode === "explorar" ? (
                    <>
                      <span className="block truncate font-semibold">{it.en}</span>
                      <span className="block truncate text-sm text-parchment-dim">{it.es}</span>
                    </>
                  ) : (
                    <>
                      <span className="block truncate font-semibold">{it.es}</span>
                      <span className="block text-sm tracking-widest text-parchment-faint">• • •</span>
                    </>
                  )}
                </span>
              </button>
              {mode === "explorar" && (
                <button onClick={() => speakEn(it.en)} className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-parchment-dim hover:bg-accent-soft hover:text-accent-deep" aria-label={`Escuchar ${it.en}`}>
                  <Volume2 size={17} />
                </button>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function Markers({ items, active, onPick, color }: { items: SceneItem[]; active: number | null; onPick: (i: number) => void; color: string }) {
  return (
    <g>
      {items.map((it) =>
        it.ax !== undefined && it.ay !== undefined ? (
          <g key={`l-${it.en}`} pointerEvents="none">
            <path d={`M${it.ax} ${it.ay} L${it.x} ${it.y}`} stroke="#FFFFFF" strokeWidth={3} strokeLinecap="round" opacity={0.9} />
            <path d={`M${it.ax} ${it.ay} L${it.x} ${it.y}`} stroke={color} strokeWidth={1.3} strokeLinecap="round" />
            <circle cx={it.ax} cy={it.ay} r={2.2} fill={color} stroke="#FFFFFF" strokeWidth={1} />
          </g>
        ) : null,
      )}
      {active !== null && (
        <g pointerEvents="none">
          <circle cx={items[active].ax ?? items[active].x} cy={items[active].ay ?? items[active].y} r={items[active].r ?? 20} fill={color} opacity={0.16} />
          <circle cx={items[active].ax ?? items[active].x} cy={items[active].ay ?? items[active].y} r={items[active].r ?? 20} fill="none" stroke={color} strokeWidth={2} strokeDasharray="4 3">
            <animate attributeName="r" values={`${(items[active].r ?? 20) - 2};${(items[active].r ?? 20) + 2};${(items[active].r ?? 20) - 2}`} dur="1.6s" repeatCount="indefinite" />
          </circle>
        </g>
      )}
      {items.map((it, i) => {
        const on = active === i;
        return (
          <g key={it.en} onClick={() => onPick(i)} style={{ cursor: "pointer" }} role="button" aria-label={`${i + 1}: ${it.en}`} data-marker={i + 1}>
            <circle cx={it.x} cy={it.y} r={13} fill="transparent" />
            <circle cx={it.x} cy={it.y + 0.8} r={on ? 9.5 : 8} fill="#000" opacity={0.18} />
            <circle cx={it.x} cy={it.y} r={on ? 9.5 : 8} fill={on ? color : "#FFFFFF"} stroke={color} strokeWidth={1.6} />
            <text x={it.x} y={it.y + 3.2} textAnchor="middle" fontSize={on ? 9.5 : 8.5} fontWeight={800} fill={on ? "#FFFFFF" : color} fontFamily="Inter, sans-serif">
              {i + 1}
            </text>
          </g>
        );
      })}
    </g>
  );
}

type Q = { n: number; options: string[] };

function Practice({ id, items, color, onFocus, best }: { id: string; items: SceneItem[]; color: string; onFocus: (i: number | null) => void; best?: number }) {
  const makeRound = () =>
    shuffle(items.map((_, i) => i))
      .slice(0, Math.min(ROUND, items.length))
      .map((n) => ({ n, options: shuffle([items[n].en, ...shuffle(items.filter((_, j) => j !== n).map((x) => x.en)).slice(0, 3)]) }));
  const [kind, setKind] = useState<"elegir" | "escribir">("elegir");
  const [qs, setQs] = useState<Q[]>([]);
  const [idx, setIdx] = useState(0);
  const [given, setGiven] = useState<string | null>(null);
  const [typed, setTyped] = useState("");
  const [right, setRight] = useState(0);
  const [burst, setBurst] = useState(0);

  useEffect(() => setQs(makeRound()), []); // eslint-disable-line react-hooks/exhaustive-deps
  const q = qs[idx];
  const done = qs.length > 0 && idx >= qs.length;
  useEffect(() => onFocus(q ? q.n : null), [q, onFocus]);

  const correct = q && given !== null && norm(given) === norm(items[q.n].en);
  const answer = (g: string) => {
    if (!q || given !== null) return;
    setGiven(g);
    const ok = norm(g) === norm(items[q.n].en);
    if (ok) setRight((r) => r + 1);
    speakEn(items[q.n].en);
  };
  const next = () => {
    const last = idx + 1 >= qs.length;
    setIdx((i) => i + 1);
    setGiven(null);
    setTyped("");
    if (last) {
      const score = right / qs.length;
      saveSceneScore(id, score);
      if (score >= 0.8) {
        setBurst((b) => b + 1);
        playChime();
      }
    }
  };
  const restart = () => {
    setQs(makeRound());
    setIdx(0);
    setGiven(null);
    setTyped("");
    setRight(0);
  };

  const pct = useMemo(() => (qs.length ? right / qs.length : 0), [right, qs.length]);

  if (!qs.length) return null;
  return (
    <section className="card relative overflow-hidden p-4 sm:p-5">
      <Confetti fire={burst} />
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-serif text-2xl">Practica</h2>
        <div className="flex rounded-full border border-line p-0.5 text-sm">
          {(["elegir", "escribir"] as const).map((k) => (
            <button key={k} onClick={() => setKind(k)} className={clsx("rounded-full px-3 py-1 font-medium", kind === k ? "bg-accent-soft text-accent-deep" : "text-parchment-dim")}>
              {k === "elegir" ? "Elegir" : "Escribir"}
            </button>
          ))}
        </div>
      </div>
      {!done && q ? (
        <div>
          <div className="mb-3 flex items-center gap-3 text-sm text-parchment-dim">
            <span>
              Pregunta {idx + 1} de {qs.length}
            </span>
            <ProgressBar value={idx / qs.length} className="flex-1" color={color} />
            <span className="font-semibold text-accent-deep">{right} ✓</span>
          </div>
          <p className="text-lg">
            ¿Cómo se dice en inglés el número{" "}
            <span className="inline-grid h-8 w-8 place-items-center rounded-full align-middle text-base font-bold text-white" style={{ background: color }}>
              {q.n + 1}
            </span>
            ?
          </p>
          <p className="mb-4 text-sm text-parchment-dim">Pista: en español es «{items[q.n].es}».</p>
          {kind === "elegir" ? (
            <div className="grid gap-2 sm:grid-cols-2">
              {q.options.map((o) => {
                const isAns = norm(o) === norm(items[q.n].en);
                const picked = given === o;
                return (
                  <button
                    key={o}
                    onClick={() => answer(o)}
                    disabled={given !== null}
                    className={clsx(
                      "flex items-center justify-between rounded-xl border px-4 py-3 text-left font-medium transition",
                      given === null && "border-line bg-surface hover:border-accent",
                      given !== null && isAns && "border-transparent bg-accent-soft text-accent-deep",
                      given !== null && picked && !isAns && "border-transparent bg-terra-soft text-terra-deep",
                      given !== null && !picked && !isAns && "border-line opacity-60",
                    )}
                  >
                    {o}
                    {given !== null && isAns && <Check size={18} />}
                    {given !== null && picked && !isAns && <X size={18} />}
                  </button>
                );
              })}
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (typed.trim()) answer(typed);
              }}
              className="flex gap-2"
            >
              <input className="input" value={typed} onChange={(e) => setTyped(e.target.value)} placeholder="Escribe la palabra en inglés" disabled={given !== null} autoCapitalize="off" autoCorrect="off" spellCheck={false} />
              <Button type="submit" disabled={given !== null || !typed.trim()}>
                Revisar
              </Button>
            </form>
          )}
          <AnimatePresence>
            {given !== null && (
              <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className={clsx("mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl p-3", correct ? "bg-accent-soft" : "bg-terra-soft")}>
                <p className={correct ? "text-accent-deep" : "text-terra-deep"}>
                  {correct ? "¡Muy bien! " : "Casi. "}
                  La palabra es <strong>{items[q.n].en}</strong>.
                </p>
                <div className="flex gap-2">
                  <button onClick={() => speakEn(items[q.n].en)} className="grid h-10 w-10 place-items-center rounded-full bg-surface" aria-label="Escuchar">
                    <Volume2 size={18} />
                  </button>
                  <Button onClick={next}>{idx + 1 >= qs.length ? "Ver resultado" : "Siguiente"}</Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-3 py-4 text-center">
          <Trophy size={36} style={{ color }} />
          <p className="font-serif text-3xl">
            {right} de {qs.length}
          </p>
          <p className="text-parchment-dim">{pct >= 0.8 ? "¡Excelente! Ya conoces esta lámina." : "Repasa las palabras y vuelve a intentarlo."}</p>
          {best !== undefined && <p className="text-sm text-parchment-faint">Tu mejor resultado: {Math.round(best * 100)} %</p>}
          <div className="flex gap-2">
            <Button onClick={restart}>
              <Shuffle size={16} /> Otra ronda
            </Button>
            <Button variant="secondary" onClick={() => (restart(), setKind(kind === "elegir" ? "escribir" : "elegir"))}>
              <RotateCcw size={16} /> {kind === "elegir" ? "Probar escribiendo" : "Probar eligiendo"}
            </Button>
          </div>
        </div>
      )}
    </section>
  );
}
