/**
 * Simulador del «Arma tu circuito».
 *
 * 1. Conectividad: cada agujero pertenece a un grupo interno (columna o riel); los cables
 *    unen grupos (unión-búsqueda) → nodos eléctricos («nets»).
 * 2. Análisis nodal: todo se modela como conductancias + fuentes de corriente (Norton):
 *    - batería: fuente V con resistencia interna 0,5 Ω,
 *    - resistencia / potenciómetro (dos tramos) / interruptor cerrado (0,02 Ω),
 *    - LED y zumbador: modelo por tramos — apagado (abierto) si V < Vf; encendido = Vf + Rs.
 *      Los estados se ajustan iterando hasta que sean coherentes.
 * 3. Quemado: LED > 30 mA, zumbador > 60 mA, resistencia > 0,5 W (doble de su potencia
 *    nominal de ¼ W). Una pieza quemada queda abierta y se vuelve a resolver.
 * 4. Diagnóstico: explica por qué cada pieza funciona o no, con números y una sugerencia.
 */
import { LED_SPEC, PART_INFO, baseNet, hk, parseHole, partLabels, pinHoles, type Build, type Part } from "./board";

export const R_INT = 0.5; // resistencia interna de la batería
export const LED_IMAX = 0.03;
export const LED_INOM = 0.02;
export const R_PMAX = 0.25; // potencia nominal de una resistencia común (¼ W)
const BUZZ = { vf: 1.5, rs: 150, imax: 0.06, imin: 0.005 };
const LED_RS = 12;
const GMIN = 1e-9;

export type Level = "ok" | "info" | "warn" | "burn";
export interface Finding {
  level: Level;
  title: string;
  text: string;
  suggestion?: string;
  partId?: string;
}

export interface PartReading {
  v: number; // voltaje entre sus patas (pata 1 − pata 2, o ánodo − cátodo)
  i: number; // corriente (A) en el sentido pata 1 → pata 2
  p: number; // potencia disipada (W)
  on: boolean; // conduce / encendido
  brightness: number; // 0–1 para LED y zumbador
}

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
}

const fmtN = (n: number, d = 1) => n.toLocaleString("es", { maximumFractionDigits: d });
export const fmtI = (a: number) => (Math.abs(a) >= 1 ? `${fmtN(a, 2)} A` : `${fmtN(a * 1000, Math.abs(a) < 0.01 ? 1 : 0)} mA`);
export const fmtR = (o: number) => (o >= 1000 ? `${fmtN(o / 1000, 1)} kΩ` : `${fmtN(o, 0)} Ω`);
const E12 = [10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82];
export function nextE12(ohms: number) {
  for (let dec = 1; dec <= 1e6; dec *= 10) for (const e of E12) if (e * dec >= ohms) return e * dec;
  return ohms;
}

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
type Elem =
  | { kind: "g"; a: string; b: string; g: number; part: Part; seg?: 0 | 1 } // conductancia
  | { kind: "src"; a: string; b: string; g: number; v: number; part: Part } // Norton: corriente a→b = g(Va−Vb−v)
  | { kind: "diode"; a: string; b: string; vf: number; rs: number; on: boolean; part: Part };

function buildElems(parts: Part[], netOf: (c: number, r: number) => string): Elem[] {
  const els: Elem[] = [];
  for (const p of parts) {
    if (p.burned) continue;
    const pins = pinHoles(p).map((h) => netOf(h.c, h.r));
    switch (p.type) {
      case "bateria":
        els.push({ kind: "src", a: pins[0], b: pins[1], g: 1 / R_INT, v: p.value, part: p });
        break;
      case "resistencia":
        els.push({ kind: "g", a: pins[0], b: pins[1], g: 1 / Math.max(0.01, p.value), part: p });
        break;
      case "potenciometro": {
        const pos = p.pos ?? 0.5;
        els.push({ kind: "g", a: pins[0], b: pins[1], g: 1 / Math.max(0.5, p.value * pos), part: p, seg: 0 });
        els.push({ kind: "g", a: pins[1], b: pins[2], g: 1 / Math.max(0.5, p.value * (1 - pos)), part: p, seg: 1 });
        break;
      }
      case "interruptor":
      case "pulsador":
        if (p.on) els.push({ kind: "g", a: pins[0], b: pins[1], g: 1 / 0.02, part: p });
        break;
      case "led":
        els.push({ kind: "diode", a: pins[0], b: pins[1], vf: LED_SPEC[p.color ?? "rojo"].vf, rs: LED_RS, on: true, part: p });
        break;
      case "zumbador":
        els.push({ kind: "diode", a: pins[0], b: pins[1], vf: BUZZ.vf, rs: BUZZ.rs, on: true, part: p });
        break;
    }
  }
  return els;
}

