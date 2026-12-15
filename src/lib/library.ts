"use client";

import type { SubjectId } from "./types";

/**
 * Biblioteca personal de PDF guardada en IndexedDB (en el dispositivo del estudiante).
 * localStorage no sirve para archivos grandes; IndexedDB sí admite cientos de MB.
 */
export interface BookMeta {
  id: string;
  subjectId: SubjectId | "general";
  topicId?: string;
  title: string;
  fileName: string;
  size: number;
  addedAt: string;
  lastOpened?: string;
}

const DB = "lumen-biblioteca";
const STORE = "books";

function open(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE, { keyPath: "id" });
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function tx<T>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await open();
  return new Promise((resolve, reject) => {
    const t = db.transaction(STORE, mode);
    const req = fn(t.objectStore(STORE));
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function listBooks(): Promise<BookMeta[]> {
  const all = (await tx<({ blob: Blob } & BookMeta)[]>("readonly", (s) => s.getAll())) ?? [];
  return all.map(({ blob: _blob, ...meta }) => meta).sort((a, b) => b.addedAt.localeCompare(a.addedAt));
}

export async function addBook(file: File, meta: Omit<BookMeta, "id" | "fileName" | "size" | "addedAt">): Promise<BookMeta> {
  const book: BookMeta = {
    ...meta,
    id: typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : String(Date.now()),
    fileName: file.name,
    size: file.size,
    addedAt: new Date().toISOString(),
  };
  await tx("readwrite", (s) => s.put({ ...book, blob: file }));
  // Pide al navegador que no borre estos datos por falta de espacio.
  void navigator.storage?.persist?.();
  return book;
}

export async function getBookBlob(id: string): Promise<Blob | undefined> {
  const rec = await tx<{ blob: Blob } & BookMeta>("readonly", (s) => s.get(id));
  if (rec) await tx("readwrite", (s) => s.put({ ...rec, lastOpened: new Date().toISOString() }));
  return rec?.blob;
}

export async function updateBook(id: string, patch: Partial<Pick<BookMeta, "title" | "subjectId" | "topicId">>) {
  const rec = await tx<{ blob: Blob } & BookMeta>("readonly", (s) => s.get(id));
  if (rec) await tx("readwrite", (s) => s.put({ ...rec, ...patch }));
}

export async function deleteBook(id: string) {
  await tx("readwrite", (s) => s.delete(id));
}

export async function storageInfo(): Promise<{ used: number; quota: number } | null> {
  const e = await navigator.storage?.estimate?.();
  return e?.usage != null && e.quota != null ? { used: e.usage, quota: e.quota } : null;
}

export const formatSize = (b: number) => (b > 1e6 ? `${(b / 1e6).toFixed(1)} MB` : `${Math.max(1, Math.round(b / 1e3))} KB`);
