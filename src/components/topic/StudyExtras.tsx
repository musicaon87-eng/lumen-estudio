"use client";

import clsx from "clsx";
import { Check, Copy, GraduationCap, Lightbulb, Sparkles, Mic, Pause, Play, Share2, Square, Volume2 } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Button } from "@/components/ui";
import { todayKey } from "@/lib/dates";
import { hasSpeech, spanishVoices } from "@/lib/speech";
import { useApp } from "@/lib/store";
import { getTopicMethod } from "@/lib/data/metodo";
import { glossary, keywords, sentences, type Extra } from "@/lib/studyMethod";
import type { Subject, Topic } from "@/lib/types";

/* Bloques que cambian la clase según el método de estudio de la persona. */

function Block({ title, children, note }: { title: ReactNode; children: ReactNode; note?: string }) {
  return (
    <section className="card overflow-hidden p-5">
      <div className="mb-3 flex items-center gap-3">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent-soft text-accent-deep">
          <Sparkles size={20} />
        </span>
        <div className="min-w-0">
          <h3 className="font-serif text-xl leading-tight">{title}</h3>
          {note && <p className="text-xs text-parchment-faint">{note}</p>}
        </div>
      </div>
      {children}
    </section>
  );
}

const COLORS = ["#3E7D6B", "#3F6B93", "#A97C24", "#8A5A9E", "#C0532F", "#4E8A8E"];

/** Visual: mapa de ideas, un color por idea. */
function ConceptMap({ topic }: { topic: Topic }) {
  const ideas = topic.theory.slice(0, 6).map((p) => {
    const s = sentences(p)[0];
    return s.length > 110 ? s.slice(0, 107) + "…" : s;
  });
  return (
    <Block title={<>Mapa de <em>ideas</em></>} note="Un color por idea; el centro es el tema.">
      <div className="relative grid gap-3 sm:grid-cols-2">
        <div className="col-span-full mx-auto rounded-full bg-accent px-5 py-2 text-center font-serif text-lg text-on-accent">{topic.title}</div>
        {ideas.map((t, i) => (
          <div key={i} className="rounded-2xl border-l-0 p-3 text-sm leading-snug" style={{ background: `${COLORS[i % COLORS.length]}1f`, boxShadow: `inset 0 0 0 2px ${COLORS[i % COLORS.length]}55` }}>
            <span className="mb-1 inline-block h-2.5 w-2.5 rounded-full" style={{ background: COLORS[i % COLORS.length] }} /> {t}
          </div>
        ))}
      </div>
    </Block>
  );
}

// ------------------------------------------------------------------ auditivo

type Line = { who: "alumno" | "profe"; text: string };

function dialogueFor(topic: Topic): Line[] {
  const kw = keywords(topic, 4);
  const lines: Line[] = [{ who: "alumno", text: `¡Profe! Hoy toca ${topic.title}. ¿De qué se trata?` }, { who: "profe", text: topic.summary }];
  const qs = getTopicMethod(topic.id)?.questions;
  topic.theory.slice(0, 4).forEach((p, i) => {
    const q = qs?.[i] ? qs[i] : i === 0 ? `¿Y qué es eso de ${kw[0] ?? "esto"}?` : i === 1 ? "¿Y eso para qué me sirve?" : i === 2 ? `Espera, ¿cómo se relaciona con ${kw[1] ?? "lo anterior"}?` : "¿Algo más que deba recordar?";
    lines.push({ who: "alumno", text: q }, { who: "profe", text: sentences(p).slice(0, 2).join(" ") });
  });
  if (topic.keyFormula) lines.push({ who: "alumno", text: "¿Y la fórmula clave?" }, { who: "profe", text: `Esta: ${topic.keyFormula}.` });
  lines.push({ who: "alumno", text: "¡Entendido! Ahora voy a explicarlo yo en voz alta." });
  return lines;
}

