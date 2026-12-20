"use client";

import clsx from "clsx";
import { useMemo, useState } from "react";
import { ELEMENTOS, type ElementoRow, type Familia } from "@/lib/data/tablaPeriodica";

/*
 * Tabla periódica interactiva para los temas de Química.
 * Modos: familias, grupos y periodos, electronegatividad y tamaño del átomo.
 * Al tocar un elemento se ven sus datos; en «comparar» se eligen dos y se ve qué enlace forman.
 */

export type PTMode = "familias" | "grupos" | "electronegatividad" | "radio";

const FAMILIA: Record<Familia, { name: string; color: string }> = {
  alcalino: { name: "Metales alcalinos", color: "#E8A87C" },
  alcalinoterreo: { name: "Alcalinotérreos", color: "#E9C46A" },
  transicion: { name: "Metales de transición", color: "#B8C4D6" },
  postransicion: { name: "Otros metales", color: "#A8C5B5" },
  metaloide: { name: "Metaloides", color: "#9CC5A1" },
  nometal: { name: "No metales", color: "#8EC3E6" },
  halogeno: { name: "Halógenos", color: "#7FB3D5" },
  noble: { name: "Gases nobles", color: "#C3A6D8" },
  lantanido: { name: "Lantánidos", color: "#E3B5C8" },
  actinido: { name: "Actínidos", color: "#D9A0B5" },
};

/** Número con coma decimal, como se escribe en español. */
const dec = (n: number | null | undefined, d?: number) => (n === null || n === undefined ? "—" : (d === undefined ? String(n) : n.toFixed(d)).replace(".", ","));

const METAL: Familia[] = ["alcalino", "alcalinoterreo", "transicion", "postransicion", "lantanido", "actinido"];

/** Escala de color de bajo (claro) a alto (intenso). */
function ramp(t: number) {
  const a = [252, 236, 200];
  const b = [200, 70, 50];
  const c = a.map((v, i) => Math.round(v + (b[i] - v) * Math.max(0, Math.min(1, t))));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
}

const GROUP_COLORS = ["#E07A5F", "#E9A23B", "#8FB996", "#5DA9A6", "#6C8EBF", "#9C7BB5"];

function valence(e: ElementoRow): number | null {
  const [z, , , , , col, row] = e;
  if (row > 7) return null;
  if (z === 2) return 2;
  if (col <= 2) return col;
  if (col >= 13) return col - 10;
  return null; // transición: no es tan simple
}

function bondType(a: ElementoRow, b: ElementoRow): { kind: string; why: string } {
  const ma = METAL.includes(a[7]);
  const mb = METAL.includes(b[7]);
  if (a[7] === "noble" || b[7] === "noble") return { kind: "Casi no forman enlaces", why: "Los gases nobles ya tienen su capa externa llena: no necesitan ganar, perder ni compartir electrones." };
  if (ma && mb) return { kind: "Enlace metálico", why: "Dos metales: sus electrones de valencia se sueltan y forman un «mar» que comparten todos los átomos." };
  if (a[4] === null || b[4] === null) return { kind: "Sin dato", why: "Falta la electronegatividad de alguno de los dos." };
  const d = Math.abs(a[4] - b[4]);
  if (d > 1.7) return { kind: `Iónico (Δ = ${dec(d, 2)})`, why: "La diferencia es grande: el más electronegativo le quita electrones al otro y quedan dos iones de carga opuesta que se atraen." };
  if (d >= 0.4) return { kind: `Covalente polar (Δ = ${dec(d, 2)})`, why: "Comparten electrones, pero el más electronegativo los atrae más: queda un lado algo negativo (δ−) y otro algo positivo (δ+)." };
  return { kind: `Covalente no polar (Δ = ${dec(d, 2)})`, why: "Atraen los electrones casi igual: los comparten de forma pareja." };
}

