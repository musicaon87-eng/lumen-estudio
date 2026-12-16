"use client";

import clsx from "clsx";
import { GATE_IC, hk, pinHoles, sourceVolts, thermoC, type Build, type GateKind, type Part } from "@/lib/taller/board";
import { GATE_PINS, capFarads, fmtC, fmtI, fmtR, gateOut, ohmsOf, type Dyn, type PartReading, type SimResult } from "@/lib/taller/sim";

const CAP_UF = [1, 10, 47, 100, 470, 1000];
const CAP_V = [6.3, 10, 16, 25, 50];
const CAP_NF = [1, 10, 100, 470];
const FUSES = [0.1, 0.25, 0.5, 1, 2];
const ZENERS = [3.3, 5.1, 6.2, 12];

const n = (x: number, d = 2) => x.toLocaleString("es", { maximumFractionDigits: d });

function Chips<T extends number | string>({ values, value, onPick, fmt }: { values: T[]; value: T; onPick: (v: T) => void; fmt: (v: T) => string }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {values.map((v) => (
        <button key={String(v)} onClick={() => onPick(v)} className={clsx("rounded-full border px-2.5 py-1 font-mono text-xs", value === v ? "border-accent bg-accent-soft text-accent-deep" : "border-line")}>
          {fmt(v)}
        </button>
      ))}
    </div>
  );
}

function Slider({ label, value, shown, onChange, min = 0, max = 1, step = 0.01 }: { label: string; value: number; shown: string; onChange: (v: number) => void; min?: number; max?: number; step?: number }) {
  return (
    <label className="block">
      <span className="flex justify-between text-parchment-dim">
        <span>{label}</span>
        <b className="font-mono text-parchment">{shown}</b>
      </span>
      <input type="range" className="w-full" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} aria-label={label} />
    </label>
  );
}

function Stat({ k, v, hi }: { k: string; v: string; hi?: boolean }) {
  return (
    <div className={clsx("rounded-xl px-2 py-1.5 text-center", hi ? "bg-accent-soft" : "bg-ink")}>
      <p className="text-[0.68rem] text-parchment-dim">{k}</p>
      <p className="font-mono font-semibold">{v}</p>
    </div>
  );
}

