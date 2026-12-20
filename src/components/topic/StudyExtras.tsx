"use client";

import { getDialogue } from "@/lib/data/dialogos";
import clsx from "clsx";
import { ArrowDown, Check, Copy, Eye, EyeOff, GraduationCap, Lightbulb, Sparkles, Mic, Pause, Play, Share2, Square, Volume2 } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Button } from "@/components/ui";
import { MindMap } from "./MindMap";
import { todayKey } from "@/lib/dates";
import { hasSpeech, spanishVoices } from "@/lib/speech";
import { useApp } from "@/lib/store";
import { getTopicMethod } from "@/lib/data/metodo";
import { glossary, keywords, sentences, type Extra } from "@/lib/studyMethod";
import type { Subject, Topic } from "@/lib/types";

/* Bloques que cambian la clase según el método de estudio de la persona. */

/** Nombres de las secciones del tema, para los botones «Ir a…». */
const SECTION_NAME: Record<string, string> = {
  lab: "al laboratorio",
  visual: "al dibujo paso a paso",
  leccion: "a la lección animada",
  ejemplo: "al ejemplo práctico",
  teoria: "a la teoría",
  ejercicios: "a los ejercicios",
  videos: "a los videos",
};

/** Baja suave hasta una sección del tema y la resalta un momento. */
export function goToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
  el.classList.add("section-flash");
  window.setTimeout(() => el.classList.remove("section-flash"), 1600);
}

/** Primera sección que existe de la lista (por ejemplo: laboratorio, o si no hay, el dibujo). */
function pick(sections: string[], wanted: string[]) {
  return wanted.find((w) => sections.includes(w));
}

function Block({ title, children, note, how, why, go }: { title: ReactNode; children: ReactNode; note?: string; how?: string; why?: string; go?: string }) {
  return (
    <section className="card overflow-hidden p-5">
      <div className="mb-3 flex items-start gap-3">
        <span className="tone-badge h-11 w-11 shrink-0 rounded-full">
          <Sparkles size={20} />
        </span>
        <div className="min-w-0 flex-1">
          {go ? (
            <button type="button" onClick={() => goToSection(go)} className="text-left">
              <h3 className="font-serif text-xl leading-tight underline-offset-4 hover:underline">{title}</h3>
            </button>
          ) : (
            <h3 className="font-serif text-xl leading-tight">{title}</h3>
          )}
          {note && <p className="text-xs text-parchment-faint">{note}</p>}
        </div>
      </div>
      {(how || why) && (
        <div className="mb-3 space-y-1.5 text-sm leading-relaxed">
          {how && (
            <p>
              <b className="tone-text">Qué hacer:</b> {how}
            </p>
          )}
          {why && (
            <p className="text-parchment-dim">
              <b className="text-parchment">Para qué te sirve:</b> {why}
            </p>
          )}
        </div>
      )}
      {children}
      {go && (
        <Button variant="secondary" className="mt-3" onClick={() => goToSection(go)}>
          <ArrowDown size={16} /> Ir {SECTION_NAME[go] ?? "a la sección"}
        </Button>
      )}
    </section>
  );
}


/** Visual: mapa mixto (árbol + red) que se descubre tocando. */
function ConceptMap({ topic, go }: { topic: Topic; go?: string }) {
  return (
    <Block
      title={<>Mapa de <em>ideas</em></>}
      note="Visual · mapa mixto que se descubre tocando"
      how="Toca el tema del centro: salen sus conceptos, cada uno con su color. Toca cada concepto para ver su explicación. Antes de tocarlo, intenta adivinar qué va a decir."
      why="Descubrir el mapa de a poco te obliga a recordar antes de ver. Y ver cómo se unen los conceptos (líneas punteadas) te ayuda a recordar el tema como un dibujo y no como una lista."
      go={go}
    >
      <MindMap topic={topic} />
    </Block>
  );
}

// ------------------------------------------------------------------ musical

