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
  if (/google/.test(name)) s += 40;
  if (/microsoft/.test(name)) s += 15;
  if (/dalia|elvira|paulina|m[oó]nica|sabina|helena|laura|lucia|luc[ií]a|paloma|marisol|jorge|alvaro|álvaro|diego|camila|valentina|francisca|elena/.test(name)) s += 20;
  if (/eloquence|compact|espeak|robot|zarvox|bad news|bells|bubbles|cellos|trinoids|whisper|grandma|grandpa|rocko|shelley|flo|eddy|reed|sandy/.test(name)) s -= 50;
  if (/es-mx/.test(lang)) s += 12;
  else if (/es-us|es-419/.test(lang)) s += 10;
  else if (/es-es/.test(lang)) s += 8;
  else if (/^es/.test(lang)) s += 5;
  if (!v.localService) s += 5; // las voces en la nube suelen ser neuronales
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

/** Lee el texto frase por frase con entonación viva de profe entusiasta (ritmo ágil, subidas en preguntas y palabras clave). Devuelve una función para detenerlo. */
export function speakNatural(text: string, { voice, slow, keywords = [], intro, onWord, onEnd }: SpeakOptions): () => void {
  if (!hasSpeech()) {
    onEnd?.();
    return () => {};
  }
  const synth = window.speechSynthesis;
  const parts: Part[] = [...(intro ? [{ s: intro, start: -1, kind: "intro" as const, tail: true }] : []), ...prosodyParts(text, keywords)];
  let i = 0;
  let stopped = false;
  let timer: ReturnType<typeof setTimeout> | undefined;
  // Las voces neuronales ya suenan naturales; las locales necesitan un poco menos de prisa.
  const neural = voice ? rankVoice(voice) >= 40 : false;
  const baseRate = slow ? 0.92 : neural ? 1.12 : 1.08;
  const basePitch = neural ? 1.1 : 1.14;
  // Pequeña variación de una frase a otra para que no suene plano
  const wave = [0, 0.08, -0.04, 0.1, 0.02, -0.06, 0.05];

  // Todas las frases se ponen en la cola del motor de voz de una vez: así no hay espera entre una y otra
  // (con voces en línea, esperar a que termine cada frase para pedir la siguiente se nota mucho).
  const speakAll = () => {
    if (stopped) return;
    parts.forEach((part, k) => {
      const { s, start } = part;
      const { spoken, map } = toSpoken(s);
      const u = new SpeechSynthesisUtterance(spoken.trim() ? spoken : s);
      const lead = spoken.length - spoken.trimStart().length;
      u.lang = voice?.lang ?? "es-MX";
      if (voice) u.voice = voice;
      let pitch = basePitch + wave[k % wave.length];
      let rate = baseRate + wave[(k + 2) % wave.length] / 2;
      if (part.kind === "question") pitch += 0.15;
      if (part.kind === "exclaim") {
        pitch += 0.18;
        rate += 0.06;
      } else if (part.kind === "keyword") {
        pitch += 0.12;
        rate -= 0.02;
      } else if (part.kind === "intro") {
        pitch += 0.15;
        rate += 0.02;
      }
      u.pitch = Math.min(1.55, Math.max(0.85, pitch));
      u.rate = Math.min(1.32, Math.max(0.8, rate));
      u.volume = 1;
      if (start >= 0) {
        u.onboundary = (e) => {
          if (stopped || (e.name && e.name !== "word")) return;
          const a = map[Math.min(map.length - 1, e.charIndex + lead)] ?? 0;
          const len = e.charLength || spoken.slice(e.charIndex).search(/[\s,.;:]|$/);
          const b = map[Math.min(map.length - 1, e.charIndex + lead + Math.max(1, len))] ?? a + 1;
          onWord?.([start + a, start + Math.max(a + 1, b)]);
        };
      }
      if (k === parts.length - 1) {
        u.onend = () => {
          if (stopped) return;
          onWord?.(null);
          onEnd?.();
        };
        u.onerror = (e) => {
          if (!stopped && e.error !== "interrupted" && e.error !== "canceled") onEnd?.();
        };
      }
      synth.speak(u);
    });
    i = parts.length;
  };

  synth.cancel();
  // Chrome a veces ignora un speak() pegado a cancel(): basta un instante.
  timer = setTimeout(speakAll, 30);
  return () => {
    stopped = true;
    if (timer) clearTimeout(timer);
    synth.cancel();
  };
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
