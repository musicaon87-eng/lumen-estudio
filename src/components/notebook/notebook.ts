import type { Mood, Note, NoteColor, SubjectId } from "@/lib/types";
import { addDays, fromKey, toKey } from "@/lib/dates";
import { getSubject } from "@/lib/data/subjects";

export const PAPER: Record<NoteColor, { bg: string; label: string }> = {
  accent: { bg: "#DCEAE2", label: "Salvia" },
  cream: { bg: "#FFF4D9", label: "Amarillo pastel" },
  green: { bg: "#E6EFD9", label: "Menta" },
  rose: { bg: "#F6DDD6", label: "Terracota" },
  sky: { bg: "#DCE8F0", label: "Azul suave" },
};

export const MOODS: Record<Mood, { label: string; color: string }> = {
  motivado: { label: "Motivado", color: "#D9A441" },
  orgulloso: { label: "Orgulloso", color: "rgb(var(--accent-deep))" },
  tranquilo: { label: "Tranquilo", color: "rgb(var(--sky-deep))" },
  cansado: { label: "Cansado", color: "rgb(var(--text-faint))" },
  frustrado: { label: "Frustrado", color: "rgb(var(--terra-deep))" },
};

export type GroupMode = "fecha" | "materia";
export type Filter = "todas" | "general" | SubjectId;

const MONTHS = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

export function subjectsOf(n: Note): (SubjectId | null)[] {
  return n.kind === "journal" ? (n.subjectIds.length ? n.subjectIds : [null]) : [n.subjectId];
}

export function matchesFilter(n: Note, f: Filter) {
  if (f === "todas") return true;
  const s = subjectsOf(n);
  return f === "general" ? s.includes(null) : s.includes(f);
}

/** Etiqueta de grupo por fecha: Próximas / Hoy / Ayer / Esta semana / mes año. */
export function dateBucket(key: string): { label: string; order: string } {
  const today = toKey(new Date());
  if (key > today) return { label: "Próximas", order: "9" };
  if (key === today) return { label: "Hoy", order: "8" };
  if (key === toKey(addDays(new Date(), -1))) return { label: "Ayer", order: "7" };
  if (key >= toKey(addDays(new Date(), -7))) return { label: "Esta semana", order: "6" };
  const d = fromKey(key);
  return { label: `${MONTHS[d.getMonth()]} ${d.getFullYear()}`, order: `5-${key.slice(0, 7)}` };
}

export function groupNotes<T extends Note>(items: T[], mode: GroupMode): { key: string; label: string; color?: string; items: T[] }[] {
  const groups = new Map<string, { key: string; label: string; color?: string; order: string; items: T[] }>();
  for (const n of items) {
    const targets =
      mode === "materia"
        ? subjectsOf(n).map((s) => {
            const sub = s ? getSubject(s) : undefined;
            return { key: s ?? "general", label: sub?.name ?? "General", color: sub?.accent, order: sub ? `1-${sub.name}` : "2" };
          })
        : [{ ...dateBucket(n.date), key: dateBucket(n.date).label, color: undefined }];
    for (const t of targets) {
      if (!groups.has(t.key)) groups.set(t.key, { ...t, items: [] });
      groups.get(t.key)!.items.push(n);
    }
  }
  const arr = [...groups.values()];
  arr.sort((a, b) => (mode === "materia" ? a.order.localeCompare(b.order) : b.order.localeCompare(a.order)));
  return arr;
}

export const newId = () => (typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : String(Date.now() + Math.random()));

/** Rotación estable (−2.2° a 2.2°) según el id, para el efecto de post-it pegado a mano. */
export function tilt(id: string) {
  let h = 0;
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) | 0;
  return ((Math.abs(h) % 45) - 22) / 10;
}