/** Verso corto de una definición: las primeras palabras, hasta la primera pausa. */
function verse(def: string) {
  const first = def.split(/[.;:(]/)[0].trim();
  const words = first.split(/\s+/);
  return words.length > 9 ? words.slice(0, 9).join(" ") + "…" : first;
}

/** Musical: los conceptos clave en versos, con metrónomo, y una regla nemotécnica con las iniciales. */
function Rhythm({ topic }: { topic: Topic }) {
  const items = glossary(topic).slice(0, 6);
  const [bpm, setBpm] = useState(84);
  const [on, setOn] = useState(false);
  const [beat, setBeat] = useState(-1);
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => {
    if (!on) return;
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!ctx.current && AC) ctx.current = new AC();
    let b = 0;
    const tick = () => {
      const a = ctx.current;
      if (a) {
        // clic de metrónomo: más agudo en el primer tiempo de cada compás
        const o = a.createOscillator();
        const g = a.createGain();
        o.frequency.value = b % 4 === 0 ? 1320 : 880;
        g.gain.setValueAtTime(0.22, a.currentTime);
        g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + 0.07);
        o.connect(g).connect(a.destination);
        o.start();
        o.stop(a.currentTime + 0.08);
      }
      setBeat(b);
      b++;
    };
    tick();
    const id = window.setInterval(tick, 60000 / bpm);
    return () => window.clearInterval(id);
  }, [on, bpm]);
  if (!items.length) return null;
  // cada verso dura un compás de 4 tiempos
  const line = beat < 0 ? -1 : Math.floor(beat / 4) % items.length;
  const initials = items.map((g) => g.term.trim()[0]?.toUpperCase() ?? "").join(" · ");
  return (
    <Block
      title={<>Ponle <em>ritmo</em></>}
      note="Musical · al compás del metrónomo"
      how="Toca «Empezar»: suena un metrónomo y se ilumina un verso por compás (4 tiempos). Dilo en voz alta siguiendo el ritmo. Cuando te salga, súbele la velocidad."
      why="El ritmo y la repetición hacen que la memoria guarde las ideas como una canción: después las recuerdas «tarareando»."
    >
      <ol className="space-y-1.5">
        {items.map((g, i) => (
          <li key={g.term} className={clsx("rounded-xl px-3 py-2 text-sm transition", i === line ? "bg-accent text-on-accent shadow-soft" : "bg-surface-2")}>
            <b>{g.term}</b>
            <span className={i === line ? "" : "text-parchment-dim"}> — {verse(g.def)}</span>
          </li>
        ))}
      </ol>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <Button onClick={() => (setOn(!on), setBeat(-1))}>
          {on ? <Pause size={16} /> : <Play size={16} />} {on ? "Parar" : "Empezar"}
        </Button>
        <label className="flex items-center gap-2 text-sm text-parchment-dim">
          Velocidad
          <input type="range" min={60} max={132} step={4} value={bpm} onChange={(e) => setBpm(+e.target.value)} />
          <span className="w-16 tabular-nums">{bpm} ppm</span>
        </label>
        {on && (
          <span className="flex gap-1" aria-hidden>
            {[0, 1, 2, 3].map((k) => (
              <span key={k} className={clsx("h-2.5 w-2.5 rounded-full transition", beat >= 0 && beat % 4 === k ? "bg-accent" : "bg-line")} />
            ))}
          </span>
        )}
      </div>
      <p className="mt-3 rounded-xl border border-accent/30 bg-accent-soft/60 p-3 text-sm">
        <b className="text-accent-deep">Regla nemotécnica:</b> las iniciales son <b>{initials}</b>. Inventa una frase graciosa donde cada palabra empiece con esas letras, en ese orden: así recuerdas los conceptos y su orden.
      </p>
    </Block>
  );
}

// ------------------------------------------------------------------ auditivo

type Line = { who: "alumno" | "profe"; text: string };

