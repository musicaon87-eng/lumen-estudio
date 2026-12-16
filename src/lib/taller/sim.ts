/**
 * Simulador del «Arma tu circuito».
 *
 * 1. Conectividad: cada agujero pertenece a un grupo interno (columna o riel); los cables
 *    unen grupos (unión-búsqueda) → nodos eléctricos («nets»).
 * 2. Análisis nodal: todo se modela como conductancias + fuentes (Norton):
 *    - batería / pilas: fuente V con resistencia interna,
 *    - resistencias, potenciómetro, LDR, termistor, fusible, motor, contactos cerrados,
 *    - LED, diodo, zener, zumbador: modelo por tramos (abierto si V < Vf; si no, Vf + Rs),
 *    - transistor NPN: diodo base-emisor + colector-emisor en corte, activa (I = β·Ib) o saturación,
 *    - relé: bobina + contactos que cambian con la corriente de la bobina,
 *    - capacitores: modelo «compañero» de Euler (g = C/Δt) que avanza en el tiempo,
 *    - integrados (555, 7805, 74HC, LM358): fuentes controladas según sus entradas.
 *    Los estados se ajustan iterando hasta que sean coherentes.
 * 3. Quemado: cada pieza tiene su límite (corriente, potencia o voltaje). Una pieza quemada
 *    queda abierta y se vuelve a resolver.
 * 4. Diagnóstico: explica por qué cada pieza funciona o no, con números y una sugerencia.
 */
import {
  GATE_IC,
  LED_SPEC,
  PART_INFO,
  baseNet,
  hk,
  isSource,
  ldrOhms,
  ntcOhms,
  parseHole,
  partLabels,
  partName,
  pinHoles,
  sourceVolts,
  thermoC,
  type Build,
  type GateKind,
  type Part,
} from "./board";

export const R_INT = 0.5; // resistencia interna de la batería de 9 V
export const LED_IMAX = 0.03;
export const LED_INOM = 0.02;
export const R_PMAX = 0.25; // potencia nominal de una resistencia común (¼ W)
const BUZZ = { vf: 1.5, rs: 150, imax: 0.06, imin: 0.005 };
const LED_RS = 12;
const GMIN = 1e-9;
const BETA = 100;
const RGB_VF = { r: 2.0, g: 3.0, b: 3.0 };
const COIL_R = 150;
const MOTOR_R = 15;
/** Paso de tiempo de la simulación (s). */
export const DT = 0.0025;

export type Level = "ok" | "info" | "warn" | "burn";
export interface Finding {
  level: Level;
  title: string;
  text: string;
  suggestion?: string;
  partId?: string;
}

export interface PartReading {
  v: number; // voltaje entre sus patas (pata 1 − pata 2, o ánodo − cátodo; en integrados, la alimentación)
  i: number; // corriente (A) en el sentido pata 1 → pata 2
  p: number; // potencia disipada (W)
  on: boolean; // conduce / encendido / alimentado
  brightness: number; // 0–1 para LED, zumbador, motor, capacitor (carga)
  extra?: Record<string, number | boolean>;
}

/** Estado que avanza en el tiempo (capacitores y 555). */
export interface Dyn {
  t: number;
  capV: Record<string, number>;
  ff: Record<string, boolean>;
  /** Instantes de subida de la salida de cada 555 (para medir la frecuencia). */
  edges: Record<string, number[]>;
}
export const emptyDyn = (): Dyn => ({ t: 0, capV: {}, ff: {}, edges: {} });

export interface SimResult {
  holeNet: Record<string, string>;
  readings: Record<string, PartReading>;
  /** Piezas que se acaban de quemar en esta simulación: id → nota explicativa. */
  newlyBurned: Record<string, string>;
  findings: Finding[];
  status: "funciona" | "quemado" | "corto" | "no-funciona" | "vacio";
  batteryI: number;
  /** Nets con corriente apreciable (para animar los cables). */
  activeNets: Set<string>;
  labels: Record<string, string>;
  /** Estado para el siguiente paso de tiempo. */
  next: Dyn;
}

const fmtN = (n: number, d = 1) => n.toLocaleString("es", { maximumFractionDigits: d });
export const fmtI = (a: number) => (Math.abs(a) >= 1 ? `${fmtN(a, 2)} A` : `${fmtN(a * 1000, Math.abs(a) < 0.01 ? 1 : 0)} mA`);
export const fmtR = (o: number) => (o >= 1e6 ? `${fmtN(o / 1e6, 2)} MΩ` : o >= 1000 ? `${fmtN(o / 1000, 1)} kΩ` : `${fmtN(o, 0)} Ω`);
export const fmtC = (f: number) => (f >= 1e-6 ? `${fmtN(f * 1e6, 1)} µF` : f >= 1e-9 ? `${fmtN(f * 1e9, 1)} nF` : `${fmtN(f * 1e12, 0)} pF`);
const E12 = [10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82];
export function nextE12(ohms: number) {
  for (let dec = 1; dec <= 1e6; dec *= 10) for (const e of E12) if (e * dec >= ohms) return e * dec;
  return ohms;
}
/** Capacidad en faradios de un capacitor de la protoboard. */
export const capFarads = (p: Pick<Part, "type" | "value">) => (p.type === "capacitor" ? p.value * 1e-6 : p.value * 1e-9);
/** Resistencia equivalente (Ω) de las piezas resistivas. */
export function ohmsOf(p: Part) {
  if (p.type === "ldr") return ldrOhms(p.pos ?? 0.7);
  if (p.type === "termistor") return ntcOhms(p.value, thermoC(p.pos ?? 0.25));
  return p.value;
}
export function gateOut(g: GateKind, a: boolean, b: boolean) {
  return g === "AND" ? a && b : g === "NAND" ? !(a && b) : a || b;
}
/** Patas (índices) de cada compuerta del 74HC: [A, B, Y]. */
export const GATE_PINS: [number, number, number][] = [
  [0, 1, 2],
  [3, 4, 5],
  [8, 9, 7],
  [11, 12, 10],
];

/* ---------------------------------------------------------- unión-búsqueda */
function makeDSU() {
  const parent = new Map<string, string>();
  const find = (x: string): string => {
    if (!parent.has(x)) parent.set(x, x);
    const p = parent.get(x)!;
    if (p === x) return x;
    const r = find(p);
    parent.set(x, r);
    return r;
  };
  const union = (a: string, b: string) => {
    const ra = find(a),
      rb = find(b);
    if (ra !== rb) parent.set(ra, rb);
  };
  return { find, union };
}

/* ------------------------------------------------------- sistema lineal */
function solveLinear(A: number[][], b: number[]): number[] {
  const n = b.length;
  const M = A.map((row, i) => [...row, b[i]]);
  for (let col = 0; col < n; col++) {
    let piv = col;
    for (let r = col + 1; r < n; r++) if (Math.abs(M[r][col]) > Math.abs(M[piv][col])) piv = r;
    [M[col], M[piv]] = [M[piv], M[col]];
    const d = M[col][col] || 1e-18;
    for (let r = 0; r < n; r++) {
      if (r === col) continue;
      const f = M[r][col] / d;
      if (f === 0) continue;
      for (let k = col; k <= n; k++) M[r][k] -= f * M[col][k];
    }
  }
  return M.map((row, i) => row[n] / (row[i] || 1e-18));
}

/* --------------------------------------------------------------- elementos */
type Base = { part: Part; tag?: string };
type Elem = Base &
  (
    | { kind: "g"; a: string; b: string; g: number; seg?: 0 | 1 } // conductancia (g puede cambiar)
    | { kind: "src"; a: string; b: string; g: number; v: number } // Norton: corriente a→b = g(Va−Vb−v)
    | { kind: "diode"; a: string; b: string; vf: number; rs: number; on: boolean }
    | { kind: "bjt"; a: string; b: string; mode: "off" | "act" | "sat"; ic: number } // a = colector, b = emisor
  );
