"use client";

import clsx from "clsx";
import { AlertTriangle, Check, Clock, Flag, HeartPulse, Layers, Lightbulb, Mic, Pause, Play, Presentation, RotateCcw, Scissors, Sparkles, Square } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Button, SectionTitle } from "@/components/ui";

/* Apartado de exposiciones: estructura, tiempo, ensayo y nervios. */

const WPM = 130;
const STORE_KEY = "lumen-expo";
const CLOSERS = ["en conclusión", "para concluir", "para cerrar", "finalmente", "en resumen", "por lo tanto", "en síntesis", "concluyendo", "para terminar", "en definitiva"];
const STOP = new Set(
  "porque cuando entonces también además mientras siempre algunos algunas nuestro nuestra nuestros ustedes estamos tenemos podemos pueden puede hacer tiene tienen sobre entre desde hasta donde aunque durante través después antes otros otras mucho muchos muchas importante ejemplo cosas manera forma parte partes primero segundo tercero vamos quiero hablar presentación gracias".split(" ")
);

type PartName = "Inicio" | "Desarrollo" | "Cierre";
interface Part {
  name: PartName;
  sentences: string[];
  words: number;
  main: string;
  keys: string[];
}

const countWords = (t: string) => (t.match(/[\p{L}\p{N}]+/gu) ?? []).length;
const splitSentences = (t: string) =>
  (t.replace(/\s+/g, " ").match(/[^.!?¿¡]*[^.!?]+[.!?]*/g) ?? []).map((s) => s.trim()).filter((s) => countWords(s) > 0);
const norm = (w: string) => w.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

function keywordsOf(text: string, n: number): string[] {
  const freq = new Map<string, number>();
  for (const w of text.match(/\p{L}{6,}/gu) ?? []) {
    const k = norm(w);
    if (STOP.has(k)) continue;
    freq.set(k, (freq.get(k) ?? 0) + 1);
  }
  return [...freq.entries()].sort((a, b) => b[1] - a[1] || b[0].length - a[0].length).slice(0, n).map(([k]) => k);
}

function score(sentence: string, keys: string[]) {
  const ws = new Set((sentence.match(/\p{L}{6,}/gu) ?? []).map(norm));
  return keys.reduce((s, k, i) => s + (ws.has(k) ? keys.length - i : 0), 0);
}

function analyze(text: string): Part[] {
  const paras = text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  let groups: string[][];
  if (paras.length >= 3) {
    groups = [splitSentences(paras[0]), paras.slice(1, -1).flatMap(splitSentences), splitSentences(paras[paras.length - 1])];
  } else {
    const all = splitSentences(text);
    if (all.length < 3) return [];
    const a = Math.max(1, Math.round(all.length * 0.2));
    const c = Math.max(1, Math.round(all.length * 0.2));
    groups = [all.slice(0, a), all.slice(a, all.length - c), all.slice(all.length - c)];
  }
  const names: PartName[] = ["Inicio", "Desarrollo", "Cierre"];
  const global = keywordsOf(text, 14);
  return groups.map((ss, i) => {
    const joined = ss.join(" ");
    const keys = keywordsOf(joined, 4);
    const ranked = [...ss].sort((x, y) => score(y, [...keys, ...global]) - score(x, [...keys, ...global]));
    return { name: names[i], sentences: ss, words: countWords(joined), main: ranked[0] ?? "", keys };
  });
}