export function PeriodicTable({ initialMode = "familias", compare = false, title, hint }: { initialMode?: PTMode; compare?: boolean; title?: string; hint?: string }) {
  const [mode, setMode] = useState<PTMode>(initialMode);
  const [sel, setSel] = useState<number[]>([]);
  const [hiCol, setHiCol] = useState<number | null>(null);
  const [hiRow, setHiRow] = useState<number | null>(null);

  const enRange = useMemo(() => {
    const v = ELEMENTOS.map((e) => e[4]).filter((x): x is number => x !== null);
    return [Math.min(...v), Math.max(...v)] as const;
  }, []);
  const radRange = useMemo(() => {
    const v = ELEMENTOS.filter((e) => e[6] <= 7).map((e) => e[8]).filter((x): x is number => x !== null);
    return [Math.min(...v), Math.max(...v)] as const;
  }, []);

  const colorOf = (e: ElementoRow) => {
    if (mode === "familias") return FAMILIA[e[7]].color;
    if (mode === "electronegatividad") return e[4] === null ? "#E5E2DC" : ramp((e[4] - enRange[0]) / (enRange[1] - enRange[0]));
    if (mode === "radio") return e[8] === null ? "#E5E2DC" : ramp((e[8] - radRange[0]) / (radRange[1] - radRange[0]));
    // grupos: cada columna con su color
    return e[6] > 7 ? "#ECE8E1" : `${GROUP_COLORS[(e[5] - 1) % GROUP_COLORS.length]}55`;
  };

  const tap = (z: number) => {
    if (compare) setSel((s) => (s.includes(z) ? s.filter((x) => x !== z) : [...s, z].slice(-2)));
    else setSel((s) => (s[0] === z ? [] : [z]));
  };

  const picked = sel.map((z) => ELEMENTOS[z - 1]);
  const MODES: [PTMode, string][] = [
    ["familias", "Familias"],
    ["grupos", "Grupos y periodos"],
    ["electronegatividad", "Electronegatividad"],
    ["radio", "Tamaño del átomo"],
  ];

  return (
    <div className="card overflow-hidden p-4">
      {title && <p className="font-serif text-xl leading-tight">{title}</p>}
      {hint && <p className="mt-1 text-sm text-parchment-dim">{hint}</p>}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {MODES.map(([k, label]) => (
          <button key={k} onClick={() => setMode(k)} className={clsx("rounded-full px-3 py-1.5 text-xs font-semibold transition", mode === k ? "bg-accent text-on-accent" : "bg-surface-2 text-parchment-dim hover:text-parchment")}>
            {label}
          </button>
        ))}
      </div>

      <div className="mt-3 overflow-x-auto pb-2">
        <div className="relative min-w-[640px]">
          {/* tendencias: flechas del mismo color que su texto */}
          {mode === "electronegatividad" && (
            <p className="mb-1 text-xs font-semibold" style={{ color: "rgb(200,70,50)" }}>
              → aumenta hacia la derecha y ↑ hacia arriba. El campeón es el flúor (F, 3,98).
            </p>
          )}
          {mode === "radio" && (
            <p className="mb-1 text-xs font-semibold" style={{ color: "rgb(200,70,50)" }}>
              ← más grande hacia la izquierda y ↓ hacia abajo: cada periodo suma una capa de electrones.
            </p>
          )}
          <div className="grid gap-[2px]" style={{ gridTemplateColumns: "26px repeat(18, minmax(0, 1fr))" }}>
            {/* encabezado de grupos */}
            <span />
            {Array.from({ length: 18 }, (_, i) => (
              <button
                key={`g${i}`}
                onClick={() => (setMode("grupos"), setHiCol(hiCol === i + 1 ? null : i + 1), setHiRow(null))}
                className="text-center text-[9px] font-bold"
                style={{ color: mode === "grupos" ? GROUP_COLORS[i % GROUP_COLORS.length] : "rgb(var(--text-faint))" }}
                title={`Grupo ${i + 1}`}
              >
                {i + 1}
              </button>
            ))}
            {[1, 2, 3, 4, 5, 6, 7, 0, 9, 10].map((row) =>
              row === 0 ? (
                <span key="gap" className="col-span-full h-2" />
              ) : (
                <Row key={row} row={row} />
              ),
            )}
          </div>
          {mode === "grupos" && (
            <p className="mt-2 text-xs">
              <b style={{ color: GROUP_COLORS[0] }}>Columna = grupo</b>: mismos electrones de valencia, se comportan parecido. <b className="text-accent-deep">Fila = periodo</b>: mismo número de capas. Toca un número para resaltar su grupo o periodo.
            </p>
          )}
        </div>
      </div>

      {mode === "familias" && (
        <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[11px]">
          {(Object.keys(FAMILIA) as Familia[]).map((f) => (
            <span key={f} className="inline-flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-sm" style={{ background: FAMILIA[f].color }} /> {FAMILIA[f].name}
            </span>
          ))}
        </div>
      )}

      {/* detalle del elemento o comparación */}
      {compare ? (
        <div className="mt-3 rounded-xl bg-surface-2 p-3 text-sm">
          {picked.length < 2 ? (
            <p className="text-parchment-dim">Toca dos elementos para ver qué enlace forman. {picked[0] ? `Elegiste ${picked[0][2]} (${picked[0][1]}).` : ""}</p>
          ) : (
            (() => {
              const r = bondType(picked[0], picked[1]);
              return (
                <>
                  <p>
                    <b>
                      {picked[0][2]} ({picked[0][1]}, {dec(picked[0][4])}) + {picked[1][2]} ({picked[1][1]}, {dec(picked[1][4])})
                    </b>
                  </p>
                  <p className="mt-1 font-semibold text-accent-deep">{r.kind}</p>
                  <p className="mt-1 text-parchment-dim">{r.why}</p>
                </>
              );
            })()
          )}
        </div>
      ) : (
        picked[0] && <Detail e={picked[0]} />
      )}
    </div>
  );

  function Row({ row }: { row: number }) {
    const cells = ELEMENTOS.filter((e) => e[6] === row);
    const label = row <= 7 ? String(row) : row === 9 ? "La" : "Ac";
    return (
      <>
        <button
          onClick={() => row <= 7 && (setMode("grupos"), setHiRow(hiRow === row ? null : row), setHiCol(null))}
          className="text-right text-[9px] font-bold text-accent-deep"
          title={row <= 7 ? `Periodo ${row}` : row === 9 ? "Lantánidos" : "Actínidos"}
        >
          {label}
        </button>
        {Array.from({ length: 18 }, (_, i) => {
          const e = cells.find((c) => c[5] === i + 1);
          if (!e) return <span key={i} />;
          const on = sel.includes(e[0]);
          const dim = (hiCol !== null && e[5] !== hiCol) || (hiRow !== null && e[6] !== hiRow);
          return (
            <button
              key={i}
              onClick={() => tap(e[0])}
              className={clsx("relative aspect-square rounded-[4px] text-center leading-none transition", on && "ring-2 ring-accent-deep", dim && "opacity-25")}
              style={{ background: colorOf(e) }}
              title={`${e[2]} · Z = ${e[0]}`}
            >
              <span className="absolute left-0.5 top-0.5 text-[6.5px] text-[#3A3530]/70">{e[0]}</span>
              <span className="block pt-[30%] text-[11px] font-bold text-[#2B2A3A]">{e[1]}</span>
              {mode === "electronegatividad" && e[4] !== null && <span className="block text-[6.5px] text-[#2B2A3A]/80">{dec(e[4])}</span>}
            </button>
          );
        })}
      </>
    );
  }
}