type Volt = (n: string) => number;
/** Ajusta piezas activas según los voltajes; devuelve true si algo cambió. */
type Ctrl = (V: Volt) => boolean;

interface Built {
  els: Elem[];
  ctrls: Ctrl[];
  /** Estado final de los 555 (salida alta/baja). */
  q: Record<string, boolean>;
  /** 7805 en protección. */
  shutdown: Record<string, boolean>;
}

function buildElems(parts: Part[], netOf: (c: number, r: number) => string, dyn: Dyn, dt: number): Built {
  const els: Elem[] = [];
  const ctrls: Ctrl[] = [];
  const q: Record<string, boolean> = {};
  const shutdown: Record<string, boolean> = {};
  const G = (part: Part, a: string, b: string, g: number, tag?: string) => {
    const e: Elem = { kind: "g", a, b, g, part, tag };
    els.push(e);
    return e as Extract<Elem, { kind: "g" }>;
  };
  const S = (part: Part, a: string, b: string, g: number, v: number, tag?: string) => {
    const e: Elem = { kind: "src", a, b, g, v, part, tag };
    els.push(e);
    return e as Extract<Elem, { kind: "src" }>;
  };
  const D = (part: Part, a: string, b: string, vf: number, rs: number, tag?: string) => {
    const e: Elem = { kind: "diode", a, b, vf, rs, on: true, part, tag };
    els.push(e);
    return e as Extract<Elem, { kind: "diode" }>;
  };

  for (const p of parts) {
    if (p.burned) continue;
    const n = pinHoles(p).map((h) => netOf(h.c, h.r));
    switch (p.type) {
      case "bateria":
        S(p, n[0], n[1], 1 / R_INT, p.value);
        break;
      case "portapilas":
        S(p, n[0], n[1], 1 / (0.15 * p.value), sourceVolts(p));
        break;
      case "resistencia":
        G(p, n[0], n[1], 1 / Math.max(0.01, p.value));
        break;
      case "ldr":
      case "termistor":
        G(p, n[0], n[1], 1 / ohmsOf(p));
        break;
      case "fusible":
        G(p, n[0], n[1], 1 / 0.1);
        break;
      case "motor":
        G(p, n[0], n[1], 1 / MOTOR_R);
        break;
      case "potenciometro": {
        const pos = p.pos ?? 0.5;
        els.push({ kind: "g", a: n[0], b: n[1], g: 1 / Math.max(0.5, p.value * pos), part: p, seg: 0 });
        els.push({ kind: "g", a: n[1], b: n[2], g: 1 / Math.max(0.5, p.value * (1 - pos)), part: p, seg: 1 });
        break;
      }
      case "interruptor":
      case "pulsador":
        if (p.on) G(p, n[0], n[1], 1 / 0.02);
        break;
      case "led":
        D(p, n[0], n[1], LED_SPEC[p.color ?? "rojo"].vf, LED_RS);
        break;
      case "ledrgb":
        D(p, n[0], n[1], RGB_VF.r, LED_RS, "r");
        D(p, n[2], n[1], RGB_VF.g, LED_RS, "g");
        D(p, n[3], n[1], RGB_VF.b, LED_RS, "b");
        break;
      case "zumbador":
        D(p, n[0], n[1], BUZZ.vf, BUZZ.rs);
        break;
      case "diodo":
        D(p, n[0], n[1], 0.7, 0.3);
        break;
      case "zener":
        D(p, n[0], n[1], 0.7, 0.5, "fw");
        D(p, n[1], n[0], p.value, 3, "z");
        break;
      case "transistor": {
        const be = D(p, n[1], n[2], 0.7, 30, "be");
        const ce = { kind: "bjt" as const, a: n[0], b: n[2], mode: "off" as "off" | "act" | "sat", ic: 0, part: p, tag: "ce" };
        els.push(ce);
        ctrls.push((V) => {
          const ib = be.on ? Math.max(0, (V(be.a) - V(be.b) - be.vf) / be.rs) : 0;
          const prev = ce.mode,
            prevIc = ce.ic;
          if (ib < 2e-6) ce.mode = "off";
          else if (ce.mode === "off") ce.mode = "sat";
          else if (ce.mode === "sat") {
            const icSat = (V(ce.a) - V(ce.b) - 0.15) / 1;
            if (icSat > BETA * ib) ce.mode = "act";
          } else if (V(ce.a) - V(ce.b) < 0.15) ce.mode = "sat";
          ce.ic = ce.mode === "act" ? BETA * ib : 0;
          return prev !== ce.mode || (ce.mode === "act" && Math.abs(prevIc - ce.ic) > 1e-6 + 1e-3 * Math.abs(ce.ic));
        });
        break;
      }
      case "rele": {
        G(p, n[0], n[1], 1 / COIL_R, "coil");
        const no = G(p, n[2], n[3], GMIN, "no");
        const nc = G(p, n[2], n[4], 50, "nc");
        let on = false;
        ctrls.push((V) => {
          const i = Math.abs(V(n[0]) - V(n[1])) / COIL_R;
          const now = on ? i > 0.012 : i > 0.025;
          if (now === on) return false;
          on = now;
          no.g = on ? 50 : GMIN;
          nc.g = on ? GMIN : 50;
          return true;
        });
        break;
      }
      case "capacitor":
      case "ceramico":
        S(p, n[0], n[1], capFarads(p) / dt, dyn.capV[p.id] ?? 0, "cap");
        break;
      case "ic555": {
        const [gnd, trig, out, rst, ctl, thr, dis, vcc] = n;
        G(p, vcc, ctl, 1 / 5000, "div");
        G(p, ctl, gnd, 1 / 10000, "div");
        G(p, vcc, gnd, 1 / 1500, "iq");
        const o = S(p, out, gnd, 1 / 10, 0.1, "out");
        const d = G(p, dis, gnd, 1 / 15, "dis");
        let state = dyn.ff[p.id] ?? false;
        q[p.id] = state;
        ctrls.push((V) => {
          const vs = V(vcc) - V(gnd);
          // el biestable recuerda su estado: solo cambia con disparo (TRIG) o umbral (THR)
          let s = state;
          const vc = V(ctl) - V(gnd);
          if (vs < 4.5 || V(rst) - V(gnd) < 0.7) s = false;
          else if (V(trig) - V(gnd) < vc / 2) s = true;
          else if (V(thr) - V(gnd) > vc) s = false;
          const changed = s !== state;
          state = s;
          q[p.id] = s;
          o.v = s ? Math.max(0.1, vs - 1.7) : 0.1;
          d.g = s ? GMIN : 1 / 15;
          return changed;
        });
        break;
      }
      case "ic7805": {
        const [vin, gnd, vout] = n;
        G(p, vin, gnd, 1 / 1000, "iq");
        const reg = S(p, vin, vout, 10, 0, "reg");
        let off = false;
        ctrls.push((V) => {
          const v = V(vin) - V(gnd);
          const target = v >= 7 ? 5 : Math.max(0, v - 2);
          const i = reg.g * (V(vin) - V(vout) - reg.v);
          if (!off && i > 1.5) {
            off = true;
            shutdown[p.id] = true;
          }
          const ng = off || v < 0.5 ? GMIN : 10;
          const nv = v - target;
          const changed = Math.abs(nv - reg.v) > 1e-4 || ng !== reg.g;
          reg.v = nv;
          reg.g = ng;
          return changed;
        });
        break;
      }
      case "logica": {
        const gnd = n[6],
          vcc = n[13];
        G(p, vcc, gnd, 1 / 20000, "iq");
        const outs = GATE_PINS.map(([, , y], k) => S(p, n[y], gnd, 1 / 50, 0, `y${k}`));
        const kind = p.gate ?? "AND";
        ctrls.push((V) => {
          const vs = V(vcc) - V(gnd);
          let changed = false;
          GATE_PINS.forEach(([a, b], k) => {
            const hi = (x: number) => V(n[x]) - V(gnd) > vs / 2;
            const y = vs >= 2 && gateOut(kind, hi(a), hi(b));
            const nv = y ? vs : 0;
            if (Math.abs(outs[k].v - nv) > 1e-4) {
              outs[k].v = nv;
              changed = true;
            }
          });
          return changed;
        });
        break;
      }
      case "lm358": {
        const gnd = n[3],
          vcc = n[7];
        G(p, vcc, gnd, 1 / 10000, "iq");
        const chans = [
          { out: n[0], m: n[1], pl: n[2], tag: "oa" },
          { out: n[6], m: n[5], pl: n[4], tag: "ob" },
        ].map((c) => ({ ...c, src: S(p, c.out, gnd, 1 / 30, 0.05, c.tag) }));
        ctrls.push((V) => {
          const vs = V(vcc) - V(gnd);
          let changed = false;
          for (const c of chans) {
            const nv = vs >= 3 && V(c.pl) > V(c.m) ? Math.max(0.05, vs - 1.5) : 0.05;
            if (Math.abs(c.src.v - nv) > 1e-4) {
              c.src.v = nv;
              changed = true;
            }
          }
          return changed;
        });
        break;
      }
    }
  }
  return { els, ctrls, q, shutdown };
}

