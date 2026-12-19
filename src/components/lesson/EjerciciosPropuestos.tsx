"use client";

import clsx from "clsx";
import { ChevronDown, Download, Eye, EyeOff, FileText } from "lucide-react";
import { useEffect, useState } from "react";
import type { Ejercicio, EjerciciosMateria } from "@/lib/data/ejercicios/types";

/** Cada materia carga sus ejercicios solo cuando hace falta (no pesan en el resto de la app). */
const LOADERS: Record<string, () => Promise<EjerciciosMateria>> = {
  calculo: () => import("@/lib/data/ejercicios/calculo").then((m) => m.EJ_CALCULO),
  fisica: () => import("@/lib/data/ejercicios/fisica").then((m) => m.EJ_FISICA),
  quimica: () => import("@/lib/data/ejercicios/quimica").then((m) => m.EJ_QUIMICA),
  circuitos: () => import("@/lib/data/ejercicios/circuitos").then((m) => m.EJ_CIRCUITOS),
  programacion: () => import("@/lib/data/ejercicios/programacion").then((m) => m.EJ_PROGRAMACION),
  dibujo: () => import("@/lib/data/ejercicios/dibujo").then((m) => m.EJ_DIBUJO),
  ingles: () => import("@/lib/data/ejercicios/ingles").then((m) => m.EJ_INGLES),
};

const NIVELES = [
  { n: 1, label: "Básico", hint: "Aplicación directa", color: "#5E9E6A" },
  { n: 2, label: "Intermedio", hint: "Varios pasos", color: "#C9A54E" },
  { n: 3, label: "Tipo parcial / final", hint: "Como en un examen universitario", color: "#C8553D" },
] as const;

const esc = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Documento para descargar: se abre en cualquier navegador y se puede imprimir o guardar como PDF. */
function documento(materia: string, tema: string, lista: Ejercicio[]) {
  let k = 0;
  const bloques = NIVELES.map((nv) => {
    const items = lista.filter((e) => e.nivel === nv.n);
    if (!items.length) return "";
    return `<h2 style="border-color:${nv.color}">${nv.label} <small>${nv.hint}</small></h2><ol start="${k + 1}">${items
      .map((e) => {
        k++;
        return `<li><pre>${esc(e.enunciado)}</pre></li>`;
      })
      .join("")}</ol>`;
  }).join("");
  const respuestas = lista.map((e, i) => `<li value="${i + 1}"><pre>${esc(e.respuesta)}</pre></li>`).join("");
  return `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>Ejercicios · ${esc(tema)}</title>
<style>
body{font-family:Georgia,'Times New Roman',serif;color:#2b2622;max-width:780px;margin:32px auto;padding:0 24px;line-height:1.5}
header{border-bottom:2px solid #2b2622;margin-bottom:18px;padding-bottom:8px}
header p{margin:0;color:#6e655c;font-size:14px}h1{margin:4px 0 0;font-size:28px}
h2{font-size:19px;border-left:6px solid;padding-left:10px;margin-top:28px}h2 small{font-weight:normal;color:#7a7065;font-size:13px}
ol{padding-left:28px}li{margin:10px 0;break-inside:avoid}pre{white-space:pre-wrap;font-family:inherit;margin:0}
li pre{font-size:15px}.resp{page-break-before:always}.resp li pre{font-size:13.5px;color:#4a433c}
.tip{background:#f4efe4;border-radius:8px;padding:8px 12px;font-size:13px;color:#5e554c}
@media print{.tip{display:none}body{margin:0 auto}}
</style></head><body>
<header><p>Lumen · ${esc(materia)}</p><h1>Ejercicios propuestos: ${esc(tema)}</h1><p>${lista.length} ejercicios, del más fácil al tipo parcial o final universitario. Respuestas al final.</p></header>
<p class="tip">Para guardarlo como PDF: Imprimir → Guardar como PDF.</p>
${bloques}
<section class="resp"><h2 style="border-color:#2b2622">Respuestas</h2><ol>${respuestas}</ol></section>
</body></html>`;
}

export function EjerciciosPropuestos({ subjectId, subjectName, topicId, topicTitle }: { subjectId: string; subjectName: string; topicId: string; topicTitle: string }) {
  const [lista, setLista] = useState<Ejercicio[] | null>(null);
  const [abierto, setAbierto] = useState<number | null>(null);
  const [verResp, setVerResp] = useState(false);

  useEffect(() => {
    let vivo = true;
    LOADERS[subjectId]?.()
      .then((m) => vivo && setLista(m[topicId] ?? []))
      .catch(() => vivo && setLista([]));
    return () => {
      vivo = false;
    };
  }, [subjectId, topicId]);

  if (!LOADERS[subjectId] || (lista && lista.length === 0)) return null;

  const descargar = () => {
    if (!lista) return;
    const blob = new Blob([documento(subjectName, topicTitle, lista)], { type: "text/html;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `Ejercicios - ${topicTitle}.html`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  };

  return (
    <section className="card overflow-hidden">
      <div className="flex flex-wrap items-center gap-3 p-4">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent-deep">
          <FileText size={22} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-serif text-lg leading-tight">Ejercicios propuestos</p>
          <p className="text-xs text-parchment-dim">{lista ? `${lista.length} ejercicios · básico, intermedio y tipo parcial/final, con respuestas` : "Cargando…"}</p>
        </div>
        <button type="button" onClick={descargar} disabled={!lista} className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-on-accent disabled:opacity-50">
          <Download size={16} /> Descargar archivo
        </button>
      </div>
      {lista && (
        <div className="border-t border-line">
          {NIVELES.map((nv) => {
            const items = lista.map((e, i) => ({ e, i })).filter(({ e }) => e.nivel === nv.n);
            if (!items.length) return null;
            const open = abierto === nv.n;
            return (
              <div key={nv.n} className="border-b border-line last:border-b-0">
                <button type="button" onClick={() => setAbierto(open ? null : nv.n)} className="flex w-full items-center gap-3 px-4 py-3 text-left">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: nv.color }} />
                  <span className="flex-1 text-sm font-semibold">
                    {nv.label} <span className="font-normal text-parchment-faint">· {items.length} ejercicios · {nv.hint}</span>
                  </span>
                  <ChevronDown size={16} className={clsx("transition", open && "rotate-180")} />
                </button>
                {open && (
                  <ol className="space-y-3 px-4 pb-4">
                    {items.map(({ e, i }) => (
                      <li key={i} className="rounded-xl bg-surface-2 p-3 text-sm">
                        <p className="whitespace-pre-wrap">
                          <span className="mr-1.5 font-semibold text-parchment-dim">{i + 1}.</span>
                          {e.enunciado}
                        </p>
                        {verResp && <p className="mt-2 whitespace-pre-wrap border-t border-line pt-2 text-parchment-dim">Respuesta: {e.respuesta}</p>}
                      </li>
                    ))}
                  </ol>
                )}
              </div>
            );
          })}
          <button type="button" onClick={() => setVerResp((v) => !v)} className="flex w-full items-center justify-center gap-1.5 px-4 py-2.5 text-xs text-parchment-dim hover:text-parchment">
            {verResp ? <EyeOff size={14} /> : <Eye size={14} />} {verResp ? "Ocultar respuestas" : "Mostrar respuestas"}
          </button>
        </div>
      )}
    </section>
  );
}