function dialogueFor(topic: Topic): Line[] {
  // conversación escrita a mano para escucharse (larga, con ejemplos y la parte técnica al final)
  const written = getDialogue(topic.id);
  if (written) return written;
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
function lineUtterance(line: Line) {
  const voices = spanishVoices();
  const u = new SpeechSynthesisUtterance(line.text.replace(/·/g, " por ").replace(/\^2|²/g, " al cuadrado"));
  u.lang = voices[0]?.lang ?? "es-MX";
  const v = line.who === "alumno" ? voices[1] ?? voices[0] : voices[0];
  if (v) u.voice = v;
  u.pitch = line.who === "alumno" ? 1.55 : 0.85;
  u.rate = line.who === "alumno" ? 1.18 : 1.02;
  return u;
}

function Dialogue({ topic }: { topic: Topic }) {
  const lines = useMemo(() => dialogueFor(topic), [topic]);
  const [at, setAt] = useState(-1);
  const [state, setState] = useState<"idle" | "playing" | "paused">("idle");
  const genRef = useRef(0); // al pausar o volver a empezar, las líneas viejas de la cola se ignoran
  const boxRef = useRef<HTMLDivElement>(null);
  useEffect(() => () => window.speechSynthesis?.cancel(), []);
  // la conversación es larga: el chat se desplaza solo hasta la línea que está sonando (sin mover la página)
  useEffect(() => {
    const box = boxRef.current;
    const el = box?.children[at] as HTMLElement | undefined;
    if (box && el) box.scrollTo({ top: el.offsetTop - box.offsetTop - box.clientHeight / 3, behavior: "smooth" });
  }, [at]);
  /** Pone en cola todas las líneas desde `from`: no hay espera entre una voz y la otra. */
  const playFrom = (from: number) => {
    const synth = window.speechSynthesis;
    const my = ++genRef.current;
    synth.cancel();
    window.setTimeout(() => {
      if (my !== genRef.current) return;
      lines.slice(from).forEach((l, k) => {
        const i = from + k;
        const u = lineUtterance(l);
        u.onstart = () => my === genRef.current && setAt(i);
        if (i === lines.length - 1) {
          u.onend = () => {
            if (my !== genRef.current) return;
            setState("idle");
            setAt(-1);
          };
        }
        synth.speak(u);
      });
    }, 30);
    setState("playing");
  };
  const toggle = () => {
    if (!hasSpeech()) return;
    const synth = window.speechSynthesis;
    // pausa propia: se detiene y, al seguir, retoma desde la línea donde iba (la pausa del navegador falla con voces en línea)
    if (state === "playing") {
      genRef.current++;
      synth.cancel();
      setState("paused");
    } else if (state === "paused") playFrom(Math.max(0, at));
    else playFrom(0);
  };
  const playing = state === "playing";
  return (
    <Block
      title={<>La lección en <em>diálogo</em></>}
      note="Auditivo · cada personaje con su voz"
      how="Toca «Escuchar el diálogo» y escúchalo como un podcast, aunque no mires la pantalla: primero se explica con ejemplos de la vida diaria y al final se dice en lenguaje técnico. La línea que suena se marca en el chat."
      why="Escuchar el tema como conversación hace más fácil seguirlo y recordarlo que leerlo de corrido."
    >
      <div ref={boxRef} className="relative max-h-[26rem] space-y-2 overflow-y-auto pr-1">
        {lines.map((l, i) => (
          <div key={i} className={clsx("flex items-end gap-2", l.who === "profe" && "flex-row-reverse")}>
            {l.who === "alumno" ? <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent-soft text-accent-deep"><GraduationCap size={17} /></span> : <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-sky/25 font-serif text-sm text-sky-deep">Profe</span>}
            <p className={clsx("max-w-[80%] rounded-2xl px-3 py-2 text-sm leading-snug transition", l.who === "alumno" ? "rounded-bl-sm bg-accent-soft" : "rounded-br-sm bg-surface-2", i === at && "ring-2 ring-accent")}>{l.text}</p>
          </div>
        ))}
      </div>
      <Button className="mt-4" onClick={toggle} disabled={!hasSpeech()}>
        {playing ? <Pause size={16} /> : <Play size={16} />} {playing ? "Pausar" : state === "paused" ? "Seguir escuchando" : "Escuchar el diálogo"}
      </Button>
    </Block>
  );
}

/** Te grabas explicando el tema y te escuchas. */
function SpeakAloud({ topic }: { topic: Topic }) {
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
    <Block
      title={<>Explícalo en <em>voz alta</em></>}
      note="Auditivo · te grabas y te escuchas"
      how={`Graba 1 minuto explicando ${topic.title.toLowerCase()} sin mirar la teoría. Después escúchate: ¿dijiste las ideas clave (${keywords(topic, 4).join(", ")})? ¿Hubo una parte donde dudaste?`}
      why="Al oírte notas al instante qué partes sabes y en cuáles te trabas: esas son las que tienes que repasar."
    >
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
    <Block
      title={<>Resumen <em>hablado</em></>}
      note={`Auditivo · unos ${Math.max(1, Math.round(words / 150))} min`}
      how="Escúchalo al terminar el tema o antes de dormir, sin mirar la pantalla."
      why="Repasar escuchando poco después de estudiar ayuda a que lo aprendido se quede."
    >
      <Button onClick={toggle} disabled={!hasSpeech()}>
        {on ? <Pause size={16} /> : <Volume2 size={16} />} {on ? "Detener" : "Escuchar el resumen"}
      </Button>
    </Block>
  );
}