function nodal(built: Built, nets: string[], ground: string) {
  const { els, ctrls } = built;
  const idx = new Map<string, number>();
  nets.filter((n) => n !== ground).forEach((n, i) => idx.set(n, i));
  const N = idx.size;
  let V = new Map<string, number>();
  for (let iter = 0; iter < 80; iter++) {
    const A = Array.from({ length: N }, () => new Array(N).fill(0));
    const b = new Array(N).fill(0);
    for (let i = 0; i < N; i++) A[i][i] += GMIN;
    const stampG = (a: string, c: string, g: number) => {
      const ia = idx.get(a),
        ic = idx.get(c);
      if (ia !== undefined) A[ia][ia] += g;
      if (ic !== undefined) A[ic][ic] += g;
      if (ia !== undefined && ic !== undefined) {
        A[ia][ic] -= g;
        A[ic][ia] -= g;
      }
    };
    const stampI = (a: string, c: string, i: number) => {
      const ia = idx.get(a),
        ic = idx.get(c);
      if (ia !== undefined) b[ia] += i;
      if (ic !== undefined) b[ic] -= i;
    };
    for (const e of els) {
      if (e.kind === "g") stampG(e.a, e.b, e.g);
      else if (e.kind === "src") {
        stampG(e.a, e.b, e.g);
        stampI(e.a, e.b, e.g * e.v);
      } else if (e.kind === "diode") {
        if (e.on) {
          stampG(e.a, e.b, 1 / e.rs);
          stampI(e.a, e.b, e.vf / e.rs);
        } else stampG(e.a, e.b, GMIN);
      } else {
        // transistor colector-emisor
        if (e.mode === "sat") {
          stampG(e.a, e.b, 1);
          stampI(e.a, e.b, 0.15);
        } else {
          stampG(e.a, e.b, GMIN);
          if (e.mode === "act") stampI(e.b, e.a, e.ic);
        }
      }
    }
    const x = N ? solveLinear(A, b) : [];
    V = new Map([[ground, 0], ...[...idx.entries()].map(([n, i]) => [n, x[i]] as [string, number])]);
    const vf: Volt = (n) => V.get(n) ?? 0;
    // en la última vuelta no se cambian estados: así los voltajes siempre corresponden a ellos
    if (iter === 79) break;
    let changed = false;
    for (const e of els) {
      if (e.kind !== "diode") continue;
      const vd = vf(e.a) - vf(e.b);
      if (e.on && vd < e.vf - 1e-6) {
        e.on = false;
        changed = true;
      } else if (!e.on && vd > e.vf + 1e-6) {
        e.on = true;
        changed = true;
      }
    }
    for (const c of ctrls) if (c(vf)) changed = true;
    if (!changed) break;
  }
  return V;
}