function fmt(sec: number) {
  const s = Math.max(0, Math.round(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

const TABS = [
  { id: "estructura", label: "Estructura", icon: Layers },
  { id: "tiempo", label: "Tiempo", icon: Clock },
  { id: "ensayo", label: "Ensayo", icon: Mic },
  { id: "nervios", label: "Nervios", icon: HeartPulse },
] as const;
type Tab = (typeof TABS)[number]["id"];

export default function Exposicion() {
  const [text, setText] = useState("");
  const [minutes, setMinutes] = useState(5);
  const [tab, setTab] = useState<Tab>("estructura");

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE_KEY) ?? "{}");
      if (typeof saved.text === "string") setText(saved.text);
      if (typeof saved.minutes === "number") setMinutes(saved.minutes);
    } catch {}
  }, []);
  useEffect(() => {
    const t = setTimeout(() => localStorage.setItem(STORE_KEY, JSON.stringify({ text, minutes })), 400);
    return () => clearTimeout(t);
  }, [text, minutes]);

  const parts = useMemo(() => analyze(text), [text]);
  const words = countWords(text);

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <div className="flex items-center gap-4">
        <span className="grid h-16 w-16 shrink-0 place-items-center rounded-3xl bg-accent-soft text-accent-deep">
          <Presentation size={30} />
        </span>
        <div>
          <p className="eyebrow mb-1">Prepárate para hablar</p>
          <h1 className="font-serif text-3xl leading-tight">
            Tu <em>exposición</em>
          </h1>
          <p className="text-sm text-parchment-dim">Pega o escribe lo que vas a decir. Deja una línea en blanco entre partes.</p>
        </div>
      </div>

      <div className="card space-y-3 p-4">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={8}
          placeholder={"Buenos días. Hoy les voy a contar…\n\nPrimero… Luego…\n\nEn conclusión…"}
          className="w-full resize-y rounded-xl border border-parchment/10 bg-surface-2/60 p-3 text-sm leading-relaxed outline-none focus:border-accent"
        />
        <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
          <span className="text-parchment-dim">
            {words} palabras · {fmt((words / WPM) * 60)} en voz alta
          </span>
          <label className="flex items-center gap-2 text-parchment-dim">
            Tiempo que te dan
            <input
              type="number"
              min={1}
              max={60}
              value={minutes}
              onChange={(e) => setMinutes(Math.max(1, Math.min(60, Number(e.target.value) || 1)))}
              className="w-16 rounded-lg border border-parchment/10 bg-surface-2/60 px-2 py-1 text-center text-parchment outline-none focus:border-accent"
            />
            min
          </label>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={clsx(
              "flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-sm transition",
              tab === t.id ? "bg-accent text-white shadow" : "bg-surface/70 text-parchment-dim hover:text-parchment"
            )}
          >
            <t.icon size={15} /> {t.label}
          </button>
        ))}
      </div>

      {tab !== "nervios" && parts.length === 0 ? (
        <Empty />
      ) : tab === "estructura" ? (
        <Structure parts={parts} />
      ) : tab === "tiempo" ? (
        <Timing parts={parts} words={words} minutes={minutes} />
      ) : tab === "ensayo" ? (
        <Rehearsal parts={parts} />
      ) : (
        <Nerves />
      )}
    </div>
  );
}

function Empty() {
  return (
    <div className="card flex items-center gap-4 p-5">
      <Lightbulb size={26} className="shrink-0 text-accent-deep" />
      <p className="text-sm text-parchment-dim">Escribe al menos tres oraciones arriba y te ayudo a ordenarla, medirla y ensayarla.</p>
    </div>
  );
}

type Tone = "warn" | "ok" | "tip";
const TONE = {
  warn: { icon: AlertTriangle, color: "rgb(var(--terra))" },
  ok: { icon: Sparkles, color: "rgb(var(--accent))" },
  tip: { icon: Lightbulb, color: "rgb(var(--accent-deep))" },
};

function Note({ tone, children }: { tone: Tone; children: React.ReactNode }) {
  const T = TONE[tone];
  return (
    <div className="card flex items-start gap-3 p-4" style={{ borderLeft: `4px solid ${T.color}` }}>
      <T.icon size={20} className="mt-0.5 shrink-0" style={{ color: T.color }} />
      <div className="text-sm leading-relaxed">{children}</div>
    </div>
  );
}

const PART_COLOR: Record<PartName, string> = {
  Inicio: "rgb(var(--accent))",
  Desarrollo: "rgb(var(--terra))",
  Cierre: "rgb(var(--accent-deep))",
};

