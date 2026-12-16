import type { LabGuide, LabMarker, V } from "./types";

/**
 * Guías de comprensión de cada laboratorio:
 *  - colors: color de cada variable (igual en control, fórmula y dibujo)
 *  - look: marcadores numerados «¿Qué estoy viendo?» (coordenadas del lienzo 320×180)
 *  - challenges: retos cortos con una solución de ejemplo
 *  - key: frase «Lo importante:» que cambia con los valores
 */
const G = 9.8;
const cl = (x: number, a = 10, b = 310) => Math.max(a, Math.min(b, x));
const M = (x: number, y: number, text: string, c?: LabMarker["c"]): LabMarker => ({ x: cl(x), y: cl(y, 10, 170), text, c });

/* ---- datos duplicados de los laboratorios (solo para ubicar marcadores) ---- */
const FN = [
  { f: (x: number) => x * x, d: (x: number) => 2 * x, sc: { ox: 160, oy: 165, sx: 40, sy: 14 } },
  { f: (x: number) => (x * x * x) / 3, d: (x: number) => x * x, sc: { ox: 160, oy: 100, sx: 40, sy: 12 } },
  { f: (x: number) => Math.sin(x), d: (x: number) => Math.cos(x), sc: { ox: 160, oy: 100, sx: 40, sy: 45 } },
];
const GROUP = [0, 1, 18, 1, 2, 13, 14, 15, 16, 17, 18, 1, 2, 13, 14, 15, 16, 17, 18, 1, 2];
const PERIOD = [0, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4];
const COL: Record<number, number> = { 1: 0, 2: 1, 13: 2, 14: 3, 15: 4, 16: 5, 17: 6, 18: 7 };
const EN_BOND = [2.2, 2.55, 3.04, 3.44, 3.98, 0.93, 1.31, 3.16, 0.82];
const F_INT = (x: number) => x ** 3 / 6 + x / 2;
const P3 = (x: number, y: number, z: number): [number, number] => [118 + (x - y) * 0.866 * 13, 112 + (x + y) * 0.5 * 13 - z * 13];
const fact = (n: number): number => (n <= 1 ? 1 : n * fact(n - 1));