/* -------------------------------------------------------- simulación total */
export function simulate(build: Build, dyn: Dyn = emptyDyn(), dt = DT): SimResult {
  const labels = partLabels(build);
  const dsu = makeDSU();
  for (const w of build.wires) {
    const a = parseHole(w.a),
      b = parseHole(w.b);
    dsu.union(baseNet(a.c, a.r), baseNet(b.c, b.r));
  }
  const netOf = (c: number, r: number) => dsu.find(baseNet(c, r));
  const holeNet: Record<string, string> = {};
  const pinNets: Record<string, string[]> = {};
  for (const p of build.parts)
    pinNets[p.id] = pinHoles(p).map((h) => {
      const n = netOf(h.c, h.r);
      holeNet[hk(h.c, h.r)] = n;
      return n;
    });
  for (const w of build.wires) {
    const a = parseHole(w.a),
      b = parseHole(w.b);
    holeNet[w.a] = netOf(a.c, a.r);
    holeNet[w.b] = netOf(b.c, b.r);
  }

  const next0: Dyn = { ...dyn, t: dyn.t + dt };
  const empty: SimResult = { holeNet, readings: {}, newlyBurned: {}, findings: [], status: "vacio", batteryI: 0, activeNets: new Set(), labels, next: next0 };
  const batteries = build.parts.filter((p) => isSource(p.type));
  if (!build.parts.length) return { ...empty, findings: [{ level: "info", title: "Empieza a armar", text: "Arrastra una batería, una resistencia y un LED a la protoboard, o carga una plantilla." }] };
  if (!batteries.length) return { ...empty, status: "no-funciona", findings: [{ level: "info", title: "Falta la batería", text: "Sin una fuente de energía no circula corriente. Arrastra una batería y conecta sus cables a los rieles + y −." }] };

  const bat = batteries[0];
  const vBat = sourceVolts(bat);
  const ground = pinNets[bat.id][1];
  const plus = pinNets[bat.id][0];

  // Resolver; si algo se quema, queda abierto y se vuelve a resolver.
  const working = build.parts.map((p) => ({ ...p }));
  const newlyBurned: Record<string, string> = {};
  let V = new Map<string, number>();
  let built: Built = { els: [], ctrls: [], q: {}, shutdown: {} };
  const burn = (p: Part, note: string) => {
    p.burned = true;
    p.burnNote = note;
    newlyBurned[p.id] = note;
  };
  for (let round = 0; round < 6; round++) {
    built = buildElems(working, netOf, dyn, dt);
    const nets = [...new Set(built.els.flatMap((e) => [e.a, e.b]))];
    if (!nets.includes(ground)) nets.push(ground);
    V = nodal(built, nets, ground);
    let burnedNow = false;
    for (const p of working) {
      if (p.burned) continue;
      const r = reading(p, built.els, V);
      const before = Object.keys(newlyBurned).length;
      if (p.type === "led" && r.i > LED_IMAX) {
        const vf = LED_SPEC[p.color ?? "rojo"].vf;
        const rTot = Math.max(0, (vBat - vf) / r.i - LED_RS);
        burn(
          p,
          rTot < 5
            ? `Pasaron ${fmtI(r.i)} (máximo 30 mA). Casi no hay resistencia en su camino: la corriente solo la limita la resistencia interna de la batería y el propio LED.`
            : `Pasaron ${fmtI(r.i)} (máximo 30 mA). Con ${fmtR(rTot)} en su camino, I ≈ (${fmtN(vBat)} V − ${fmtN(vf)} V) / ${fmtR(rTot)} = ${fmtI(r.i)}.`,
        );
      } else if (p.type === "ledrgb") {
        const ch = (["r", "g", "b"] as const).find((k) => ((r.extra?.[`i${k}`] as number) ?? 0) > LED_IMAX);
        if (ch) burn(p, `El color ${{ r: "rojo", g: "verde", b: "azul" }[ch]} recibió ${fmtI(r.extra![`i${ch}`] as number)} (máximo 30 mA por color). Cada color necesita su propia resistencia.`);
      } else if (p.type === "zumbador" && r.i > BUZZ.imax) burn(p, `Pasaron ${fmtI(r.i)}; un zumbador pequeño aguanta unos 60 mA.`);
      else if ((p.type === "resistencia" || p.type === "potenciometro") && r.p > 2 * R_PMAX) burn(p, `Disipó P = I²·R = ${fmtN(r.p, 2)} W, el doble de lo que aguanta (¼ W): se carbonizó y quedó abierta.`);
      else if ((p.type === "ldr" || p.type === "termistor") && r.p > 0.2) burn(p, `Disipó ${fmtN(r.p, 2)} W; un sensor pequeño aguanta unos 0,1 W. Siempre úsalo con una resistencia en serie (divisor de voltaje).`);
      else if (p.type === "diodo" && Math.abs(r.i) > 1.5) burn(p, `Pasaron ${fmtI(r.i)}; el 1N4007 aguanta 1 A.`);
      else if (p.type === "zener" && Math.abs(r.p) > 1) burn(p, `Disipó ${fmtN(Math.abs(r.p), 2)} W y aguanta 0,5 W. Al zener siempre le va una resistencia en serie que limite la corriente.`);
      else if (p.type === "transistor") {
        const ib = (r.extra?.ib as number) ?? 0;
        const ic = (r.extra?.ic as number) ?? 0;
        if (ib > 0.05) burn(p, `La base recibió ${fmtI(ib)}: está conectada casi directo al +. La unión base-emisor es un diodo y sin resistencia la corriente se dispara. Pon unos 1 kΩ–10 kΩ en la base.`);
        else if (ic > 0.8) burn(p, `Por el colector pasaron ${fmtI(ic)}; un transistor pequeño (2N2222) aguanta unos 600 mA.`);
        else if (r.p > 1.2) burn(p, `Disipó ${fmtN(r.p, 2)} W (aguanta ≈ 0,6 W): trabajó «a medias» (zona activa) con mucha corriente. Como interruptor debe ir saturado.`);
      } else if (p.type === "fusible" && Math.abs(r.i) > p.value) burn(p, `Pasaron ${fmtI(Math.abs(r.i))} y el fusible es de ${fmtI(p.value)}: el hilo interior se fundió y abrió el circuito. ¡Hizo su trabajo! Protegió a la batería y a los cables.`);
      else if (p.type === "capacitor" && r.v < -1.5) burn(p, `Quedó al revés (${fmtN(r.v, 1)} V): el electrolítico tiene polaridad. Al revés se calienta, se infla y puede reventar. La franja (−) va hacia el − de la batería.`);
      else if ((p.type === "capacitor" || p.type === "ceramico") && Math.abs(r.v) > (p.vmax ?? 50)) burn(p, `Recibió ${fmtN(Math.abs(r.v), 1)} V y aguanta ${p.vmax} V: el dieléctrico se perforó. Elige siempre un capacitor de mayor voltaje que el circuito.`);
      else if (p.type === "logica" && r.v > 7) burn(p, `Le llegaron ${fmtN(r.v, 1)} V y la familia 74HC aguanta máximo 6 V (lo normal: 5 V). Aliméntalo con un regulador 7805.`);
      else if (p.type === "ic555" && r.v > 16) burn(p, `El NE555 aguanta 16 V y recibió ${fmtN(r.v, 1)} V.`);
      if (Object.keys(newlyBurned).length > before) burnedNow = true;
    }
    if (!burnedNow) break;
  }

  const readings: Record<string, PartReading> = {};
  for (const p of working) readings[p.id] = p.burned ? { v: 0, i: 0, p: 0, on: false, brightness: 0 } : reading(p, built.els, V);
  // salida de cada 555
  for (const p of working) if (p.type === "ic555" && !p.burned) readings[p.id].extra = { ...readings[p.id].extra, q: !!built.q[p.id] };
  for (const p of working) if (p.type === "ic7805" && built.shutdown[p.id]) readings[p.id].extra = { ...readings[p.id].extra, shutdown: true };

  /* -------------------------------------------------- estado para el siguiente paso */
  const next: Dyn = { t: dyn.t + dt, capV: { ...dyn.capV }, ff: { ...dyn.ff }, edges: { ...dyn.edges } };
  for (const p of working) {
    if ((p.type === "capacitor" || p.type === "ceramico") && !p.burned) next.capV[p.id] = readings[p.id].v;
    if (p.type === "ic555") {
      const now = !p.burned && !!built.q[p.id];
      if (now && !dyn.ff[p.id]) next.edges[p.id] = [...(dyn.edges[p.id] ?? []), next.t].slice(-6);
      next.ff[p.id] = now;
    }
  }

  const batteryI = readings[bat.id]?.i ?? 0;

  /* ------------------------------ red de caminos para explicar circuitos abiertos */
  const conductEdges = (includeOpen: boolean, exceptId?: string) => {
    const adj = new Map<string, Set<string>>();
    const add = (a: string, b: string) => {
      if (!adj.has(a)) adj.set(a, new Set());
      if (!adj.has(b)) adj.set(b, new Set());
      adj.get(a)!.add(b);
      adj.get(b)!.add(a);
    };
    for (const p of working) {
      if (p.burned || p.id === exceptId || isSource(p.type)) continue;
      const n = pinNets[p.id];
      if ((p.type === "interruptor" || p.type === "pulsador") && !p.on && !includeOpen) continue;
      if (p.type === "rele") {
        add(n[0], n[1]);
        const on = readings[p.id]?.on;
        if (on || includeOpen) add(n[2], n[3]);
        if (!on || includeOpen) add(n[2], n[4]);
        continue;
      }
      if (PART_INFO[p.type].dip || p.type === "ic7805" || p.type === "transistor" || p.type === "ledrgb") {
        for (let k = 1; k < n.length; k++) add(n[0], n[k]);
        continue;
      }
      if (p.type === "potenciometro") {
        add(n[0], n[1]);
        add(n[1], n[2]);
      } else add(n[0], n[n.length - 1]);
    }
    return adj;
  };
  const reach = (adj: Map<string, Set<string>>, from: string, to: string) => {
    if (from === to) return true;
    const seen = new Set([from]);
    const qq = [from];
    while (qq.length) {
      const x = qq.shift()!;
      for (const y of adj.get(x) ?? []) {
        if (y === to) return true;
        if (!seen.has(y)) {
          seen.add(y);
          qq.push(y);
        }
      }
    }
    return false;
  };

  const findings: Finding[] = [];
  const otherPinsIn = (net: string, selfId: string) => build.parts.some((qq) => qq.id !== selfId && pinNets[qq.id].includes(net)) || build.wires.some((w) => holeNet[w.a] === net || holeNet[w.b] === net);
  const otherPartIn = (net: string, selfId: string) => build.parts.some((qq) => qq.id !== selfId && pinNets[qq.id].includes(net));
  const netV = (n: string) => V.get(n) ?? 0;

  /* ---------------------------------------------------------- cortocircuito */
  const short = plus === ground || batteryI > 1.5;
  if (short) {
    const rint = bat.type === "portapilas" ? 0.15 * bat.value : R_INT;
    findings.push({
      level: "burn",
      title: "¡Cortocircuito!",
      text:
        plus === ground
          ? `El + y el − de la batería quedaron unidos directamente (por un cable o en la misma columna). La corriente solo la limita la resistencia interna: I ≈ ${fmtN(vBat)} V / ${fmtN(rint)} Ω ≈ ${fmtI(vBat / rint)}. La batería se calienta y se descarga en minutos, y ninguna otra pieza recibe voltaje.`
          : `Sale demasiada corriente de la batería (${fmtI(batteryI)}): hay un camino casi sin resistencia entre + y −. La batería se calienta y se descarga.`,
      suggestion: "Revisa que ningún cable una el riel + con el riel −, y que siempre haya una resistencia o un componente entre ellos. Un fusible en serie protege contra esto.",
      partId: bat.id,
    });
  }

  /* --------------------------------------------------------------- por pieza */
  for (const p of working) {
    if (isSource(p.type)) continue;
    const lab = labels[p.id];
    const r = readings[p.id];
    const n = pinNets[p.id];
    const info = PART_INFO[p.type];
    const lname = p.type === "led" ? "LED" : info.group === "integrados" ? partName(p) : partName(p).toLowerCase();

    if (p.burned) {
      const fresh = !!newlyBurned[p.id];
      const vf = p.type === "led" ? LED_SPEC[p.color ?? "rojo"].vf : 0;
      const fuse = p.type === "fusible";
      findings.push({
        level: "burn",
        title: fuse ? `${lab} (fusible) se fundió` : `${lab} (${lname}) se quemó`,
        text: `${p.burnNote ?? "Se quemó."}${fresh ? "" : " Sigue así hasta que lo reemplaces."} Una pieza quemada queda como un circuito abierto: ya no deja pasar corriente.`,
        suggestion:
          p.type === "led"
            ? `Pon en serie una resistencia de al menos (${fmtN(vBat)} − ${fmtN(vf)}) / 0,02 = ${fmtR(Math.max(0, (vBat - vf) / LED_INOM))} → usa ${fmtR(nextE12(Math.max(10, (vBat - vf) / LED_INOM)))} y luego toca «Reemplazar».`
            : fuse
              ? "Busca qué consume tanto (o el corto), corrígelo y pon un fusible nuevo. Si el consumo es normal, usa un fusible de mayor corriente."
              : p.type === "zumbador"
                ? "Agrega una resistencia en serie para limitar la corriente y reemplázalo."
                : p.type === "resistencia" || p.type === "potenciometro"
                  ? "Usa una resistencia mayor para que P = V²/R sea menor que 0,25 W, o una de mayor potencia, y reemplázala."
                  : "Corrige la causa y toca «Reemplazar componente».",
        partId: p.id,
      });
      continue;
    }
    if (short) continue;

    const loose = n.findIndex((net) => !otherPinsIn(net, p.id));

    /* --- piezas resistivas */
    if (p.type === "resistencia" || p.type === "potenciometro" || p.type === "ldr" || p.type === "termistor") {
      if (n[0] === n[n.length - 1]) {
        findings.push({ level: "warn", title: `${lab}: sus dos patas están unidas`, text: "Las dos patas quedaron en la misma columna (o unidas por un cable): la corriente la rodea y no hace nada.", suggestion: "Colócala con cada pata en una columna distinta.", partId: p.id });
      } else if (r.p > R_PMAX) {
        findings.push({ level: "warn", title: `${lab} se está calentando`, text: `Disipa P = ${fmtN(r.p, 2)} W, más que su potencia nominal (0,25 W). Quema al tocarla y puede dañarse.`, suggestion: "Usa una resistencia de mayor valor o una de ½ W.", partId: p.id });
      } else if (p.type === "ldr") {
        findings.push({ level: "info", title: `${lab}: ${fmtR(ohmsOf(p))} con esta luz`, text: `La LDR baja su resistencia con la luz: en la oscuridad ronda 1 MΩ y al sol unos 200 Ω. Ahora tiene ${fmtN(Math.abs(r.v), 2)} V entre sus patas.`, partId: p.id });
      } else if (p.type === "termistor") {
        findings.push({ level: "info", title: `${lab}: ${fmtR(ohmsOf(p))} a ${thermoC(p.pos ?? 0.25)} °C`, text: "Un termistor NTC baja su resistencia cuando se calienta (10 kΩ a 25 °C). Con otra resistencia forma un divisor de voltaje que «traduce» temperatura a voltaje.", partId: p.id });
      }
      continue;
    }
    if (p.type === "interruptor" || p.type === "pulsador") {
      if (!p.on && reach(conductEdges(true), plus, ground) && !reach(conductEdges(false), plus, ground)) {
        findings.push({ level: "info", title: `${lab} está abierto`, text: `El ${lname} corta el camino: mientras esté abierto no circula corriente.`, suggestion: p.type === "pulsador" ? "Mantén presionado el pulsador (o tócalo en el panel)." : "Tócalo para cerrarlo.", partId: p.id });
      }
      continue;
    }
    if (p.type === "fusible") {
      if (Math.abs(r.i) > 0.0005) findings.push({ level: "info", title: `${lab} protege el circuito`, text: `Pasan ${fmtI(Math.abs(r.i))} de un máximo de ${fmtI(p.value)}. Si algo hace corto, se funde antes de que se dañe lo demás.`, partId: p.id });
      continue;
    }
    if (p.type === "capacitor" || p.type === "ceramico") {
      const C = capFarads(p);
      const pct = vBat > 0 ? Math.round((Math.abs(r.v) / vBat) * 100) : 0;
      if (n[0] === n[1]) findings.push({ level: "warn", title: `${lab}: patas unidas`, text: "Sus dos patas están en el mismo grupo de agujeros: no puede cargarse.", partId: p.id });
      else if (loose >= 0) findings.push({ level: "info", title: `${lab}: una pata suelta`, text: `La pata «${info.pins[loose].name}» no está conectada a nada: no se carga.`, partId: p.id });
      else if (p.type === "capacitor" && r.v < -0.3) findings.push({ level: "warn", title: `${lab} está al revés`, text: `Tiene ${fmtN(r.v, 1)} V: el + quedó hacia el −. Un electrolítico al revés se daña.`, suggestion: "Gíralo: la franja (−) va hacia el −.", partId: p.id });
      else
        findings.push({
          level: Math.abs(r.v) < 0.05 && Math.abs(r.i) < 1e-4 ? "info" : "ok",
          title: `${lab} ${Math.abs(r.i) > 1e-4 ? (r.i > 0 ? "se está cargando" : "se está descargando") : "estable"}: ${fmtN(Math.abs(r.v), 2)} V`,
          text: `${fmtC(C)} cargado al ${pct} % del voltaje de la batería. Guarda Q = C·V = ${fmtN(C * Math.abs(r.v) * 1e6, 1)} µC. Pasan ${fmtI(Math.abs(r.i))}.`,
          partId: p.id,
        });
      continue;
    }
    if (p.type === "motor") {
      if (r.on) findings.push({ level: "ok", title: `${lab} gira ✔`, text: `Pasan ${fmtI(Math.abs(r.i))} con ${fmtN(Math.abs(r.v), 1)} V. Un motor consume mucho: no lo conectes directo a la salida de un integrado, usa un transistor o un relé.`, partId: p.id });
      else if (Math.abs(r.i) > 0.0005) findings.push({ level: "info", title: `${lab} no alcanza a girar`, text: `Solo pasan ${fmtI(Math.abs(r.i))}; necesita unos 60 mA para vencer el roce.`, suggestion: "Quita resistencia del camino o usa un transistor como interruptor.", partId: p.id });
      else findings.push(openFinding(p, lab, lname, loose, info.pins));
      continue;
    }
    if (p.type === "diodo" || p.type === "zener") {
      const fw = r.v > 0.5 && r.i > 0.0005;
      const zen = p.type === "zener" && r.v < -(p.value - 0.2) && r.i < -0.0005;
      if (fw) findings.push({ level: "ok", title: `${lab} conduce ✔`, text: `Polarizado en directa: pasan ${fmtI(r.i)} y «se come» ${fmtN(r.v, 2)} V (silicio ≈ 0,7 V).`, partId: p.id });
      else if (zen) findings.push({ level: "ok", title: `${lab} regula a ${fmtN(-r.v, 2)} V ✔`, text: `En inversa, el zener conduce cuando el voltaje supera ${fmtN(p.value, 1)} V y lo mantiene casi fijo. Pasan ${fmtI(-r.i)} (potencia ${fmtN(Math.abs(r.p) * 1000, 0)} mW).`, partId: p.id });
      else if (r.v < -0.3) findings.push({ level: "info", title: `${lab} bloquea (polarización inversa)`, text: `Tiene ${fmtN(r.v, 1)} V al revés: un diodo solo deja pasar corriente de ánodo a cátodo (hacia la banda).${p.type === "zener" ? ` Recién conduciría al revés pasados ${fmtN(p.value, 1)} V.` : ""}`, partId: p.id });
      continue;
    }
    if (p.type === "transistor") {
      const ib = (r.extra?.ib as number) ?? 0,
        ic = (r.extra?.ic as number) ?? 0;
      const mode = r.extra?.mode as number;
      if (loose >= 0) findings.push({ level: "warn", title: `${lab}: la pata ${info.pins[loose].name} está suelta`, text: "Un transistor necesita sus tres patas conectadas: base (control), colector (carga) y emisor (normalmente a −).", partId: p.id });
      else if (mode === 2) findings.push({ level: "ok", title: `${lab} saturado: interruptor cerrado ✔`, text: `Una corriente pequeña en la base (Ib = ${fmtI(ib)}) deja pasar una grande por el colector (Ic = ${fmtI(ic)}). Entre C y E quedan solo ${fmtN(r.v, 2)} V.`, partId: p.id });
      else if (mode === 1) findings.push({ level: "info", title: `${lab} en zona activa (amplificando)`, text: `Ic = β·Ib = ${BETA} × ${fmtI(ib)} = ${fmtI(ic)}. La base no recibe suficiente corriente para saturarlo: conduce «a medias» y se calienta (${fmtN(r.p * 1000, 0)} mW).`, suggestion: "Para usarlo como interruptor, baja la resistencia de base para que Ib sea mayor que Ic/10.", partId: p.id });
      else findings.push({ level: "info", title: `${lab} en corte: interruptor abierto`, text: `Entre base y emisor hay ${fmtN(netV(n[1]) - netV(n[2]), 2)} V y hacen falta ≈ 0,7 V para que entre corriente a la base. Sin corriente de base no pasa corriente por el colector.`, partId: p.id });
      continue;
    }
    if (p.type === "rele") {
      const coilI = Math.abs(r.i);
      const flyback = working.some((d) => (d.type === "diodo" || d.type === "zener") && !d.burned && ((pinNets[d.id][0] === n[1] && pinNets[d.id][1] === n[0]) || (pinNets[d.id][0] === n[0] && pinNets[d.id][1] === n[1])));
      if (r.on) findings.push({ level: "ok", title: `${lab} activado: COM se unió con NO ✔`, text: `Por la bobina pasan ${fmtI(coilI)}: el electroimán atrae el contacto y COM pasa de NC a NO. Así un circuito pequeño controla otro de más potencia, sin tocarse eléctricamente.`, partId: p.id });
      else if (coilI > 0.0005) findings.push({ level: "info", title: `${lab}: la bobina no alcanza a atraer`, text: `Solo pasan ${fmtI(coilI)} y necesita unos 25 mA.`, partId: p.id });
      else findings.push({ level: "info", title: `${lab} en reposo: COM unido con NC`, text: "Sin corriente en la bobina, el contacto común (COM) queda unido al normalmente cerrado (NC).", partId: p.id });
      if (!flyback && (r.on || coilI > 0.0005)) findings.push({ level: "warn", title: `${lab}: falta el diodo de protección`, text: "Al cortar la corriente, la bobina genera un pico de voltaje inverso muy alto que puede dañar al transistor o al pulsador que la maneja.", suggestion: "Pon un diodo en paralelo con la bobina, con la banda (cátodo) hacia el +.", partId: p.id });
      continue;
    }
    if (p.type === "ic555") {
      const q = !!r.extra?.q;
      const vs = r.v;
      const e = next.edges[p.id] ?? [];
      const f = e.length >= 3 ? (e.length - 1) / (e[e.length - 1] - e[0]) : 0;
      if (vs < 4.5) findings.push({ level: "warn", title: `${lab} sin alimentación`, text: `Entre la pata 8 (VCC) y la 1 (GND) hay ${fmtN(vs, 1)} V; el 555 necesita entre 4,5 y 16 V.`, suggestion: "Une la pata 8 al + y la pata 1 al −. La pata 4 (RESET) también va al +.", partId: p.id });
      else if (netV(n[3]) - netV(n[0]) < 0.7) findings.push({ level: "warn", title: `${lab}: RESET está en bajo`, text: "La pata 4 (RESET) apaga la salida si no está unida al +.", suggestion: "Une la pata 4 al +.", partId: p.id });
      else findings.push({ level: "ok", title: `${lab} ${f > 0 ? `oscila a ${fmtN(f, 2)} Hz ✔` : q ? "salida en alto" : "salida en bajo"}`, text: `${f > 0 ? `Su salida (pata 3) cambia sola entre alto y bajo ${fmtN(f, 2)} veces por segundo. ` : ""}Pata 3 ahora en ${q ? `alto (≈ ${fmtN(vs - 1.7, 1)} V)` : "bajo (≈ 0 V)"}: el capacitor se ${q ? "carga hasta 2/3 de VCC" : "descarga hasta 1/3 de VCC"}.`, partId: p.id });
      continue;
    }
    if (p.type === "ic7805") {
      const vin = netV(n[0]) - netV(n[1]),
        vout = netV(n[2]) - netV(n[1]);
      const iout = Math.abs(r.i);
      if (r.extra?.shutdown) findings.push({ level: "warn", title: `${lab} se protegió (corto en la salida)`, text: "Pidieron más de 1,5 A: el 7805 tiene protección interna y se apaga en vez de quemarse.", suggestion: "Revisa que la salida (OUT) no esté unida al −.", partId: p.id });
      else if (vin < 0.5) findings.push({ level: "info", title: `${lab} sin entrada`, text: "La pata IN (izquierda) debe ir al + y la del medio (GND) al −.", partId: p.id });
      else if (vin < 7) findings.push({ level: "warn", title: `${lab} no alcanza a regular`, text: `Entran ${fmtN(vin, 1)} V y el 7805 necesita al menos 7 V (5 V + 2 V que se «pierden» dentro). Sale ${fmtN(vout, 2)} V.`, suggestion: "Usa una batería de 9 V o 12 V.", partId: p.id });
      else findings.push({ level: (vin - 5) * iout > 1 ? "warn" : "ok", title: `${lab} entrega ${fmtN(vout, 2)} V ✔`, text: `Entran ${fmtN(vin, 1)} V y salen 5 V fijos aunque la batería se descargue. Los ${fmtN(vin - 5, 1)} V de diferencia se convierten en calor: ${fmtN((vin - 5) * iout * 1000, 0)} mW.${(vin - 5) * iout > 1 ? " ¡Necesita disipador!" : ""}`, partId: p.id });
      continue;
    }
    if (p.type === "logica") {
      const vs = r.v;
      const kind = p.gate ?? "AND";
      if (vs < 2) {
        findings.push({ level: "warn", title: `${lab} sin alimentación`, text: `El ${GATE_IC[kind]} se alimenta por la pata 14 (VCC, +5 V) y la 7 (GND). Ahora tiene ${fmtN(vs, 1)} V.`, suggestion: "Une la pata 14 al +5 V y la 7 al −.", partId: p.id });
        continue;
      }
      const used = GATE_PINS.map(([a, b, y], k) => ({ k, a, b, y })).filter((g) => otherPinsIn(n[g.y], p.id) || otherPartIn(n[g.a], p.id) || otherPartIn(n[g.b], p.id));
      for (const g of used) {
        const fl = [g.a, g.b].filter((x) => !otherPinsIn(n[x], p.id));
        if (fl.length) findings.push({ level: "warn", title: `${lab}: entrada ${info.pins[fl[0]].name.split(" · ")[1]} flotante`, text: "Una entrada sin conectar no es ni 0 ni 1: capta ruido y la salida cambia al azar. En un chip real nunca se dejan entradas al aire.", suggestion: "Une la entrada a − con una resistencia de 10 kΩ (pull-down) y al + con un pulsador.", partId: p.id });
      }
      const st = used.map((g) => `compuerta ${g.k + 1}: ${(netV(n[g.a]) - netV(n[6]) > vs / 2) ? 1 : 0} ${kind} ${(netV(n[g.b]) - netV(n[6]) > vs / 2) ? 1 : 0} = ${(netV(n[g.y]) - netV(n[6]) > vs / 2) ? 1 : 0}`);
      findings.push({ level: "ok", title: `${lab} funcionando (${fmtN(vs, 1)} V)`, text: st.length ? `${st.join(" · ")}. «1» = voltaje alto (≈ 5 V), «0» = bajo (≈ 0 V).` : "Alimentado. Conecta las entradas A y B de una compuerta y mira su salida Y.", partId: p.id });
      continue;
    }
    if (p.type === "lm358") {
      const vs = r.v;
      if (vs < 3) {
        findings.push({ level: "warn", title: `${lab} sin alimentación`, text: `El LM358 se alimenta por la pata 8 (VCC) y la 4 (GND). Ahora tiene ${fmtN(vs, 1)} V.`, partId: p.id });
        continue;
      }
      const vp = netV(n[2]),
        vm = netV(n[1]);
      findings.push({ level: "ok", title: `${lab} compara: V+ ${vp > vm ? ">" : "<"} V− → salida ${vp > vm ? "alta" : "baja"}`, text: `Entrada + (pata 3): ${fmtN(vp - netV(n[3]), 2)} V · entrada − (pata 2): ${fmtN(vm - netV(n[3]), 2)} V. Como comparador, si V+ es mayor que V− la salida sube casi a VCC; si no, baja a 0 V.`, partId: p.id });
      continue;
    }

    /* --- emisores: LED, LED RGB, zumbador */
    if (p.type === "ledrgb") {
      const lit = (["r", "g", "b"] as const).filter((k) => ((r.extra?.[`i${k}`] as number) ?? 0) > 0.0005);
      if (lit.length) findings.push({ level: "ok", title: `${lab} enciende ${lit.map((k) => ({ r: "rojo", g: "verde", b: "azul" })[k]).join(" + ")} ✔`, text: "Dentro hay tres LED con el cátodo común. Mezclando rojo, verde y azul se forman los demás colores (rojo + verde = amarillo, los tres = blanco).", partId: p.id });
      else findings.push({ level: "info", title: `${lab} apagado`, text: "La pata larga (cátodo común) va al −; cada color se enciende con su propia resistencia desde el +.", partId: p.id });
      continue;
    }
    const isEmitter = p.type === "led" || p.type === "zumbador";
    if (!isEmitter) continue;

    const vf = p.type === "led" ? LED_SPEC[p.color ?? "rojo"].vf : BUZZ.vf;
    if (r.on && r.i > (p.type === "led" ? 0.0005 : BUZZ.imin)) {
      const pct = Math.round(r.brightness * 100);
      if (p.type === "led" && r.i > LED_INOM) {
        findings.push({ level: "warn", title: `${lab} funciona, pero al límite`, text: `Pasan ${fmtI(r.i)}: más que los 20 mA recomendados (se quema sobre 30 mA). Brilla mucho, pero se calienta y dura menos.`, suggestion: `Sube la resistencia a unos ${fmtR(nextE12((vBat - vf) / LED_INOM))}.`, partId: p.id });
      } else if (p.type === "led" && r.i < 0.002) {
        findings.push({ level: "info", title: `${lab} enciende muy poco`, text: `Solo pasan ${fmtI(r.i)} (lo normal es 10–20 mA): hay demasiada resistencia.`, suggestion: `Baja la resistencia a unos ${fmtR(nextE12((vBat - vf) / 0.015))}.`, partId: p.id });
      } else {
        findings.push({ level: "ok", title: `${lab} ${p.type === "led" ? "funciona ✔" : "suena ✔"}`, text: `Pasan ${fmtI(r.i)} con ${fmtN(r.v, 2)} V entre sus patas${p.type === "led" ? ` · brillo ${pct} %` : ""}. Está dentro de lo seguro.`, partId: p.id });
      }
      continue;
    }
    if (loose >= 0) {
      findings.push({ level: "warn", title: `${lab} tiene una pata suelta`, text: `La pata «${info.pins[loose].name}» está en una columna donde no hay nada más conectado: la corriente no tiene por dónde entrar o salir.`, suggestion: "Coloca otra pieza o un cable en esa misma columna (filas a–e o f–j).", partId: p.id });
      continue;
    }
    if (n[0] === n[1]) {
      findings.push({ level: "warn", title: `${lab}: sus patas están unidas`, text: "Las dos patas quedaron en el mismo grupo de agujeros: no hay diferencia de voltaje entre ellas, así que no enciende.", suggestion: "Pon cada pata en una columna distinta.", partId: p.id });
      continue;
    }
    if (r.v < -0.3) {
      findings.push({
        level: "warn",
        title: `${lab} ${p.type === "led" ? "no enciende: está al revés" : "no suena: está al revés"}`,
        text: `Está polarizado en inversa (${fmtN(r.v, 1)} V): el ${p.type === "led" ? "cátodo (pata corta, lado plano)" : "−"} quedó hacia el + de la batería. Un ${lname} solo deja pasar corriente en un sentido.`,
        suggestion: "Gíralo 180° (botón «Girar» dos veces): el ánodo (pata larga) debe ir hacia el + y el cátodo hacia el −.",
        partId: p.id,
      });
      continue;
    }
    const pathA = reach(conductEdges(false, p.id), n[0], plus) || reach(conductEdges(false, p.id), n[1], plus);
    const pathK = reach(conductEdges(false, p.id), n[1], ground) || reach(conductEdges(false, p.id), n[0], ground);
    if (!pathA || !pathK) {
      const withOpen = (reach(conductEdges(true, p.id), n[0], plus) || reach(conductEdges(true, p.id), n[1], plus)) && (reach(conductEdges(true, p.id), n[1], ground) || reach(conductEdges(true, p.id), n[0], ground));
      findings.push({
        level: "info",
        title: withOpen ? `${lab} apagado: el interruptor está abierto` : `${lab} apagado: circuito abierto`,
        text: withOpen ? "El camino existe, pero un interruptor, pulsador o relé lo corta." : `No hay un camino cerrado: la corriente debe salir del + de la batería, pasar por el ${lname} y volver al −. ${!pathA ? "Falta conectar el lado del +." : "Falta el camino de vuelta al −."}`,
        suggestion: withOpen ? "Cierra el interruptor." : "Une con un cable la columna libre con el riel que corresponde.",
        partId: p.id,
      });
      continue;
    }
    if (vBat < vf + 0.05) {
      findings.push({ level: "info", title: `${lab}: el voltaje no alcanza`, text: `Un ${lname}${p.type === "led" ? ` ${LED_SPEC[p.color ?? "rojo"].name}` : ""} necesita al menos ${fmtN(vf)} V para conducir y la batería da ${fmtN(vBat)} V.`, suggestion: "Sube el voltaje de la batería.", partId: p.id });
      continue;
    }
    if (r.v >= vf - 0.15)
      findings.push({ level: "info", title: `${lab} apagado: algo en serie está abierto`, text: `Hay voltaje, pero no pasa corriente: una pieza en su camino (un transistor en corte, un relé en reposo o la salida de un integrado en bajo) no deja pasar.`, suggestion: "Mira el estado de los transistores, relés e integrados en esta lista.", partId: p.id });
    else findings.push({ level: "info", title: `${lab} apagado`, text: `Le llegan ${fmtN(Math.max(0, r.v), 2)} V y necesita ${fmtN(vf)} V: otras piezas en serie se quedan con el resto del voltaje, o la salida que lo alimenta está en bajo.`, suggestion: "Revisa el estado de las demás piezas en la lista.", partId: p.id });
  }

  const anyBurn = findings.some((f) => f.level === "burn");
  const anyOk = findings.some((f) => f.level === "ok" || (f.level === "warn" && f.title.includes("funciona")));
  const status: SimResult["status"] = short ? "corto" : anyBurn ? "quemado" : anyOk ? "funciona" : "no-funciona";
  if (status === "funciona" && !findings.some((f) => f.level === "warn")) {
    findings.unshift({
      level: "ok",
      title: "Funciona ✔",
      text:
        Math.abs(batteryI) < 0.0005
          ? "Ahora la batería no entrega corriente: lo que funciona se alimenta de la energía guardada en un capacitor."
          : `El circuito está cerrado y todo trabaja dentro de lo seguro. La batería entrega ${fmtI(Math.abs(batteryI))} (${fmtN(Math.abs(batteryI) * vBat * 1000, 0)} mW).`,
    });
  }

  const activeNets = new Set<string>();
  for (const p of working) {
    const rd = readings[p.id];
    if (rd && Math.abs(rd.i) > 0.0005) pinNets[p.id].forEach((x) => activeNets.add(x));
  }

  return { holeNet, readings, newlyBurned, findings, status, batteryI, activeNets, labels, next };
}

