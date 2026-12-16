"use client";

import { useCallback, useEffect, useState } from "react";

/**
 * Voz de las lecciones: elige la voz en español más natural del dispositivo,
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
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return [];
  return window.speechSynthesis
    .getVoices()
    .filter((v) => v.lang.toLowerCase().startsWith("es"))
    .sort((a, b) => rankVoice(b) - rankVoice(a));
}

/** Lista de voces en español (mejor primero) y la voz elegida, recordada en localStorage. */
export function useSpanishVoice() {
  const supported = typeof window !== "undefined" && "speechSynthesis" in window;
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
  /** Palabra que se está diciendo, con índices sobre el texto original. */
  onWord?: (range: [number, number] | null) => void;
  onEnd?: () => void;
}

/** Lee el texto frase por frase con pausas naturales. Devuelve una función para detenerlo. */
export function speakNatural(text: string, { voice, slow, onWord, onEnd }: SpeakOptions): () => void {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    onEnd?.();
    return () => {};
  }
  const synth = window.speechSynthesis;
  const parts = sentences(text);
  let i = 0;
  let stopped = false;
  let timer: ReturnType<typeof setTimeout> | undefined;

  const speakNext = () => {
    if (stopped) return;
    if (i >= parts.length) {
      onWord?.(null);
      onEnd?.();
      return;
    }
    const { s, start } = parts[i++];
    const { spoken, map } = toSpoken(s);
    const u = new SpeechSynthesisUtterance(spoken.trim() ? spoken : s);
    const lead = spoken.length - spoken.trimStart().length;
    u.lang = voice?.lang ?? "es-MX";
    if (voice) u.voice = voice;
    // Las voces neuronales ya suenan naturales a velocidad 1; las locales mejoran un poco más lentas.
    const neural = voice ? rankVoice(voice) >= 40 : false;
    u.rate = slow ? 0.82 : neural ? 1 : 0.94;
    u.pitch = 1;
    u.onboundary = (e) => {
      if (e.name && e.name !== "word") return;
      const a = map[Math.min(map.length - 1, e.charIndex + lead)] ?? 0;
      const len = e.charLength || spoken.slice(e.charIndex).search(/[\s,.;:]|$/);
      const b = map[Math.min(map.length - 1, e.charIndex + lead + Math.max(1, len))] ?? a + 1;
      onWord?.([start + a, start + Math.max(a + 1, b)]);
    };
    u.onend = () => {
      if (stopped) return;
      // Pausa más larga tras punto que tras coma, como al hablar
      const pause = /[.!?]\s*$/.test(s) ? (slow ? 520 : 340) : slow ? 300 : 180;
      timer = setTimeout(speakNext, pause);
    };
    u.onerror = () => {
      if (!stopped) timer = setTimeout(speakNext, 50);
    };
    synth.speak(u);
  };

  synth.cancel();
  timer = setTimeout(speakNext, 220);
  return () => {
    stopped = true;
    if (timer) clearTimeout(timer);
    synth.cancel();
  };
}

/** Nombre corto y legible para el selector de voz. */
export function voiceLabel(v: SpeechSynthesisVoice): string {
  const name = v.name.replace(/^(Microsoft|Google)\s+/i, "").replace(/\s*-\s*Spanish.*$/i, "").replace(/\s*\(.*\)\s*$/, "");
  const region: Record<string, string> = { "es-mx": "México", "es-us": "EE. UU.", "es-es": "España", "es-419": "Latinoamérica", "es-ar": "Argentina", "es-co": "Colombia", "es-cl": "Chile", "es-pe": "Perú" };
  const r = region[v.lang.toLowerCase().replace("_", "-")] ?? v.lang;
  const tag = rankVoice(v) >= 40 ? " · natural" : "";
  return `${name} (${r})${tag}`;
}