/** Controles y lecturas propios de cada pieza nueva en el inspector. */
export function ExtraControls({ part, rd, sim, build, dyn, update }: { part: Part; rd?: PartReading; sim: SimResult; build: Build; dyn: Dyn; update: (p: Partial<Part>) => void }) {
  const netsOf = (p: Part) => pinHoles(p).map((h) => sim.holeNet[hk(h.c, h.r)]);
  switch (part.type) {
    case "portapilas":
      return (
        <div>
          <p className="mb-1 text-parchment-dim">
            Pilas AA en serie: <b className="font-mono text-parchment">{part.value} × 1,5 V = {n(sourceVolts(part), 1)} V</b>
          </p>
          <Chips values={[2, 3, 4]} value={part.value} onPick={(v) => update({ value: v })} fmt={(v) => `${v} pilas`} />
        </div>
      );
    case "ldr":
      return (
        <div className="space-y-2">
          <Slider label="☀ Luz que recibe" value={part.pos ?? 0.7} shown={(part.pos ?? 0.7) < 0.2 ? "oscuro" : (part.pos ?? 0.7) > 0.8 ? "sol" : `${Math.round((part.pos ?? 0.7) * 100)} %`} onChange={(v) => update({ pos: v })} />
          <p className="text-xs text-parchment-dim">
            Resistencia ahora: <b className="font-mono text-parchment">{fmtR(ohmsOf(part))}</b> — más luz, menos resistencia.
          </p>
        </div>
      );
    case "termistor":
      return (
        <div className="space-y-2">
          <Slider label="🌡 Temperatura" value={part.pos ?? 0.25} shown={`${thermoC(part.pos ?? 0.25)} °C`} onChange={(v) => update({ pos: v })} />
          <p className="text-xs text-parchment-dim">
            Resistencia ahora: <b className="font-mono text-parchment">{fmtR(ohmsOf(part))}</b> (10 kΩ a 25 °C). Más calor, menos resistencia.
          </p>
        </div>
      );
    case "fusible":
      return (
        <div>
          <p className="mb-1 text-parchment-dim">Se funde sobre:</p>
          <Chips values={FUSES} value={part.value} onPick={(v) => update({ value: v })} fmt={(v) => (v >= 1 ? `${v} A` : `${v * 1000} mA`)} />
        </div>
      );
    case "zener":
      return (
        <div>
          <p className="mb-1 text-parchment-dim">Voltaje zener (Vz):</p>
          <Chips values={ZENERS} value={part.value} onPick={(v) => update({ value: v })} fmt={(v) => `${n(v, 1)} V`} />
        </div>
      );
    case "capacitor":
      return (
        <div className="space-y-2">
          <div>
            <p className="mb-1 text-parchment-dim">
              Capacidad: <b className="font-mono text-parchment">{fmtC(capFarads(part))}</b>
            </p>
            <Chips values={CAP_UF} value={part.value} onPick={(v) => update({ value: v })} fmt={(v) => `${v} µF`} />
          </div>
          <div>
            <p className="mb-1 text-parchment-dim">Voltaje máximo (impreso en el cuerpo):</p>
            <Chips values={CAP_V} value={part.vmax ?? 25} onPick={(v) => update({ vmax: v })} fmt={(v) => `${n(v, 1)} V`} />
          </div>
          <CapStats part={part} rd={rd} build={build} sim={sim} />
        </div>
      );
    case "ceramico":
      return (
        <div className="space-y-2">
          <div>
            <p className="mb-1 text-parchment-dim">
              Capacidad: <b className="font-mono text-parchment">{fmtC(capFarads(part))}</b>
            </p>
            <Chips values={CAP_NF} value={part.value} onPick={(v) => update({ value: v })} fmt={(v) => `${v} nF`} />
          </div>
          <CapStats part={part} rd={rd} build={build} sim={sim} />
        </div>
      );
    case "transistor": {
      const ib = Number(rd?.extra?.ib ?? 0),
        ic = Number(rd?.extra?.ic ?? 0);
      const mode = Number(rd?.extra?.mode ?? 0);
      return (
        <div className="space-y-2">
          <div className="grid grid-cols-3 gap-2">
            <Stat k="Ib (base)" v={fmtI(ib)} />
            <Stat k="Ic (colector)" v={fmtI(ic)} />
            <Stat k="Estado" v={["corte", "activa", "saturado"][mode]} hi={mode === 2} />
          </div>
          <p className="text-xs text-parchment-dim">Ic = β·Ib con β ≈ 100 hasta que el transistor se satura: entonces actúa como un interruptor cerrado (Vce ≈ 0,2 V).</p>
        </div>
      );
    }
    case "rele":
      return (
        <div className="grid grid-cols-3 gap-2">
          <Stat k="Bobina" v={fmtI(Math.abs(rd?.i ?? 0))} />
          <Stat k="Contacto" v={rd?.on ? "COM–NO" : "COM–NC"} hi={!!rd?.on} />
          <Stat k="Atrae con" v="≥ 25 mA" />
        </div>
      );
    case "motor":
      return (
        <div className="grid grid-cols-3 gap-2">
          <Stat k="Corriente" v={fmtI(Math.abs(rd?.i ?? 0))} />
          <Stat k="Velocidad" v={rd?.on ? `${Math.round((rd.brightness ?? 0) * 100)} %` : "detenido"} hi={!!rd?.on} />
          <Stat k="Potencia" v={`${n(Math.abs(rd?.p ?? 0), 2)} W`} />
        </div>
      );
    case "ledrgb": {
      const ex = rd?.extra ?? {};
      return (
        <div className="grid grid-cols-3 gap-2">
          <Stat k="Rojo" v={fmtI(Number(ex.ir ?? 0))} />
          <Stat k="Verde" v={fmtI(Number(ex.ig ?? 0))} />
          <Stat k="Azul" v={fmtI(Number(ex.ib ?? 0))} />
        </div>
      );
    }
    case "ic7805": {
      const ns = netsOf(part);
      const vin = rd?.v ?? 0;
      const vout = Number(rd?.extra?.vout ?? 0);
      return (
        <div className="space-y-2">
          <div className="grid grid-cols-3 gap-2">
            <Stat k="Entra (IN)" v={`${n(vin, 1)} V`} />
            <Stat k="Sale (OUT)" v={`${n(vout, 2)} V`} hi={Math.abs(vout - 5) < 0.1} />
            <Stat k="Calor" v={`${n(Math.max(0, vin - vout) * Math.abs(rd?.i ?? 0) * 1000, 0)} mW`} />
          </div>
          <p className="text-xs text-parchment-dim">Patas, con las letras hacia ti: IN – GND – OUT. Necesita al menos 7 V de entrada. ({ns.length} patas)</p>
        </div>
      );
    }
    case "logica":
      return <GatePanel part={part} rd={rd} update={update} />;
    case "ic555":
      return <Panel555 part={part} rd={rd} sim={sim} build={build} dyn={dyn} />;
    case "lm358": {
      const ns = netsOf(part);
      const gnd = ns[3];
      const vAt = (net: string) => {
        // voltaje de un net: buscarlo en las lecturas no es directo; se aproxima con las piezas conectadas
        return netVolt(net, build, sim) - netVolt(gnd, build, sim);
      };
      const vp = vAt(ns[2]),
        vm = vAt(ns[1]);
      return (
        <div className="space-y-2">
          <div className="grid grid-cols-3 gap-2">
            <Stat k="V+ (pata 3)" v={`${n(vp)} V`} hi={vp > vm} />
            <Stat k="V− (pata 2)" v={`${n(vm)} V`} hi={vm >= vp} />
            <Stat k="Salida A" v={rd?.extra?.oa ? "alta" : "baja"} hi={!!rd?.extra?.oa} />
          </div>
          <p className="text-xs text-parchment-dim">Comparador: si V+ &gt; V− la salida sube casi a VCC; si no, baja a 0 V. Es la base de alarmas y termostatos.</p>
        </div>
      );
    }
    default:
      return null;
  }
}

