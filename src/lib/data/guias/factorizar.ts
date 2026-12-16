import type { Guide } from "./types";

/** Guía de factorización: la usarás en límites, derivadas, integrales y ecuaciones. */
export const FACTORIZAR: Guide = {
  id: "factorizar",
  title: "Factorizar sin miedo",
  subtitle: "Convertir sumas en multiplicaciones: los 7 casos y cómo elegir",
  icon: "variable",
  minutes: 20,
  color: "#5E8C7A",
  sections: [
    {
      id: "que-es",
      title: "¿Qué es factorizar y para qué sirve?",
      blocks: [
        { t: "p", text: "Factorizar es escribir una expresión como una multiplicación de partes más simples (factores). Es lo contrario de «aplicar la distributiva»: si 3(x + 2) = 3x + 6, entonces factorizar 3x + 6 te devuelve 3(x + 2)." },
        { t: "svg", id: "factor-area", caption: "Un trinomio es el área de un rectángulo; factorizar es encontrar sus lados." },
        {
          t: "list",
          items: [
            "Resolver ecuaciones: si (x − 2)(x + 5) = 0, entonces x = 2 o x = −5 (un producto es cero solo si un factor es cero).",
            "Calcular límites que dan 0/0: factorizas y cancelas el factor que molesta.",
            "Simplificar fracciones algebraicas antes de derivar o integrar.",
            "Encontrar dónde una función corta el eje x (sus raíces).",
          ],
        },
        { t: "tip", text: "Siempre puedes comprobar una factorización multiplicando de vuelta. Si no te da la expresión original, algo falló." },
      ],
    },
    {
      id: "factor-comun",
      title: "Caso 1 · Factor común",
      blocks: [
        { t: "p", text: "Busca lo que se repite en todos los términos (número y letra con su menor exponente) y sácalo fuera de un paréntesis. Es SIEMPRE el primer paso." },
        { t: "formula", text: "a·b + a·c = a(b + c)", read: "«a por b más a por c es a por, b más c»" },
        { t: "example", title: "Factoriza 6x³ − 9x²", steps: ["Números: el mayor divisor común de 6 y 9 es 3.", "Letras: x aparece en ambos; el menor exponente es 2 → x².", "Factor común: 3x².", "Divide cada término: 6x³ ÷ 3x² = 2x;  −9x² ÷ 3x² = −3."], result: "6x³ − 9x² = 3x²(2x − 3)" },
        { t: "tip", text: "Si un término es exactamente el factor común, dentro queda un 1, no un 0: 4x + 4 = 4(x + 1)." },
      ],
    },
    {
      id: "diferencia-cuadrados",
      title: "Caso 2 · Diferencia de cuadrados",
      blocks: [
        { t: "p", text: "Dos términos, ambos cuadrados perfectos, y separados por un MENOS. Se parte en «suma por diferencia» de sus raíces." },
        { t: "formula", text: "a² − b² = (a + b)(a − b)" },
        { t: "svg", id: "factor-cuadrados", caption: "Si a un cuadrado grande le quitas uno pequeño, lo que queda se reacomoda en un rectángulo." },
        { t: "example", title: "Factoriza 4x² − 25", steps: ["4x² = (2x)²  →  a = 2x.", "25 = 5²  →  b = 5.", "Aplica la fórmula: (a + b)(a − b)."], result: "4x² − 25 = (2x + 5)(2x − 5)" },
        { t: "tip", text: "a² + b² (con MÁS) NO se factoriza con números reales. Es un error muy común." },
      ],
    },
    {
      id: "tcp",
      title: "Caso 3 · Trinomio cuadrado perfecto",
      blocks: [
        { t: "p", text: "Tres términos donde el primero y el último son cuadrados perfectos y el del medio es el doble de sus raíces multiplicadas." },
        { t: "formula", text: "a² ± 2ab + b² = (a ± b)²" },
        { t: "example", title: "Factoriza x² + 10x + 25", steps: ["√x² = x  y  √25 = 5.", "Doble producto: 2 · x · 5 = 10x ✔ coincide con el término del medio.", "El signo del medio es +, así que va (x + 5)."], result: "x² + 10x + 25 = (x + 5)²" },
        { t: "tip", text: "Si el doble producto no coincide, no es cuadrado perfecto: prueba el caso 4." },
      ],
    },
    {
      id: "trinomio-simple",
      title: "Caso 4 · Trinomio x² + bx + c",
      blocks: [
        { t: "p", text: "Busca dos números que MULTIPLICADOS den c y SUMADOS den b. Esos números van en los paréntesis." },
        { t: "formula", text: "x² + bx + c = (x + m)(x + n)   con   m·n = c,  m + n = b" },
        { t: "example", title: "Factoriza x² − x − 12", steps: ["Necesito m·n = −12 y m + n = −1.", "Pares que dan −12: (1, −12), (2, −6), (3, −4), (−3, 4)…", "3 + (−4) = −1 ✔"], result: "x² − x − 12 = (x + 3)(x − 4)" },
        {
          t: "table",
          head: ["Signo de c", "Signo de b", "Los dos números…"],
          rows: [
            ["+", "+", "ambos positivos"],
            ["+", "−", "ambos negativos"],
            ["−", "+ o −", "signos distintos; el mayor lleva el signo de b"],
          ],
        },
      ],
    },
    {
      id: "metodo-ac",
      title: "Caso 5 · Trinomio ax² + bx + c (método AC)",
      blocks: [
        { t: "p", text: "Cuando el x² tiene un número delante (a ≠ 1). Multiplica a·c, busca dos números que den ese producto y sumen b, parte el término del medio y agrupa." },
        {
          t: "example",
          title: "Factoriza 2x² + 7x + 3",
          steps: [
            "a·c = 2 · 3 = 6. Busco m·n = 6 y m + n = 7 → 6 y 1.",
            "Parto el término del medio: 2x² + 6x + 1x + 3.",
            "Agrupo: (2x² + 6x) + (x + 3).",
            "Factor común en cada grupo: 2x(x + 3) + 1(x + 3).",
            "Factor común (x + 3).",
          ],
          result: "2x² + 7x + 3 = (x + 3)(2x + 1)",
        },
        { t: "tip", text: "Plan B: usa la fórmula general x = (−b ± √(b² − 4ac)) / 2a para hallar las raíces r₁ y r₂; entonces ax² + bx + c = a(x − r₁)(x − r₂)." },
      ],
    },
    {
      id: "agrupacion",
      title: "Caso 6 · Agrupación (4 términos)",
      blocks: [
        { t: "p", text: "Con cuatro términos, júntalos de a dos, saca factor común en cada pareja y, si los paréntesis quedan iguales, vuelve a sacar factor común." },
        { t: "example", title: "Factoriza x³ + 2x² + 3x + 6", steps: ["(x³ + 2x²) + (3x + 6).", "x²(x + 2) + 3(x + 2).", "El paréntesis (x + 2) se repite → factor común."], result: "x³ + 2x² + 3x + 6 = (x + 2)(x² + 3)" },
        { t: "tip", text: "Si los paréntesis no te quedan iguales, prueba cambiando el orden de los términos o sacando un signo menos." },
      ],
    },
    {
      id: "cubos",
      title: "Caso 7 · Suma y diferencia de cubos",
      blocks: [
        { t: "formula", text: "a³ + b³ = (a + b)(a² − ab + b²)" },
        { t: "formula", text: "a³ − b³ = (a − b)(a² + ab + b²)" },
        { t: "example", title: "Factoriza x³ − 8", steps: ["x³ → a = x;  8 = 2³ → b = 2.", "Diferencia de cubos: (a − b)(a² + ab + b²)."], result: "x³ − 8 = (x − 2)(x² + 2x + 4)" },
        { t: "tip", text: "Truco para los signos: «MISMO, OPUESTO, SIEMPRE MÁS». El primer paréntesis lleva el mismo signo, el ab el opuesto, y b² siempre +." },
      ],
    },
    {
      id: "elegir",
      title: "¿Qué caso uso? Diagrama de decisión",
      blocks: [
        { t: "svg", id: "factor-flujo", caption: "Sigue siempre este orden: factor común primero, luego cuenta los términos." },
        { t: "example", title: "Combina casos: 3x² − 27", steps: ["Factor común 3: 3(x² − 9).", "x² − 9 es diferencia de cuadrados: (x + 3)(x − 3)."], result: "3x² − 27 = 3(x + 3)(x − 3)" },
        { t: "example", title: "En cálculo: lím x→2 de (x² − 4)/(x − 2)", steps: ["Sustituir da 0/0: hay que factorizar.", "x² − 4 = (x + 2)(x − 2).", "Cancela (x − 2): queda x + 2.", "Ahora sí sustituye x = 2."], result: "El límite vale 4" },
      ],
    },
    {
      id: "errores",
      title: "Errores comunes",
      blocks: [
        {
          t: "table",
          head: ["Error", "Por qué está mal", "Correcto"],
          rows: [
            ["x² + 9 = (x + 3)(x − 3)", "(x + 3)(x − 3) da x² − 9", "x² + 9 no se factoriza en reales"],
            ["(x + 3)² = x² + 9", "falta el doble producto", "x² + 6x + 9"],
            ["2x + 4 = 2(x + 4)", "el 4 también se divide entre 2", "2(x + 2)"],
            ["x² − 5x + 6 = (x − 2)(x + 3)", "−2 + 3 = 1, no −5", "(x − 2)(x − 3)"],
            ["(x² − 4)/x² = −4", "solo se cancelan FACTORES, no términos", "factoriza primero: (x+2)(x−2)/x²"],
          ],
        },
        { t: "tip", text: "Al terminar, multiplica para comprobar y revisa si algún factor todavía se puede factorizar." },
      ],
    },
  ],
  cheat: [
    ["Primer paso", "factor común"],
    ["a² − b²", "(a + b)(a − b)"],
    ["a² + 2ab + b²", "(a + b)²"],
    ["a² − 2ab + b²", "(a − b)²"],
    ["x² + bx + c", "m·n = c, m + n = b"],
    ["ax² + bx + c", "método AC o fórmula general"],
    ["4 términos", "agrupación"],
    ["a³ + b³", "(a + b)(a² − ab + b²)"],
    ["a³ − b³", "(a − b)(a² + ab + b²)"],
    ["a² + b²", "no se factoriza (reales)"],
    ["Comprobar", "multiplica de vuelta"],
  ],
  quiz: [
    { id: "fa1", kind: "choice", q: "Factoriza 5x² + 10x", options: ["5(x² + 10x)", "5x(x + 2)", "x(5x + 10x)"], correct: 1, why: "El factor común es 5x: 5x² ÷ 5x = x y 10x ÷ 5x = 2." },
    { id: "fa2", kind: "choice", q: "x² − 49 es igual a…", options: ["(x − 7)²", "(x + 7)(x − 7)", "(x − 49)(x + 1)"], correct: 1, why: "Diferencia de cuadrados: √x² = x y √49 = 7." },
    { id: "fa3", kind: "choice", q: "¿Cuál es un trinomio cuadrado perfecto?", options: ["x² + 6x + 9", "x² + 6x + 8", "x² + 9"], correct: 0, why: "√x² = x, √9 = 3 y 2·x·3 = 6x coincide con el término del medio." },
    { id: "fa4", kind: "choice", q: "Factoriza x² + 7x + 12", options: ["(x + 3)(x + 4)", "(x + 2)(x + 6)", "(x + 12)(x + 1)"], correct: 0, why: "3·4 = 12 y 3 + 4 = 7." },
    { id: "fa5", kind: "choice", q: "Factoriza x² − 2x − 15", options: ["(x − 5)(x + 3)", "(x + 5)(x − 3)", "(x − 15)(x + 1)"], correct: 0, why: "−5·3 = −15 y −5 + 3 = −2." },
    { id: "fa6", kind: "num", q: "En 2x² + 7x + 3 (método AC), ¿cuánto vale a·c?", answer: 6, why: "a = 2 y c = 3, así que a·c = 6." },
    { id: "fa7", kind: "choice", q: "Factoriza x³ + 2x² + 3x + 6", options: ["(x + 2)(x² + 3)", "(x + 3)(x² + 2)", "x(x² + 2x + 3) + 6"], correct: 0, why: "Agrupa: x²(x + 2) + 3(x + 2) = (x + 2)(x² + 3)." },
    { id: "fa8", kind: "choice", q: "x³ − 27 es igual a…", options: ["(x − 3)(x² + 3x + 9)", "(x − 3)(x² − 3x + 9)", "(x − 3)³"], correct: 0, why: "Diferencia de cubos: (a − b)(a² + ab + b²) con a = x, b = 3." },
    { id: "fa9", kind: "choice", q: "¿Se puede factorizar x² + 16 con números reales?", options: ["Sí: (x + 4)(x − 4)", "Sí: (x + 4)²", "No"], correct: 2, why: "Una SUMA de cuadrados no se factoriza en reales; (x + 4)(x − 4) da x² − 16." },
    { id: "fa10", kind: "num", q: "Calcula lím x→3 de (x² − 9)/(x − 3)", answer: 6, why: "x² − 9 = (x + 3)(x − 3). Cancelas (x − 3) y queda x + 3 = 6." },
    { id: "fa11", kind: "choice", q: "Factoriza por completo 2x² − 18", options: ["2(x² − 9)", "2(x + 3)(x − 3)", "(2x + 3)(x − 6)"], correct: 1, why: "Factor común 2 y luego diferencia de cuadrados. «Por completo» = ningún factor se puede seguir factorizando." },
  ],
};