function Detail({ e }: { e: ElementoRow }) {
  const [z, sym, name, mass, en, col, row, fam] = e;
  const v = valence(e);
  const n = Math.round(mass) - z;
  return (
    <div className="mt-3 grid gap-3 rounded-xl bg-surface-2 p-3 text-sm sm:grid-cols-[auto_1fr]">
      <div className="grid h-20 w-20 place-items-center rounded-xl text-center" style={{ background: FAMILIA[fam].color }}>
        <span className="text-[10px] text-[#3A3530]">{z}</span>
        <span className="-mt-2 text-2xl font-bold text-[#2B2A3A]">{sym}</span>
        <span className="-mt-2 text-[10px] text-[#3A3530]">{dec(mass)}</span>
      </div>
      <div className="space-y-0.5">
        <p className="font-serif text-lg">
          {name} <span className="text-sm text-parchment-dim">· {FAMILIA[fam].name}</span>
        </p>
        <p>
          <b>{z} protones</b> y, si es neutro, <b>{z} electrones</b>. El isótopo más común tiene unos <b>{n} neutrones</b> (masa ≈ {Math.round(mass)} − Z).
        </p>
        <p>
          Masa molar: <b>{dec(mass)} g/mol</b> · Electronegatividad: <b>{en === null ? "sin dato" : dec(en)}</b>
          {row <= 7 && (
            <>
              {" "}
              · Grupo <b>{col}</b>, periodo <b>{row}</b>
            </>
          )}
        </p>
        {v !== null && (
          <p className="text-parchment-dim">
            Tiene <b className="text-parchment">{v} electrones de valencia</b>: {z === 1 ? "suele compartirlo (como en el agua) o perderlo (H⁺)." : v >= 5 && v < 8 ? "tiende a ganar electrones." : v <= 3 ? "tiende a perderlos." : v === 4 ? "suele compartirlos." : "su capa externa está llena."}
          </p>
        )}
      </div>
    </div>
  );
}
