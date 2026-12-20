"use client";

import { useCallback, useEffect, useState } from "react";

/** Hay motor de voz utilizable (algunos navegadores integrados lo declaran pero vacío). */
export function hasSpeech(): boolean {
  try {
    return typeof window !== "undefined" && !!window.speechSynthesis && typeof window.speechSynthesis.getVoices === "function" && typeof SpeechSynthesisUtterance !== "undefined";
  } catch {
    return false;
  }
}

/**
 * Voz de las lecciones: elige la voz en español más natural del dispositivo, habla con
 * entonación animada (tono algo más alto, preguntas que suben, énfasis en palabras clave),
 * lee frase por frase con pausas cortas (suena menos robótico y evita el corte
 * de Chrome en textos largos) y convierte símbolos a palabras antes de leer.
 */

const STORAGE_KEY = "lumen-voz";

/** Puntuación de naturalidad: las voces neuronales/en línea suenan mucho mejor que las locales. */
export function rankVoice(v: SpeechSynthesisVoice): number {
  const name = v.name.toLowerCase();
  const lang = v.lang.toLowerCase().replace("_", "-");
  let s = 0;
  if (/natural|neural|online|premium|enhanced|mejorada/.test(name)) s += 60;
  if (/google/.test(name)) s += 12;
  if (/microsoft/.test(name)) s += 15;
  if (/dalia|elvira|paulina|m[oó]nica|sabina|helena|laura|lucia|luc[ií]a|paloma|marisol|jorge|alvaro|álvaro|diego|camila|valentina|francisca|elena/.test(name)) s += 20;
  if (/eloquence|compact|espeak|robot|zarvox|bad news|bells|bubbles|cellos|trinoids|whisper|grandma|grandpa|rocko|shelley|flo|eddy|reed|sandy/.test(name)) s -= 50;
  if (/es-mx/.test(lang)) s += 12;
  else if (/es-us|es-419/.test(lang)) s += 10;
  else if (/es-es/.test(lang)) s += 8;
  else if (/^es/.test(lang)) s += 5;
  // las voces del dispositivo responden al instante y se pausan bien; las de internet tardan en cada frase
  if (v.localService) s += 25;
  return s;
}

export function spanishVoices(): SpeechSynthesisVoice[] {
  if (!hasSpeech()) return [];
  return window.speechSynthesis
    .getVoices()
    .filter((v) => v.lang.toLowerCase().startsWith("es"))
    .sort((a, b) => rankVoice(b) - rankVoice(a));
}

/** Lista de voces en español (mejor primero) y la voz elegida, recordada en localStorage. */
export function useSpanishVoice() {
  const supported = hasSpeech();
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [uri, setUri] = useState<string | null>(null);

  useEffect(() => {
    if (!supported) return;
    try {
      setUri(localStorage.getItem(STORAGE_KEY));
    } catch {
      /* sin almacenamiento */
    }
    const load = () => setVoices(spanishVoices());
    load();
    window.speechSynthesis.addEventListener("voiceschanged", load);
    // Algunos navegadores cargan las voces tarde y sin avisar
    const t = setTimeout(load, 800);
    return () => {
      clearTimeout(t);
      window.speechSynthesis.removeEventListener("voiceschanged", load);
      window.speechSynthesis.cancel();
    };
  }, [supported]);

  const choose = useCallback((next: string | null) => {
    setUri(next);
    try {
      if (next) localStorage.setItem(STORAGE_KEY, next);
      else localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* sin almacenamiento */
    }
  }, []);

  const voice = voices.find((v) => v.voiceURI === uri) ?? voices[0] ?? null;
  return { supported, voices, voice, chosen: uri, choose };
}

/* ------------------------------------------------------------ texto → habla */

const SPOKEN: Record<string, string> = {
  "²": " al cuadrado",
  "³": " al cubo",
  "·": " por ",
  "×": " por ",
  "÷": " entre ",
  "≈": " aproximadamente ",
  "≠": " distinto de ",
  "≤": " menor o igual que ",
  "≥": " mayor o igual que ",
  "→": " hacia ",
  "Δ": "delta ",
  "π": "pi",
  "√": "raíz de ",
  "∫": "integral de ",
  "Ω": " ohmios",
  "°": " grados",
  "%": " por ciento",
};

/** Convierte símbolos a palabras y guarda, para cada letra hablada, su posición en el texto original. */
export function toSpoken(text: string): { spoken: string; map: number[] } {
  let spoken = "";
  const map: number[] = [];
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const rep = SPOKEN[ch] ?? ch;
    for (let k = 0; k < rep.length; k++) map.push(i);
    spoken += rep;
  }
  map.push(text.length);
  return { spoken, map };
}