/* ── 1. Estructura ─────────────────────────────── */
function Structure({ parts }: { parts: Part[] }) {
  const total = parts.reduce((s, p) => s + p.words, 0) || 1;
  const closing = parts[2];
  const hasConclusion = CLOSERS.some((c) => norm(closing.sentences.join(" ")).includes(norm(c)));
  const warnings: string[] = [];
  if (!hasConclusion) warnings.push("No encuentro una conclusión clara. Empieza el cierre con «En conclusión…» o «Para terminar…» y repite tu idea principal.");
  if (parts[0].words / total > 0.3) warnings.push(`El inicio es muy largo (${Math.round((parts[0].words / total) * 100)} %). Lo ideal es cerca del 15 %: saluda, di el tema y por qué importa.`);
  if (closing.words / total > 0.3) warnings.push(`El cierre es muy largo (${Math.round((closing.words / total) * 100)} %). Resume en dos o tres oraciones.`);
  if (parts[1].words / total > 0.85) warnings.push("El desarrollo se come casi todo. Dale un poco más de espacio al inicio y al cierre.");
  if (parts[1].words / total < 0.45) warnings.push("El desarrollo es corto comparado con el resto. Ahí va lo más importante de tu tema.");

  return (
    <div className="space-y-4">
      <SectionTitle eyebrow="Inicio · desarrollo · cierre" title="Cómo está armada" />
      <div className="flex h-3 overflow-hidden rounded-full">
        {parts.map((p) => (
          <div key={p.name} style={{ width: `${(p.words / total) * 100}%`, background: PART_COLOR[p.name] }} title={p.name} />
        ))}
      </div>
      {parts.map((p) => (
        <div key={p.name} className="card p-4" style={{ borderLeft: `4px solid ${PART_COLOR[p.name]}` }}>
          <div className="mb-2 flex items-baseline justify-between">
            <h3 className="font-serif text-xl">{p.name}</h3>
            <span className="text-xs text-parchment-faint">
              {p.words} palabras · {Math.round((p.words / total) * 100)} %
            </span>
          </div>
          <p className="text-sm leading-relaxed text-parchment-dim">
            {p.sentences.map((s, i) =>
              s === p.main ? (
                <mark key={i} className="rounded px-0.5 text-parchment" style={{ background: "rgb(var(--terra) / 0.22)" }}>
                  {s}{" "}
                </mark>
              ) : (
                <span key={i}>{s} </span>
              )
            )}
          </p>
          <p className="mt-2 text-xs">
            <span className="font-semibold" style={{ color: PART_COLOR[p.name] }}>
              Idea principal:
            </span>{" "}
            {p.main}
          </p>
        </div>
      ))}
      {warnings.length ? (
        <Note tone="warn">
          <ul className="space-y-1.5">
            {warnings.map((w) => (
              <li key={w} className="flex gap-2">
                <AlertTriangle size={15} className="mt-0.5 shrink-0 text-terra" /> {w}
              </li>
            ))}
          </ul>
        </Note>
      ) : (
        <Note tone="ok">¡Bien armada! Tiene inicio, desarrollo y una conclusión clara.</Note>
      )}
    </div>
  );
}