/** Cada personaje con su propia voz: el alumno más agudo y rápido; el profe más grave y pausado. */
function speakLine(line: Line, onEnd: () => void) {
  const synth = window.speechSynthesis;
  const voices = spanishVoices();
  const u = new SpeechSynthesisUtterance(line.text.replace(/·/g, " por ").replace(/\^2|²/g, " al cuadrado"));
  u.lang = voices[0]?.lang ?? "es-MX";
  const v = line.who === "alumno" ? voices[1] ?? voices[0] : voices[0];
  if (v) u.voice = v;
  u.pitch = line.who === "alumno" ? 1.55 : 0.85;
  u.rate = line.who === "alumno" ? 1.18 : 1.02;
  u.onend = onEnd;
  u.onerror = onEnd;
  synth.speak(u);
}

function Dialogue({ topic }: { topic: Topic }) {
  const lines = useMemo(() => dialogueFor(topic), [topic]);
  const [at, setAt] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const stop = useRef(false);
  useEffect(() => () => window.speechSynthesis?.cancel(), []);
  const playFrom = (i: number) => {
    if (!hasSpeech() || i >= lines.length) {
      setPlaying(false);
      setAt(-1);
      return;
    }
    setAt(i);
    speakLine(lines[i], () => {
      if (stop.current) return;
      setTimeout(() => playFrom(i + 1), 220);
    });
  };
  const toggle = () => {
    const synth = window.speechSynthesis;
    if (playing) {
      stop.current = true;
      synth.cancel();
      setPlaying(false);
    } else {
      stop.current = false;
      synth.cancel();
      setPlaying(true);
      playFrom(at < 0 ? 0 : at);
    }
  };
  return (
    <Block title={<>La lección en <em>diálogo</em></>} note="Un alumno pregunta y el profe responde, cada uno con su voz.">
      <div className="space-y-2">
        {lines.map((l, i) => (
          <div key={i} className={clsx("flex items-end gap-2", l.who === "profe" && "flex-row-reverse")}>
            {l.who === "alumno" ? <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent-soft text-accent-deep"><GraduationCap size={17} /></span> : <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-sky/25 font-serif text-sm text-sky-deep">Profe</span>}
            <p className={clsx("max-w-[80%] rounded-2xl px-3 py-2 text-sm leading-snug transition", l.who === "alumno" ? "rounded-bl-sm bg-accent-soft" : "rounded-br-sm bg-surface-2", i === at && "ring-2 ring-accent")}>{l.text}</p>
          </div>
        ))}
      </div>
      <Button className="mt-4" onClick={toggle} disabled={!hasSpeech()}>
        {playing ? <Pause size={16} /> : <Play size={16} />} {playing ? "Pausar" : at > 0 ? "Seguir escuchando" : "Escuchar el diálogo"}
      </Button>
    </Block>
  );
}

/** Te grabas explicando el tema y te escuchas. */
function SpeakAloud() {
  const [state, setState] = useState<"idle" | "rec" | "done">("idle");
  const [url, setUrl] = useState<string | null>(null);
  const [secs, setSecs] = useState(0);
  const rec = useRef<MediaRecorder | null>(null);
  const timer = useRef<number>(0);
  const can = typeof window !== "undefined" && !!navigator.mediaDevices?.getUserMedia && typeof MediaRecorder !== "undefined";
  const start = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const r = new MediaRecorder(stream);
      const chunks: Blob[] = [];
      r.ondataavailable = (e) => chunks.push(e.data);
      r.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        setUrl(URL.createObjectURL(new Blob(chunks, { type: r.mimeType })));
        setState("done");
      };
      r.start();
      rec.current = r;
      setSecs(0);
      timer.current = window.setInterval(() => setSecs((s) => s + 1), 1000);
      setState("rec");
    } catch {
      setState("idle");
    }
  };
  const stop = () => {
    window.clearInterval(timer.current);
    rec.current?.stop();
  };
  return (
    <Block title={<>Explícalo en <em>voz alta</em></>} note="Te grabas, te escuchas y notas qué te falta.">
      {!can ? (
        <p className="text-sm text-parchment-dim">Tu navegador no permite grabar audio aquí.</p>
      ) : (
        <div className="flex flex-wrap items-center gap-3">
          {state !== "rec" ? (
            <Button onClick={start}>
              <Mic size={16} /> {state === "done" ? "Grabar otra vez" : "Empezar a grabar"}
            </Button>
          ) : (
            <Button onClick={stop}>
              <Square size={16} /> Detener · {secs}s
            </Button>
          )}
          {url && <audio controls src={url} className="h-10 max-w-full" />}
        </div>
      )}
    </Block>
  );
}