/** Frases con su posición: se corta tras . ! ? ; : y en comas de frases largas. */
export function sentences(text: string): { s: string; start: number }[] {
  const out: { s: string; start: number }[] = [];
  const re = /[^.!?;:]+[.!?;:]*\s*/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    const chunk = m[0];
    if (!chunk.trim()) continue;
    // Frases muy largas: partir en la coma más cercana al centro
    if (chunk.length > 170) {
      const mid = chunk.length / 2;
      let best = -1;
      for (let i = 0; i < chunk.length; i++) if (chunk[i] === "," && (best < 0 || Math.abs(i - mid) < Math.abs(best - mid))) best = i;
      if (best > 0) {
        out.push({ s: chunk.slice(0, best + 1), start: m.index });
        out.push({ s: chunk.slice(best + 1), start: m.index + best + 1 });
        continue;
      }
    }
    out.push({ s: chunk, start: m.index });
  }
  return out.length ? out : [{ s: text, start: 0 }];
}

export interface SpeakOptions {
  voice: SpeechSynthesisVoice | null;
  slow?: boolean;
  /** Palabras que se destacan: pausa breve antes y tono un poco más alto. */
  keywords?: string[];
  /** Muletilla amable al empezar («¡Mira!», «Fíjate:»). No se subraya en el subtítulo. */
  intro?: string;
  /** Palabra que se está diciendo, con índices sobre el texto original. */
  onWord?: (range: [number, number] | null) => void;
  onEnd?: () => void;
}

type Part = { s: string; start: number; kind: "normal" | "question" | "exclaim" | "keyword" | "intro"; tail: boolean };