function nodal(els: Elem[], nets: string[], ground: string) {
  const idx = new Map<string, number>();
  nets.filter((n) => n !== ground).forEach((n, i) => idx.set(n, i));
  const N = idx.size;
  let V = new Map<string, number>();
  for (let iter = 0; iter < 40; iter++) {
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
      // corriente constante que «entra» por a y sale por c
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
      } else if (e.on) {
        stampG(e.a, e.b, 1 / e.rs);
        stampI(e.a, e.b, e.vf / e.rs);
      } else stampG(e.a, e.b, GMIN);
    }
    const x = N ? solveLinear(A, b) : [];
    V = new Map([[ground, 0], ...[...idx.entries()].map(([n, i]) => [n, x[i]] as [string, number])]);
    // ajustar estados de diodos
    let changed = false;
    for (const e of els) {
      if (e.kind !== "diode") continue;
      const vd = (V.get(e.a) ?? 0) - (V.get(e.b) ?? 0);
      if (e.on && vd < e.vf - 1e-6) {
        e.on = false;
        changed = true;
      } else if (!e.on && vd > e.vf + 1e-6) {
        e.on = true;
        changed = true;
      }
    }
    if (!changed) break;
  }
  return V;
}

/* -------------------------------------------------------- simulación total */
export function simulate(build: Build): SimResult {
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
  for (const p of build.parts) pinNets[p.id] = pinHoles(p).map((h) => {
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

  const empty: SimResult = { holeNet, readings: {}, newlyBurned: {}, findings: [], status: "vacio", batteryI: 0, activeNets: new Set(), labels };
  const batteries = build.parts.filter((p) => p.type === "bateria");
  if (!build.parts.length) return { ...empty, findings: [{ level: "info", title: "Empieza a armar", text: "Arrastra una batería, una resistencia y un LED a la protoboard, o carga una plantilla." }] };
  if (!batteries.length) return { ...empty, status: "no-funciona", findings: [{ level: "info", title: "Falta la batería", text: "Sin una fuente de energía no circula corriente. Arrastra una batería y conecta sus cables a los rieles + y −." }] };

  const bat = batteries[0];
  const ground = pinNets[bat.id][1];
  const plus = pinNets[bat.id][0];

  // Resolver; si algo se quema, queda abierto y se vuelve a resolver.
  const working = build.parts.map((p) => ({ ...p }));
  const newlyBurned: Record<string, string> = {};
  let V = new Map<string, number>();
  let els: Elem[] = [];
  for (let round = 0; round < 6; round++) {
    els = buildElems(working, netOf);
    const nets = [...new Set(els.flatMap((e) => [e.a, e.b]))];
    if (!nets.includes(ground)) nets.push(ground);
    V = nodal(els, nets, ground);
    let burnedNow = false;
    for (const p of working) {
      if (p.burned) continue;
      const r = reading(p, els, V);
      if (p.type === "led" && r.i > LED_IMAX) {
        p.burned = true;
        const vbat = bat.value;
        const vf = LED_SPEC[p.color ?? "rojo"].vf;
        const rTot = Math.max(0, (vbat - vf) / r.i - LED_RS);
        p.burnNote =
          rTot < 5
            ? `Pasaron ${fmtI(r.i)} (máximo 30 mA). Casi no hay resistencia en su camino: la corriente solo la limita la resistencia interna de la batería y el propio LED.`
            : `Pasaron ${fmtI(r.i)} (máximo 30 mA). Con ${fmtR(rTot)} en su camino, I ≈ (${fmtN(vbat)} V − ${fmtN(vf)} V) / ${fmtR(rTot)} = ${fmtI(r.i)}.`;
        newlyBurned[p.id] = p.burnNote;
        burnedNow = true;
      } else if (p.type === "zumbador" && r.i > BUZZ.imax) {
        p.burned = true;
        p.burnNote = `Pasaron ${fmtI(r.i)}; un zumbador pequeño aguanta unos 60 mA.`;
        newlyBurned[p.id] = p.burnNote;
        burnedNow = true;
      } else if ((p.type === "resistencia" || p.type === "potenciometro") && r.p > 2 * R_PMAX) {
        p.burned = true;
        p.burnNote = `Disipó P = I²·R = ${fmtN(r.p, 2)} W, el doble de lo que aguanta (¼ W): se carbonizó y quedó abierta.`;
        newlyBurned[p.id] = p.burnNote;
        burnedNow = true;
      }
    }
    if (!burnedNow) break;
  }

  const readings: Record<string, PartReading> = {};
  for (const p of working) readings[p.id] = p.burned ? { v: 0, i: 0, p: 0, on: false, brightness: 0 } : reading(p, els, V);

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
      if (p.burned || p.id === exceptId || p.type === "bateria") continue;
      const n = pinNets[p.id];
      if ((p.type === "interruptor" || p.type === "pulsador") && !p.on && !includeOpen) continue;
      if (p.type === "potenciometro") {
        add(n[0], n[1]);
        add(n[1], n[2]);
      } else add(n[0], n[1]);
    }
    return adj;
  };
  const reach = (adj: Map<string, Set<string>>, from: string, to: string) => {
    if (from === to) return true;
    const seen = new Set([from]);
    const q = [from];
    while (q.length) {
      const x = q.shift()!;
      for (const y of adj.get(x) ?? []) {
        if (y === to) return true;
        if (!seen.has(y)) {
          seen.add(y);
          q.push(y);
        }
      }
    }
    return false;
  };

  const findings: Finding[] = [];
  const otherPinsIn = (net: string, selfId: string) =>
    build.parts.some((q) => q.id !== selfId && pinNets[q.id].includes(net)) || false;

  /* ---------------------------------------------------------- cortocircuito */
  const short = plus === ground || batteryI > 1.5;
  if (short) {
    findings.push({
      level: "burn",
      title: "¡Cortocircuito!",
      text:
        plus === ground
          ? `El + y el − de la batería quedaron unidos directamente (por un cable o en la misma columna). La corriente solo la limita la resistencia interna: I ≈ ${fmtN(bat.value)} V / ${fmtN(R_INT)} Ω ≈ ${fmtI(bat.value / R_INT)}. La batería se calienta y se descarga en minutos, y ninguna otra pieza recibe voltaje.`
          : `Sale demasiada corriente de la batería (${fmtI(batteryI)}): hay un camino casi sin resistencia entre + y −. La batería se calienta y se descarga.`,
      suggestion: "Revisa que ningún cable una el riel + con el riel −, y que siempre haya una resistencia o un componente entre ellos.",
      partId: bat.id,
    });
  }

  /* --------------------------------------------------------------- por pieza */
  for (const p of working) {
    if (p.type === "bateria") continue;
    const lab = labels[p.id];
    const r = readings[p.id];
    const n = pinNets[p.id];
    const info = PART_INFO[p.type];
    const lname = p.type === "led" ? "LED" : info.name.toLowerCase();

    if (p.burned) {
      const fresh = !!newlyBurned[p.id];
      const vf = p.type === "led" ? LED_SPEC[p.color ?? "rojo"].vf : 0;
      findings.push({
        level: "burn",
        title: `${lab} (${lname}) ${p.type === "led" || p.type === "zumbador" ? "se quemó" : "se quemó por calor"}`,
        text: `${p.burnNote ?? "Se quemó."}${fresh ? "" : " Sigue quemado hasta que lo reemplaces."} Una pieza quemada queda como un circuito abierto: ya no deja pasar corriente.`,
        suggestion:
          p.type === "led"
            ? `Pon en serie una resistencia de al menos (${fmtN(bat.value)} − ${fmtN(vf)}) / 0,02 = ${fmtR(Math.max(0, (bat.value - vf) / LED_INOM))} → usa ${fmtR(nextE12(Math.max(10, (bat.value - vf) / LED_INOM)))} y luego toca «Reemplazar».`
            : p.type === "zumbador"
              ? "Agrega una resistencia en serie para limitar la corriente y reemplázalo."
              : `Usa una resistencia mayor para que P = V²/R sea menor que 0,25 W, o una de mayor potencia, y reemplázala.`,
        partId: p.id,
      });
      continue;
    }
    if (short) continue;

    // pata suelta
    const loose = n.findIndex((net) => !otherPinsIn(net, p.id));
    const isEmitter = p.type === "led" || p.type === "zumbador";

    if (p.type === "resistencia" || p.type === "potenciometro") {
      if (n[0] === n[n.length - 1]) {
        findings.push({ level: "warn", title: `${lab}: sus dos patas están unidas`, text: "Las dos patas quedaron en la misma columna (o unidas por un cable): la corriente la rodea y la resistencia no hace nada.", suggestion: "Colócala horizontal, con cada pata en una columna distinta.", partId: p.id });
      } else if (r.p > R_PMAX) {
        findings.push({ level: "warn", title: `${lab} se está calentando`, text: `Disipa P = I²·R = (${fmtI(Math.abs(r.i))})² × ${fmtR(p.value)} = ${fmtN(r.p, 2)} W, más que su potencia nominal (0,25 W). Quema al tocarla y puede dañarse.`, suggestion: "Usa una resistencia de mayor valor o una de ½ W.", partId: p.id });
      }
      continue;
    }
    if (p.type === "interruptor" || p.type === "pulsador") {
      if (!p.on && reach(conductEdges(true), plus, ground) && !reach(conductEdges(false), plus, ground)) {
        findings.push({ level: "info", title: `${lab} está abierto`, text: `El ${lname} corta el camino: mientras esté abierto no circula corriente.`, suggestion: p.type === "pulsador" ? "Mantén presionado el pulsador (o tócalo en el panel)." : "Tócalo para cerrarlo.", partId: p.id });
      }
      continue;
    }
    if (!isEmitter) continue;

    const vf = p.type === "led" ? LED_SPEC[p.color ?? "rojo"].vf : BUZZ.vf;
    if (r.on && r.i > (p.type === "led" ? 0.0005 : BUZZ.imin)) {
      const pct = Math.round(r.brightness * 100);
      if (p.type === "led" && r.i > LED_INOM) {
        findings.push({ level: "warn", title: `${lab} funciona, pero al límite`, text: `Pasan ${fmtI(r.i)}: más que los 20 mA recomendados (se quema sobre 30 mA). Brilla mucho, pero se calienta y dura menos.`, suggestion: `Sube la resistencia a unos ${fmtR(nextE12((bat.value - vf) / LED_INOM))}.`, partId: p.id });
      } else if (p.type === "led" && r.i < 0.002) {
        findings.push({ level: "info", title: `${lab} enciende muy poco`, text: `Solo pasan ${fmtI(r.i)} (lo normal es 10–20 mA): hay demasiada resistencia.`, suggestion: `Baja la resistencia a unos ${fmtR(nextE12((bat.value - vf) / 0.015))}.`, partId: p.id });
      } else {
        findings.push({ level: "ok", title: `${lab} ${p.type === "led" ? "funciona ✔" : "suena ✔"}`, text: `Pasan ${fmtI(r.i)} con ${fmtN(r.v, 2)} V entre sus patas${p.type === "led" ? ` · brillo ${pct} %` : ""}. Está dentro de lo seguro.`, partId: p.id });
      }
      continue;
    }
    // no funciona: ¿por qué?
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
        text: withOpen ? "El camino existe, pero un interruptor o pulsador lo corta." : `No hay un camino cerrado: la corriente debe salir del + de la batería, pasar por el ${lname} y volver al −. ${!pathA ? "Falta conectar el lado del +." : "Falta el camino de vuelta al −."}`,
        suggestion: withOpen ? "Cierra el interruptor." : "Une con un cable la columna libre con el riel que corresponde.",
        partId: p.id,
      });
      continue;
    }
    if (bat.value < vf + 0.05) {
      findings.push({ level: "info", title: `${lab}: el voltaje no alcanza`, text: `Un ${lname}${p.type === "led" ? ` ${LED_SPEC[p.color ?? "rojo"].name}` : ""} necesita al menos ${fmtN(vf)} V para conducir y la batería da ${fmtN(bat.value)} V.`, suggestion: "Sube el voltaje de la batería.", partId: p.id });
      continue;
    }
    findings.push({ level: "info", title: `${lab} apagado`, text: `Le llegan ${fmtN(Math.max(0, r.v), 2)} V y necesita ${fmtN(vf)} V: otras piezas en serie se quedan con el resto del voltaje.`, suggestion: "Quita piezas en serie o sube el voltaje.", partId: p.id });
  }

  const anyBurn = findings.some((f) => f.level === "burn");
  const anyOk = findings.some((f) => f.level === "ok" || (f.level === "warn" && f.title.includes("funciona")));
  const status: SimResult["status"] = short ? "corto" : anyBurn ? "quemado" : anyOk ? "funciona" : "no-funciona";
  if (status === "funciona" && !findings.some((f) => f.level === "warn")) {
    findings.unshift({ level: "ok", title: "Funciona ✔", text: `El circuito está cerrado y todo trabaja dentro de lo seguro. La batería entrega ${fmtI(Math.abs(batteryI))} (${fmtN(Math.abs(batteryI) * bat.value * 1000, 0)} mW).` });
  }

  const activeNets = new Set<string>();
  for (const p of working) {
    const rd = readings[p.id];
    if (rd && Math.abs(rd.i) > 0.0005) pinNets[p.id].forEach((x) => activeNets.add(x));
  }

  return { holeNet, readings, newlyBurned, findings, status, batteryI, activeNets, labels };
}

