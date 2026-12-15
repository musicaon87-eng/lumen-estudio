import type { TopicLab } from "./types";
import { Arrow, Box, C, Label, SOFT, fmt } from "./svg";

/* =============================== PROGRAMACIÓN =============================== */
export const PROGRAMACION_LABS: Record<string, TopicLab> = {
  "pro-variables": {
    title: "Repartir con /, // y %",
    hint: "Cambia cuántas porciones hay y entre cuántas personas se reparten.",
    vars: [
      { key: "a", label: "porciones", min: 1, max: 30, step: 1, value: 17 },
      { key: "b", label: "personas", min: 1, max: 8, step: 1, value: 5 },
    ],
    formula: (v) => [{ s: `${v.a} / ${v.b} = ${fmt(v.a / v.b, 2)}`, c: "sky", label: "división" }, { s: "   " }, { s: `${v.a} // ${v.b} = ${Math.floor(v.a / v.b)}`, c: "accent", label: "a cada uno" }, { s: "   " }, { s: `${v.a} % ${v.b} = ${v.a % v.b}`, c: "terra", label: "sobran" }],
    render: (v) => {
      const each = Math.floor(v.a / v.b);
      return (
        <g>
          {Array.from({ length: v.b }, (_, p) => (
            <g key={p}>
              <rect x={10 + (p % 4) * 76} y={14 + Math.floor(p / 4) * 72} width={70} height={64} rx={8} fill={SOFT.accent} stroke={C.accent} />
              <circle cx={22 + (p % 4) * 76} cy={26 + Math.floor(p / 4) * 72} r={6} fill="#E8C3A5" />
              {Array.from({ length: each }, (_, k) => (
                <path key={k} d={`M${32 + (p % 4) * 76 + (k % 5) * 9} ${30 + Math.floor(p / 4) * 72 + Math.floor(k / 5) * 12} l4 9 l4 -9 z`} fill="#E3A35E" />
              ))}
            </g>
          ))}
          <Label x={300} y={170} s={`sobran ${v.a % v.b}`} c="terra" anchor="end" bold />
          {Array.from({ length: v.a % v.b }, (_, k) => (
            <path key={k} d={`M${200 + k * 10} 160 l4 9 l4 -9 z`} fill="#D4A59A" />
          ))}
        </g>
      );
    },
    insight: (v) => `${v.a} // ${v.b} da la parte entera (${Math.floor(v.a / v.b)} porciones a cada uno) y ${v.a} % ${v.b} da el residuo (${v.a % v.b} sobran).`,
  },

  "pro-condicionales": {
    title: "¿Apruebo el ramo?",
    hint: "Mueve la nota y sigue el camino del programa.",
    vars: [{ key: "nota", label: "Nota final", min: 1, max: 7, step: 0.1, value: 3.5 }],
    formula: (v) => [{ s: "if ", c: "lavender" }, { s: `${fmt(v.nota, 1)} >= 4`, c: v.nota >= 4 ? "accent" : "terra", label: v.nota >= 4 ? "True" : "False" }, { s: "  elif ", c: "lavender" }, { s: `${fmt(v.nota, 1)} >= 3`, c: v.nota >= 4 ? "dim" : v.nota >= 3 ? "accent" : "terra", label: v.nota >= 4 ? "no se evalúa" : v.nota >= 3 ? "True" : "False" }],
    render: (v) => {
      const r = v.nota >= 4 ? 0 : v.nota >= 3 ? 1 : 2;
      const res = ["Aprobado", "Vas a examen", "Reprobado"];
      return (
        <g>
          {[0, 1].map((i) => (
            <g key={i}>
              <path d={`M${60 + i * 100} ${40} l40 25 l-40 25 l-40 -25 z`} fill={r >= i ? SOFT.lavender : C.faint} stroke={r >= i ? C.lavender : C.line} />
              <Label x={60 + i * 100} y={69} s={i ? "≥ 3 ?" : "≥ 4 ?"} c={r >= i ? "lavender" : "dim"} bold />
            </g>
          ))}
          <path d="M100 65 L120 65" stroke={r >= 1 ? C.terra : C.line} strokeWidth={2} markerEnd="url(#lab-ar-dim)" />
          <path d="M200 65 L268 65 L268 90" stroke={r >= 2 ? C.terra : C.line} strokeWidth={2} fill="none" />
          {res.map((s, i) => {
            const cx = [60, 160, 268][i];
            return (
              <g key={s}>
                <path d={`M${cx} 90 L${cx} 125`} stroke={r === i ? C.accent : C.line} strokeWidth={r === i ? 3 : 1.5} />
                <Box x={cx - 44} y={125} w={88} h={30} c={r === i ? "accent" : "dim"} label={s} />
              </g>
            );
          })}
          <Label x={60} y={22} s={`nota = ${fmt(v.nota, 1)}`} c="text" bold />
        </g>
      );
    },
    insight: (v) => (v.nota >= 4 ? "La primera condición es verdadera: se ejecuta ese bloque y el resto se salta." : v.nota >= 3 ? "Falla el if y entra al elif." : "Fallan las dos condiciones: entra al else."),
  },

  "pro-bucles": {
    title: "Un for que suma",
    hint: "Cambia hasta dónde llega range.",
    vars: [{ key: "n", label: "n en range(1, n + 1)", min: 1, max: 10, step: 1, value: 4 }],
    formula: (v) => [{ s: "suma = " }, { s: Array.from({ length: v.n }, (_, i) => i + 1).join(" + "), c: "sky", label: `${v.n} vueltas` }, { s: ` = ${(v.n * (v.n + 1)) / 2}`, c: "accent" }],
    animate: 4,
    render: (v, t) => {
      const shown = Math.ceil(t * v.n);
      let acc = 0;
      return (
        <g>
          {Array.from({ length: v.n }, (_, i) => {
            const k = i + 1;
            acc += k;
            const on = k <= shown;
            const bw = 260 / v.n;
            return (
              <g key={k} opacity={on ? 1 : 0.2}>
                <rect x={30 + i * bw} y={160 - acc * 2.4} width={bw - 4} height={acc * 2.4} rx={3} fill={SOFT.accent} stroke={C.accent} />
                <rect x={30 + i * bw} y={160 - acc * 2.4} width={bw - 4} height={k * 2.4} rx={2} fill="rgb(var(--sky))" />
                <Label x={30 + i * bw + (bw - 4) / 2} y={172} s={`i=${k}`} c="dim" size={8} />
              </g>
            );
          })}
          <Label x={30} y={20} s={`vuelta ${Math.max(1, shown)} de ${v.n}`} c="sky" anchor="start" bold />
        </g>
      );
    },
    insight: (v) => `range(1, ${v.n + 1}) da 1 … ${v.n}: el ${v.n + 1} no se incluye. Cada vuelta suma i (azul) a lo acumulado (verde).`,
  },

  "pro-funciones": {
    title: "La máquina area(b, h)",
    hint: "Cambia los argumentos y mira lo que devuelve la función.",
    vars: [
      { key: "b", label: "b (base)", min: 1, max: 12, step: 1, value: 6 },
      { key: "h", label: "h (altura)", min: 1, max: 8, step: 1, value: 4 },
    ],
    formula: (v) => [{ s: "area(", c: "accent" }, { s: `${v.b}`, c: "sky", label: "b" }, { s: ", " }, { s: `${v.h}`, c: "terra", label: "h" }, { s: ")" , c: "accent" }, { s: ` → return ${fmt((v.b * v.h) / 2, 1)}`, c: "lavender", label: "devuelve" }],
    render: (v) => (
      <g>
        <Arrow x1={10} y1={50} x2={95} y2={50} c="sky" label={`b=${v.b}, h=${v.h}`} />
        <Box x={98} y={28} w={110} h={44} c="accent" label="area(b, h)" size={11} />
        <Arrow x1={210} y1={50} x2={300} y2={50} c="lavender" label={fmt((v.b * v.h) / 2, 1)} />
        <path d={`M${160 - v.b * 9} 168 L${160 + v.b * 9} 168 L${160 - v.b * 9 + v.b * 6} ${168 - v.h * 10} Z`} fill={SOFT.terra} stroke={C.terra} />
        <Label x={160} y={178} s={`b = ${v.b}`} c="sky" size={9} />
      </g>
    ),
    insight: () => "La misma función sirve para cualquier triángulo: solo cambian los argumentos.",
  },

  "pro-recursion": {
    title: "fact(n) y su pila de llamadas",
    hint: "Cambia n y mira cuántas llamadas se apilan.",
    vars: [{ key: "n", label: "n", min: 0, max: 6, step: 1, value: 4 }],
    formula: (v) => {
      const f = (k: number): number => (k <= 1 ? 1 : k * f(k - 1));
      return [{ s: `fact(${v.n})`, c: "accent" }, { s: ` = ${v.n ? Array.from({ length: v.n }, (_, i) => v.n - i).join("·") : "1"}`, c: "lavender", label: "se multiplica al volver" }, { s: ` = ${f(v.n)}`, c: "terra" }];
    },
    outputs: (v) => [{ label: "Llamadas", value: `${v.n + 1}`, c: "sky" }],
    render: (v) => (
      <g>
        {Array.from({ length: v.n + 1 }, (_, i) => {
          const k = v.n - i;
          return <Box key={i} x={80} y={150 - i * 21} w={160} h={18} c={k === 0 ? "accent" : "lavender"} label={k === 0 ? "fact(0) → 1  (caso base)" : `fact(${k}) = ${k} · fact(${k - 1})`} size={9} />;
        })}
        <Arrow x1={260} y1={40} x2={260} y2={160} c="terra" label="" />
        <Label x={270} y={100} s="vuelve" c="terra" anchor="start" size={9} />
      </g>
    ),
    insight: (v) => `Se apilan ${v.n + 1} llamadas hasta el caso base; luego cada una devuelve su resultado a la de abajo.`,
  },
};

