"use client";

import clsx from "clsx";
import { Hammer, Play, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";

/* --------------------------------------------------------------- datos de los chips */
type Chip = { id: string; name: string; pins: { n: string; d: string }[]; what: string };
const CHIPS: Chip[] = [
  {
    id: "555",
    name: "NE555",
    what: "Temporizador: genera pulsos y parpadeos.",
    pins: [
      { n: "GND", d: "Al negativo (−)." },
      { n: "TRIG", d: "Disparo: si baja de 1/3 de VCC, la salida se pone en alto." },
      { n: "OUT", d: "Salida: aquí conectas el LED (con resistencia) o el zumbador." },
      { n: "RESET", d: "Reinicio: en bajo apaga la salida. Normalmente va al +." },
      { n: "CTRL", d: "Control: casi siempre un capacitor de 10 nF a tierra (o libre)." },
      { n: "THR", d: "Umbral: si sube de 2/3 de VCC, la salida se pone en bajo." },
      { n: "DIS", d: "Descarga: descarga el capacitor cuando la salida está en bajo." },
      { n: "VCC", d: "Alimentación: de 4,5 a 16 V." },
    ],
  },
  {
    id: "358",
    name: "LM358",
    what: "Dos amplificadores operacionales (comparan o amplifican).",
    pins: [
      { n: "OUT A", d: "Salida del amplificador A." },
      { n: "IN− A", d: "Entrada inversora del A." },
      { n: "IN+ A", d: "Entrada no inversora del A." },
      { n: "GND", d: "Negativo." },
      { n: "IN+ B", d: "Entrada no inversora del B." },
      { n: "IN− B", d: "Entrada inversora del B." },
      { n: "OUT B", d: "Salida del amplificador B." },
      { n: "VCC", d: "Alimentación: 3 a 32 V." },
    ],
  },
  {
    id: "7408",
    name: "74HC08",
    what: "Cuatro compuertas AND de 2 entradas.",
    pins: [
      { n: "1A", d: "Entrada A de la compuerta 1." },
      { n: "1B", d: "Entrada B de la compuerta 1." },
      { n: "1Y", d: "Salida de la compuerta 1." },
      { n: "2A", d: "Entrada A de la compuerta 2." },
      { n: "2B", d: "Entrada B de la compuerta 2." },
      { n: "2Y", d: "Salida de la compuerta 2." },
      { n: "GND", d: "Negativo." },
      { n: "3Y", d: "Salida de la compuerta 3." },
      { n: "3A", d: "Entrada A de la compuerta 3." },
      { n: "3B", d: "Entrada B de la compuerta 3." },
      { n: "4Y", d: "Salida de la compuerta 4." },
      { n: "4A", d: "Entrada A de la compuerta 4." },
      { n: "4B", d: "Entrada B de la compuerta 4." },
      { n: "VCC", d: "Alimentación: 5 V (máximo 6 V)." },
    ],
  },
];

/** Dibujo de un DIP visto desde arriba; resalta pines numerados hasta `upTo`. */
function DipTop({ chip, upTo, sel, onPick }: { chip: Chip; upTo: number; sel: number | null; onPick: (i: number) => void }) {
  const n = chip.pins.length;
  const half = n / 2;
  const W = 300,
    step = 220 / half,
    x0 = 40;
  const pos = (i: number) => (i < half ? { x: x0 + step * (i + 0.5), y: 128, lab: 150 } : { x: x0 + step * (n - 1 - i + 0.5), y: 32, lab: 16 });
  return (
    <svg viewBox={`0 0 ${W} 166`} className="h-auto w-full" role="img" aria-label={`Integrado ${chip.name} visto desde arriba`}>
      <rect x={x0} y={44} width={220} height={74} rx={5} fill="#2a2a2d" />
      <path d={`M${x0} 68 A13 13 0 0 1 ${x0} 94`} fill="#4a4a4f" />
      <circle cx={x0 + 16} cy={104} r={4.5} fill="#4a4a4f" />
      <text x={x0 + 118} y={86} textAnchor="middle" fontSize={16} fontWeight={800} fill="#e8e8e8">
        {chip.name}
      </text>
      {chip.pins.map((p, i) => {
        const P = pos(i);
        const lit = i < upTo;
        const cur = i === upTo - 1;
        return (
          <g key={i} onClick={() => onPick(i)} style={{ cursor: "pointer" }}>
            <rect x={P.x - 6} y={i < half ? 118 : 30} width={12} height={16} rx={1.5} fill={sel === i ? "rgb(var(--accent))" : cur ? "#f2c14e" : "#c7cbd0"} />
            {lit && (
              <text x={P.x} y={i < half ? 160 : 24} textAnchor="middle" fontSize={11} fontWeight={800} fill={cur ? "#a07a10" : "rgb(var(--text))"}>
                {i + 1}
              </text>
            )}
            {lit && (
              <text x={P.x} y={i < half ? 112 : 58} textAnchor="middle" fontSize={7} fill="#cfcfcf">
                {p.n}
              </text>
            )}
          </g>
        );
      })}
      {upTo >= n && <path d={`M${x0 + 30} 140 H${x0 + 200} M${x0 + 214} 132 V30`} stroke="rgb(var(--accent-deep))" strokeWidth={1} strokeDasharray="3 3" fill="none" />}
    </svg>
  );
}

/** Cómo leer un integrado: muesca, pata 1 y conteo antihorario. */
export function IcReader() {
  const [chip, setChip] = useState(CHIPS[0]);
  const [upTo, setUpTo] = useState(CHIPS[0].pins.length);
  const [counting, setCounting] = useState(false);
  const [sel, setSel] = useState<number | null>(null);
  useEffect(() => {
    if (!counting) return;
    if (upTo >= chip.pins.length) {
      setCounting(false);
      return;
    }
    const t = window.setTimeout(() => setUpTo((u) => u + 1), 450);
    return () => window.clearTimeout(t);
  }, [counting, upTo, chip]);
  return (
    <div className="card p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-serif text-xl">¿Cuál es la pata 1?</h3>
        <div className="inline-flex flex-wrap rounded-full border border-line p-1 text-sm">
          {CHIPS.map((c) => (
            <button
              key={c.id}
              onClick={() => {
                setChip(c);
                setUpTo(c.pins.length);
                setSel(null);
              }}
              className={clsx("rounded-full px-3 py-1", chip.id === c.id ? "bg-accent text-on-accent" : "text-parchment-dim")}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>
      <ol className="mt-2 grid gap-1.5 text-sm">
        {["Pon el chip con la muesca (media luna) a la izquierda, mirándolo desde arriba.", "La pata 1 es la de abajo a la izquierda; a veces tiene un puntito encima.", "Cuenta en sentido antihorario: abajo de izquierda a derecha y luego arriba de derecha a izquierda."].map((t, i) => (
          <li key={t} className="flex gap-2 rounded-xl bg-ink px-3 py-2">
            <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent text-xs font-bold text-on-accent">{i + 1}</span>
            {t}
          </li>
        ))}
      </ol>
      <div className="mt-3 rounded-2xl bg-ink p-2">
        <DipTop chip={chip} upTo={upTo} sel={sel} onPick={setSel} />
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <button
          onClick={() => {
            setUpTo(0);
            setSel(null);
            setCounting(true);
          }}
          className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3.5 py-1.5 text-sm font-semibold text-on-accent"
        >
          <Play size={14} /> Contar las patas
        </button>
        <span className="text-sm text-parchment-dim">Toca una pata para ver para qué sirve.</span>
      </div>
      {sel !== null && (
        <p className="mt-3 rounded-2xl bg-accent-soft px-4 py-3 text-sm" aria-live="polite">
          <b>
            Pata {sel + 1} · {chip.pins[sel].n}:
          </b>{" "}
          {chip.pins[sel].d}
        </p>
      )}
      <p className="mt-2 text-xs text-parchment-dim">{chip.name}: {chip.what} En la protoboard, los integrados van «a caballo» sobre la canaleta central para que cada pata quede en una columna distinta.</p>
    </div>
  );
}

/* --------------------------------------------------------------- código impreso */
const CODES: { code: string; parts: { t: string; d: string }[] }[] = [
  { code: "NE555P", parts: [ { t: "NE", d: "Prefijo del fabricante; versión comercial (0 a 70 °C)." }, { t: "555", d: "El modelo: temporizador 555." }, { t: "P", d: "Encapsulado DIP de plástico (para protoboard)." } ] },
  { code: "SN74HC08N", parts: [ { t: "SN", d: "Fabricante: Texas Instruments." }, { t: "74", d: "Serie comercial (la 54 es militar, más resistente)." }, { t: "HC", d: "Familia CMOS rápida: funciona de 2 a 6 V." }, { t: "08", d: "Función: 4 compuertas AND de 2 entradas (00 = NAND, 32 = OR)." }, { t: "N", d: "Encapsulado DIP." } ] },
  { code: "LM7805CT", parts: [ { t: "LM", d: "Circuito lineal (analógico)." }, { t: "78", d: "Regulador de voltaje positivo (los 79 son negativos)." }, { t: "05", d: "Voltaje de salida: 5 V (7812 = 12 V)." }, { t: "C", d: "Rango de temperatura comercial." }, { t: "T", d: "Encapsulado TO-220, con aleta para disipador." } ] },
  { code: "LM358N", parts: [ { t: "LM", d: "Circuito lineal (analógico)." }, { t: "358", d: "Doble amplificador operacional que funciona con una sola batería." }, { t: "N", d: "Encapsulado DIP." } ] },
];
const SEG_COLORS = ["#2f6fd6", "#a07a10", "#2fa45a", "#c0392b", "#7a4ad6"];
/** Los mismos colores, más claros, para leerse sobre el chip negro. */
const SEG_LIGHT = ["#7fb0ff", "#f2c14e", "#7fdc9c", "#ff8a80", "#c3a6ff"];

export function PartNumberDecoder() {
  const [c, setC] = useState(0);
  const [seg, setSeg] = useState(0);
  const code = CODES[c];
  return (
    <div className="card p-5">
      <h3 className="font-serif text-xl">Descifra el código impreso</h3>
      <p className="mt-1 text-sm text-parchment-dim">El texto sobre el chip no es al azar: cada parte dice algo.</p>
      <div className="no-scrollbar mt-3 flex gap-1.5 overflow-x-auto">
        {CODES.map((x, i) => (
          <button
            key={x.code}
            onClick={() => {
              setC(i);
              setSeg(0);
            }}
            className={clsx("shrink-0 rounded-full border px-3 py-1 font-mono text-sm", c === i ? "border-accent bg-accent-soft text-accent-deep" : "border-line")}
          >
            {x.code}
          </button>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap justify-center gap-1 rounded-2xl bg-[#2a2a2d] px-4 py-5">
        {code.parts.map((p, i) => (
          <button key={p.t} onClick={() => setSeg(i)} className={clsx("rounded-md px-1.5 font-mono text-3xl font-black tracking-wide transition", seg === i ? "bg-white/15" : "")} style={{ color: SEG_LIGHT[i % SEG_LIGHT.length] }}>
            {p.t}
          </button>
        ))}
      </div>
      <ul className="mt-3 space-y-1.5">
        {code.parts.map((p, i) => (
          <li key={p.t} onClick={() => setSeg(i)} className={clsx("flex cursor-pointer gap-2 rounded-xl px-3 py-2 text-sm", seg === i ? "bg-accent-soft" : "")}>
            <b className="w-14 shrink-0 font-mono" style={{ color: SEG_COLORS[i % SEG_COLORS.length] }}>
              {p.t}
            </b>
            {p.d}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* --------------------------------------------------------------- compuertas */
type G = "AND" | "OR" | "NAND" | "XOR";
const GATE_INFO: Record<G, { chip: string; fn: (a: boolean, b: boolean) => boolean; life: string }> = {
  AND: { chip: "74HC08", fn: (a, b) => a && b, life: "Como dos interruptores en serie: la luz enciende solo si presionas los dos. Ejemplo: una prensa que exige usar las dos manos." },
  OR: { chip: "74HC32", fn: (a, b) => a || b, life: "Como dos interruptores en paralelo: basta con uno. Ejemplo: un timbre con botón en la puerta y en el patio." },
  NAND: { chip: "74HC00", fn: (a, b) => !(a && b), life: "Una AND con la salida invertida. Con solo NAND se puede construir cualquier otro circuito digital." },
  XOR: { chip: "74HC86", fn: (a, b) => a !== b, life: "Da 1 si las entradas son distintas. Ejemplo: la luz de una escalera con un interruptor arriba y otro abajo." },
};

function GateSymbol({ g, a, b, y }: { g: G; a: boolean; b: boolean; y: boolean }) {
  const S = "rgb(var(--text))";
  const body =
    g === "AND" || g === "NAND" ? (
      <path d="M70 20 H110 A40 40 0 0 1 110 100 H70 Z" fill="rgb(var(--surface))" stroke={S} strokeWidth={2.5} />
    ) : (
      <path d="M66 20 Q140 20 160 60 Q140 100 66 100 Q90 60 66 20 Z" fill="rgb(var(--surface))" stroke={S} strokeWidth={2.5} />
    );
  return (
    <svg viewBox="0 0 260 120" className="h-auto w-full" role="img" aria-label={`Compuerta ${g}`}>
      <path d="M10 40 H76 M10 80 H76" stroke={S} strokeWidth={2.5} />
      {g === "XOR" && <path d="M56 20 Q80 60 56 100" stroke={S} strokeWidth={2.5} fill="none" />}
      <circle cx={10} cy={40} r={6} fill={a ? "#2fa45a" : "rgb(var(--ink))"} stroke={S} />
      <circle cx={10} cy={80} r={6} fill={b ? "#2fa45a" : "rgb(var(--ink))"} stroke={S} />
      {body}
      {g === "NAND" && <circle cx={156} cy={60} r={6} fill="rgb(var(--surface))" stroke={S} strokeWidth={2.5} />}
      <path d="M162 60 H210" stroke={S} strokeWidth={2.5} />
      <circle cx={226} cy={60} r={16} fill={y ? "#ff5a4f" : "#5a3a3a"} opacity={y ? 1 : 0.6} />
      {y && <circle cx={226} cy={60} r={28} fill="#ff5a4f" opacity={0.25} />}
      <text x={110} y={66} textAnchor="middle" fontSize={14} fontWeight={800} fill={S}>
        {g}
      </text>
    </svg>
  );
}

export function GatePlayground() {
  const [g, setG] = useState<G>("AND");
  const [a, setA] = useState(false);
  const [b, setB] = useState(false);
  const info = GATE_INFO[g];
  const y = info.fn(a, b);
  return (
    <div className="card p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-serif text-xl">Compuertas lógicas: pruébalas</h3>
        <div className="inline-flex flex-wrap rounded-full border border-line p-1 text-sm">
          {(Object.keys(GATE_INFO) as G[]).map((k) => (
            <button key={k} onClick={() => setG(k)} className={clsx("rounded-full px-3 py-1", g === k ? "bg-accent text-on-accent" : "text-parchment-dim")}>
              {k}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-3 grid items-center gap-4 sm:grid-cols-[1.3fr_1fr]">
        <div>
          <div className="rounded-2xl bg-ink p-2">
            <GateSymbol g={g} a={a} b={b} y={y} />
          </div>
          <div className="mt-2 flex gap-2">
            {[
              ["A", a, setA],
              ["B", b, setB],
            ].map(([lab, v, set]) => (
              <button key={lab as string} onClick={() => (set as (x: boolean) => void)(!(v as boolean))} className={clsx("flex-1 rounded-xl border px-3 py-2 font-mono font-bold", v ? "border-accent bg-accent text-on-accent" : "border-line")}>
                {lab as string} = {v ? 1 : 0}
              </button>
            ))}
          </div>
        </div>
        <table className="w-full text-center text-sm">
          <thead className="text-parchment-dim">
            <tr>
              <th className="py-1">A</th>
              <th>B</th>
              <th>Y</th>
            </tr>
          </thead>
          <tbody className="font-mono">
            {[
              [false, false],
              [false, true],
              [true, false],
              [true, true],
            ].map(([x, z]) => (
              <tr key={`${x}${z}`} className={clsx("border-t border-line", x === a && z === b && "bg-accent-soft font-bold")}>
                <td className="py-1.5">{+x}</td>
                <td>{+z}</td>
                <td>{+info.fn(x, z)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed">
        <b>En la vida real:</b> {info.life}
      </p>
      <p className="mt-1 text-xs text-parchment-dim">
        Chip: {info.chip} (4 compuertas por chip). «1» = 5 V, «0» = 0 V. En el «Arma tu circuito» puedes usar el 74HC08, 74HC00 o 74HC32.
      </p>
    </div>
  );
}

/* --------------------------------------------------------------- calculadora del 555 */
const C_UF = [1, 10, 47, 100, 470, 1000];
const logR = (t: number) => Math.round(1000 * Math.pow(100, t) / 100) * 100; // 1 kΩ … 100 kΩ
const fmtR = (o: number) => (o >= 1000 ? `${(o / 1000).toLocaleString("es", { maximumFractionDigits: 1 })} kΩ` : `${o} Ω`);
const n2 = (x: number) => x.toLocaleString("es", { maximumFractionDigits: x < 10 ? 2 : 1 });

export function Calc555() {
  const [t1, setT1] = useState(0);
  const [t2, setT2] = useState(0.5);
  const [ci, setCi] = useState(2);
  const R1 = logR(t1),
    R2 = logR(t2),
    C = C_UF[ci] * 1e-6;
  const tHigh = 0.693 * (R1 + R2) * C,
    tLow = 0.693 * R2 * C;
  const f = 1.44 / ((R1 + 2 * R2) * C);
  const duty = (R1 + R2) / (R1 + 2 * R2);
  const [on, setOn] = useState(true);
  useEffect(() => {
    if (f > 15) return;
    const t = window.setTimeout(() => setOn((x) => !x), (on ? tHigh : tLow) * 1000);
    return () => window.clearTimeout(t);
  }, [on, tHigh, tLow, f]);
  const lit = f > 15 ? true : on;
  return (
    <div className="card p-5">
      <h3 className="font-serif text-xl">555 intermitente: calcula el parpadeo</h3>
      <p className="mt-1 text-sm text-parchment-dim">En modo astable el capacitor se carga por R1 + R2 y se descarga por R2. Mueve los valores y mira el LED.</p>
      <div className="mt-3 grid items-center gap-4 sm:grid-cols-[1fr_auto]">
        <div className="space-y-3">
          {[
            ["R1", t1, setT1, R1],
            ["R2", t2, setT2, R2],
          ].map(([lab, v, set, val]) => (
            <label key={lab as string} className="block">
              <span className="flex justify-between text-sm text-parchment-dim">
                <span>{lab as string}</span>
                <b className="font-mono text-parchment">{fmtR(val as number)}</b>
              </span>
              <input type="range" className="w-full" min={0} max={1} step={0.01} value={v as number} onChange={(e) => (set as (x: number) => void)(Number(e.target.value))} aria-label={lab as string} />
            </label>
          ))}
          <div>
            <p className="mb-1 text-sm text-parchment-dim">Capacitor C</p>
            <div className="flex flex-wrap gap-1.5">
              {C_UF.map((u, i) => (
                <button key={u} onClick={() => setCi(i)} className={clsx("rounded-full border px-2.5 py-1 font-mono text-xs", ci === i ? "border-accent bg-accent-soft text-accent-deep" : "border-line")}>
                  {u} µF
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="flex flex-col items-center gap-1">
          <div className="relative grid h-24 w-24 place-items-center">
            <span className="absolute inset-0 rounded-full blur-md" style={{ background: lit ? "rgba(255,90,79,0.35)" : "transparent" }} />
            <span className="relative h-12 w-12 rounded-full border-2 border-black/20" style={{ background: lit ? "#ff5a4f" : "#5a3a3a" }} />
          </div>
          <span className="text-xs text-parchment-dim">{f > 15 ? "parece fijo" : lit ? "encendido" : "apagado"}</span>
        </div>
      </div>
      <div className="mt-3 rounded-2xl bg-accent-soft px-4 py-3 text-sm">
        <p className="font-mono">
          f = 1,44 / ((R1 + 2·R2)·C) = 1,44 / (({fmtR(R1)} + 2 × {fmtR(R2)}) × {C_UF[ci]} µF)
        </p>
        <p className="mt-1 font-serif text-2xl text-accent-deep">{n2(f)} Hz</p>
        <p className="mt-1 text-xs text-parchment-dim">
          Encendido {n2(tHigh)} s · apagado {n2(tLow)} s · ciclo de trabajo {Math.round(duty * 100)} %. {f > 15 ? "Sobre ~15–25 Hz el ojo deja de ver el parpadeo." : ""}
        </p>
      </div>
      <button
        onClick={() => {
          window.dispatchEvent(new CustomEvent("lumen-taller-template", { detail: "555" }));
          document.getElementById("armar")?.scrollIntoView({ behavior: "smooth", block: "start" });
        }}
        className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-1.5 text-sm font-medium text-accent-deep"
      >
        <Hammer size={14} /> Ármalo en la protoboard
      </button>
      <button onClick={() => (setT1(0), setT2(0.5), setCi(2))} className="ml-2 mt-3 inline-flex items-center gap-1.5 text-sm text-parchment-dim">
        <RotateCcw size={14} /> Valores iniciales
      </button>
    </div>
  );
}