/** Voltaje de un net respecto al − de la batería, deducido de las lecturas de las piezas. */
function netVolt(net: string, build: Build, sim: SimResult): number {
  const bat = build.parts.find((p) => p.type === "bateria" || p.type === "portapilas");
  if (!bat) return 0;
  const g = pinHoles(bat).map((h) => sim.holeNet[hk(h.c, h.r)]);
  if (net === g[1]) return 0;
  const known = new Map<string, number>([[g[1], 0]]);
  if (sim.readings[bat.id]) known.set(g[0], sim.readings[bat.id].v);
  // propagar por piezas de 2 patas con lectura v = V(p1) − V(p2)
  for (let k = 0; k < 8 && !known.has(net); k++) {
    for (const p of build.parts) {
      const ns = pinHoles(p).map((h) => sim.holeNet[hk(h.c, h.r)]);
      const rd = sim.readings[p.id];
      if (!rd || ns.length !== 2) continue;
      if (known.has(ns[1]) && !known.has(ns[0])) known.set(ns[0], known.get(ns[1])! + rd.v);
      else if (known.has(ns[0]) && !known.has(ns[1])) known.set(ns[1], known.get(ns[0])! - rd.v);
    }
  }
  return known.get(net) ?? 0;
}

function CapStats({ part, rd, build, sim }: { part: Part; rd?: PartReading; build: Build; sim: SimResult }) {
  const C = capFarads(part);
  const v = Math.abs(rd?.v ?? 0);
  const bat = build.parts.find((p) => p.type === "bateria" || p.type === "portapilas");
  const vb = bat ? sourceVolts(bat) : 9;
  // resistencia en serie con el capacitor (la primera resistencia unida a su pata +)
  const ns = pinHoles(part).map((h) => sim.holeNet[hk(h.c, h.r)]);
  const r = build.parts.find((p) => p.type === "resistencia" && pinHoles(p).some((h) => ns.includes(sim.holeNet[hk(h.c, h.r)])));
  const tau = r ? r.value * C : 0;
  return (
    <div className="space-y-2">
      <div className="grid grid-cols-3 gap-2">
        <Stat k="Voltaje" v={`${n(v)} V`} />
        <Stat k="Carga" v={`${Math.round(Math.min(100, (v / vb) * 100))} %`} hi={v / vb > 0.63} />
        <Stat k="Corriente" v={fmtI(Math.abs(rd?.i ?? 0))} />
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-parchment/10">
        <div className="h-full rounded-full bg-sky transition-[width]" style={{ width: `${Math.min(100, (v / vb) * 100)}%` }} />
      </div>
      {r && (
        <p className="text-xs text-parchment-dim">
          Constante de tiempo con {fmtR(r.value)}: τ = R·C = {fmtR(r.value)} × {fmtC(C)} = <b className="text-parchment">{n(tau, tau < 0.1 ? 4 : 2)} s</b>. En 1 τ llega al 63 % y en 5 τ queda casi lleno.
        </p>
      )}
    </div>
  );
}

