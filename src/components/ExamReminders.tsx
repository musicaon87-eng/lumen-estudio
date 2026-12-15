"use client";

import { AnimatePresence, motion } from "framer-motion";
import { BellRing, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getSubject } from "@/lib/data/subjects";
import { daysBetween, fromKey, todayKey } from "@/lib/dates";
import { useApp } from "@/lib/store";
import type { Exam } from "@/lib/types";

export const whenText = (d: number) => (d === 0 ? "es hoy" : d === 1 ? "es mañana" : `es en ${d} días`);

/** Exámenes que caen dentro de la ventana de recordatorio configurada. */
export function useUpcomingReminders(): { exam: Exam; days: number }[] {
  const exams = useApp((s) => s.exams);
  const reminders = useApp((s) => s.reminders);
  if (!reminders.enabled || !reminders.days.length) return [];
  const max = Math.max(...reminders.days);
  return exams
    .map((exam) => ({ exam, days: daysBetween(new Date(), fromKey(exam.date)) }))
    .filter((x) => x.days >= 0 && x.days <= max)
    .sort((a, b) => a.days - b.days);
}

/** Aviso flotante (y notificación del sistema, si está permitida) el día que toca cada recordatorio. */
export function ReminderToaster() {
  const exams = useApp((s) => s.exams);
  const reminders = useApp((s) => s.reminders);
  const shown = useApp((s) => s.remindersShown);
  const markShown = useApp((s) => s.markReminderShown);
  const [toast, setToast] = useState<{ exam: Exam; days: number } | null>(null);

  useEffect(() => {
    if (!reminders.enabled) return;
    const today = todayKey();
    const due = exams
      .map((exam) => ({ exam, days: daysBetween(new Date(), fromKey(exam.date)) }))
      .filter((x) => reminders.days.includes(x.days) && shown[`${x.exam.id}:${x.days}`] !== today)
      .sort((a, b) => a.days - b.days)[0];
    if (!due) return;
    markShown(`${due.exam.id}:${due.days}`);
    setToast(due);
    const subject = getSubject(due.exam.subjectId)?.name ?? "";
    if (reminders.notify && typeof Notification !== "undefined" && Notification.permission === "granted") {
      try {
        new Notification(`Lumen · ${due.exam.title} ${whenText(due.days)}`, { body: `${subject}: revisa tu plan de estudio y haz un Repaso Flash.`, tag: `${due.exam.id}:${due.days}` });
      } catch {
        /* algunos navegadores móviles solo permiten notificaciones desde un service worker */
      }
    }
    const t = setTimeout(() => setToast(null), 9000);
    return () => clearTimeout(t);
    // Solo al montar (una vez por carga de la app)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          role="status"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          className="fixed inset-x-4 top-4 z-50 mx-auto flex max-w-md items-start gap-3 rounded-2xl border border-line bg-surface p-4 shadow-soft"
        >
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-terra-soft text-terra-deep">
            <BellRing size={18} />
          </span>
          <div className="min-w-0 flex-1 text-sm">
            <p className="font-semibold">
              {toast.exam.title} {whenText(toast.days)}
            </p>
            <p className="mt-0.5 text-parchment-dim">
              {toast.days === 0 ? "¡Mucha suerte! Un Repaso Flash ligero y confía en lo que estudiaste." : "Revisa tu plan de estudio para hoy."}
            </p>
            <Link href="/examenes" onClick={() => setToast(null)} className="mt-1 inline-block font-medium text-accent-deep">
              Ver plan
            </Link>
          </div>
          <button onClick={() => setToast(null)} aria-label="Cerrar" className="rounded-full p-1 text-parchment-faint hover:bg-parchment/10">
            <X size={16} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
