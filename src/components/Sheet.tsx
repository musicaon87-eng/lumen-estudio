"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

/** Panel modal: hoja inferior en móvil, diálogo centrado en escritorio. Se monta en <body> para evitar contenedores con backdrop-filter. */
export function Sheet({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);
  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-50 flex items-end justify-center md:items-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            role="dialog"
            aria-label={title}
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
            className="relative max-h-[92dvh] w-full overflow-y-auto rounded-t-3xl border border-parchment/10 bg-surface p-5 pb-[calc(env(safe-area-inset-bottom)+1.25rem)] shadow-soft md:max-w-lg md:rounded-3xl"
          >
            <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-parchment/20 md:hidden" />
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-serif text-2xl">{title}</h2>
              <button onClick={onClose} className="rounded-full p-2 text-parchment-dim hover:bg-parchment/10" aria-label="Cerrar">
                <X size={20} />
              </button>
            </div>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