/* ── 2. Tiempo ─────────────────────────────── */
function Timing({ parts, words, minutes }: { parts: Part[]; words: number; minutes: number }) {
  const secs = (words / WPM) * 60;
  const limit = minutes * 60;
  const over = words - minutes * WPM;
  const allKeys = keywordsOf(parts.map((p) => p.sentences.join(" ")).join(" "), 14);

  // Qué cortar: oraciones del desarrollo (y luego del inicio) que menos aportan, sin tocar las ideas principales.
  const cuts = useMemo(() => {
    if (over <= 0) return [];
    const pool = [...parts[1].sentences.map((s) => ({ s, part: "Desarrollo" })), ...parts[0].sentences.map((s) => ({ s, part: "Inicio" }))]
      .filter(({ s }) => !parts.some((p) => p.main === s))
      .map((x) => ({ ...x, w: countWords(x.s), sc: score(x.s, allKeys) / Math.max(1, countWords(x.s)) }))
      .sort((a, b) => a.sc - b.sc);
    const out: typeof pool = [];
    let left = over;
    for (const x of pool) {
      if (left <= 0) break;
      out.push(x);
      left -= x.w;
    }
    return out;
  }, [over, parts, allKeys]);
  const cutWords = cuts.reduce((s, c) => s + c.w, 0);

  return (
    <div className="space-y-4">
      <SectionTitle eyebrow={`A ${WPM} palabras por minuto`} title="Cuánto te vas a demorar" />
      <div className="card p-5">
        <div className="flex items-end justify-between">
          <p className="font-serif text-4xl">{fmt(secs)}</p>
          <p className="text-sm text-parchment-dim">de {fmt(limit)} disponibles</p>
        </div>
        <div className="mt-3 h-3 overflow-hidden rounded-full bg-surface-2">
          <div
            className="h-full rounded-full transition-all"
            style={{ width: `${Math.min(100, (secs / limit) * 100)}%`, background: secs > limit ? "rgb(var(--terra))" : "rgb(var(--accent))" }}
          />
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs text-parchment-dim">
          {parts.map((p) => (
            <div key={p.name} className="rounded-xl bg-surface-2/60 p-2">
              <p style={{ color: PART_COLOR[p.name] }} className="font-semibold">
                {p.name}
              </p>
              {fmt((p.words / WPM) * 60)}
            </div>
          ))}
        </div>
      </div>

      {over > 0 ? (
        <>
          <Note tone="warn">
            Te pasas por <b>{fmt((over / WPM) * 60)}</b> (unas {over} palabras). Te sugiero quitar estas oraciones: son las que menos repiten las ideas clave de tu
            tema.
          </Note>
          <div className="card divide-y divide-parchment/10 p-0">
            {cuts.map((c) => (
              <div key={c.s} className="flex gap-3 p-3 text-sm">
                <Scissors size={16} className="mt-0.5 shrink-0 text-terra" />
                <div>
                  <p className="text-parchment-dim line-through decoration-terra/60">{c.s}</p>
                  <p className="mt-0.5 text-xs text-parchment-faint">
                    {c.part} · −{fmt((c.w / WPM) * 60)}
                  </p>
                </div>
              </div>
            ))}
          </div>
          {cutWords < over && (
            <p className="text-xs text-parchment-faint">Aun cortando todo eso te faltan {fmt(((over - cutWords) / WPM) * 60)}: resume también las ideas principales.</p>
          )}
        </>
      ) : secs < limit * 0.6 ? (
        <Note tone="tip">
          Te sobra tiempo: quedan unos {fmt(limit - secs)}. Puedes agregar un ejemplo en el desarrollo o una pregunta al público.
        </Note>
      ) : (
        <Note tone="ok">¡Entra justo en tu tiempo! Te quedan {fmt(limit - secs)} de margen para respirar entre partes.</Note>
      )}
    </div>
  );
}

/* ── 3. Ensayo ─────────────────────────────── */
type SR = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start: () => void;
  stop: () => void;
  onresult: ((e: { resultIndex: number; results: ArrayLike<{ isFinal: boolean; 0: { transcript: string } }> }) => void) | null;
  onend: (() => void) | null;
};