/** Resumen hablado de unos 2 minutos. */
function SpokenSummary({ topic }: { topic: Topic }) {
  const [on, setOn] = useState(false);
  const text = [topic.summary, ...topic.theory.map((p) => sentences(p).slice(0, 2).join(" ")), topic.keyFormula ? `Recuerda la fórmula: ${topic.keyFormula}.` : ""].join(" ");
  const words = text.split(/\s+/).length;
  useEffect(() => () => window.speechSynthesis?.cancel(), []);
  const toggle = () => {
    const synth = window.speechSynthesis;
    if (on) {
      synth.cancel();
      setOn(false);
      return;
    }
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    const v = spanishVoices()[0];
    if (v) u.voice = v;
    u.lang = v?.lang ?? "es-MX";
    u.rate = 1.08;
    u.pitch = 1.08;
    u.onend = () => setOn(false);
    synth.speak(u);
    setOn(true);
  };
  return (
    <Block title={<>Resumen <em>hablado</em></>} note={`Unos ${Math.max(1, Math.round(words / 150))} min para repasar escuchando.`}>
      <Button onClick={toggle} disabled={!hasSpeech()}>
        {on ? <Pause size={16} /> : <Volume2 size={16} />} {on ? "Detener" : "Escuchar el resumen"}
      </Button>
    </Block>
  );
}

// ------------------------------------------------------------------ lectura y escritura

function Glossary({ topic }: { topic: Topic }) {
  const items = glossary(topic);
  if (!items.length) return null;
  return (
    <Block title={<>Definiciones <em>clave</em></>}>
      <dl className="space-y-2">
        {items.map((g) => (
          <div key={g.term} className="rounded-xl bg-surface-2 p-3 text-sm">
            <dt className="font-semibold text-accent-deep">{g.term}</dt>
            <dd className="mt-0.5 text-parchment-dim">{g.def}</dd>
          </div>
        ))}
      </dl>
    </Block>
  );
}

/** Resumen para completar: faltan las palabras clave. */
function Cloze({ topic }: { topic: Topic }) {
  const kw = keywords(topic, 5);
  const text = [topic.summary, ...topic.theory.slice(0, 2)].join(" ");
  const parts = text.split(/(\s+)/);
  const blanks = new Map<number, string>();
  parts.forEach((w, i) => {
    const clean = w.toLowerCase().replace(/[^a-záéíóúñü]/g, "");
    if (kw.includes(clean) && ![...blanks.values()].includes(clean)) blanks.set(i, clean);
  });
  const [vals, setVals] = useState<Record<number, string>>({});
  const [check, setCheck] = useState(false);
  const ok = [...blanks.entries()].filter(([i, w]) => (vals[i] ?? "").trim().toLowerCase() === w).length;
  return (
    <Block title={<>Completa el <em>resumen</em></>} note={`Palabras que faltan: ${[...blanks.values()].sort().join(", ")}`}>
      <p className="text-sm leading-8">
        {parts.map((w, i) =>
          blanks.has(i) ? (
            <input
              key={i}
              value={vals[i] ?? ""}
              onChange={(e) => setVals({ ...vals, [i]: e.target.value })}
              aria-label="Palabra que falta"
              className={clsx("mx-0.5 w-28 rounded-md border bg-surface px-2 py-0.5 text-sm", check && ((vals[i] ?? "").trim().toLowerCase() === blanks.get(i) ? "border-accent" : "border-terra"))}
            />
          ) : (
            <span key={i}>{w}</span>
          ),
        )}
      </p>
      <div className="mt-3 flex items-center gap-3">
        <Button variant="secondary" onClick={() => setCheck(true)}>
          <Check size={16} /> Revisar
        </Button>
        {check && <span className="text-sm text-parchment-dim">{ok} de {blanks.size} correctas</span>}
      </div>
    </Block>
  );
}