/* =============================== DIBUJO TÉCNICO =============================== */
const h60 = Math.sin(Math.PI / 3);

export const DIBUJO_LABS: Record<string, TopicLab> = {
  "dib-lineas": {
    title: "Ajusta grosor y trazos (ISO 128)",
    hint: "Cambia el grosor de la línea gruesa y el trazo de la discontinua.",
    vars: [
      { key: "g", label: "Grosor línea gruesa", min: 0.35, max: 1, step: 0.05, value: 0.5, unit: "mm" },
      { key: "d", label: "Trazo de la discontinua", min: 2, max: 8, step: 0.5, value: 3, unit: "mm" },
    ],
    formula: (v) => [{ s: `gruesa ${fmt(v.g)} mm`, c: "text", label: "contornos" }, { s: "  ·  " }, { s: `fina ${fmt(v.g / 2)} mm`, c: "dim", label: "mitad de la gruesa" }],
    render: (v) => {
      const k = 4; // px por mm de grosor
      return (
        <g>
          <rect x={60} y={30} width={200} height={110} fill="none" stroke={C.text} strokeWidth={v.g * k} />
          <line x1={120} y1={30} x2={120} y2={140} stroke={C.dim} strokeWidth={(v.g / 2) * k} strokeDasharray={`${v.d * 2.5} ${v.d * 0.8}`} />
          <line x1={200} y1={30} x2={200} y2={140} stroke={C.dim} strokeWidth={(v.g / 2) * k} strokeDasharray={`${v.d * 2.5} ${v.d * 0.8}`} />
          <line x1={160} y1={18} x2={160} y2={152} stroke={C.gold} strokeWidth={(v.g / 2) * k} strokeDasharray="14 3 2 3" />
          <Label x={160} y={168} s="visible · oculta · eje" c="dim" />
        </g>
      );
    },
    insight: (v) => (v.g / 2 < 0.25 ? "La línea fina es muy delgada: a veces no se nota al imprimir." : "La relación 2:1 entre gruesa y fina hace que el contorno destaque sobre lo demás."),
  },

  "dib-hexagono": {
    title: "Hexágono a partir del radio",
    hint: "Cambia el radio: el lado siempre es igual.",
    vars: [{ key: "r", label: "Radio r", min: 10, max: 60, step: 1, value: 40, unit: "mm" }],
    formula: (v) => [{ s: `lado = r = ${v.r} mm`, c: "accent", label: "triángulos equiláteros" }, { s: "   A = (3√3/2)·r² = " }, { s: `${fmt(((3 * Math.sqrt(3)) / 2) * v.r * v.r, 0)} mm²`, c: "lavender", label: "área" }],
    outputs: (v) => [
      { label: "Lado", value: `${v.r} mm`, c: "accent" },
      { label: "Perímetro", value: `${6 * v.r} mm`, c: "sky" },
      { label: "Entre caras (apotema·2)", value: `${fmt(2 * v.r * h60, 1)} mm`, c: "terra" },
    ],
    render: (v) => {
      const s = 1.2;
      const r = v.r * s;
      const cx = 160, cy = 92;
      const pts = Array.from({ length: 6 }, (_, i) => [cx + r * Math.cos((i * Math.PI) / 3), cy + r * Math.sin((i * Math.PI) / 3)]);
      return (
        <g>
          <line x1={cx - 85} y1={cy} x2={cx + 85} y2={cy} stroke={C.gold} strokeDasharray="12 3 2 3" />
          <line x1={cx} y1={cy - 85} x2={cx} y2={cy + 85} stroke={C.gold} strokeDasharray="12 3 2 3" />
          <circle cx={cx} cy={cy} r={r} fill="none" stroke={C.sky} strokeOpacity={0.6} />
          <path d={`M${cx} ${cy} L${pts[0][0]} ${pts[0][1]} L${pts[1][0]} ${pts[1][1]} Z`} fill={SOFT.accent} stroke={C.accent} />
          <polygon points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke={C.text} strokeWidth={2.4} />
          <Label x={(pts[0][0] + pts[1][0]) / 2 + 12} y={(pts[0][1] + pts[1][1]) / 2 + 4} s={`${v.r}`} c="accent" bold />
          <Label x={cx + r / 2} y={cy - 4} s="r" c="terra" bold />
        </g>
      );
    },
    insight: (v) => `Con r = ${v.r} mm, abre el compás a ${v.r} mm y marca los 6 vértices sin cambiarlo.`,
  },

  "dib-proyecciones": {
    title: "Pieza en L: cambia sus medidas",
    hint: "Las tres vistas se actualizan alineadas (sistema europeo).",
    vars: [
      { key: "w", label: "Ancho", min: 40, max: 80, step: 5, value: 60, unit: "mm" },
      { key: "h", label: "Alto", min: 20, max: 50, step: 5, value: 40, unit: "mm" },
      { key: "d", label: "Profundidad", min: 20, max: 50, step: 5, value: 40, unit: "mm" },
      { key: "sw", label: "Ancho del escalón", min: 10, max: 60, step: 5, value: 30, unit: "mm" },
    ],
    formula: (v) => [{ s: `alzado ${v.w}×${v.h}`, c: "accent", label: "ancho × alto" }, { s: "  ·  " }, { s: `planta ${v.w}×${v.d}`, c: "terra", label: "ancho × profundidad" }, { s: "  ·  " }, { s: `perfil ${v.d}×${v.h}`, c: "lavender", label: "profundidad × alto" }],
    render: (v) => {
      const k = 1.4;
      const sw = Math.min(v.sw, v.w - 10);
      const sh = v.h / 2;
      const W = v.w * k, H = v.h * k, D = v.d * k, SW = sw * k, SH = sh * k;
      const x0 = (300 - (W + 14 + D)) / 2 + 4, y0 = 14;
      const yb = y0 + H; // base del alzado
      const yp = yb + 12; // inicio planta
      const xp = x0 + W + 14; // inicio perfil
      return (
        <g>
          <path d={`M${x0} ${yb} L${x0 + W} ${yb} L${x0 + W} ${yb - SH} L${x0 + SW} ${yb - SH} L${x0 + SW} ${y0} L${x0} ${y0} Z`} fill={SOFT.accent} stroke={C.text} strokeWidth={1.8} />
          <rect x={x0} y={yp} width={W} height={D} fill={SOFT.terra} stroke={C.text} strokeWidth={1.8} />
          <line x1={x0 + SW} y1={yp} x2={x0 + SW} y2={yp + D} stroke={C.text} strokeWidth={1.8} />
          <rect x={xp} y={y0} width={D} height={H} fill={SOFT.lavender} stroke={C.text} strokeWidth={1.8} />
          <line x1={xp} y1={yb - SH} x2={xp + D} y2={yb - SH} stroke={C.dim} strokeDasharray="4 3" />
          {[x0, x0 + SW, x0 + W].map((x) => (
            <line key={x} x1={x} y1={yb} x2={x} y2={yp} stroke={C.sky} strokeOpacity={0.5} strokeDasharray="2 2" />
          ))}
          <line x1={x0 + W} y1={y0} x2={xp} y2={y0} stroke={C.sky} strokeOpacity={0.5} strokeDasharray="2 2" />
          <line x1={x0 + W} y1={yb - SH} x2={xp} y2={yb - SH} stroke={C.sky} strokeOpacity={0.5} strokeDasharray="2 2" />
          <Label x={x0 + W / 2} y={y0 - 3} s="ALZADO" c="accent" size={8} bold />
          <Label x={xp + D / 2} y={y0 - 3} s="PERFIL" c="lavender" size={8} bold />
          <Label x={x0 + W + 6} y={yp + D / 2} s="PLANTA" c="terra" size={8} anchor="start" bold />
        </g>
      );
    },
    insight: () => "Fíjate en las líneas de referencia: el alzado comparte el ancho con la planta y el alto con el perfil. La arista del escalón queda oculta en el perfil (discontinua).",
  },

  "dib-acotacion": {
    title: "Placa con agujero: acota en vivo",
    hint: "Cambia las medidas: las cotas se recalculan.",
    vars: [
      { key: "L", label: "Largo", min: 60, max: 120, step: 5, value: 80, unit: "mm" },
      { key: "H", label: "Alto", min: 30, max: 70, step: 5, value: 50, unit: "mm" },
      { key: "x", label: "Posición del agujero", min: 15, max: 100, step: 5, value: 30, unit: "mm" },
      { key: "D", label: "Diámetro", min: 6, max: 30, step: 2, value: 20, unit: "mm" },
    ],
    formula: (v) => [{ s: `${v.L}`, c: "lavender", label: "largo" }, { s: " · " }, { s: `${v.H}`, c: "lavender", label: "alto" }, { s: " · " }, { s: `${Math.min(v.x, v.L - v.D / 2 - 2)}`, c: "lavender", label: "posición del eje" }, { s: " · " }, { s: `Ø${v.D}`, c: "accent", label: "diámetro" }],
    render: (v) => {
      const k = Math.min(1.7, 230 / v.L, 105 / v.H);
      const L = v.L * k, H = v.H * k;
      const x0 = 160 - L / 2, y0 = 40;
      const hx = Math.min(v.x, v.L - v.D / 2 - 2);
      const cx = x0 + hx * k, cy = y0 + H / 2;
      return (
        <g>
          <rect x={x0} y={y0} width={L} height={H} fill={SOFT.sky} stroke={C.text} strokeWidth={2} />
          <circle cx={cx} cy={cy} r={(v.D / 2) * k} fill={C.surface} stroke={C.text} strokeWidth={2} />
          <line x1={cx - v.D * k * 0.8} y1={cy} x2={cx + v.D * k * 0.8} y2={cy} stroke={C.gold} strokeDasharray="8 2 2 2" />
          <line x1={cx} y1={cy - v.D * k * 0.8} x2={cx} y2={cy + v.D * k * 0.8} stroke={C.gold} strokeDasharray="8 2 2 2" />
          <line x1={x0} y1={y0 - 4} x2={x0} y2={y0 - 20} stroke={C.dim} />
          <line x1={x0 + L} y1={y0 - 4} x2={x0 + L} y2={y0 - 20} stroke={C.dim} />
          <Arrow x1={x0 + L / 2} y1={y0 - 16} x2={x0 + 2} y2={y0 - 16} c="lavender" />
          <Arrow x1={x0 + L / 2} y1={y0 - 16} x2={x0 + L - 2} y2={y0 - 16} c="lavender" />
          <Label x={x0 + L / 2} y={y0 - 20} s={`${v.L}`} c="lavender" bold />
          <line x1={x0} y1={y0 + H + 4} x2={x0} y2={y0 + H + 20} stroke={C.dim} />
          <line x1={cx} y1={y0 + H + 4} x2={cx} y2={y0 + H + 20} stroke={C.dim} />
          <Arrow x1={(x0 + cx) / 2} y1={y0 + H + 16} x2={x0 + 2} y2={y0 + H + 16} c="lavender" />
          <Arrow x1={(x0 + cx) / 2} y1={y0 + H + 16} x2={cx - 2} y2={y0 + H + 16} c="lavender" />
          <Label x={(x0 + cx) / 2} y={y0 + H + 12} s={`${hx}`} c="lavender" bold />
          <line x1={x0 + L + 4} y1={y0} x2={x0 + L + 20} y2={y0} stroke={C.dim} />
          <line x1={x0 + L + 4} y1={y0 + H} x2={x0 + L + 20} y2={y0 + H} stroke={C.dim} />
          <Arrow x1={x0 + L + 16} y1={y0 + H / 2} x2={x0 + L + 16} y2={y0 + 2} c="lavender" />
          <Arrow x1={x0 + L + 16} y1={y0 + H / 2} x2={x0 + L + 16} y2={y0 + H - 2} c="lavender" />
          <Label x={x0 + L + 28} y={y0 + H / 2 + 3} s={`${v.H}`} c="lavender" bold />
          <line x1={cx + (v.D / 2) * k * 0.7} y1={cy - (v.D / 2) * k * 0.7} x2={cx + 30} y2={cy - 30} stroke={C.accent} />
          <Label x={cx + 34} y={cy - 32} s={`Ø${v.D}`} c="accent" anchor="start" bold />
        </g>
      );
    },
    insight: () => "Cada medida aparece una sola vez y el agujero se ubica desde su eje.",
  },

  "dib-isometrico": {
    title: "Caja en isométrico",
    hint: "Cambia ancho, fondo y alto: los ejes siguen a 30°.",
    vars: [
      { key: "a", label: "Ancho", min: 10, max: 60, step: 5, value: 40, unit: "mm" },
      { key: "b", label: "Fondo", min: 10, max: 60, step: 5, value: 40, unit: "mm" },
      { key: "c", label: "Alto", min: 10, max: 60, step: 5, value: 40, unit: "mm" },
    ],
    formula: (v) => [{ s: `${v.a}`, c: "sky", label: "sobre eje a 30°" }, { s: " × " }, { s: `${v.b}`, c: "terra", label: "sobre eje a 150°" }, { s: " × " }, { s: `${v.c}`, c: "accent", label: "sobre eje vertical" }],
    render: (v) => {
      const k = 1.3;
      const cs = Math.cos(Math.PI / 6), sn = 0.5;
      const ox = 160 + (v.b - v.a) * k * cs * 0.5, oy = 172;
      const P = (x: number, y: number, z: number): [number, number] => [ox + (x - y) * cs * k, oy - (x + y) * sn * k - z * k];
      const pts = (arr: [number, number, number][]) => arr.map((p) => P(...p).join(",")).join(" ");
      const { a, b, c } = v;
      return (
        <g>
          <polygon points={pts([[0, 0, 0], [a, 0, 0], [a, 0, c], [0, 0, c]])} fill={SOFT.sky} stroke={C.text} strokeWidth={1.8} />
          <polygon points={pts([[0, 0, 0], [0, b, 0], [0, b, c], [0, 0, c]])} fill={SOFT.terra} stroke={C.text} strokeWidth={1.8} />
          <polygon points={pts([[0, 0, c], [a, 0, c], [a, b, c], [0, b, c]])} fill={SOFT.accent} stroke={C.text} strokeWidth={1.8} />
          <Label x={(P(0, 0, 0)[0] + P(a, 0, 0)[0]) / 2 + 8} y={(P(0, 0, 0)[1] + P(a, 0, 0)[1]) / 2 + 10} s={`${a}`} c="sky" bold />
          <Label x={(P(0, 0, 0)[0] + P(0, b, 0)[0]) / 2 - 8} y={(P(0, 0, 0)[1] + P(0, b, 0)[1]) / 2 + 10} s={`${b}`} c="terra" bold />
        </g>
      );
    },
    insight: () => "Las medidas se llevan a escala real sobre cada eje; las aristas paralelas siguen paralelas.",
  },
};

