"use client";

import { Lightbulb } from "lucide-react";
import { getFormulario } from "@/lib/data/formulario";

/** Muestra «f_c» como f con subíndice c y «e^(−t/τ)» con exponente. */
function MathText({ s, plain }: { s: string; plain?: boolean }) {
  if (plain) return <>{s}</>;
  const out: React.ReactNode[] = [];
  const re = /_\{([^}]+)\}|_([A-Za-z0-9áéíóúñ]+(?:,[A-Za-z0-9áéíóúñ]+)?)|\^\(([^)]+)\)|\^([A-Za-z0-9+−-]+)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push(s.slice(last, m.index));
    if (m[1] || m[2]) out.push(<sub key={k++}>{m[1] ?? m[2]}</sub>);
    else out.push(<sup key={k++}>{m[3] ?? m[4]}</sup>);
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push(s.slice(last));
  return <>{out}</>;
}

/** Formulario del tema: todo lo que hace falta tener a mano para resolver sus ejercicios. */
export function Formulario({ topicId }: { topicId: string }) {
  const f = getFormulario(topicId);
  if (!f) return null;
  const t = f.titles ?? {};
  // en código e inglés el guion bajo y el ^ son texto, no subíndices
  const plain = topicId.startsWith("pro-") || topicId.startsWith("ing-");
  return (
    <div className="space-y-4">
      <p className="text-sm text-parchment-dim">Tenlo a mano al resolver los ejercicios: cada letra está explicada con su unidad.</p>

      <div className="card overflow-hidden p-0">
        <p className="border-b border-line px-4 py-3 font-serif text-lg">{t.formulas ?? "Fórmulas"}</p>
        <ul className="divide-y divide-line">
          {f.formulas.map((x, i) => (
            <li key={i} className="grid gap-1 px-4 py-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] sm:gap-4">
              <div>
                <p className="font-serif text-lg leading-snug text-accent-deep [overflow-wrap:anywhere]"><MathText s={x.f} plain={plain} /></p>
                <p className="text-xs font-semibold uppercase tracking-wide text-parchment-faint">{x.name}</p>
              </div>
              {x.vars && <p className="text-sm leading-relaxed text-parchment-dim"><MathText s={x.vars} plain={plain} /></p>}
            </li>
          ))}
        </ul>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {!!f.constants?.length && (
          <div className="card overflow-hidden p-0">
            <p className="border-b border-line px-4 py-3 font-serif text-lg">{t.constants ?? "Constantes y valores"}</p>
            <dl className="divide-y divide-line text-sm">
              {f.constants.map((c, i) => (
                <div key={i} className="flex flex-wrap justify-between gap-x-3 gap-y-0.5 px-4 py-2.5">
                  <dt className="text-parchment-dim">{c.name}</dt>
                  <dd className="font-semibold">{c.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
        {!!f.units?.length && (
          <div className="card overflow-hidden p-0">
            <p className="border-b border-line px-4 py-3 font-serif text-lg">{t.units ?? "Unidades y conversiones"}</p>
            <dl className="divide-y divide-line text-sm">
              {f.units.map((u, i) => (
                <div key={i} className="px-4 py-2.5">
                  <div className="flex flex-wrap justify-between gap-x-3">
                    <dt className="text-parchment-dim">{u.mag}</dt>
                    <dd className="font-semibold">{u.unit}</dd>
                  </div>
                  {u.note && <p className="mt-0.5 text-xs text-parchment-faint">{u.note}</p>}
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>

      {!!f.tips?.length && (
        <div className="rounded-2xl border border-accent/30 bg-accent-soft/60 p-4 text-sm">
          <p className="mb-2 flex items-center gap-2 font-semibold text-accent-deep">
            <Lightbulb size={16} /> Para no equivocarte
          </p>
          <ul className="list-disc space-y-1 pl-5">
            {f.tips.map((x, i) => (
              <li key={i}>{x}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