function Rehearsal({ parts }: { parts: Part[] }) {
  const [state, setState] = useState<"idle" | "running" | "done">("idle");
  const [section, setSection] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [laps, setLaps] = useState<number[]>([]);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [heard, setHeard] = useState("");
  const [micError, setMicError] = useState("");
  const startRef = useRef(0);
  const lapStart = useRef(0);
  const recRef = useRef<MediaRecorder | null>(null);
  const srRef = useRef<SR | null>(null);
  const heardRef = useRef("");
  const runningRef = useRef(false);

  const expected = parts.map((p) => (p.words / WPM) * 60);
  const srSupported = typeof window !== "undefined" && !!((window as unknown as Record<string, unknown>).SpeechRecognition || (window as unknown as Record<string, unknown>).webkitSpeechRecognition);

  useEffect(() => {
    if (state !== "running") return;
    const id = setInterval(() => setElapsed((Date.now() - startRef.current) / 1000), 250);
    return () => clearInterval(id);
  }, [state]);

  useEffect(() => () => {
    runningRef.current = false;
    recRef.current?.state === "recording" && recRef.current.stop();
    srRef.current?.stop();
  }, []);

  async function start() {
    setMicError("");
    setLaps([]);
    setSection(0);
    setHeard("");
    heardRef.current = "";
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    setAudioUrl(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const rec = new MediaRecorder(stream);
      const chunks: Blob[] = [];
      rec.ondataavailable = (e) => chunks.push(e.data);
      rec.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        setAudioUrl(URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || "audio/webm" })));
      };
      rec.start();
      recRef.current = rec;
    } catch {
      setMicError("No pude usar el micrófono. Igual puedes ensayar con el cronómetro.");
    }
    const W = window as unknown as Record<string, new () => SR>;
    const Ctor = W.SpeechRecognition || W.webkitSpeechRecognition;
    if (Ctor) {
      const sr = new Ctor();
      sr.lang = "es-ES";
      sr.continuous = true;
      sr.interimResults = false;
      sr.onresult = (e) => {
        for (let i = e.resultIndex; i < e.results.length; i++) if (e.results[i].isFinal) heardRef.current += " " + e.results[i][0].transcript;
        setHeard(heardRef.current);
      };
      sr.onend = () => {
        if (runningRef.current) try { sr.start(); } catch {}
      };
      try { sr.start(); } catch {}
      srRef.current = sr;
    }
    runningRef.current = true;
    startRef.current = lapStart.current = Date.now();
    setElapsed(0);
    setState("running");
  }

  function next() {
    const now = Date.now();
    const lap = (now - lapStart.current) / 1000;
    lapStart.current = now;
    const newLaps = [...laps, lap];
    setLaps(newLaps);
    if (section < parts.length - 1) setSection(section + 1);
    else finish();
  }

  function finish() {
    runningRef.current = false;
    setLaps((l) => (l.length < parts.length ? [...l, (Date.now() - lapStart.current) / 1000] : l));
    if (recRef.current?.state === "recording") recRef.current.stop();
    srRef.current?.stop();
    setState("done");
  }

  const lapNow = state === "running" ? (Date.now() - lapStart.current) / 1000 : 0;
  const heardWords = countWords(heard);
  const liveWpm = elapsed > 8 && heardWords > 0 ? Math.round(heardWords / (elapsed / 60)) : null;
  const tooFastLive = liveWpm !== null && liveWpm > WPM * 1.25;

  // Revisión al terminar
  const heardNorm = norm(heard);
  const review = parts.map((p, i) => {
    const t = laps[i] ?? 0;
    const ratio = expected[i] ? t / expected[i] : 1;
    const missing = srSupported && heard ? p.keys.filter((k) => !heardNorm.includes(k.slice(0, Math.max(5, k.length - 2)))) : [];
    return { p, t, ratio, missing };
  });
  const fast = review.filter((r) => r.ratio < 0.7);
  const totalTime = laps.reduce((s, x) => s + x, 0);
  const missedAny = review.some((r) => r.missing.length);

  const micColor = state === "running" ? (tooFastLive ? "rgb(var(--terra))" : "rgb(var(--accent))") : "rgb(var(--accent-deep))";

  return (
    <div className="space-y-4">
      <SectionTitle eyebrow="Grábate y escúchate" title="Ensaya en voz alta" />
      <div className="card p-5">
        <div className="flex items-center gap-4">
          <span
            className={clsx("grid h-20 w-20 shrink-0 place-items-center rounded-full text-white", state === "running" && "animate-pulse")}
            style={{ background: micColor }}
          >
            <Mic size={32} />
          </span>
          <div className="min-w-0 flex-1">
            {state === "idle" && (
              <p className="text-sm text-parchment-dim">
                Toca <b>Empezar</b> y di tu exposición en voz alta. Al pasar de parte toca <b>Siguiente parte</b>: así cronometro cada sección.
              </p>
            )}
            {state === "running" && (
              <>
                <p className="eyebrow">Ahora: {parts[section].name}</p>
                <p className="font-serif text-4xl tabular-nums">{fmt(lapNow)}</p>
                <p className="text-xs text-parchment-faint">
                  ideal {fmt(expected[section])} · total {fmt(elapsed)}
                </p>
              </>
            )}
            {state === "done" && <p className="font-serif text-2xl">Ensayo de {fmt(totalTime)}</p>}
          </div>
        </div>

        {state === "running" && (
          <>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-surface-2">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${Math.min(100, (lapNow / Math.max(1, expected[section])) * 100)}%`,
                  background: lapNow > expected[section] * 1.3 ? "rgb(var(--terra))" : PART_COLOR[parts[section].name],
                }}
              />
            </div>
            <p className="mt-2 text-xs text-parchment-dim">
              Idea principal: <i>{parts[section].main}</i>
            </p>
            {tooFastLive && (
              <p className="mt-3 rounded-xl bg-terra/15 px-3 py-2 text-sm">
                <b>¡Más despacio!</b> Vas a unas {liveWpm} palabras por minuto. Respira entre ideas.
              </p>
            )}
            {liveWpm !== null && !tooFastLive && <p className="mt-3 text-xs text-parchment-faint">Ritmo: {liveWpm} palabras por minuto · buen ritmo</p>}
          </>
        )}

        {micError && <p className="mt-3 text-xs text-terra">{micError}</p>}

        <div className="mt-4 flex flex-wrap gap-2">
          {state !== "running" ? (
            <Button onClick={start}>
              {state === "done" ? <RotateCcw size={16} /> : <Mic size={16} />} {state === "done" ? "Ensayar otra vez" : "Empezar"}
            </Button>
          ) : (
            <>
              <Button onClick={next}>
                {section < parts.length - 1 ? <Flag size={16} /> : <Check size={16} />}
                {section < parts.length - 1 ? `Siguiente parte: ${parts[section + 1].name}` : "Terminar"}
              </Button>
              <Button variant="ghost" onClick={finish}>
                <Square size={14} /> Parar
              </Button>
            </>
          )}
        </div>
      </div>

      {state === "done" && (
        <>
          {audioUrl && (
            <div className="card p-4">
              <p className="mb-2 text-sm text-parchment-dim">Escúchate:</p>
              <audio controls src={audioUrl} className="w-full" />
            </div>
          )}
          <div className="card divide-y divide-parchment/10 p-0">
            {review.map((r) => (
              <div key={r.p.name} className="p-3 text-sm">
                <div className="flex items-center justify-between">
                  <span className="font-semibold" style={{ color: PART_COLOR[r.p.name] }}>
                    {r.p.name}
                  </span>
                  <span className="tabular-nums text-parchment-dim">
                    {fmt(r.t)} <span className="text-parchment-faint">/ ideal {fmt((r.p.words / WPM) * 60)}</span>
                  </span>
                </div>
                {r.ratio < 0.7 && <p className="mt-1 text-xs text-terra">Fuiste muy rápido aquí ({Math.round(r.ratio * 100)} % del tiempo ideal).</p>}
                {r.ratio > 1.4 && <p className="mt-1 text-xs text-parchment-faint">Te extendiste en esta parte.</p>}
                {r.missing.length > 0 && <p className="mt-1 text-xs text-terra">No te escuché decir: {r.missing.join(", ")}.</p>}
              </div>
            ))}
          </div>
          {fast.length || missedAny ? (
            <Note tone="tip">
              {fast.length > 0 && <>Fuiste muy rápido en {fast.map((f) => f.p.name.toLowerCase()).join(" y ")}. </>}
              {missedAny ? (
                "Parece que te saltaste alguna idea clave: repásala antes del próximo ensayo."
              ) : !srSupported ? (
                <>
                  Revisa que hayas dicho estas ideas:{" "}
                  {fast.map((f) => (
                    <i key={f.p.name}>«{f.p.main}» </i>
                  ))}
                </>
              ) : null}
            </Note>
          ) : (
            <Note tone="ok">¡Muy bien! Buen ritmo y dijiste las ideas clave de cada parte.</Note>
          )}
        </>
      )}
    </div>
  );
}