function openFinding(p: Part, lab: string, lname: string, loose: number, pins: { name: string }[]): Finding {
  return loose >= 0
    ? { level: "warn", title: `${lab} tiene una pata suelta`, text: `La pata «${pins[loose].name}» no tiene nada más en su columna.`, suggestion: "Conéctala con un cable o con otra pieza.", partId: p.id }
    : { level: "info", title: `${lab} sin corriente`, text: `No circula corriente por el ${lname}: revisa que haya un camino cerrado del + al −.`, partId: p.id };
}

function reading(p: Part, els: Elem[], V: Map<string, number>): PartReading {
  const mine = els.filter((e) => e.part.id === p.id);
  const v = (n: string) => V.get(n) ?? 0;
  const zero: PartReading = { v: 0, i: 0, p: 0, on: false, brightness: 0 };
  if (!mine.length) return zero;
  const cur = (e: Elem): number => {
    if (e.kind === "g") return e.g * (v(e.a) - v(e.b));
    if (e.kind === "src") return e.g * (v(e.a) - v(e.b) - e.v);
    if (e.kind === "diode") return e.on ? (v(e.a) - v(e.b) - e.vf) / e.rs : GMIN * (v(e.a) - v(e.b));
    return e.mode === "sat" ? v(e.a) - v(e.b) - 0.15 : e.mode === "act" ? e.ic : 0;
  };
  const pw = (e: Elem) => cur(e) * (v(e.a) - v(e.b));
  const tag = (t: string) => mine.find((e) => e.tag === t)!;
  switch (p.type) {
    case "potenciometro": {
      const [a, b] = mine;
      const i1 = cur(a),
        i2 = cur(b);
      return { v: v(a.a) - v(b.b), i: Math.abs(i1) > Math.abs(i2) ? i1 : i2, p: pw(a) + pw(b), on: Math.abs(i1) + Math.abs(i2) > 1e-4, brightness: 0 };
    }
    case "zener": {
      const fw = tag("fw"),
        z = tag("z");
      const i = cur(fw) - cur(z);
      return { v: v(fw.a) - v(fw.b), i, p: pw(fw) + pw(z), on: Math.abs(i) > 1e-4, brightness: 0 };
    }
    case "ledrgb": {
      const ch = { r: tag("r"), g: tag("g"), b: tag("b") };
      const ir = Math.max(0, cur(ch.r)),
        ig = Math.max(0, cur(ch.g)),
        ib = Math.max(0, cur(ch.b));
      const br = (x: number) => Math.max(0, Math.min(1, x / LED_INOM));
      return { v: v(ch.r.a) - v(ch.r.b), i: ir + ig + ib, p: pw(ch.r) + pw(ch.g) + pw(ch.b), on: ir + ig + ib > 5e-4, brightness: Math.max(br(ir), br(ig), br(ib)), extra: { ir, ig, ib, br: br(ir), bg: br(ig), bb: br(ib) } };
    }
    case "transistor": {
      const be = tag("be") as Extract<Elem, { kind: "diode" }>,
        ce = tag("ce") as Extract<Elem, { kind: "bjt" }>;
      const ib = Math.max(0, cur(be)),
        ic = Math.max(0, cur(ce));
      return { v: v(ce.a) - v(ce.b), i: ic, p: pw(be) + Math.max(0, pw(ce)), on: ce.mode !== "off", brightness: 0, extra: { ib, ic, mode: ce.mode === "off" ? 0 : ce.mode === "act" ? 1 : 2 } };
    }
    case "rele": {
      const coil = tag("coil"),
        no = tag("no") as Extract<Elem, { kind: "g" }>;
      const i = cur(coil);
      return { v: v(coil.a) - v(coil.b), i, p: pw(coil), on: no.g > 1, brightness: 0, extra: { contact: no.g > 1 } };
    }
    case "motor": {
      const e = mine[0];
      const i = cur(e);
      return { v: v(e.a) - v(e.b), i, p: pw(e), on: Math.abs(i) > 0.06, brightness: Math.max(0, Math.min(1, (Math.abs(i) - 0.06) / 0.5)) };
    }
    case "ic555":
    case "ic7805":
    case "logica":
    case "lm358": {
      const ptot = mine.reduce((s, e) => s + Math.max(0, pw(e)), 0);
      if (p.type === "ic7805") {
        const reg = tag("reg");
        const iq = tag("iq");
        return { v: v(iq.a) - v(iq.b), i: cur(reg), p: ptot, on: v(iq.a) - v(iq.b) > 0.5, brightness: 0, extra: { vout: v(reg.b) - v(iq.b) } };
      }
      const iq = tag("iq");
      const vs = v(iq.a) - v(iq.b);
      const outs = mine.filter((e) => e.tag === "out" || e.tag?.startsWith("y") || e.tag === "oa" || e.tag === "ob");
      const extra: Record<string, number | boolean> = {};
      for (const o of outs) if (o.kind === "src") extra[o.tag!] = o.v > 0.5;
      return { v: vs, i: outs.reduce((s, e) => s + Math.abs(cur(e)), 0), p: ptot, on: vs > 2, brightness: 0, extra };
    }
  }
  const e = mine[0];
  const vd = v(e.a) - v(e.b);
  if (e.kind === "g") return { v: vd, i: e.g * vd, p: e.g * vd * vd, on: Math.abs(e.g * vd) > 1e-4, brightness: 0 };
  if (e.kind === "src") {
    if (e.tag === "cap") {
      const i = cur(e);
      return { v: vd, i, p: vd * i, on: Math.abs(vd) > 0.05, brightness: 0 };
    }
    const i = e.g * (e.v - vd); // corriente que sale por el + hacia el circuito
    return { v: vd, i, p: vd * i, on: i > 1e-4, brightness: 0 };
  }
  if (e.kind === "diode") {
    const i = e.on ? (vd - e.vf) / e.rs : GMIN * vd;
    const nom = p.type === "led" ? LED_INOM : 0.03;
    return { v: vd, i, p: vd * i, on: e.on && i > 1e-5, brightness: Math.max(0, Math.min(1, i / nom)) };
  }
  return zero;
}
