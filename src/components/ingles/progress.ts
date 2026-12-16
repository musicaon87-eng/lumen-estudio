"use client";

import { useEffect, useState } from "react";

const SCORES = "lumen-ingles-escenas";
const FAVS = "lumen-dicc-favs";

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new Event(key));
  } catch {
    /* sin almacenamiento disponible */
  }
}

/** Mejor puntaje (0–1) de la práctica de cada escena. */
export function useSceneScores() {
  const [scores, setScores] = useState<Record<string, number>>({});
  useEffect(() => {
    const load = () => setScores(read(SCORES, {}));
    load();
    window.addEventListener(SCORES, load);
    return () => window.removeEventListener(SCORES, load);
  }, []);
  return scores;
}

export function saveSceneScore(id: string, score: number) {
  const all = read<Record<string, number>>(SCORES, {});
  if ((all[id] ?? 0) < score) write(SCORES, { ...all, [id]: score });
}

/** Palabras favoritas del diccionario. */
export function useFavorites() {
  const [favs, setFavs] = useState<string[]>([]);
  useEffect(() => {
    const load = () => setFavs(read(FAVS, []));
    load();
    window.addEventListener(FAVS, load);
    return () => window.removeEventListener(FAVS, load);
  }, []);
  const toggle = (id: string) => {
    const cur = read<string[]>(FAVS, []);
    write(FAVS, cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]);
  };
  return { favs, toggle };
}