export const LAB_GUIDES: Record<string, LabGuide> = {
  /* =============================== CÁLCULO =============================== */
  "calc-limites": {
    colors: { a: "accent", d: "lavender" },
    look: (v) => [
      M(57, 170 - 20 * (0.5 + v.a) - 10, "La recta azul es la función simplificada (x + a).", "sky"),
      M(30 + 55 * v.a + 6, 170 - 40 * v.a + 4, "El hueco: en x = a la fórmula da 0/0, no existe.", "terra"),
      M(30 + 55 * (v.a - v.d), 170 - 20 * (2 * v.a - v.d) + 13, "Punto por la izquierda: se acerca al hueco.", "accent"),
      M(14, 170 - 40 * v.a - 12, "La línea punteada marca el valor del límite.", "terra"),
    ],
    challenges: [
      { text: "Acerca los puntos a menos de 0,05 del hueco.", check: (v) => v.d <= 0.05, hint: "Lleva d casi a cero.", solution: { d: 0.02 } },
      { text: "Con a = 3, ¿a qué valor tiende? Haz que los dos lados casi coincidan.", check: (v) => v.a === 3 && v.d <= 0.1, solution: { a: 3, d: 0.05 } },
    ],
    key: (v) => `Por la izquierda da ${(2 * v.a - v.d).toFixed(2)} y por la derecha ${(2 * v.a + v.d).toFixed(2)}: ambos se acercan a ${2 * v.a}.`,
  },
  "calc-derivadas": {
    colors: { x0: "accent", h: "lavender" },
    look: (v) => {
      const F = FN[v.fn];
      const s = F.sc;
      const P = (x: number, y: number): [number, number] => [s.ox + x * s.sx, s.oy - y * s.sy];
      const [ax, ay] = P(v.x0, F.f(v.x0));
      const [bx, by] = P(v.x0 + v.h, F.f(v.x0 + v.h));
      const [cx, cy] = P(-2.6, F.f(-2.6));
      return [M(cx + 10, cy - 8, "La curva azul es la función f(x).", "sky"), M(ax - 12, ay + 12, "Punto en x: aquí medimos la pendiente.", "accent"), M(bx + 12, by - 4, "Segundo punto (x + h). La línea punteada que los une es la secante.", "lavender"), M(ax + 22, ay - 18, "La línea verde es la tangente: su pendiente es f′(x).", "accent")];
    },
    challenges: [
      { text: "Haz que la secante y la tangente casi coincidan (diferencia < 0,05).", check: (v) => Math.abs((FN[v.fn].f(v.x0 + v.h) - FN[v.fn].f(v.x0)) / v.h - FN[v.fn].d(v.x0)) < 0.05, hint: "Achica h.", solution: { h: 0.02 } },
      { text: "Encuentra un punto donde la tangente sea horizontal (f′ = 0).", check: (v) => Math.abs(FN[v.fn].d(v.x0)) < 0.06, hint: "En x² está en x = 0.", solution: { fn: 0, x0: 0 } },
    ],
  },
  "calc-reglas": {
    colors: { c: "sky", n: "accent" },
    look: (v) => {
      const y = (x: number) => 168 - 14 * v.c * x ** v.n;
      return [M(40 + 110 * 1.25 - 14, y(1.25), "Curva azul: la función f(x) = c·xⁿ.", "sky"), M(40 + 110 * 0.8 + 12, 168 - 14 * v.c * v.n * 0.8 ** (v.n - 1) + 2, "Curva punteada: su derivada f′(x).", "accent"), M(150, 22, "En x = 1 compara: f(1) = c y f′(1) = c·n.", "dim")];
    },
    challenges: [
      { text: "Haz que f′(1) valga 12.", check: (v) => v.c * v.n === 12, solution: { c: 3, n: 4 } },
      { text: "Logra que la derivada sea una recta horizontal (constante).", check: (v) => v.n === 1, solution: { n: 1 } },
    ],
  },
  "calc-integrales": {
    colors: { a: "lavender", b: "lavender", n: "gold" },
    look: (v) => {
      const b = Math.max(v.b, v.a + 0.25);
      const m = (v.a + b) / 2;
      return [M(30 + 75 * 3.3 - 12, 168 - 24 * (0.5 * 3.3 * 3.3 + 0.5) + 6, "La curva azul es la función que integramos.", "sky"), M(30 + 75 * m, 168 - 24 * (0.25 * m * m + 0.25), "Los rectángulos dorados aproximan el área.", "gold"), M(30 + 75 * v.a, 158, "a y b: dónde empieza y termina el área.", "lavender")];
    },
    challenges: [
      { text: "Logra un error menor que 0,001.", check: (v) => {
        const b = Math.max(v.b, v.a + 0.25);
        const dx = (b - v.a) / v.n;
        const ap = Array.from({ length: v.n }, (_, i) => (0.5 * (v.a + (i + 0.5) * dx) ** 2 + 0.5) * dx).reduce((s, x) => s + x, 0);
        return Math.abs(F_INT(b) - F_INT(v.a) - ap) < 0.001;
      }, hint: "Usa muchos rectángulos.", solution: { n: 40 } },
      { text: "Calcula el área entre 1 y 3.", check: (v) => v.a === 1 && v.b === 3, solution: { a: 1, b: 3 } },
    ],
  },
  "calc-aplicaciones": {
    colors: { L: "sky", x: "terra" },
    look: (v) => {
      const x = Math.min(v.x, v.L / 2 - 0.1);
      const Vf = (q: number) => q * (v.L - 2 * q) ** 2;
      const vmax = Vf(v.L / 6);
      return [M(68, 92, "La lámina: se cortan los cuadrados rojos de las esquinas.", "sky"), M(150 + (v.L / 6) * (300 / v.L) + 12, 22, "La cima de la curva es el volumen máximo.", "accent"), M(150 + x * (300 / v.L) - 12, 165 - (140 * Vf(x)) / vmax + 10, "Tu corte: su volumen sobre la curva.", "terra")];
    },
    challenges: [
      { text: "Encuentra el corte que da el volumen máximo.", check: (v) => Math.abs(v.x - v.L / 6) <= 0.1, hint: "Es L/6.", solution: { L: 12, x: 2 } },
      { text: "Con una lámina de 18 cm consigue más de 400 cm³.", check: (v) => v.L === 18 && Math.min(v.x, 8.9) * (18 - 2 * Math.min(v.x, 8.9)) ** 2 > 400, solution: { L: 18, x: 3 } },
    ],
  },

  /* =============================== FÍSICA =============================== */
  "fis-unidades": {
    colors: { kmh: "sky" },
    look: (v, t) => [M(Math.min(40 + (v.kmh / 3.6) * 3 * t * 2.4, 300), 112, "El auto avanza lo que indica su velocidad.", "sky"), M(232, 20, "Velocímetro: marca km/h.", "dim"), M(26, 168, "Marcas de la carretera cada 20 metros.", "dim")],
    challenges: [
      { text: "Pon el auto exactamente a 25 m/s.", check: (v) => v.kmh === 90, hint: "25 × 3,6", solution: { kmh: 90 } },
      { text: "Encuentra los km/h que son 10 m/s.", check: (v) => v.kmh === 36, solution: { kmh: 36 } },
    ],
  },
  "fis-cinematica": {
    colors: { v0: "sky", a: "accent" },
    look: (v, t) => {
      const xm = (s: number) => v.v0 * s + 0.5 * v.a * s * s;
      const scale = 230 / Math.max(20, xm(4));
      const pos = (s: number) => 40 + xm(s) * scale;
      return [M(26, 30, "Gráfica x–t: cómo crece la distancia con el tiempo.", "terra"), M(pos(1), 112, "«Fotos» del auto cada segundo (transparentes).", "dim"), M(pos(t * 4) + 10, 100, "El auto ahora.", "terra")];
    },
    challenges: [
      { text: "Haz un MRU: sin aceleración y en movimiento.", check: (v) => v.a === 0 && v.v0 > 0, solution: { a: 0, v0: 5 } },
      { text: "Recorre exactamente 40 m en 4 s.", check: (v) => Math.abs(v.v0 * 4 + 8 * v.a - 40) < 1e-9, hint: "v₀·4 + ½·a·16 = 40", solution: { v0: 6, a: 2 } },
    ],
  },
  "fis-newton": {
    colors: { F: "accent", m: "sky", f: "terra" },
    look: (v, t) => {
      const a = Math.max(0, v.F - v.f) / v.m;
      const T = t * 3;
      const x = 70 + Math.min(200, 0.5 * a * T * T * 9);
      return [M(x - 70 + v.F * 0.45 + 12, 92, "Flecha verde: la fuerza con que empujas.", "accent"), M(x + 52, 126, "Flecha roja: la fricción, frena.", "terra"), M(x - 22, 66, "Flecha morada: la aceleración que resulta.", "lavender")];
    },
    challenges: [
      { text: "Empuja sin lograr mover el carrito.", check: (v) => v.F > 0 && v.F <= v.f, hint: "La fuerza debe ser menor o igual que la fricción.", solution: { F: 20, f: 30 } },
      { text: "Consigue exactamente 1 m/s².", check: (v) => Math.abs((v.F - v.f) / v.m - 1) < 1e-9, solution: { F: 60, f: 20, m: 40 } },
    ],
  },
  "fis-energia": {
    colors: { h: "terra", m: "dim" },
    look: (v) => {
      const top = 165 - (v.h / 20) * 125;
      return [M(64, Math.max(46, top + 8), "El árbol: la rama está a h metros del suelo.", "accent"), M(126, (top + 165) / 2, "Manzanas transparentes: «fotos» cada instante, cada vez más separadas.", "lavender"), M(226, 140, "Barra roja: energía por la altura (Ep).", "terra"), M(304, 140, "Barra morada: energía por la velocidad (Ec).", "lavender")];
    },
    challenges: [
      { text: "Haz que la manzana tarde 2 s en caer.", check: (v) => Math.abs(Math.sqrt((2 * v.h) / G) - 2) < 0.03, hint: "h = ½·g·t²", solution: { h: 19.5 } },
      { text: "Logra que llegue al suelo a 14 m/s.", check: (v) => Math.abs(Math.sqrt(2 * G * v.h) - 14) < 0.1, solution: { h: 10 } },
    ],
  },

  /* =============================== QUÍMICA =============================== */
  "qui-atomo": {
    colors: { z: "terra", n: "dim", q: "sky" },
    look: () => [M(98, 80, "Núcleo: protones (rojos) y neutrones (grises).", "terra"), M(115, 58, "Electrones (verdes) ordenados en capas.", "accent"), M(232, 36, "Tarjeta del elemento: Z abajo a la izquierda, A arriba.", "dim")],
    challenges: [
      { text: "Arma el carbono-14 (neutro).", check: (v) => v.z === 6 && v.n === 8 && v.q === 0, solution: { z: 6, n: 8, q: 0 } },
      { text: "Forma el ion sodio Na⁺.", check: (v) => v.z === 11 && v.q === 1, solution: { z: 11, n: 12, q: 1 } },
    ],
  },
  "qui-tabla": {
    colors: { z: "accent" },
    look: (v) => [M(14 + COL[GROUP[v.z]] * 25 + 11, 14 + (PERIOD[v.z] - 1) * 27 - 4, "El elemento elegido en la tabla.", "accent"), M(212, 32, "Barra del radio: tamaño del átomo.", "terra"), M(265, 32, "Barra de electronegatividad: cuánto atrae electrones.", "lavender")],
    challenges: [
      { text: "Encuentra el elemento más electronegativo.", check: (v) => v.z === 9, hint: "Arriba a la derecha.", solution: { z: 9 } },
      { text: "Encuentra el de mayor radio.", check: (v) => v.z === 19, hint: "Abajo a la izquierda.", solution: { z: 19 } },
    ],
  },
  "qui-enlaces": {
    colors: { a: "sky", b: "terra" },
    look: () => [M(100, 58, "Átomo A.", "sky"), M(160, 72, "Electrones del enlace: se van hacia el más electronegativo.", "accent"), M(40, 150, "Escala: de apolar a iónico según ΔEN.", "lavender")],
    challenges: [
      { text: "Forma un enlace iónico.", check: (v) => Math.abs(EN_BOND[v.a] - EN_BOND[v.b]) > 1.7, solution: { a: 5, b: 7 } },
      { text: "Forma un enlace covalente apolar.", check: (v) => Math.abs(EN_BOND[v.a] - EN_BOND[v.b]) <= 0.4, solution: { a: 3, b: 3 } },
    ],
  },
  "qui-estequiometria": {
    colors: { h: "sky", o: "terra" },
    look: () => [M(22, 26, "H₂: cada par de esferas es 1 mol.", "sky"), M(104, 26, "O₂: cada par es 1 mol.", "terra"), M(206, 26, "H₂O que se forma.", "accent"), M(26, 160, "Las esferas tenues sobran.", "dim")],
    challenges: [
      { text: "Logra la proporción perfecta: que no sobre nada.", check: (v) => Math.abs(v.h / 2 - v.o / 16) < 1e-9, hint: "2 mol de H₂ por cada mol de O₂.", solution: { h: 8, o: 64 } },
      { text: "Produce al menos 180 g de agua.", check: (v) => Math.min(v.h / 2, v.o / 16) * 18 >= 180, solution: { h: 20, o: 160 } },
    ],
  },
  "qui-gases": {
    colors: { T: "terra", V: "sky", n: "accent" },
    look: (v) => [M(160 - (40 + v.V * 24) / 2 + 2, 44, "El recipiente: su ancho es el volumen.", "sky"), M(160, 100, "Partículas: más temperatura, más rapidez.", "terra"), M(100, 26, "La presión que resulta.", "lavender")],
    challenges: [
      { text: "Consigue una presión de 5 atm.", check: (v) => Math.abs((v.n * 0.082 * v.T) / v.V - 5) < 0.15, solution: { n: 1, T: 300, V: 5 } },
      { text: "Pon el gas a la máxima temperatura y mira la presión.", check: (v) => v.T === 600, solution: { T: 600 } },
    ],
  },

  /* =============================== PROGRAMACIÓN =============================== */
  "pro-variables": {
    colors: { a: "gold", b: "accent" },
    look: (v) => [M(14, 16, "Cada caja verde es una persona.", "accent"), M(44, 44, "Porciones que le tocan a cada uno (//).", "gold"), M(200, 160, "Las que sobran (%).", "terra")].slice(0, v.a % v.b ? 3 : 2),
    challenges: [
      { text: "Reparte sin que sobre nada.", check: (v) => v.a % v.b === 0 && v.a >= v.b, solution: { a: 20, b: 5 } },
      { text: "Haz que sobren exactamente 3 porciones.", check: (v) => v.a % v.b === 3, solution: { a: 23, b: 5 } },
    ],
  },
  "pro-condicionales": {
    colors: { nota: "lavender" },
    look: (v) => {
      const r = v.nota >= 4 ? 0 : v.nota >= 3 ? 1 : 2;
      return [M(60, 36, "if: la primera pregunta.", "lavender"), M(160, 36, "elif: solo se pregunta si la primera fue falsa.", "lavender"), M([60, 160, 268][r] - 36, 122, "El resultado al que llega el programa.", "accent")];
    },
    challenges: [
      { text: "Llega a «Vas a examen».", check: (v) => v.nota >= 3 && v.nota < 4, solution: { nota: 3.5 } },
      { text: "Encuentra la nota mínima para aprobar.", check: (v) => Math.abs(v.nota - 4) < 0.05, solution: { nota: 4 } },
    ],
  },
  "pro-bucles": {
    colors: { n: "sky" },
    look: (v) => {
      const bw = 260 / v.n;
      const acc = (v.n * (v.n + 1)) / 2;
      const x = 30 + (v.n - 1) * bw + (bw - 4) / 2;
      const top = 160 - acc * 2.4;
      return [M(30 + (bw - 4) / 2, 150, "Una barra por cada vuelta del for.", "dim"), M(x, top + Math.min(8, v.n * 1.2), "Parte azul: lo que suma esta vuelta (i).", "sky"), M(x, top + v.n * 2.4 + (acc - v.n) * 1.2, "Parte verde: lo acumulado hasta ahí.", "accent")];
    },
    challenges: [
      { text: "Haz que la suma sea 55.", check: (v) => v.n === 10, solution: { n: 10 } },
      { text: "Logra una suma mayor que 20 con el menor n posible.", check: (v) => v.n === 6, solution: { n: 6 } },
    ],
  },
  "pro-funciones": {
    colors: { b: "sky", h: "terra" },
    look: (v) => [M(20, 40, "Argumentos que entran a la función.", "sky"), M(102, 30, "La función: hace el cálculo.", "accent"), M(300, 40, "Lo que devuelve (return).", "lavender"), M(160 - v.b * 9 + 8, 160, "El triángulo que se calcula.", "terra")],
    challenges: [
      { text: "Haz que la función devuelva 24.", check: (v) => (v.b * v.h) / 2 === 24, solution: { b: 8, h: 6 } },
      { text: "Dibuja un triángulo de área 3.", check: (v) => v.b * v.h === 6, solution: { b: 3, h: 2 } },
    ],
  },
  "pro-recursion": {
    colors: { n: "accent" },
    look: (v) => [M(76, 150 - v.n * 21 + 9, "Caso base: aquí se detiene.", "accent"), M(76, 159, "Primera llamada: fact(n).", "lavender"), M(262, 32, "Las respuestas vuelven hacia abajo.", "terra")].slice(v.n === 0 ? 0 : 0, v.n === 0 ? 1 : 3),
    challenges: [
      { text: "Haz que fact(n) valga 120.", check: (v) => fact(v.n) === 120, solution: { n: 5 } },
      { text: "Apila 7 llamadas.", check: (v) => v.n === 6, solution: { n: 6 } },
    ],
  },

  /* =============================== DIBUJO TÉCNICO =============================== */
  "dib-lineas": {
    colors: { g: "text", d: "dim" },
    look: () => [M(52, 28, "Contorno visible: línea gruesa.", "text"), M(120, 86, "Arista oculta: discontinua (fina).", "dim"), M(170, 16, "Eje de simetría: trazo y punto.", "gold")],
    challenges: [
      { text: "Pon la línea gruesa en 0,7 mm.", check: (v) => Math.abs(v.g - 0.7) < 1e-9, solution: { g: 0.7 } },
      { text: "Haz que la línea fina mida 0,25 mm.", check: (v) => Math.abs(v.g - 0.5) < 1e-9, solution: { g: 0.5 } },
    ],
  },
  "dib-hexagono": {
    colors: { r: "accent" },
    look: (v) => {
      const R = v.r * 1.2;
      return [M(160 + 0.71 * R, 92 - 0.71 * R - 4, "Circunferencia de radio r (azul).", "sky"), M(160 + R * 0.5, 92 + R * 0.29, "Triángulo equilátero: por eso lado = r.", "accent"), M(160 - R - 10, 92 - 10, "Vértice: lo marca el compás sin cambiarlo.", "text")];
    },
    challenges: [
      { text: "Dibuja un hexágono de lado 25 mm.", check: (v) => v.r === 25, solution: { r: 25 } },
      { text: "Logra un área cercana a 5000 mm².", check: (v) => Math.abs(((3 * Math.sqrt(3)) / 2) * v.r * v.r - 5000) < 150, solution: { r: 44 } },
    ],
  },
  "dib-proyecciones": {
    colors: { w: "accent", h: "lavender", d: "terra", sw: "gold" },
    look: (v) => {
      const k = 1.4;
      const W = v.w * k, H = v.h * k, D = v.d * k;
      const x0 = (300 - (W + 14 + D)) / 2 + 4, y0 = 14;
      const yb = y0 + H;
      const xp = x0 + W + 14;
      return [M(x0 + 9, y0 + 9, "Alzado: la pieza vista de frente.", "accent"), M(x0 + 9, yb + 21, "Planta: vista desde arriba (va debajo).", "terra"), M(xp + 9, y0 + 9, "Perfil: vista desde la izquierda (va a la derecha).", "lavender"), M(xp + D - 9, yb - H / 4 + 6, "Línea discontinua: la arista oculta del escalón.", "dim")];
    },
    challenges: [
      { text: "Haz un cubo de 50 mm (ancho = alto = profundidad).", check: (v) => v.w === 50 && v.h === 50 && v.d === 50, solution: { w: 50, h: 50, d: 50 } },
      { text: "Haz el escalón de la mitad del ancho.", check: (v) => v.sw * 2 === v.w, solution: { w: 60, sw: 30 } },
    ],
  },
  "dib-acotacion": {
    colors: { L: "lavender", H: "lavender", x: "lavender", D: "accent" },
    look: (v) => {
      const k = Math.min(1.7, 230 / v.L, 105 / v.H);
      const x0 = 160 - (v.L * k) / 2, y0 = 40;
      const hx = Math.min(v.x, v.L - v.D / 2 - 2);
      const cx = x0 + hx * k, cy = y0 + (v.H * k) / 2;
      return [M(x0 + (v.L * k) / 4, y0 - 26, "Cota del largo: líneas auxiliares + flechas + cifra.", "lavender"), M(cx - (v.D / 2) * k - 9, cy - 9, "Agujero: se ubica desde su eje (cruz dorada).", "gold"), M(x0 + v.L * k + 28, y0 + (v.H * k) / 2 + 16, "Cota del alto.", "lavender"), M(cx + 26, cy - 40, "Ø: el diámetro del agujero.", "accent")];
    },
    challenges: [
      { text: "Centra el agujero en la placa.", check: (v) => Math.abs(v.x - v.L / 2) < 0.1, solution: { L: 80, x: 40 } },
      { text: "Haz un agujero de Ø 10.", check: (v) => v.D === 10, solution: { D: 10 } },
    ],
  },
  "dib-isometrico": {
    colors: { a: "sky", b: "terra", c: "accent" },
    look: (v) => {
      const k = 1.3, cs = Math.cos(Math.PI / 6), sn = 0.5;
      const ox = 160 + (v.b - v.a) * k * cs * 0.5, oy = 172;
      const P = (x: number, y: number, z: number): [number, number] => [ox + (x - y) * cs * k, oy - (x + y) * sn * k - z * k];
      return [M(...P(v.a / 2, v.b / 2, v.c), "Cara de arriba (verde): el alto la sube.", "accent"), M(...P(v.a / 2, 0, v.c / 2), "Cara del ancho: sobre el eje a 30°.", "sky"), M(...P(0, v.b / 2, v.c / 2), "Cara del fondo: sobre el eje a 150°.", "terra")];
    },
    challenges: [
      { text: "Dibuja una tapa: alto de 10 mm.", check: (v) => v.c === 10, solution: { c: 10 } },
      { text: "Dibuja un cubo de 60 mm.", check: (v) => v.a === 60 && v.b === 60 && v.c === 60, solution: { a: 60, b: 60, c: 60 } },
    ],
  },

  /* =============================== INGLÉS =============================== */
  "ing-vocab": {
    colors: { r: "accent" },
    look: () => [M(114, 22, "El verbo raíz.", "accent"), M(18, 110, "Sustantivo: suele terminar en -ment, -ion o -y.", "sky"), M(178, 110, "Adjetivo: suele terminar en -able, -ed o -ary.", "lavender")],
    challenges: [
      { text: "Encuentra la familia de «ensamblar».", check: (v) => v.r === 3, solution: { r: 3 } },
      { text: "Encuentra el verbo de «rotación».", check: (v) => v.r === 2, solution: { r: 2 } },
    ],
    key: () => "Aprender palabras por familias multiplica tu vocabulario: con una raíz conoces tres palabras.",
  },
  "ing-present": {
    colors: { s: "sky", v: "accent" },
    look: () => [M(24, 62, "El sujeto de la oración.", "sky"), M(164, 62, "El verbo: lleva -s si el sujeto es «it».", "accent")],
    challenges: [
      { text: "Construye una oración donde el verbo lleve -s.", check: (v) => v.s === 2, solution: { s: 2 } },
      { text: "Escribe «The engineers control…».", check: (v) => v.s === 3 && v.v === 1, solution: { s: 3, v: 1 } },
    ],
    key: (v) => (v.s === 2 ? "«The motor» = it: tercera persona singular, el verbo lleva -s." : "Con I, you o un plural, el verbo va sin -s."),
  },
  "ing-pasiva": {
    colors: { t: "terra" },
    look: () => [M(30, 30, "Oración activa: primero quién hace la acción.", "dim"), M(30, 106, "Pasiva: primero lo que recibe la acción.", "accent")],
    challenges: [
      { text: "Ponla en pasado.", check: (v) => v.t === 1, solution: { t: 1 } },
      { text: "Ponla en futuro.", check: (v) => v.t === 2, solution: { t: 2 } },
    ],
  },
  "ing-manuales": {
    colors: { V: "sky" },
    look: (v) => [M(20 + (4.1 / 8) * 280, 95, "Zona verde: uso recomendado.", "accent"), M(20 + (7 / 8) * 280, 95, "Zona roja: supera el máximo, se daña.", "terra"), M(20 + (v.V / 8) * 280 + 14, 46, "Tu voltaje.", "sky")],
    challenges: [
      { text: "Aliméntalo con 3,3 V.", check: (v) => Math.abs(v.V - 3.3) < 0.05, solution: { V: 3.3 } },
      { text: "Lleva el voltaje justo al máximo absoluto.", check: (v) => Math.abs(v.V - 6) < 0.05, solution: { V: 6 } },
    ],
    key: (v) => (v.V > 6 ? "Supera el máximo absoluto: el componente se daña." : v.V > 5.5 ? "Fuera de lo recomendado: puede funcionar mal o calentarse." : v.V >= 2.7 ? "Dentro de lo recomendado: funciona bien." : "Voltaje insuficiente: no enciende."),
  },

  /* =============================== CIRCUITOS =============================== */
  "cir-magnitudes": {
    colors: { V: "lavender", I: "sky", hrs: "gold" },
    look: () => [M(26, 58, "Batería: entrega el voltaje.", "lavender"), M(120, 66, "Puntos verdes: la corriente que circula.", "sky"), M(235, 66, "Lámpara: su brillo muestra la potencia.", "accent")],
    challenges: [
      { text: "Haz que la lámpara trabaje justo a sus 24 W.", check: (v) => Math.abs(v.V * v.I - 24) < 0.5 && v.V <= 15, hint: "P = V · I", solution: { V: 12, I: 2 } },
      { text: "Que funcione bien y cueste menos de $500 al mes.", check: (v) => { const P = v.V * v.I; return P >= 6 && P <= 26 && v.V <= 15 && ((P * v.hrs * 30) / 1000) * 150 < 500; }, solution: { V: 12, I: 1, hrs: 4 } },
    ],
  },
  "cir-ohm": {
    colors: { V: "lavender", R: "terra" },
    look: () => [M(18, 64, "Batería.", "lavender"), M(122, 92, "Resistencia: limita la corriente.", "terra"), M(254, 92, "LED: brilla según la corriente.", "terra"), M(104, 164, "Corriente que circula.", "sky")],
    challenges: [
      { text: "Haz que el LED funcione con unos 20 mA.", check: (v) => Math.abs(((v.V - 2) / v.R) * 1000 - 20) <= 1, solution: { V: 9, R: 350 } },
      { text: "Quema el LED (y lee por qué).", check: (v) => ((v.V - 2) / v.R) * 1000 > 30, solution: { V: 12, R: 100 } },
    ],
  },
  "cir-serie-paralelo": {
    colors: { r1: "terra", r2: "terra" },
    look: (v) =>
      v.mode === 0
        ? [M(14, 64, "Batería de 9 V.", "lavender"), M(92, 92, "Las dos resistencias, una tras otra.", "terra"), M(30, 162, "Un solo camino para la corriente.", "sky")]
        : [M(14, 64, "Batería de 9 V.", "lavender"), M(92, 80, "Nodo: la corriente se divide.", "dim"), M(122, 36, "Rama 1.", "terra"), M(122, 132, "Rama 2.", "terra")],
    challenges: [
      { text: "En paralelo, consigue 30 mA en total.", check: (v) => v.mode === 1 && Math.abs(9000 / v.r1 + 9000 / v.r2 - 30) < 1, solution: { mode: 1, r1: 600, r2: 600 } },
      { text: "En serie, consigue 10 mA.", check: (v) => v.mode === 0 && Math.abs(9000 / (v.r1 + v.r2) - 10) < 0.3, solution: { mode: 0, r1: 450, r2: 450 } },
    ],
  },
  "cir-kirchhoff": {
    colors: { iin: "accent", i1: "sky" },
    look: () => [M(80, 80, "Corriente que entra al nodo.", "accent"), M(160, 78, "El nodo: aquí se divide.", "dim"), M(238, 48, "Rama 1 (cocina).", "sky"), M(238, 142, "Rama 2 (baño).", "terra")],
    challenges: [
      { text: "Reparte la corriente por igual en las dos ramas.", check: (v) => v.i1 * 2 === v.iin, solution: { iin: 16, i1: 8 } },
      { text: "Deja la rama del baño sin corriente.", check: (v) => v.i1 >= v.iin, solution: { iin: 10, i1: 10 } },
    ],
  },

  /* =============================== TEMAS NUEVOS =============================== */
  "calc-vectores3d": {
    colors: { ax: "sky", ay: "sky", az: "sky", bx: "terra", by: "terra", bz: "terra" },
    look: (v) => {
      const pa = P3(v.ax, v.ay, v.az), pb = P3(v.bx, v.by, v.bz), ps = P3(v.ax + v.bx, v.ay + v.by, v.az + v.bz);
      return [M(pa[0] - 10, pa[1] + 10, "Vector a (azul).", "sky"), M(pb[0] - 10, pb[1] + 10, "Vector b (rojo).", "terra"), M(ps[0] - 10, ps[1] + 10, "a + b (punteado).", "lavender"), M(226, 12, "Coordenadas de cada vector.", "dim")];
    },
    challenges: [
      { text: "Haz que a y b sean perpendiculares (a·b = 0).", check: (v) => v.ax * v.bx + v.ay * v.by + v.az * v.bz === 0 && (v.ax || v.ay || v.az) !== 0 && (v.bx || v.by || v.bz) !== 0, solution: { ax: 3, ay: 0, az: 0, bx: 0, by: 3, bz: 0 } },
      { text: "Haz que a×b sea cero con vectores no nulos (paralelos).", check: (v) => {
        const c = [v.ay * v.bz - v.az * v.by, v.az * v.bx - v.ax * v.bz, v.ax * v.by - v.ay * v.bx];
        return c.every((x) => x === 0) && (v.ax || v.ay || v.az) !== 0 && (v.bx || v.by || v.bz) !== 0;
      }, solution: { ax: 1, ay: 1, az: 0, bx: 2, by: 2, bz: 0 } },
    ],
  },
  "fis-termo": {
    colors: { m: "sky", P: "gold", T0: "terra" },
    look: () => [M(83, 84, "La olla: el agua cambia de color al calentarse.", "sky"), M(83, 150, "La cocina: su potencia P.", "gold"), M(166, 40, "Termómetro.", "terra"), M(250, 42, "Meseta a 100 °C: el agua hierve.", "terra")],
    challenges: [
      { text: "Haz que hierva en menos de 2 minutos.", check: (v) => (v.m * 4186 * (100 - v.T0)) / v.P < 120, solution: { m: 0.5, P: 3000, T0: 20 } },
      { text: "Calienta 2 kg de agua.", check: (v) => v.m === 2, solution: { m: 2 } },
    ],
  },
  "qui-ph": {
    colors: { k: "terra" },
    look: (v) => [M(128, 36, "El vaso: el color indica el pH.", "accent"), M(30, 134, "Escala de pH de 0 a 14.", "dim"), M(24 + (v.k / 14) * 272 + 12, 112, "Tu solución en la escala.", "terra")],
    challenges: [
      { text: "Prepara algo tan ácido como el limón (pH 2).", check: (v) => v.k === 2, solution: { k: 2 } },
      { text: "Prepara algo básico como el jabón (pH 10).", check: (v) => v.k === 10, solution: { k: 10 } },
    ],
  },
  "pro-arreglos": {
    colors: { i: "accent", j: "lavender" },
    look: () => [M(14, 26, "La lista original.", "text"), M(18, 76, "Cada caja es un elemento.", "sky"), M(33, 136, "El índice: empieza en 0.", "dim")],
    challenges: [
      { text: "Lee el último elemento con lista[i].", check: (v) => v.op === 3 && v.i === 4, solution: { op: 3, i: 4 } },
      { text: "Toma el corte lista[1:4].", check: (v) => v.op === 4 && v.i === 1 && v.j === 4, solution: { op: 4, i: 1, j: 4 } },
    ],
  },
  "dib-cortes": {
    colors: { p: "gold" },
    look: (v) => [M(10, 12 + v.p * 1.395 - 8, "Plano de corte A–A (línea dorada).", "gold"), M(32, 20, "Vista superior de la placa.", "sky"), M(30, 128, "Sección: el material cortado se raya a 45°.", "text")],
    challenges: [
      { text: "Corta justo por el centro de los agujeros.", check: (v) => v.p === 30, solution: { p: 30 } },
      { text: "Haz que el plano no toque ningún agujero.", check: (v) => Math.abs(v.p - 30) >= 16, solution: { p: 50 } },
    ],
  },
  "ing-comparatives": {
    colors: { a: "sky", b: "terra" },
    look: (v) => [M(36, 48, "Motor A.", "sky"), M(200 + v.b * 11, 106, "Barra: el valor de cada motor.", "terra"), M(26, 159, "La frase que se forma.", "accent")],
    challenges: [
      { text: "Forma una oración con «as … as».", check: (v) => v.a === v.b, solution: { a: 5, b: 5 } },
      { text: "Haz que B sea «less efficient than» A.", check: (v) => v.at === 1 && v.b < v.a, solution: { at: 1, a: 8, b: 3 } },
    ],
  },
  "cir-rc": {
    colors: { R: "sky", C: "lavender" },
    look: (v) => {
      const f1 = v.mode ? 9 * Math.exp(-1) : 9 * (1 - Math.exp(-1));
      return [M(78, 42, "Resistencia: frena la corriente.", "sky"), M(144, 70, "Capacitor: se llena de carga.", "lavender"), M(150 + 28 + 14, 160 - f1 * 11 + (v.mode ? -12 : 12), "En 1τ llega al 63 % (o baja al 37 %).", "terra")];
    },
    challenges: [
      { text: "Logra τ = 1 s.", check: (v) => v.R * v.C === 1000, solution: { R: 10, C: 100 } },
      { text: "Haz que tarde más de 20 s en cargarse (5τ).", check: (v) => (5 * v.R * v.C) / 1000 > 20, solution: { R: 50, C: 100 } },
    ],
  },
};

