"use client";

import clsx from "clsx";
import { CheckCircle2, Minus, Pause, Play, Plus, RotateCcw, Sparkles, Target, Wand2 } from "lucide-react";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
  ch1Period,
  ch2Period,
  displayedPeriod,
  fmtDiv,
  fmtF,
  fmtT,
  fmtV,
  fromPeriod,
  measure,
  nearestAtLeast,
  TDIVS,
  triggerPhase,
  VDIVS,
  type Ch2Mode,
  type Channel,
  type Coupling,
  type Edge,
  type GenSettings,
  type Wave,
} from "@/lib/data/taller/osciloscopio-sim";
import { bandPath, CH_COLORS, DIV, H, Screen, tracePath, useAnimTime, W, type Trace } from "./Screen";

const WAVES: { id: Wave; label: string }[] = [
  { id: "sine", label: "Seno" },
  { id: "square", label: "Cuadrada" },
  { id: "triangle", label: "Triangular" },
  { id: "saw", label: "Diente de sierra" },
];

const CH2_MODES: { id: Ch2Mode; label: string; what: string }[] = [
  { id: "rc", label: "Filtro RC", what: "La señal pasa por una resistencia y un capacitor (fc = 1 kHz): sale atrasada y más redondeada." },
  { id: "shift", label: "Desfase 90°", what: "La misma señal, un cuarto de ciclo más tarde." },
  { id: "half", label: "Divisor ÷2", what: "La misma señal a la mitad, como en un divisor de tensión." },
];

type Cursors = "off" | "time" | "volt";
type ExId = "periodo" | "trigger" | "frecuencia" | "ac";

const EXERCISES: { id: ExId; title: string; ask: string; hint: string; unit?: string }[] = [
  { id: "periodo", title: "Mide el periodo de la señal", ask: "¿Cuánto dura un ciclo? Escribe el periodo en milisegundos.", hint: "Cuenta cuántas divisiones ocupa un ciclo completo y multiplica por el tiempo/div. O usa CURSORS de tiempo.", unit: "ms" },
  { id: "trigger", title: "Estabiliza la imagen con el trigger", ask: "La imagen se mueve sola: el nivel de disparo está fuera de la señal. Déjala quieta.", hint: "Mueve LEVEL (en Disparo) hasta que quede dentro de la onda, entre su mínimo y su máximo." },
  { id: "frecuencia", title: "¿Cuál es la frecuencia?", ask: "El generador está oculto. Mide la señal y escribe su frecuencia en hertz.", hint: "Mide el periodo T (divisiones × tiempo/div) y calcula f = 1 / T. Si no se ve bien, ajusta TIME/DIV.", unit: "Hz" },
  { id: "ac", title: "Mide una ondulación pequeña", ask: "Hay una onda pequeña montada sobre 5 V de continua. ¿Cuánto mide pico a pico? Escribe el valor en voltios.", hint: "Cambia el acoplamiento a AC para quitar la continua y baja VOLTS/DIV para verla grande.", unit: "V" },
];

const DEFAULT_GEN: GenSettings = { wave: "sine", f: 1000, vpp: 2, offset: 0, duty: 0.5 };
const DEFAULT_CH1: Channel = { on: true, vdiv: 0.5, pos: 0, coupling: "DC", probeMenu: 1 };
const DEFAULT_CH2: Channel = { on: false, vdiv: 0.5, pos: -2, coupling: "DC", probeMenu: 1 };