function GatePanel({ part, rd, update }: { part: Part; rd?: PartReading; update: (p: Partial<Part>) => void }) {
  const kind = part.gate ?? "AND";
  const outs = GATE_PINS.map((_, k) => !!rd?.extra?.[`y${k}`]);
  return (
    <div className="space-y-2">
      <div>
        <p className="mb-1 text-parchment-dim">Chip (mismo encapsulado y patas):</p>
        <Chips values={["AND", "NAND", "OR"] as GateKind[]} value={kind} onPick={(v) => update({ gate: v })} fmt={(v) => `${GATE_IC[v]} · ${v}`} />
      </div>
      <table className="w-full text-center text-xs">
        <thead className="text-parchment-dim">
          <tr>
            <th className="py-1">A</th>
            <th>B</th>
            <th>Y = A {kind} B</th>
          </tr>
        </thead>
        <tbody className="font-mono">
          {[
            [false, false],
            [false, true],
            [true, false],
            [true, true],
          ].map(([a, b]) => (
            <tr key={`${a}${b}`} className="border-t border-line">
              <td className="py-1">{+a}</td>
              <td>{+b}</td>
              <td className={gateOut(kind, a, b) ? "font-bold text-accent-deep" : ""}>{+gateOut(kind, a, b)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="text-xs text-parchment-dim">
        Salidas ahora: {outs.map((o, k) => `Y${k + 1}=${+o}`).join(" · ")}. Alimentación: pata 14 a +5 V y pata 7 a −. {rd && rd.v > 6 ? "⚠ ¡Más de 6 V!" : ""}
      </p>
    </div>
  );
}

function Panel555({ part, rd, sim, build, dyn }: { part: Part; rd?: PartReading; sim: SimResult; build: Build; dyn: Dyn }) {
  const ns = pinHoles(part).map((h) => sim.holeNet[hk(h.c, h.r)]);
  const [gnd, trig, , , , thr, dis, vcc] = ns;
  const netsOfP = (p: Part) => pinHoles(p).map((h) => sim.holeNet[hk(h.c, h.r)]);
  const between = (a: string, b: string) => build.parts.find((p) => p.type === "resistencia" && !p.burned && netsOfP(p).includes(a) && netsOfP(p).includes(b) && a !== b);
  const R1 = between(vcc, dis);
  const R2 = between(dis, thr);
  const C = build.parts.find((p) => (p.type === "capacitor" || p.type === "ceramico") && !p.burned && netsOfP(p).includes(gnd) && (netsOfP(p).includes(thr) || netsOfP(p).includes(trig)));
  const e = dyn.edges[part.id] ?? [];
  const measured = e.length >= 3 ? (e.length - 1) / (e[e.length - 1] - e[0]) : 0;
  const f = R1 && R2 && C ? 1.44 / ((R1.value + 2 * R2.value) * capFarads(C)) : 0;
  return (
    <div className="space-y-2">
      <div className="grid grid-cols-3 gap-2">
        <Stat k="Salida (pata 3)" v={rd?.extra?.q ? "ALTA" : "baja"} hi={!!rd?.extra?.q} />
        <Stat k="f teórica" v={f ? `${n(f)} Hz` : "—"} />
        <Stat k="f medida" v={measured ? `${n(measured)} Hz` : "…"} />
      </div>
      {f ? (
        <p className="rounded-xl bg-accent-soft px-3 py-2 text-xs">
          <b>f = 1,44 / ((R1 + 2·R2)·C)</b> = 1,44 / (({fmtR(R1!.value)} + 2 × {fmtR(R2!.value)}) × {fmtC(capFarads(C!))}) = <b>{n(f)} Hz</b> · enciende el {Math.round(((R1!.value + R2!.value) / (R1!.value + 2 * R2!.value)) * 100)} % del tiempo.
          {f > 25 && " A más de ~25 Hz el ojo ya no ve el parpadeo."}
        </p>
      ) : (
        <p className="text-xs text-parchment-dim">Para que oscile (modo astable): R1 entre VCC (pata 8) y DIS (7), R2 entre DIS (7) y THR (6), las patas 6 y 2 unidas, y un capacitor de la pata 2 al −.</p>
      )}
      <p className="text-xs text-parchment-dim">Cambia R2 o el capacitor y mira cómo cambia el ritmo. VCC: {n(rd?.v ?? 0, 1)} V.</p>
    </div>
  );
}