/* =============================== INGLÉS =============================== */
const ROOTS = [
  { v: "measure", n: "measurement", a: "measurable", es: ["medir", "medición", "medible"] },
  { v: "connect", n: "connection", a: "connected", es: ["conectar", "conexión", "conectado"] },
  { v: "rotate", n: "rotation", a: "rotary", es: ["girar", "rotación", "giratorio"] },
  { v: "assemble", n: "assembly", a: "assembled", es: ["ensamblar", "ensamblaje", "ensamblado"] },
];
const SUBJ = ["I", "You", "The motor", "The engineers"];
const VERB = [
  ["convert", "converts"],
  ["control", "controls"],
  ["measure", "measures"],
];
const TENSES = ["presente", "pasado", "futuro"];

export const INGLES_LABS: Record<string, TopicLab> = {
  "ing-vocab": {
    title: "Familias de palabras",
    hint: "Elige una raíz y mira sus formas.",
    vars: [{ key: "r", label: "Raíz", min: 0, max: 3, step: 1, value: 0, options: ROOTS.map((r) => r.v) }],
    formula: (v) => {
      const r = ROOTS[v.r];
      return [{ s: r.v, c: "accent", label: `verbo: ${r.es[0]}` }, { s: " → " }, { s: r.n, c: "sky", label: `sustantivo: ${r.es[1]}` }, { s: " → " }, { s: r.a, c: "lavender", label: `adjetivo: ${r.es[2]}` }];
    },
    render: (v) => {
      const r = ROOTS[v.r];
      return (
        <g>
          <Box x={110} y={20} w={100} h={40} c="accent" label={r.v} size={12} />
          <Arrow x1={140} y1={62} x2={80} y2={106} c="dim" />
          <Arrow x1={180} y1={62} x2={240} y2={106} c="dim" />
          <Box x={15} y={108} w={130} h={40} c="sky" label={r.n} size={12} />
          <Box x={175} y={108} w={130} h={40} c="lavender" label={r.a} size={12} />
          <Label x={80} y={165} s={r.es[1]} c="sky" />
          <Label x={240} y={165} s={r.es[2]} c="lavender" />
        </g>
      );
    },
  },
  "ing-present": {
    title: "¿Lleva -s?",
    hint: "Cambia el sujeto y el verbo.",
    vars: [
      { key: "s", label: "Sujeto", min: 0, max: 3, step: 1, value: 2, options: SUBJ },
      { key: "v", label: "Verbo", min: 0, max: 2, step: 1, value: 0, options: VERB.map((x) => x[0]) },
    ],
    formula: (v) => {
      const third = v.s === 2;
      return [{ s: SUBJ[v.s], c: "sky", label: third ? "= it (3ª persona)" : "no es 3ª singular" }, { s: " " }, { s: VERB[v.v][third ? 1 : 0], c: third ? "accent" : "text", label: third ? "verbo + s" : "verbo base" }, { s: " energy" }];
    },
    render: (v) => {
      const third = v.s === 2;
      const w = VERB[v.v][third ? 1 : 0];
      return (
        <g>
          <Box x={20} y={65} w={120} h={46} c="sky" label={SUBJ[v.s]} size={12} />
          <Box x={160} y={65} w={140} h={46} c={third ? "accent" : "dim"} label={w} size={13} />
          {third && <Label x={268} y={58} s="+ s" c="accent" bold size={13} />}
        </g>
      );
    },
  },
  "ing-pasiva": {
    title: "Pasa la oración a pasiva",
    hint: "Cambia el tiempo verbal.",
    vars: [{ key: "t", label: "Tiempo", min: 0, max: 2, step: 1, value: 0, options: TENSES }],
    formula: (v) => [{ s: "The bridge", c: "accent", label: "sujeto" }, { s: " " }, { s: ["is", "was", "will be"][v.t], c: "terra", label: `be en ${TENSES[v.t]}` }, { s: " " }, { s: "tested", c: "sky", label: "participio" }, { s: " by engineers", c: "dim" }],
    render: (v) => (
      <g>
        <Label x={160} y={40} s={`Activa: Engineers ${["test", "tested", "will test"][v.t]} the bridge.`} c="dim" size={11} />
        <Arrow x1={160} y1={52} x2={160} y2={92} c="accent" />
        <Label x={160} y={115} s={`Pasiva: The bridge ${["is", "was", "will be"][v.t]} tested.`} c="text" size={13} bold />
      </g>
    ),
    insight: () => "Solo cambia el verbo be: el participio (tested) siempre es el mismo.",
  },
  "ing-manuales": {
    title: "¿Puedo alimentarlo con este voltaje?",
    hint: "Mueve el voltaje y compáralo con el datasheet.",
    vars: [{ key: "V", label: "Voltaje de alimentación", min: 0, max: 8, step: 0.1, value: 5, unit: "V" }],
    formula: (v) => [{ s: "Recommended: 2,7–5,5 V", c: "accent", label: "uso normal" }, { s: "   " }, { s: "Absolute max: 6 V", c: "terra", label: "límite de daño" }],
    outputs: (v) => [{ label: "Veredicto", value: v.V > 6 ? "Se daña" : v.V > 5.5 ? "Fuera de lo recomendado" : v.V >= 2.7 ? "OK" : "No enciende", c: v.V > 5.5 ? "terra" : v.V >= 2.7 ? "accent" : "dim" }],
    render: (v) => {
      const x = (V: number) => 20 + (V / 8) * 280;
      return (
        <g>
          <rect x={x(0)} y={80} width={x(2.7) - x(0)} height={30} fill={C.faint} />
          <rect x={x(2.7)} y={80} width={x(5.5) - x(2.7)} height={30} fill={SOFT.accent} />
          <rect x={x(5.5)} y={80} width={x(6) - x(5.5)} height={30} fill={SOFT.gold} />
          <rect x={x(6)} y={80} width={x(8) - x(6)} height={30} fill={SOFT.terra} />
          {[0, 2, 4, 6, 8].map((n) => (
            <Label key={n} x={x(n)} y={126} s={`${n} V`} c="dim" size={9} />
          ))}
          <line x1={x(v.V)} y1={64} x2={x(v.V)} y2={116} stroke={C.text} strokeWidth={2.5} />
          <Label x={x(v.V)} y={58} s={`${fmt(v.V, 1)} V`} c="text" bold />
          <Label x={(x(2.7) + x(5.5)) / 2} y={150} s="Recommended Operating" c="accent" size={9} />
          <Label x={x(7)} y={150} s="Absolute Max" c="terra" size={9} />
        </g>
      );
    },
  },
};
