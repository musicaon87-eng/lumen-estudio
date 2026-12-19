"use client";

import { ShelfEdges } from "@/components/scene/EntryAnims";
import { WoodDoors } from "@/components/scene/Openers";

import clsx from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, ExternalLink, FileText, Library, Search, Trash2, Upload, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Sheet } from "@/components/Sheet";
import { PdfView } from "@/components/library/PdfView";
import { GuideCards } from "@/components/guias/GuideCards";
import { InglesCard } from "@/components/ingles/InglesCard";
import { Button } from "@/components/ui";
import { OPEN_BOOKS } from "@/lib/data/books";
import { getSubject } from "@/lib/data/subjects";
import { addBook, deleteBook, formatSize, getBookBlob, listBooks, storageInfo, type BookMeta } from "@/lib/library";
import { useApp } from "@/lib/store";
import type { SubjectId } from "@/lib/types";

type Filter = "todas" | SubjectId | "general";

function Viewer({ book, onClose }: { book: BookMeta; onClose: () => void }) {
  const [url, setUrl] = useState<string | null>(null);
  const [blob, setBlob] = useState<Blob | null>(null);
  useEffect(() => {
    let u: string | null = null;
    getBookBlob(book.id).then((b) => {
      if (!b) return;
      const pdf = new Blob([b], { type: "application/pdf" });
      setBlob(pdf);
      u = URL.createObjectURL(pdf);
      setUrl(u);
    });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      if (u) URL.revokeObjectURL(u);
      window.removeEventListener("keydown", onKey);
    };
  }, [book.id, onClose]);

  return createPortal(
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex flex-col bg-ink" role="dialog" aria-label={book.title}>
      <div className="flex items-center gap-3 border-b border-line px-4 py-3">
        <FileText size={20} className="shrink-0 text-accent-deep" />
        <p className="min-w-0 flex-1 truncate font-serif text-lg">{book.title}</p>
        {url && (
          <a href={url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-sm text-parchment-dim hover:text-parchment">
            <ExternalLink size={15} /> <span className="hidden sm:inline">Abrir aparte</span>
          </a>
        )}
        <button onClick={onClose} className="rounded-full p-2 hover:bg-parchment/10" aria-label="Cerrar">
          <X />
        </button>
      </div>
      {blob ? <PdfView blob={blob} /> : <div className="grid flex-1 place-items-center text-parchment-faint">Abriendo…</div>}
    </motion.div>,
    document.body,
  );
}