function reading(p: Part, els: Elem[], V: Map<string, number>): PartReading {
  const mine = els.filter((e) => e.part.id === p.id);
  const v = (n: string) => V.get(n) ?? 0;
  if (!mine.length) return { v: 0, i: 0, p: 0, on: false, brightness: 0 };
  if (p.type === "potenciometro") {
    const [a, b] = mine as Extract<Elem, { kind: "g" }>[];
    const i1 = a.g * (v(a.a) - v(a.b));
    const i2 = b.g * (v(b.a) - v(b.b));
    const P = i1 * (v(a.a) - v(a.b)) + i2 * (v(b.a) - v(b.b));
    return { v: v(a.a) - v(b.b), i: Math.abs(i1) > Math.abs(i2) ? i1 : i2, p: P, on: Math.abs(i1) + Math.abs(i2) > 1e-4, brightness: 0 };
  }
  const e = mine[0];
  const vd = v(e.a) - v(e.b);
  if (e.kind === "g") return { v: vd, i: e.g * vd, p: e.g * vd * vd, on: Math.abs(e.g * vd) > 1e-4, brightness: 0 };
  if (e.kind === "src") {
    const i = e.g * (e.v - vd); // corriente que sale por el + hacia el circuito
    return { v: vd, i, p: vd * i, on: i > 1e-4, brightness: 0 };
  }
  const i = e.on ? (vd - e.vf) / e.rs : GMIN * vd;
  const nom = p.type === "led" ? LED_INOM : 0.03;
  return { v: vd, i, p: vd * i, on: e.on && i > 1e-5, brightness: Math.max(0, Math.min(1, i / nom)) };
}