function saveJournal(addNote: (n: never) => void, subject: Subject, title: string, body: string) {
  addNote({
    id: `j${Date.now()}`,
    kind: "journal",
    date: todayKey(),
    createdAt: new Date().toISOString(),
    subjectIds: [subject.id],
    title,
    body,
    mood: "tranquilo",
    minutes: 0,
  } as never);
}

function InYourWords({ topic, subject }: { topic: Topic; subject: Subject }) {
  const addNote = useApp((s) => s.addNote);
  const [text, setText] = useState("");
  const [saved, setSaved] = useState(false);
  return (
    <Block title={<>Escríbelo con tus <em>palabras</em></>} note="Se guarda en tu Cuaderno, en el diario.">
      <textarea value={text} onChange={(e) => (setText(e.target.value), setSaved(false))} rows={4} className="input w-full" placeholder={`Explica ${topic.title.toLowerCase()} como se lo contarías a un amigo…`} />
      <Button
        className="mt-3"
        disabled={text.trim().length < 10}
        onClick={() => {
          saveJournal(addNote as never, subject, `Con mis palabras: ${topic.title}`, text.trim());
          setSaved(true);
        }}
      >
        <Check size={16} /> {saved ? "Guardado en el Cuaderno" : "Guardar en el Cuaderno"}
      </Button>
    </Block>
  );
}

// ------------------------------------------------------------------ práctica

/** Sesiones cortas: cada 12 minutos en el tema, la app sugiere una pausa para moverte. */
function MoveBreaks() {
  const [due, setDue] = useState(false);
  useEffect(() => {
    const t = window.setInterval(() => setDue(true), 12 * 60 * 1000);
    return () => window.clearInterval(t);
  }, []);
  return (
    <Block title={due ? <>¡Hora de <em>moverte</em>!</> : <>Sesiones <em>cortas</em></>} note="Cada 12 minutos te aviso para una pausa activa de 1 minuto.">
      {due ? (
        <div className="space-y-2 text-sm">
          <p>Párate, estira los brazos arriba 10 segundos, gira los hombros y camina un poco. Luego vuelve al laboratorio.</p>
          <Button variant="secondary" onClick={() => setDue(false)}>
            <Check size={16} /> Listo, sigo
          </Button>
        </div>
      ) : (
        <p className="text-sm text-parchment-dim">Empieza por el laboratorio y la pieza real; la teoría viene después para explicar lo que viste.</p>
      )}
    </Block>
  );
}

// ------------------------------------------------------------------ lógica

function WhyItWorks({ topic }: { topic: Topic }) {
  const deep = topic.deep ?? getTopicMethod(topic.id)?.why;
  const formula = topic.deep?.formula ?? topic.keyFormula;
  const steps = deep
    ? [`¿De dónde sale? ${deep.origin}`, `¿Por qué funciona? ${deep.why}`, ...(formula ? [`La fórmula: ${formula}`] : []), `¿Para qué sirve? ${deep.useFor}`]
    : topic.theory.slice(0, 4);
  const [n, setN] = useState(1);
  return (
    <Block title={<>¿Por qué <em>funciona</em>?</>} note="La idea se construye paso a paso.">
      <ol className="space-y-2">
        {steps.slice(0, n).map((s, i) => (
          <li key={i} className="flex gap-3 rounded-xl bg-surface-2 p-3 text-sm">
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent text-xs font-bold text-on-accent">{i + 1}</span>
            <span>{s}</span>
          </li>
        ))}
      </ol>
      {n < steps.length && (
        <Button variant="secondary" className="mt-3" onClick={() => setN(n + 1)}>
          Siguiente paso
        </Button>
      )}
    </Block>
  );
}