/** Número pseudoaleatorio estable a partir de un entero (para los barridos sin disparo). */
const rand = (k: number) => {
  const x = Math.sin(k * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

export function OscSimulator() {
  const [g, setG] = useState<GenSettings>(DEFAULT_GEN);
  const [ch1, setCh1] = useState<Channel>(DEFAULT_CH1);
  const [ch2, setCh2] = useState<Channel>(DEFAULT_CH2);
  const [ch2Mode, setCh2Mode] = useState<Ch2Mode>("rc");
  const [probe, setProbe] = useState<1 | 10>(1);
  const [tdiv, setTdiv] = useState(2e-4);
  const [hpos, setHpos] = useState(0);
  const [level, setLevel] = useState(0);
  const [edge, setEdge] = useState<Edge>("rise");
  const [trigMode, setTrigMode] = useState<"auto" | "normal">("auto");
  const [source, setSource] = useState<"ch1" | "ch2">("ch1");
  const [running, setRunning] = useState(true);
  const [frozen, setFrozen] = useState<Trace[] | null>(null);
  const [showMeasure, setShowMeasure] = useState(true);
  const [cursors, setCursors] = useState<Cursors>("off");
  const [c1, setC1] = useState(3);
  const [c2, setC2] = useState(6);
  const [ex, setEx] = useState<ExId | null>(null);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [solved, setSolved] = useState<Record<string, boolean>>({});

  const hideGen = ex === "frecuencia" || ex === "periodo" || ex === "ac";
  const measureLocked = ex !== null && ex !== "trigger";

  const raw1 = useMemo(() => ch1Period(g), [g]);
  const raw2 = useMemo(() => (ch2.on ? ch2Period(g, ch2Mode) : null), [g, ch2.on, ch2Mode]);
  const disp1 = useMemo(() => displayedPeriod(raw1, ch1, probe), [raw1, ch1, probe]);
  const disp2 = useMemo(() => (raw2 ? displayedPeriod(raw2, ch2, 1) : null), [raw2, ch2]);
  const srcTab = source === "ch2" && disp2 ? disp2 : disp1;
  const srcCh = source === "ch2" && disp2 ? ch2 : ch1;
  const phase = useMemo(() => triggerPhase(srcTab, level, edge), [srcTab, level, edge]);
  const triggered = phase !== null;
  const rolling = running && !triggered && trigMode === "auto";
  const { ref, t } = useAnimTime(rolling);

  const m1 = useMemo(() => measure(disp1, g.f), [disp1, g.f]);
  const m2 = useMemo(() => (disp2 ? measure(disp2, g.f) : null), [disp2, g.f]);

  // Trazos de un canal a partir del instante de disparo
  const traceFor = (tab: Float64Array, ch: Channel, color: string, ph: number, opacity = 1): Trace => {
    const periods = 10 * tdiv * g.f;
    if (periods > 120) {
      const mm = measure(tab, g.f);
      return { d: bandPath(mm.vmax / ch.vdiv + ch.pos, mm.vmin / ch.vdiv + ch.pos), color, band: true, opacity };
    }
    const tTrig = ph / g.f;
    return { d: tracePath((x) => fromPeriod(tab, g.f, tTrig + (x - 5 - hpos) * tdiv) / ch.vdiv + ch.pos), color, opacity };
  };

  const live: Trace[] = (() => {
    const out: Trace[] = [];
    if (triggered) {
      if (ch1.on) out.push(traceFor(disp1, ch1, CH_COLORS.ch1, phase));
      if (disp2) out.push(traceFor(disp2, ch2, CH_COLORS.ch2, phase));
      return out;
    }
    if (trigMode === "normal") return out;
    // Sin disparo: cada barrido empieza en un punto distinto y la imagen «corre»
    const k = Math.floor(t * 9);
    [0, 1, 2, 3].forEach((j) => {
      const ph = rand(k - j);
      const op = [1, 0.5, 0.28, 0.14][j];
      if (ch1.on) out.push(traceFor(disp1, ch1, CH_COLORS.ch1, ph, op));
      if (disp2) out.push(traceFor(disp2, ch2, CH_COLORS.ch2, ph, op));
    });
    return out;
  })();
  const traces = frozen ?? live;

  const toggleRun = () => {
    if (running) {
      setFrozen(live);
      setRunning(false);
    } else {
      setFrozen(null);
      setRunning(true);
    }
  };

  const autoset = () => {
    const tab = displayedPeriod(raw1, { ...ch1, coupling: "DC", probeMenu: probe }, probe);
    const mm = measure(tab, g.f);
    const vd = nearestAtLeast(VDIVS, Math.max(mm.vpp, 0.02) / 6);
    setCh1({ ...ch1, on: true, coupling: "DC", probeMenu: probe, vdiv: vd, pos: Math.round((-(mm.vmax + mm.vmin) / 2 / vd) * 10) / 10 });
    setTdiv(nearestAtLeast(TDIVS, 2.5 / (g.f * 10)));
    setHpos(0);
    setLevel(Math.round(((mm.vmax + mm.vmin) / 2) * 100) / 100);
    setEdge("rise");
    setSource("ch1");
    setTrigMode("auto");
    setFrozen(null);
    setRunning(true);
  };

  const startEx = (id: ExId) => {
    setEx(id);
    setAnswer("");
    setFeedback(null);
    setFrozen(null);
    setRunning(true);
    setCursors("off");
    setHpos(0);
    setCh2({ ...ch2, on: false });
    setSource("ch1");
    setTrigMode("auto");
    setEdge("rise");
    setProbe(1);
    if (id === "periodo") {
      setG({ wave: "sine", f: 2500, vpp: 4, offset: 0, duty: 0.5 });
      setCh1({ ...DEFAULT_CH1, vdiv: 1 });
      setTdiv(1e-4);
      setLevel(0);
    } else if (id === "trigger") {
      setG({ wave: "square", f: 1000, vpp: 4, offset: 0, duty: 0.5 });
      setCh1({ ...DEFAULT_CH1, vdiv: 1 });
      setTdiv(2e-4);
      setLevel(4.5);
    } else if (id === "frecuencia") {
      setG({ wave: "triangle", f: 12500, vpp: 3, offset: 0, duty: 0.5 });
      setCh1({ ...DEFAULT_CH1, vdiv: 0.5 });
      setTdiv(1e-3);
      setLevel(0);
    } else {
      setG({ wave: "sine", f: 500, vpp: 0.4, offset: 5, duty: 0.5 });
      setCh1({ ...DEFAULT_CH1, vdiv: 2, pos: -2 });
      setTdiv(1e-3);
      setLevel(5);
    }
  };

  // El ejercicio del disparo se cumple solo
  useEffect(() => {
    if (ex === "trigger" && triggered && !solved.trigger) {
      setSolved((s) => ({ ...s, trigger: true }));
      setFeedback({ ok: true, text: "¡Imagen estable! El nivel quedó dentro de la señal y cada barrido empieza en el mismo punto." });
    }
  }, [ex, triggered, solved.trigger]);

  const check = () => {
    const v = Number(answer.replace(",", ".").trim());
    if (!Number.isFinite(v) || answer.trim() === "") {
      setFeedback({ ok: false, text: "Escribe un número." });
      return;
    }
    const target = ex === "periodo" ? 1000 / g.f : ex === "frecuencia" ? g.f : g.vpp;
    const tol = ex === "ac" ? 0.12 : 0.06;
    const ok = Math.abs(v - target) <= Math.abs(target) * tol;
    if (ok) {
      setSolved((s) => ({ ...s, [ex as string]: true }));
      const extra = ex === "periodo" ? `T = ${fmtT(1 / g.f)}, así que f = ${fmtF(g.f)}.` : ex === "frecuencia" ? `T = ${fmtT(1 / g.f)} → f = 1/T = ${fmtF(g.f)}.` : `La ondulación mide ${fmtV(g.vpp)} pico a pico.`;
      setFeedback({ ok: true, text: `¡Correcto! ${extra}` });
    } else {
      const cur = EXERCISES.find((e) => e.id === ex);
      setFeedback({ ok: false, text: `Todavía no. ${cur?.hint ?? ""}` });
    }
  };

  const exInfo = EXERCISES.find((e) => e.id === ex);
  const mismatch = ch1.probeMenu !== probe;

  // Marcas sobre la pantalla
  const levelY = H / 2 - Math.max(-4.3, Math.min(4.3, level / srcCh.vdiv + srcCh.pos)) * DIV;
  const trigX = (5 + hpos) * DIV;

  return (
    <div className="card overflow-hidden" ref={ref}>
      <div className="grid gap-0 lg:grid-cols-[1.25fr_1fr] [&>*]:min-w-0">
        {/* Pantalla */}
        <div className="bg-[#1D2422] p-3 sm:p-4">
          <div className="rounded-xl bg-[#0B1311] p-1.5 shadow-inner ring-1 ring-black/40">
            <Screen traces={traces} label="Simulador de osciloscopio">
              {/* referencias de tierra de cada canal */}
              {ch1.on && <text x={4} y={H / 2 - Math.max(-4.2, Math.min(4.2, ch1.pos)) * DIV + 4} fontSize={12} fill={CH_COLORS.ch1} fontWeight={700}>1▸</text>}
              {disp2 && <text x={4} y={H / 2 - Math.max(-4.2, Math.min(4.2, ch2.pos)) * DIV + 4} fontSize={12} fill={CH_COLORS.ch2} fontWeight={700}>2▸</text>}
              {/* nivel y punto de disparo */}
              <path d={`M${W - 1} ${levelY} l-9 -5 v10 Z`} fill="#F08A5D" />
              <path d={`M${trigX - 6} 0 L${trigX + 6} 0 L${trigX} 9 Z`} fill="#F08A5D" />
              {/* cursores */}
              {cursors === "time" &&
                [c1, c2].map((c, i) => <line key={i} x1={c * DIV} y1={0} x2={c * DIV} y2={H} stroke="#E8E8E8" strokeDasharray="5 4" strokeWidth={1.2} />)}
              {cursors === "volt" &&
                [c1, c2].map((c, i) => <line key={i} x1={0} y1={H / 2 - (c - 4) * DIV} x2={W} y2={H / 2 - (c - 4) * DIV} stroke="#E8E8E8" strokeDasharray="5 4" strokeWidth={1.2} />)}
              {!triggered && trigMode === "normal" && running && (
                <text x={W / 2} y={H / 2 - 10} textAnchor="middle" fontSize={15} fill="#F08A5D">Esperando disparo…</text>
              )}
            </Screen>
          </div>
          {/* barra de estado */}
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 px-1 font-mono text-[0.72rem] text-[#C9D3CF]">
            {ch1.on && (
              <span style={{ color: CH_COLORS.ch1 }}>
                CH1 {fmtDiv(ch1.vdiv, "V")} {ch1.coupling} ×{ch1.probeMenu}
              </span>
            )}
            {disp2 && (
              <span style={{ color: CH_COLORS.ch2 }}>
                CH2 {fmtDiv(ch2.vdiv, "V")} {ch2.coupling}
              </span>
            )}
            <span>{fmtDiv(tdiv, "s")}</span>
            <span className={clsx("rounded px-1.5", !running ? "bg-[#F08A5D] text-black" : triggered ? "bg-[#3F7F5F] text-white" : "bg-[#7A3B2E] text-white")}>
              {!running ? "STOP" : triggered ? `Trig'd ${edge === "rise" ? "↑" : "↓"} ${fmtV(level)}` : "Sin disparo"}
            </span>
          </div>
          {mismatch && (
            <p className="mt-2 rounded-lg bg-[#7A3B2E]/80 px-3 py-2 text-xs text-white">
              La sonda está en ×{probe} y el menú del canal en ×{ch1.probeMenu}: las lecturas salen {probe > ch1.probeMenu ? "10 veces menores" : "10 veces mayores"} de lo real.
            </p>
          )}
          {/* mediciones */}
          {showMeasure && !measureLocked && (
            <div className="mt-2 grid grid-cols-2 gap-1.5 sm:grid-cols-3">
              {[
                ["Vpp", fmtV(m1.vpp)],
                ["Vrms", fmtV(m1.vrms)],
                ["Frec.", m1.f ? fmtF(m1.f) : "—"],
                ["Periodo", m1.period ? fmtT(m1.period) : "—"],
                ["Ciclo útil", m1.f ? `${Math.round(m1.duty * 100)} %` : "—"],
                ...(m2 ? [["CH2 Vpp", fmtV(m2.vpp)] as [string, string]] : []),
              ].map(([k, v]) => (
                <div key={k} className="rounded-lg bg-black/30 px-2.5 py-1.5" data-measure={k}>
                  <span className="block text-[0.65rem] uppercase tracking-wide text-[#8FA39C]">{k}</span>
                  <span className="font-mono text-sm" style={{ color: k.startsWith("CH2") ? CH_COLORS.ch2 : CH_COLORS.ch1 }}>
                    {v}
                  </span>
                </div>
              ))}
            </div>
          )}
          {measureLocked && <p className="mt-2 px-1 text-xs text-[#8FA39C]">MEASURE está desactivado durante el ejercicio: mide tú con la cuadrícula o los cursores.</p>}
          {cursors !== "off" && (
            <div className="mt-2 rounded-lg bg-black/30 p-2.5 text-[#C9D3CF]">
              <div className="grid grid-cols-2 gap-3">
                {[
                  [c1, setC1, "Cursor 1"],
                  [c2, setC2, "Cursor 2"],
                ].map(([v, set, label]) => (
                  <label key={label as string} className="text-xs">
                    {label as string}
                    <input type="range" min={0} max={cursors === "time" ? 10 : 8} step={0.02} value={v as number} onChange={(e) => (set as (n: number) => void)(Number(e.target.value))} className="w-full" aria-label={label as string} />
                  </label>
                ))}
              </div>
              <p className="mt-1 font-mono text-sm">
                {cursors === "time"
                  ? `Δt = ${fmtT(Math.abs(c2 - c1) * tdiv)} · 1/Δt = ${Math.abs(c2 - c1) > 0.001 ? fmtF(1 / (Math.abs(c2 - c1) * tdiv)) : "—"}`
                  : `ΔV = ${fmtV(Math.abs(c2 - c1) * ch1.vdiv)} (CH1)`}
              </p>
            </div>
          )}
        </div>

        {/* Controles */}
        <div className="space-y-3 p-3 sm:p-4">
          <Group title="Funciones">
            <div className="flex flex-wrap gap-2">
              <Btn onClick={autoset} icon={<Wand2 size={15} />}>AUTOSET</Btn>
              <Btn onClick={toggleRun} active={!running} icon={running ? <Pause size={15} /> : <Play size={15} />}>{running ? "RUN" : "STOP"}</Btn>
              <Btn onClick={() => setShowMeasure((s) => !s)} active={showMeasure && !measureLocked} disabled={measureLocked}>MEASURE</Btn>
              <Btn onClick={() => setCursors((c) => (c === "off" ? "time" : c === "time" ? "volt" : "off"))} active={cursors !== "off"}>
                CURSORS{cursors === "time" ? " Δt" : cursors === "volt" ? " ΔV" : ""}
              </Btn>
            </div>
          </Group>

          <Group title="Generador de funciones → CH1">
            <Seg value={g.wave} options={WAVES.map((w) => [w.id, w.label])} onChange={(w) => setG({ ...g, wave: w as Wave })} />
            <Slider
              label="Frecuencia"
              display={hideGen ? "?" : fmtF(g.f)}
              min={0}
              max={1000}
              step={1}
              value={Math.round((Math.log10(g.f) / 5) * 1000)}
              onChange={(s) => setG({ ...g, f: Math.max(1, Math.round(Math.pow(10, (s / 1000) * 5) * 100) / 100) })}
              disabled={hideGen}
            />
            {!hideGen && (
              <div className="flex flex-wrap gap-1.5">
                {[50, 1000, 10000, 100000].map((f) => (
                  <button key={f} onClick={() => setG({ ...g, f })} className="rounded-full border border-line px-2.5 py-1 text-xs text-parchment-dim hover:text-parchment">
                    {fmtF(f)}
                  </button>
                ))}
              </div>
            )}
            <Slider label="Amplitud (pico a pico)" display={hideGen ? "?" : fmtV(g.vpp)} min={0.1} max={20} step={0.1} value={g.vpp} onChange={(v) => setG({ ...g, vpp: v })} disabled={hideGen} />
            <Slider label="Offset (continua)" display={hideGen ? "?" : fmtV(g.offset)} min={-5} max={5} step={0.1} value={g.offset} onChange={(v) => setG({ ...g, offset: v })} disabled={hideGen} />
            {g.wave === "square" && <Slider label="Ciclo útil" display={`${Math.round(g.duty * 100)} %`} min={0.1} max={0.9} step={0.05} value={g.duty} onChange={(v) => setG({ ...g, duty: v })} disabled={hideGen} />}
          </Group>

          <Group title="Vertical · CH1" color={CH_COLORS.ch1}>
            <Stepper label="VOLTS/DIV" value={ch1.vdiv} list={VDIVS} fmt={(v) => fmtDiv(v, "V")} onChange={(v) => setCh1({ ...ch1, vdiv: v })} />
            <Slider label="POSITION" display={`${ch1.pos.toFixed(1)} div`} min={-4} max={4} step={0.1} value={ch1.pos} onChange={(v) => setCh1({ ...ch1, pos: v })} />
            <Seg value={ch1.coupling} options={[["DC", "DC"], ["AC", "AC"], ["GND", "GND"]]} onChange={(c) => setCh1({ ...ch1, coupling: c as Coupling })} label="Acoplamiento" />
            <div className="grid grid-cols-2 gap-2">
              <Seg value={String(probe)} options={[["1", "×1"], ["10", "×10"]]} onChange={(p) => setProbe(Number(p) as 1 | 10)} label="Selector de la sonda" />
              <Seg value={String(ch1.probeMenu)} options={[["1", "×1"], ["10", "×10"]]} onChange={(p) => setCh1({ ...ch1, probeMenu: Number(p) as 1 | 10 })} label="Menú del canal" />
            </div>
          </Group>

          <Group title="Vertical · CH2" color={CH_COLORS.ch2}>
            <Seg value={ch2.on ? ch2Mode : "off"} options={[["off", "Apagado"], ...CH2_MODES.map((m) => [m.id, m.label] as [string, string])]} onChange={(m) => (m === "off" ? setCh2({ ...ch2, on: false }) : (setCh2({ ...ch2, on: true }), setCh2Mode(m as Ch2Mode)))} />
            {ch2.on && (
              <>
                <p className="text-xs text-parchment-dim">{CH2_MODES.find((m) => m.id === ch2Mode)?.what}</p>
                <Stepper label="VOLTS/DIV" value={ch2.vdiv} list={VDIVS} fmt={(v) => fmtDiv(v, "V")} onChange={(v) => setCh2({ ...ch2, vdiv: v })} />
                <Slider label="POSITION" display={`${ch2.pos.toFixed(1)} div`} min={-4} max={4} step={0.1} value={ch2.pos} onChange={(v) => setCh2({ ...ch2, pos: v })} />
              </>
            )}
          </Group>

          <Group title="Horizontal">
            <Stepper label="TIME/DIV" value={tdiv} list={TDIVS} fmt={(v) => fmtDiv(v, "s")} onChange={setTdiv} />
            <Slider label="POSITION" display={`${hpos.toFixed(1)} div`} min={-5} max={5} step={0.1} value={hpos} onChange={setHpos} />
          </Group>

          <Group title="Disparo (trigger)">
            <Slider label="LEVEL" display={fmtV(level)} min={-10} max={10} step={0.05} value={level} onChange={setLevel} />
            <div className="grid grid-cols-2 gap-2">
              <Seg value={edge} options={[["rise", "↑ Subida"], ["fall", "↓ Bajada"]]} onChange={(e) => setEdge(e as Edge)} label="Flanco" />
              <Seg value={trigMode} options={[["auto", "Auto"], ["normal", "Normal"]]} onChange={(m) => setTrigMode(m as "auto" | "normal")} label="MODE" />
            </div>
            {ch2.on && <Seg value={source} options={[["ch1", "CH1"], ["ch2", "CH2"]]} onChange={(s) => setSource(s as "ch1" | "ch2")} label="SOURCE" />}
          </Group>
        </div>
      </div>

      {/* Ejercicios guiados */}
      <div className="border-t border-line p-4 sm:p-5">
        <p className="flex items-center gap-2 font-semibold">
          <Target size={18} className="text-accent-deep" /> Ejercicios guiados
          <span className="ml-auto text-xs font-normal text-parchment-dim">
            {Object.values(solved).filter(Boolean).length}/{EXERCISES.length} resueltos
          </span>
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {EXERCISES.map((e) => (
            <button
              key={e.id}
              onClick={() => startEx(e.id)}
              className={clsx("inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm transition", ex === e.id ? "border-accent bg-accent-soft text-accent-deep" : "border-line text-parchment-dim hover:text-parchment")}
            >
              {solved[e.id] && <CheckCircle2 size={14} className="text-accent-deep" />}
              {e.title}
            </button>
          ))}
          {ex && (
            <button
              onClick={() => {
                setEx(null);
                setFeedback(null);
                setG(DEFAULT_GEN);
                setCh1(DEFAULT_CH1);
                setTdiv(2e-4);
                setLevel(0);
              }}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm text-parchment-dim hover:text-parchment"
            >
              <RotateCcw size={14} /> Modo libre
            </button>
          )}
        </div>
        {exInfo && (
          <div className="mt-3 rounded-2xl border border-accent/30 bg-accent-soft/60 p-4 text-center">
            <p className="font-serif text-lg">{exInfo.title}</p>
            <p className="mt-1 text-sm">{exInfo.ask}</p>
            {exInfo.unit && (
              <div className="mx-auto mt-3 flex max-w-xs items-center gap-2">
                <input
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && check()}
                  inputMode="decimal"
                  className="input !py-2 text-center"
                  placeholder={`en ${exInfo.unit}`}
                  aria-label={`Respuesta en ${exInfo.unit}`}
                />
                <span className="text-sm text-parchment-dim">{exInfo.unit}</span>
                <button onClick={check} className="rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-on-accent">
                  Revisar
                </button>
              </div>
            )}
            {!feedback && <p className="mt-2 text-xs text-parchment-dim">Pista: {exInfo.hint}</p>}
            {feedback && (
              <p className={clsx("mx-auto mt-3 flex max-w-md items-start justify-center gap-2 text-sm font-medium", feedback.ok ? "text-accent-deep" : "text-terra-deep")}>
                {feedback.ok ? <Sparkles size={16} className="mt-0.5 shrink-0" /> : null}
                {feedback.text}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- controles pequeños */

function Group({ title, color, children }: { title: string; color?: string; children: ReactNode }) {
  return (
    <fieldset className="space-y-2.5 rounded-2xl border border-line bg-surface-2/60 p-3">
      <legend className="flex items-center gap-1.5 px-1 text-xs font-semibold uppercase tracking-wide text-parchment-dim">
        {color && <span className="h-2.5 w-2.5 rounded-full" style={{ background: color }} />}
        {title}
      </legend>
      {children}
    </fieldset>
  );
}

function Btn({ children, onClick, active, disabled, icon }: { children: ReactNode; onClick: () => void; active?: boolean; disabled?: boolean; icon?: ReactNode }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={clsx("inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 font-mono text-xs font-semibold transition disabled:opacity-40", active ? "border-accent bg-accent text-on-accent" : "border-line bg-surface hover:border-accent/50")}
    >
      {icon}
      {children}
    </button>
  );
}

function Seg({ value, options, onChange, label }: { value: string; options: [string, string][]; onChange: (v: string) => void; label?: string }) {
  return (
    <div>
      {label && <p className="mb-1 text-[0.7rem] text-parchment-dim">{label}</p>}
      <div className="flex flex-wrap gap-1 rounded-xl bg-ink/60 p-1">
        {options.map(([id, l]) => (
          <button key={id} onClick={() => onChange(id)} aria-pressed={value === id} className={clsx("min-h-[32px] flex-1 rounded-lg px-2 text-xs transition", value === id ? "bg-surface font-semibold text-parchment shadow-soft" : "text-parchment-dim hover:text-parchment")}>
            {l}
          </button>
        ))}
      </div>
    </div>
  );
}

function Slider({ label, display, min, max, step, value, onChange, disabled }: { label: string; display: string; min: number; max: number; step: number; value: number; onChange: (v: number) => void; disabled?: boolean }) {
  return (
    <label className={clsx("block", disabled && "opacity-60")}>
      <span className="flex items-baseline justify-between text-xs">
        <span className="text-parchment-dim">{label}</span>
        <span className="font-mono font-semibold">{display}</span>
      </span>
      <input type="range" min={min} max={max} step={step} value={value} disabled={disabled} onChange={(e) => onChange(Number(e.target.value))} className="mt-1 w-full" aria-label={label} />
    </label>
  );
}

function Stepper({ label, value, list, fmt, onChange }: { label: string; value: number; list: number[]; fmt: (v: number) => string; onChange: (v: number) => void }) {
  const i = Math.max(0, list.findIndex((x) => Math.abs(x - value) < x * 1e-6));
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="text-xs text-parchment-dim">{label}</span>
      <div className="flex items-center gap-1.5">
        <button onClick={() => onChange(list[Math.max(0, i - 1)])} className="grid h-8 w-8 place-items-center rounded-full border border-line hover:border-accent" aria-label={`${label}: menos`}>
          <Minus size={14} />
        </button>
        <span className="min-w-[6.5rem] text-center font-mono text-sm font-semibold" data-testid={`step-${label}`}>
          {fmt(value)}
        </span>
        <button onClick={() => onChange(list[Math.min(list.length - 1, i + 1)])} className="grid h-8 w-8 place-items-center rounded-full border border-line hover:border-accent" aria-label={`${label}: más`}>
          <Plus size={14} />
        </button>
      </div>
    </div>
  );
}