/* ── 4. Nervios ─────────────────────────────── */
const PHASES = [
  { label: "Inhala", secs: 4, scale: 1 },
  { label: "Sostén", secs: 2, scale: 1 },
  { label: "Exhala", secs: 6, scale: 0.55 },
];
const CYCLE = PHASES.reduce((s, p) => s + p.secs, 0); // 12 s × 5 = 1 minuto

const TIPS = {
  Postura: [
    "Pies firmes y separados al ancho de los hombros.",
    "Hombros abajo y atrás, pecho abierto.",
    "Manos a la altura de la cintura, a la vista; evita los bolsillos.",
    "Mira a distintas personas, unos segundos a cada una.",
  ],
  Voz: [
    "Habla un poco más lento de lo normal: los nervios aceleran.",
    "Haz una pausa después de cada idea importante.",
    "Proyecta la voz hacia la última fila, sin gritar.",
    "Toma agua antes de empezar y ten una botella cerca.",
  ],
};

function Nerves() {
  const [running, setRunning] = useState(false);
  const [t, setT] = useState(0);
  const startRef = useRef(0);
  const baseRef = useRef(0);

  useEffect(() => {
    if (!running) return;
    startRef.current = Date.now();
    const id = setInterval(() => {
      const v = baseRef.current + (Date.now() - startRef.current) / 1000;
      if (v >= 60) {
        setT(60);
        setRunning(false);
        baseRef.current = 60;
      } else setT(v);
    }, 100);
    return () => {
      clearInterval(id);
      baseRef.current += (Date.now() - startRef.current) / 1000;
    };
  }, [running]);

  const inCycle = t % CYCLE;
  let acc = 0;
  let phase = PHASES[0];
  let phaseLeft = 0;
  for (const p of PHASES) {
    if (inCycle < acc + p.secs) {
      phase = p;
      phaseLeft = acc + p.secs - inCycle;
      break;
    }
    acc += p.secs;
  }
  const done = t >= 60;
  const scale = !running && t === 0 ? 0.7 : done ? 0.7 : phase.scale;

  function reset() {
    setRunning(false);
    baseRef.current = 0;
    setT(0);
  }

  return (
    <div className="space-y-4">
      <SectionTitle eyebrow="Un minuto antes de empezar" title="Calma los nervios" />
      <div className="card flex flex-col items-center p-6">
        <div className="relative grid h-60 w-60 place-items-center">
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background: "radial-gradient(circle, rgb(var(--accent) / 0.35), rgb(var(--accent) / 0.08) 70%)",
              boxShadow: "0 0 40px rgb(var(--accent) / 0.25)",
              transform: `scale(${scale})`,
              transition: `transform ${running ? phase.secs : 0.6}s ease-in-out`,
            }}
          />
          <div className="relative flex flex-col items-center">
            <p className="font-serif text-3xl">{done ? "¡Listo!" : running ? phase.label : "Respira"}</p>
            {running && <p className="text-xs text-parchment-dim">{Math.ceil(phaseLeft)} s</p>}
          </div>
        </div>
        <div className="mt-4 h-1.5 w-full max-w-xs overflow-hidden rounded-full bg-surface-2">
          <div className="h-full rounded-full bg-accent" style={{ width: `${(t / 60) * 100}%` }} />
        </div>
        <p className="mt-2 text-xs text-parchment-faint">
          {fmt(60 - t)} · inhala 4 s, sostén 2 s, exhala 6 s
        </p>
        <div className="mt-4 flex gap-2">
          {done ? (
            <Button onClick={reset}>
              <RotateCcw size={16} /> Otra vez
            </Button>
          ) : (
            <Button onClick={() => setRunning((r) => !r)}>
              {running ? <Pause size={16} /> : <Play size={16} />} {running ? "Pausar" : t > 0 ? "Seguir" : "Empezar"}
            </Button>
          )}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {Object.entries(TIPS).map(([title, list]) => (
          <div key={title} className="card p-4">
            <h3 className="mb-2 font-serif text-xl">
              <em>{title}</em>
            </h3>
            <ul className="space-y-1.5 text-sm text-parchment-dim">
              {list.map((tip) => (
                <li key={tip} className="flex gap-2">
                  <Check size={15} className="mt-0.5 shrink-0 text-accent" /> {tip}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