function ProblemFirst({ topic }: { topic: Topic }) {
  const ex = topic.exercises[0];
  if (!ex) return null;
  return (
    <Block title={<>Primero, el <em>problema</em></>} note="Intenta resolverlo antes de la teoría: descubre tú la regla.">
      <p className="rounded-xl bg-surface-2 p-3 text-sm">{ex.prompt}</p>
      <a href="#ejercicios" className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-deep">
        <Lightbulb size={16} /> Resolverlo en Ejercicios
      </a>
    </Block>
  );
}

/** Práctica: una actividad corta con el cuerpo o con objetos a mano. */
function HandsOn({ topic }: { topic: Topic }) {
  const m = getTopicMethod(topic.id);
  const [done, setDone] = useState(false);
  if (!m) return null;
  return (
    <Block title={<>Hazlo con las <em>manos</em></>} note="Un minuto o dos, con lo que tengas cerca.">
      <p className="rounded-xl bg-surface-2 p-3 text-sm leading-relaxed">{m.move}</p>
      <Button variant={done ? "secondary" : "primary"} className="mt-3" onClick={() => setDone(true)}>
        <Check size={16} /> {done ? "¡Hecho!" : "Ya lo hice"}
      </Button>
    </Block>
  );
}

/** Visual: dibujar el esquema o leer la gráfica. */
function DrawIt({ topic }: { topic: Topic }) {
  const m = getTopicMethod(topic.id);
  if (!m) return null;
  return (
    <Block title={<>Dibúja<em>lo</em></>} note="Con lápiz y papel: ver la idea ayuda a recordarla.">
      <p className="rounded-xl bg-surface-2 p-3 text-sm leading-relaxed">{m.draw}</p>
    </Block>
  );
}

// ------------------------------------------------------------------ interpersonal

function TeachFriend({ topic }: { topic: Topic }) {
  const kw = keywords(topic, 6);
  const [text, setText] = useState("");
  const [asked, setAsked] = useState<string[] | null>(null);
  const ask = () => {
    const t = text.toLowerCase();
    const missing = kw.filter((k) => !t.includes(k.slice(0, Math.max(5, k.length - 2))));
    const qs = missing.slice(0, 3).map((k) => `¿Y qué pasa con «${k}»? No me lo contaste.`);
    if (!qs.length) qs.push("¡Lo entendí todo! ¿Me das un ejemplo de la vida real?", "¿Y si cambio un dato, qué pasa?");
    setAsked(qs);
  };
  return (
    <Block title={<>Enséñaselo a un <em>compañero</em></>} note="Explícalo como si se lo contaras a alguien; él te hace preguntas.">
      <textarea value={text} onChange={(e) => setText(e.target.value)} rows={4} className="input w-full" placeholder="Mira: este tema trata de…" />
      <Button className="mt-3" disabled={text.trim().length < 20} onClick={ask}>
        Explicárselo
      </Button>
      {asked && (
        <div className="mt-3 space-y-2">
          {asked.map((q) => (
            <p key={q} className="rounded-2xl rounded-bl-sm bg-accent-soft px-3 py-2 text-sm">
              <b>Compañero:</b> {q}
            </p>
          ))}
        </div>
      )}
    </Block>
  );
}

function ShareChallenge({ topic }: { topic: Topic }) {
  const m = getTopicMethod(topic.id);
  const last = topic.exercises[topic.exercises.length - 1];
  const ex = m ? { prompt: m.challenge } : last;
  const [done, setDone] = useState(false);
  const [show, setShow] = useState(false);
  if (!ex) return null;
  const text = `Reto de Lumen · ${topic.title}: ${ex.prompt} ¿Quién lo resuelve primero?`;
  const share = async () => {
    try {
      if (navigator.share) await navigator.share({ text });
      else await navigator.clipboard.writeText(text);
      setDone(true);
    } catch {
      /* la persona canceló */
    }
  };
  return (
    <Block title={<>Reto para tus <em>compañeros</em></>}>
      <p className="rounded-xl bg-surface-2 p-3 text-sm">{ex.prompt}</p>
      {m && (
        <button type="button" onClick={() => setShow(!show)} className="mt-2 text-xs font-semibold text-accent-deep">
          {show ? `Respuesta: ${m.challengeAnswer}` : "Ver la respuesta (para ti)"}
        </button>
      )}
      <br />
      <Button variant="secondary" className="mt-3" onClick={share}>
        {done ? <Check size={16} /> : typeof navigator !== "undefined" && "share" in navigator ? <Share2 size={16} /> : <Copy size={16} />} {done ? "Listo para compartir" : "Compartir el reto"}
      </Button>
    </Block>
  );
}