const norm = (x: string) => x.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/** Divide cada frase en trozos: el trozo que empieza en una palabra clave se dice con énfasis. */
function prosodyParts(text: string, keywords: string[]): Part[] {
  const keys = keywords.map((k) => norm(k).trim()).filter((k) => k.length >= 3);
  const out: Part[] = [];
  for (const { s, start } of sentences(text)) {
    const end = s.trimEnd();
    const kind: Part["kind"] = /\?\s*$/.test(end) || /^\s*¿/.test(s) ? "question" : /!\s*$/.test(end) || /^\s*¡/.test(s) ? "exclaim" : "normal";
    const ns = norm(s);
    let cut = -1;
    for (const k of keys) {
      const i = ns.indexOf(k);
      // Solo si deja un trozo inicial razonable y la palabra empieza en límite de palabra
      if (i >= 14 && (i === 0 || /[\s(«"¿¡]/.test(ns[i - 1])) && (cut < 0 || i < cut)) cut = i;
    }
    if (cut > 0 && s.length - cut > 6) {
      out.push({ s: s.slice(0, cut), start, kind: kind === "question" ? "normal" : kind, tail: false });
      out.push({ s: s.slice(cut), start: start + cut, kind: kind === "question" ? "question" : "keyword", tail: true });
    } else out.push({ s, start, kind, tail: true });
  }
  return out;
}

/** Control de una lectura: se llama para detenerla, y además tiene pausa y reanudación propias. */
export type SpeechControl = (() => void) & { pause: () => void; resume: () => void; paused: () => boolean };

/** Junta frases cortas en trozos de hasta ~200 letras: menos cortes (con voces en línea, cada corte se nota). */
function chunks(text: string, intro?: string): { s: string; start: number; kind: Part["kind"] }[] {
  const out: { s: string; start: number; kind: Part["kind"] }[] = [];
  if (intro) out.push({ s: intro, start: -1, kind: "intro" });
  let cur: { s: string; start: number; kind: Part["kind"] } | null = null;
  for (const { s, start } of sentences(text)) {
    const end = s.trimEnd();
    const kind: Part["kind"] = /\?\s*$/.test(end) || /^\s*¿/.test(s) ? "question" : /!\s*$/.test(end) || /^\s*¡/.test(s) ? "exclaim" : "normal";
    if (cur && cur.kind === "normal" && kind === "normal" && cur.s.length + s.length <= 200) cur.s += s;
    else {
      if (cur) out.push(cur);
      cur = { s, start, kind };
    }
  }
  if (cur) out.push(cur);
  return out;
}

/**
 * Lee el texto con entonación viva. Todos los trozos van a la cola del motor de voz de una vez (sin esperas),
 * y la pausa es propia: se detiene y recuerda en qué trozo iba; al reanudar sigue desde ahí.
 * (La pausa del navegador falla con las voces en línea: sigue hablando o se corta.)
 */
export function speakNatural(text: string, { voice, slow, intro, onWord, onEnd }: SpeakOptions): SpeechControl {
  const noop = Object.assign(() => {}, { pause: () => {}, resume: () => {}, paused: () => false });
  if (!hasSpeech()) {
    onEnd?.();
    return noop;
  }
  const synth = window.speechSynthesis;
  const parts = chunks(text, intro);
  let current = 0; // trozo que se está diciendo
  let stopped = false;
  let isPaused = false;
  let finished = false; // ya dijo todo: pausar no tiene nada que retomar
  let gen = 0; // cada vez que se vuelve a encolar, las respuestas viejas se ignoran
  let timer: ReturnType<typeof setTimeout> | undefined;
  const neural = voice ? rankVoice(voice) >= 40 : false;
  const baseRate = slow ? 0.92 : neural ? 1.1 : 1.06;
  const basePitch = neural ? 1.08 : 1.12;
  const wave = [0, 0.06, -0.03, 0.08, 0.02, -0.05, 0.04];

  const queueFrom = (from: number) => {
    const my = ++gen;
    for (let k = from; k < parts.length; k++) {
      const part = parts[k];
      const { s, start } = part;
      const { spoken, map } = toSpoken(s);
      const u = new SpeechSynthesisUtterance(spoken.trim() ? spoken : s);
      const lead = spoken.length - spoken.trimStart().length;
      u.lang = voice?.lang ?? "es-MX";
      if (voice) u.voice = voice;
      let pitch = basePitch + wave[k % wave.length];
      let rate = baseRate + wave[(k + 2) % wave.length] / 2;
      if (part.kind === "question") pitch += 0.14;
      if (part.kind === "exclaim") {
        pitch += 0.16;
        rate += 0.05;
      } else if (part.kind === "intro") {
        pitch += 0.14;
        rate += 0.02;
      }
      u.pitch = Math.min(1.5, Math.max(0.85, pitch));
      u.rate = Math.min(1.3, Math.max(0.8, rate));
      u.onstart = () => {
        if (my === gen) current = k;
      };
      if (start >= 0) {
        u.onboundary = (e) => {
          if (my !== gen || stopped || isPaused || (e.name && e.name !== "word")) return;
          const a = map[Math.min(map.length - 1, e.charIndex + lead)] ?? 0;
          const len = e.charLength || spoken.slice(e.charIndex).search(/[\s,.;:]|$/);
          const b = map[Math.min(map.length - 1, e.charIndex + lead + Math.max(1, len))] ?? a + 1;
          onWord?.([start + a, start + Math.max(a + 1, b)]);
        };
      }
      if (k === parts.length - 1) {
        u.onend = () => {
          if (my !== gen || stopped || isPaused) return;
          finished = true;
          onWord?.(null);
          onEnd?.();
        };
      }
      synth.speak(u);
    }
  };

  synth.cancel();
  // Chrome a veces ignora un speak() pegado a cancel(): basta un instante.
  timer = setTimeout(() => !stopped && queueFrom(0), 30);

  const control = Object.assign(
    () => {
      stopped = true;
      gen++;
      if (timer) clearTimeout(timer);
      synth.cancel();
    },
    {
      pause: () => {
        if (stopped || isPaused || finished) return;
        isPaused = true;
        gen++;
        if (timer) clearTimeout(timer);
        synth.cancel();
      },
      resume: () => {
        if (stopped || !isPaused) return;
        isPaused = false;
        synth.cancel();
        timer = setTimeout(() => !stopped && !isPaused && queueFrom(current), 30);
      },
      paused: () => isPaused,
    },
  );
  return control;
}

/** Muletilla para empezar algunas diapositivas (no todas, para no cansar). */
export function sceneIntro(index: number, title: string): string | undefined {
  if (index === 0) return undefined;
  const pool = ["¡Mira!", "Fíjate:", "Ahora viene lo bueno:", "¡Atento!", "Vamos con esto:", "Observa:"];
  // Una de cada tres diapositivas, elegida de forma estable según el título
  let h = 0;
  for (const ch of title) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return index % 3 === 1 ? pool[h % pool.length] : undefined;
}

/** Nombre corto y legible para el selector de voz. */
export function voiceLabel(v: SpeechSynthesisVoice): string {
  const name = v.name.replace(/^(Microsoft|Google)\s+/i, "").replace(/\s*-\s*Spanish.*$/i, "").replace(/\s*\(.*\)\s*$/, "");
  const region: Record<string, string> = { "es-mx": "México", "es-us": "EE. UU.", "es-es": "España", "es-419": "Latinoamérica", "es-ar": "Argentina", "es-co": "Colombia", "es-cl": "Chile", "es-pe": "Perú" };
  const r = region[v.lang.toLowerCase().replace("_", "-")] ?? v.lang;
  const tag = rankVoice(v) >= 40 ? " · natural" : "";
  return `${name} (${r})${tag}`;
}