export default function Biblioteca() {
  const subjects = useApp((s) => s.subjects);
  const [books, setBooks] = useState<BookMeta[]>([]);
  const [filter, setFilter] = useState<Filter>("todas");
  const [pending, setPending] = useState<File[]>([]);
  const [form, setForm] = useState<{ title: string; subjectId: SubjectId | "general"; topicId: string }>({ title: "", subjectId: "general", topicId: "" });
  const [open, setOpen] = useState<BookMeta | null>(null);
  const [info, setInfo] = useState<{ used: number; quota: number } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const refresh = useCallback(async () => {
    try {
      setBooks(await listBooks());
      setInfo(await storageInfo());
    } catch {
      setError("Tu navegador no permite guardar archivos aquí (¿modo incógnito?).");
    }
  }, []);

  useEffect(() => {
    void refresh();
    const h = window.location.hash.slice(1);
    if (h && (subjects as string[]).includes(h)) setFilter(h as SubjectId);
  }, [refresh, subjects]);

  const choose = (files: FileList | null) => {
    setError(null);
    const pdfs = Array.from(files ?? []).filter((f) => f.type === "application/pdf" || f.name.toLowerCase().endsWith(".pdf"));
    if (!pdfs.length) return setError("Elige archivos PDF.");
    setPending(pdfs);
    setForm({ title: pdfs.length === 1 ? pdfs[0].name.replace(/\.pdf$/i, "") : "", subjectId: filter === "todas" ? (subjects[0] ?? "general") : filter, topicId: "" });
  };

  const save = async () => {
    setBusy(true);
    try {
      for (const f of pending) {
        await addBook(f, { title: pending.length === 1 && form.title.trim() ? form.title.trim() : f.name.replace(/\.pdf$/i, ""), subjectId: form.subjectId, topicId: form.topicId || undefined });
      }
      setPending([]);
      await refresh();
    } catch {
      setError("No hay espacio suficiente para guardar el archivo.");
    } finally {
      setBusy(false);
    }
  };

  const visible = books.filter((b) => filter === "todas" || b.subjectId === filter);
  const chosenSubject = form.subjectId !== "general" ? getSubject(form.subjectId) : undefined;
  const recSubjects = (filter === "todas" ? subjects : filter === "general" ? [] : [filter]).filter((s) => OPEN_BOOKS[s]?.length);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <ShelfEdges />
      <WoodDoors />
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-parchment-dim">Tus libros y apuntes en PDF, ordenados por materia</p>
          <h1 className="font-serif text-4xl">Biblioteca</h1>
        </div>
        <Button onClick={() => fileRef.current?.click()}>
          <Upload size={18} /> Subir PDF
        </Button>
        <input ref={fileRef} type="file" accept="application/pdf,.pdf" multiple className="hidden" onChange={(e) => (choose(e.target.files), (e.target.value = ""))} />
      </header>

      <GuideCards />

      <InglesCard />

      <h2 className="-mb-2 font-serif text-2xl">Mis libros y apuntes</h2>

      <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:px-0">
        {(["todas", ...subjects, "general"] as Filter[]).map((f) => {
          const s = f !== "todas" && f !== "general" ? getSubject(f) : undefined;
          const n = f === "todas" ? books.length : books.filter((b) => b.subjectId === f).length;
          return (
            <button
              key={f}
              onClick={() => {
                setFilter(f);
                history.replaceState(null, "", f === "todas" ? "#" : `#${f}`);
              }}
              className={clsx("inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm transition", filter === f ? "border-accent bg-accent-soft text-accent-deep" : "border-line bg-surface text-parchment-dim")}
            >
              {s && <span className="h-2 w-2 rounded-full" style={{ background: s.accent }} />}
              {f === "todas" ? "Todas" : f === "general" ? "General" : s?.name}
              <span className="rounded-full bg-parchment/10 px-1.5 text-xs">{n}</span>
            </button>
          );
        })}
      </div>

      {error && <p className="rounded-xl bg-terra-soft px-4 py-3 text-sm text-terra-deep">{error}</p>}

      {/* Mis libros */}
      {visible.length === 0 ? (
        <button
          onClick={() => fileRef.current?.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            choose(e.dataTransfer.files);
          }}
          className="card flex w-full flex-col items-center gap-2 border-2 border-dashed p-10 text-center transition hover:border-accent"
        >
          <Library size={34} className="text-accent-deep" />
          <p className="font-serif text-xl">Aún no hay libros aquí</p>
          <p className="max-w-sm text-sm text-parchment-dim">Sube los PDF de tus libros, guías o apuntes. Se guardan solo en este dispositivo y puedes abrirlos sin conexión.</p>
        </button>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          <AnimatePresence>
            {visible.map((b) => {
              const s = b.subjectId !== "general" ? getSubject(b.subjectId) : undefined;
              const topic = s?.topics.find((t) => t.id === b.topicId);
              return (
                <motion.div key={b.id} layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} className="card flex items-center gap-4 p-4">
                  <button onClick={() => setOpen(b)} className="relative grid h-16 w-12 shrink-0 place-items-center rounded-md shadow-soft" style={{ background: `color-mix(in srgb, ${s?.accent ?? "#9A938C"} 35%, rgb(var(--surface)))` }} aria-label={`Abrir ${b.title}`}>
                    <span className="absolute inset-y-0 left-1 w-px bg-parchment/20" />
                    <span className="text-[0.6rem] font-bold text-parchment/70">PDF</span>
                  </button>
                  <button onClick={() => setOpen(b)} className="min-w-0 flex-1 text-left">
                    <p className="line-clamp-2 font-medium leading-snug">{b.title}</p>
                    <p className="mt-0.5 truncate text-xs text-parchment-dim">
                      {s?.name ?? "General"}
                      {topic ? ` · ${topic.title}` : ""} · {formatSize(b.size)}
                    </p>
                  </button>
                  <button
                    onClick={async () => {
                      if (!window.confirm(`¿Quitar «${b.title}» de tu biblioteca?`)) return;
                      await deleteBook(b.id);
                      void refresh();
                    }}
                    className="rounded-full p-2 text-parchment-faint hover:bg-terra-soft hover:text-terra-deep"
                    aria-label="Eliminar"
                  >
                    <Trash2 size={16} />
                  </button>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}
      {info && <p className="text-xs text-parchment-faint">Espacio usado en este dispositivo: {formatSize(info.used)} de {formatSize(info.quota)} disponibles.</p>}

      {/* Libros abiertos recomendados */}
      {recSubjects.length > 0 && (
        <section>
          <h2 className="mb-1 font-serif text-2xl">Libros gratuitos recomendados</h2>
          <p className="mb-4 text-sm text-parchment-dim">Libros de acceso abierto. Descarga el PDF desde el sitio oficial del editor y súbelo a tu biblioteca.</p>
          <div className="space-y-4">
            {recSubjects.map((sid) => {
              const s = getSubject(sid)!;
              return (
                <div key={sid}>
                  <p className="mb-2 flex items-center gap-2 text-sm font-semibold">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: s.accent }} /> {s.name}
                  </p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {OPEN_BOOKS[sid]!.map((b) => (
                      <div key={b.title} className="card flex gap-3 p-4">
                        <BookOpen size={20} className="mt-0.5 shrink-0" style={{ color: s.accent }} />
                        <div className="min-w-0 flex-1">
                          <p className="font-medium leading-snug">{b.title}</p>
                          <p className="text-xs text-parchment-dim">{b.author}</p>
                          <p className="mt-1 text-sm text-parchment/85">{b.note}</p>
                          <a href={`https://www.google.com/search?q=${encodeURIComponent(b.query)}`} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-accent-deep">
                            <Search size={14} /> Buscar PDF oficial
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      <Sheet open={pending.length > 0} onClose={() => setPending([])} title={pending.length > 1 ? `Subir ${pending.length} PDF` : "Subir PDF"}>
        <div className="space-y-4">
          {pending.length === 1 ? (
            <label className="block">
              <span className="mb-1.5 block text-sm text-parchment-dim">Título</span>
              <input className="input" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            </label>
          ) : (
            <ul className="max-h-32 space-y-1 overflow-auto text-sm text-parchment-dim">
              {pending.map((f) => (
                <li key={f.name} className="truncate">
                  {f.name}
                </li>
              ))}
            </ul>
          )}
          <label className="block">
            <span className="mb-1.5 block text-sm text-parchment-dim">Materia</span>
            <select className="input" value={form.subjectId} onChange={(e) => setForm({ ...form, subjectId: e.target.value as SubjectId | "general", topicId: "" })}>
              {subjects.map((s) => (
                <option key={s} value={s}>
                  {getSubject(s)?.name}
                </option>
              ))}
              <option value="general">General</option>
            </select>
          </label>
          {chosenSubject && (
            <label className="block">
              <span className="mb-1.5 block text-sm text-parchment-dim">Tema (opcional)</span>
              <select className="input" value={form.topicId} onChange={(e) => setForm({ ...form, topicId: e.target.value })}>
                <option value="">Toda la materia</option>
                {chosenSubject.topics.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.title}
                  </option>
                ))}
              </select>
            </label>
          )}
          <Button full onClick={save} disabled={busy}>
            {busy ? "Guardando…" : "Guardar en mi biblioteca"}
          </Button>
        </div>
      </Sheet>

      <AnimatePresence>{open && <Viewer book={open} onClose={() => (setOpen(null), void refresh())} />}</AnimatePresence>
    </div>
  );
}