// ------------------------------------------------------------------ intrapersonal

function Reflection({ topic, subject }: { topic: Topic; subject: Subject }) {
  const addNote = useApp((s) => s.addNote);
  const setReview = useApp((s) => s.setReview);
  const marked = useApp((s) => (s.toReview ?? []).includes(topic.id));
  const [text, setText] = useState("");
  const [conf, setConf] = useState(3);
  const [saved, setSaved] = useState(false);
  const LABEL = ["", "Nada seguro", "Poco seguro", "Más o menos", "Seguro", "Muy seguro"];
  return (
    <Block title={<>¿Qué <em>entendiste</em>?</>} note="Va a tu diario y decide qué repasar.">
      <textarea value={text} onChange={(e) => (setText(e.target.value), setSaved(false))} rows={3} className="input w-full" placeholder="Lo más importante que me llevo es…" />
      <label className="mt-3 block text-sm">
        ¿Qué tan seguro te sientes? <b>{LABEL[conf]}</b>
        <input type="range" min={1} max={5} value={conf} onChange={(e) => (setConf(+e.target.value), setSaved(false))} className="mt-1 w-full" />
      </label>
      <Button
        className="mt-3"
        disabled={text.trim().length < 5}
        onClick={() => {
          saveJournal(addNote as never, subject, `Reflexión: ${topic.title}`, `${text.trim()}\n\nSeguridad: ${conf}/5 (${LABEL[conf]})`);
          setReview(topic.id, conf <= 2);
          setSaved(true);
        }}
      >
        <Check size={16} /> Guardar en mi diario
      </Button>
      {saved && <p className="mt-2 text-sm text-parchment-dim">{conf <= 2 ? "Lo marqué para repasar: te lo recordaré en tus próximas sesiones." : "¡Bien! Quedó en tu diario."}</p>}
      {!saved && marked && <p className="mt-2 text-sm text-terra-deep">Este tema está marcado para repasar.</p>}
    </Block>
  );
}

// ------------------------------------------------------------------ dónde va cada bloque

/** Bloques de arriba (antes de las secciones del tema) y de abajo (al terminar). */
export function MethodBlocks({ where, extras, topic, subject }: { where: "top" | "bottom"; extras: Set<Extra>; topic: Topic; subject: Subject }) {
  const top: [Extra, ReactNode][] = [
    ["problemaPrimero", <ProblemFirst key="p" topic={topic} />],
    ["dialogo", <Dialogue key="d" topic={topic} />],
    ["pausas", <MoveBreaks key="m" />],
    ["cuerpo", <HandsOn key="h" topic={topic} />],
    ["mapa", <ConceptMap key="c" topic={topic} />],
    ["glosario", <Glossary key="g" topic={topic} />],
  ];
  const bottom: [Extra, ReactNode][] = [
    ["dibuja", <DrawIt key="di" topic={topic} />],
    ["porque", <WhyItWorks key="w" topic={topic} />],
    ["completa", <Cloze key="z" topic={topic} />],
    ["tusPalabras", <InYourWords key="t" topic={topic} subject={subject} />],
    ["voz", <SpeakAloud key="v" />],
    ["ensena", <TeachFriend key="b" topic={topic} />],
    ["reto", <ShareChallenge key="r" topic={topic} />],
    ["resumenHablado", <SpokenSummary key="s" topic={topic} />],
    ["reflexion", <Reflection key="f" topic={topic} subject={subject} />],
  ];
  const list = (where === "top" ? top : bottom).filter(([k]) => extras.has(k));
  if (!list.length) return null;
  return <div className="space-y-5">{list.map(([, node]) => node)}</div>;
}
