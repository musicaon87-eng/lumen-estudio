"use client";

/** Pronuncia una palabra o frase en inglés con la mejor voz en-US disponible. */
let cached: SpeechSynthesisVoice | null | undefined;

function pickVoice(): SpeechSynthesisVoice | null {
  if (cached !== undefined && cached !== null) return cached;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;
  const en = voices.filter((v) => v.lang.toLowerCase().startsWith("en"));
  const score = (v: SpeechSynthesisVoice) =>
    (v.lang === "en-US" ? 4 : v.lang.startsWith("en-GB") ? 2 : 1) +
    (/natural|neural|online|premium|enhanced/i.test(v.name) ? 6 : 0) +
    (/google|samantha|aria|jenny|guy|ava|allison/i.test(v.name) ? 3 : 0);
  cached = en.sort((a, b) => score(b) - score(a))[0] ?? null;
  return cached;
}

export { hasSpeech as canSpeak } from "@/lib/speech";
import { hasSpeech as canSpeak } from "@/lib/speech";

export function speakEn(text: string, rate = 0.9) {
  if (!canSpeak()) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    u.rate = rate;
    const v = pickVoice();
    if (v) u.voice = v;
    window.speechSynthesis.speak(u);
  } catch {
    /* el navegador no permite voz aquí */
  }
}