// ------------------------------------------------------------------ lectura y escritura

function Glossary({ topic, go }: { topic: Topic; go?: string }) {
  const items = glossary(topic);
  const [test, setTest] = useState(false);
  const [shown, setShown] = useState<Record<string, boolean>>({});
  if (!items.length) return null;
  return (
    <Block
      title={<>Definiciones <em>clave</em></>}
      note="Lectura y escritura"
      how="Léelas una vez. Después toca «Ponerme a prueba»: se esconden las definiciones y tienes que decirlas tú antes de tocar cada término para revisarla."
      why="Saber definir cada palabra con precisión es lo que te piden en las pruebas, y te ayuda a entender la teoría sin trabarte."
      go={go}
    >
      <Button variant="secondary" className="mb-3" onClick={() => (setTest(!test), setShown({}))}>
        {test ? <Eye size={16} /> : <EyeOff size={16} />} {test ? "Ver todas" : "Ponerme a prueba"}
      </Button>
      <dl className="space-y-2">
        {items.map((g) => (
          <button key={g.term} type="button" onClick={() => test && setShown({ ...shown, [g.term]: !shown[g.term] })} className="block w-full rounded-xl bg-surface-2 p-3 text-left text-sm">
            <dt className="font-semibold text-accent-deep">{g.term}</dt>
            <dd className="mt-0.5 text-parchment-dim">{!test || shown[g.term] ? g.def : "Toca para ver la definición cuando ya la hayas dicho."}</dd>
          </button>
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
    <Block
      title={<>Completa el <em>resumen</em></>}
      note="Lectura y escritura"
      how={`Escribe en cada espacio la palabra que falta y toca «Revisar». Las palabras que faltan son: ${[...blanks.values()].sort().join(", ")}.`}
      why="Para llenar los espacios tienes que entender la frase completa, no solo memorizarla."
    >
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
    <Block
      title={<>Escríbelo con tus <em>palabras</em></>}
      note="Lectura y escritura · se guarda en tu Cuaderno"
      how={`Escribe 3 a 5 frases: qué es ${topic.title.toLowerCase()}, cómo funciona y un ejemplo. Sin copiar de la teoría.`}
      why="Si puedes escribirlo con tus palabras, lo entendiste. Si te trabas, ya sabes qué parte repasar."
    >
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
function MoveBreaks({ go }: { go?: string }) {
  const [due, setDue] = useState(false);
  useEffect(() => {
    const t = window.setInterval(() => setDue(true), 12 * 60 * 1000);
    return () => window.clearInterval(t);
  }, []);
  return (
    <Block
      title={due ? <>¡Hora de <em>moverte</em>!</> : <>Sesiones <em>cortas</em></>}
      note="Práctica · bloques de 12 minutos"
      how={go ? `Empieza tocando: ve ${SECTION_NAME[go]}, cambia los valores y mira qué pasa. La teoría viene después para explicarte lo que viste. Cada 12 minutos te aviso para pararte 1 minuto.` : "Estudia en bloques de 12 minutos. Cuando te avise, párate y muévete 1 minuto."}
      why="Aprendes mejor haciendo y con pausas cortas: la atención se mantiene y lo que tocaste se recuerda más que lo que solo leíste."
      go={go}
    >
      {due ? (
        <div className="space-y-2 text-sm">
          <p>Párate, estira los brazos arriba 10 segundos, gira los hombros y camina un poco. Luego vuelve al laboratorio.</p>
          <Button variant="secondary" onClick={() => setDue(false)}>
            <Check size={16} /> Listo, sigo
          </Button>
        </div>
      ) : (
        null
      )}
    </Block>
  );
}

// ------------------------------------------------------------------ lógica

function WhyItWorks({ topic, go }: { topic: Topic; go?: string }) {
  const deep = topic.deep ?? getTopicMethod(topic.id)?.why;
  const formula = topic.deep?.formula ?? topic.keyFormula;
  const steps = deep
    ? [`¿De dónde sale? ${deep.origin}`, `¿Por qué funciona? ${deep.why}`, ...(formula ? [`La fórmula: ${formula}`] : []), `¿Para qué sirve? ${deep.useFor}`]
    : topic.theory.slice(0, 4);
  const [n, setN] = useState(1);
  return (
    <Block
      title={<>¿Por qué <em>funciona</em>?</>}
      note="Lógico-matemática · paso a paso"
      how="Lee un paso y, antes de tocar «Siguiente paso», intenta adivinar qué viene. Así construyes la idea tú mismo."
      why="Si entiendes de dónde sale una fórmula ya no tienes que memorizarla: la puedes reconstruir cuando la necesites."
      go={go}
    >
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
    <Block
      title={<>Primero, el <em>problema</em></>}
      note="Lógico-matemática"
      how="Intenta resolverlo antes de leer la teoría, aunque no sepas la fórmula: prueba con lo que sabes. Después lee la teoría y compara."
      why="Cuando primero chocas con el problema, la teoría responde una pregunta que ya tienes y se entiende mucho mejor."
      go="ejercicios"
    >
      <p className="flex gap-2 rounded-xl bg-surface-2 p-3 text-sm">
        <Lightbulb size={16} className="mt-0.5 shrink-0 text-accent-deep" /> {ex.prompt}
      </p>
    </Block>
  );
}

/** Práctica: una actividad corta con el cuerpo o con objetos a mano. */
function HandsOn({ topic, go }: { topic: Topic; go?: string }) {
  const m = getTopicMethod(topic.id);
  const [done, setDone] = useState(false);
  if (!m) return null;
  return (
    <Block
      title={<>Hazlo con las <em>manos</em></>}
      note="Práctica · 1 a 2 minutos con lo que tengas cerca"
      how="Haz la actividad de abajo. Cuando termines, toca «Ya lo hice» y te explico qué acabas de demostrar."
      why="Sentir la idea con el cuerpo la vuelve concreta: después, al leer la teoría, ya sabes de qué habla."
      go={go}
    >
      <p className="whitespace-pre-line rounded-xl bg-surface-2 p-3 text-sm leading-relaxed">{m.move}</p>
      {!done ? (
        <Button className="mt-3" onClick={() => setDone(true)}>
          <Check size={16} /> Ya lo hice
        </Button>
      ) : (
        <p className="mt-3 rounded-xl border border-accent/40 bg-accent-soft p-3 text-sm leading-relaxed">
          <b className="text-accent-deep">Lo que demostraste:</b> {m.moveWhy ?? "Relaciona lo que sentiste con la idea principal del tema y búscala en la teoría."}
        </p>
      )}
    </Block>
  );
}

/** Visual: dibujar el esquema o leer la gráfica. */
function DrawIt({ topic, go }: { topic: Topic; go?: string }) {
  const m = getTopicMethod(topic.id);
  const [check, setCheck] = useState(false);
  if (!m) return null;
  return (
    <Block
      title={<>Dibúja<em>lo</em></>}
      note="Visual · lápiz y papel"
      how="Haz el dibujo de abajo en una hoja. Cuando termines, toca «Revisar mi dibujo» y compáralo."
      why="Dibujar te obliga a ubicar cada parte: lo que dibujas se recuerda mucho mejor que lo que solo lees."
      go={go}
    >
      <p className="whitespace-pre-line rounded-xl bg-surface-2 p-3 text-sm leading-relaxed">{m.draw}</p>
      {!check ? (
        <Button variant="secondary" className="mt-3" onClick={() => setCheck(true)}>
          <Eye size={16} /> Revisar mi dibujo
        </Button>
      ) : (
        <p className="mt-3 rounded-xl border border-accent/40 bg-accent-soft p-3 text-sm leading-relaxed">
          <b className="text-accent-deep">Así debería quedar:</b> {m.drawCheck ?? "Revisa que cada parte tenga su nombre y que las proporciones se parezcan a las de la lección."}
        </p>
      )}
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
    <Block
      title={<>Enséñaselo a un <em>compañero</em></>}
      note="Interpersonal"
      how="Escribe la explicación como si se la contaras a un compañero que faltó a clase. Al tocar «Explicárselo», él te pregunta por lo que te faltó."
      why="Enseñar es la mejor forma de descubrir qué no tienes claro: las preguntas te muestran los huecos."
    >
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
    <Block
      title={<>Reto para tus <em>compañeros</em></>}
      note="Interpersonal"
      how="Resuélvelo tú primero. Después compártelo con tus compañeros y compara cómo lo hizo cada uno."
      why="Comparar caminos distintos para llegar a la misma respuesta te enseña más que resolverlo solo."
    >
      <p className="rounded-xl bg-surface-2 p-3 text-sm">{ex.prompt}</p>
      {m && (
        <Button variant="secondary" className="mt-3" onClick={() => setShow(!show)}>
          {show ? <EyeOff size={16} /> : <Eye size={16} />} {show ? "Ocultar la solución" : "Ver la solución explicada"}
        </Button>
      )}
      {m && show && (
        <div className="mt-3 rounded-xl border border-accent/40 bg-accent-soft p-3 text-sm">
          {m.challengeSteps?.length ? (
            <ol className="mb-2 list-decimal space-y-1 pl-5">
              {m.challengeSteps.map((st) => (
                <li key={st}>{st}</li>
              ))}
            </ol>
          ) : null}
          <p>
            <b className="text-accent-deep">Respuesta:</b> {m.challengeAnswer}
          </p>
        </div>
      )}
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
    <Block
      title={<>¿Qué <em>entendiste</em>?</>}
      note="Intrapersonal · va a tu diario"
      how="Escribe lo más importante que te llevas y marca qué tan seguro te sientes. Si marcas poca seguridad, el tema queda para repasar."
      why="Darte cuenta de cuánto entendiste te ayuda a decidir qué estudiar después, en vez de repasar todo igual."
    >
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
export function MethodBlocks({ where, extras, topic, subject, sections = [] }: { where: "top" | "bottom"; extras: Set<Extra>; topic: Topic; subject: Subject; sections?: string[] }) {
  const hands = pick(sections, ["lab", "visual", "ejemplo"]);
  const theory = pick(sections, ["teoria"]);
  const top: [Extra, ReactNode][] = [
    ["problemaPrimero", <ProblemFirst key="p" topic={topic} />],
    ["dialogo", <Dialogue key="d" topic={topic} />],
    ["pausas", <MoveBreaks key="m" go={hands} />],
    ["cuerpo", <HandsOn key="h" topic={topic} go={hands} />],
    ["mapa", <ConceptMap key="c" topic={topic} go={theory} />],
    ["glosario", <Glossary key="g" topic={topic} go={theory} />],
    ["ritmo", <Rhythm key="ri" topic={topic} />],
  ];
  const bottom: [Extra, ReactNode][] = [
    ["dibuja", <DrawIt key="di" topic={topic} go={pick(sections, ["visual", "lab"])} />],
    ["porque", <WhyItWorks key="w" topic={topic} go={theory} />],
    ["completa", <Cloze key="z" topic={topic} />],
    ["tusPalabras", <InYourWords key="t" topic={topic} subject={subject} />],
    ["voz", <SpeakAloud key="v" topic={topic} />],
    ["ensena", <TeachFriend key="b" topic={topic} />],
    ["reto", <ShareChallenge key="r" topic={topic} />],
    ["resumenHablado", <SpokenSummary key="s" topic={topic} />],
    ["reflexion", <Reflection key="f" topic={topic} subject={subject} />],
  ];
  const list = (where === "top" ? top : bottom).filter(([k]) => extras.has(k));
  if (!list.length) return null;
  return (
    <div className="space-y-5">
      <div>
        <p className="eyebrow">{where === "top" ? "Tu clase personalizada" : "Para cerrar el tema"}</p>
        <h2 className="font-serif text-2xl leading-tight">
          {where === "top" ? (
            <>
              Hecho para tu forma de <em>aprender</em>
            </>
          ) : (
            <>
              Asegura lo que <em>aprendiste</em>
            </>
          )}
        </h2>
        <p className="mt-1 text-sm text-parchment-dim">
          {where === "top"
            ? "Estas actividades salen de tu test y de lo que elegiste en Ajustes. Cada una te dice qué hacer y para qué sirve; si nombra otra parte del tema, toca el título o el botón para ir directo."
            : "Usa estas actividades al terminar para comprobar que lo entendiste y para repasar."}
        </p>
      </div>
      {list.map(([k, node], i) => (
        <div key={k} className={`tone tone-${((i + (where === "top" ? 2 : 4)) % 7) + 1}`}>
          {node}
        </div>
      ))}
    </div>
  );
}
