import type { TopicFormulario } from "./tipos";

/** Formulario de Cálculo: lo que hay que tener a mano para resolver los ejercicios de cada tema. */
export const FORMULARIO_CALCULO: Record<string, TopicFormulario> = {
  "calc-limites": {
    formulas: [
      {
        f: "lím₍ₓ→ₐ₎ f(x) = L  ⇔  lím₍ₓ→ₐ⁻₎ f(x) = lím₍ₓ→ₐ⁺₎ f(x) = L",
        name: "Existencia del límite (límites laterales)",
        vars: "a: punto al que se acerca x · L: valor al que se acerca f(x) · ⁻: por la izquierda · ⁺: por la derecha",
      },
      {
        f: "a² − b² = (a − b)(a + b)",
        name: "Diferencia de cuadrados (para quitar un 0/0)",
        vars: "Ejemplo: x² − 9 = (x − 3)(x + 3)",
      },
      {
        f: "a³ − b³ = (a − b)(a² + ab + b²)  ·  a³ + b³ = (a + b)(a² − ab + b²)",
        name: "Diferencia y suma de cubos",
        vars: "Ejemplo: x³ − 8 = (x − 2)(x² + 2x + 4)",
      },
      {
        f: "x² + bx + c = (x − r₁)(x − r₂)  con  r = [−b ± √(b² − 4c)] / 2",
        name: "Factorizar un trinomio con sus raíces",
        vars: "r₁, r₂: raíces del trinomio · si x = a da 0, entonces (x − a) es un factor",
      },
      {
        f: "(√A − B)·(√A + B) = A − B²",
        name: "Racionalizar con el conjugado",
        vars: "Se multiplica arriba y abajo por el conjugado (√A + B) para eliminar la raíz",
      },
      {
        f: "lím₍ₓ→∞₎ (aₙxⁿ + …)/(bₘxᵐ + …):  n < m → 0 · n = m → aₙ/bₘ · n > m → ±∞",
        name: "Límite al infinito de un cociente de polinomios",
        vars: "aₙ, bₘ: coeficientes de mayor grado · n, m: grados de numerador y denominador",
      },
      {
        f: "lím₍ᵤ→₀₎ sen(u)/u = 1  ·  lím₍ᵤ→₀₎ (1 − cos u)/u² = 1/2",
        name: "Límites trigonométricos notables",
        vars: "u: ángulo en radianes · ejemplo: sen(3x)/(5x) = (3/5)·sen(3x)/(3x) → 3/5",
      },
      {
        f: "f continua en a  ⇔  lím₍ₓ→ₐ₎ f(x) = f(a)",
        name: "Condición de continuidad",
        vars: "Se usa para hallar el valor (m, k…) que «tapa el hueco» de una función",
      },
    ],
    constants: [
      { name: "π (pi)", value: "≈ 3,1416" },
      { name: "e (número de Euler)", value: "≈ 2,7183" },
    ],
    units: [
      { mag: "Ángulos en límites trigonométricos", unit: "radianes (rad)", note: "lím sen(u)/u = 1 solo vale en radianes; 180° = π rad" },
    ],
    tips: [
      "Siempre sustituye primero. Si da un número, ese es el límite; si da 0/0, hay que simplificar.",
      "0/0 no es 0 ni 1: es una indeterminación. Factoriza, racionaliza o usa un límite notable.",
      "Con funciones por partes, calcula los dos laterales: si no coinciden, el límite no existe.",
      "En x → ∞ divide todo entre la mayor potencia de x del denominador.",
    ],
  },

  "calc-derivadas": {
    formulas: [
      {
        f: "f′(x) = lím₍ₕ→₀₎ [f(x + h) − f(x)] / h",
        name: "Definición de derivada (pendiente de la tangente)",
        vars: "h: incremento pequeño de x · f′(x): pendiente de la recta tangente en x",
      },
      {
        f: "m_sec = [f(b) − f(a)] / (b − a)",
        name: "Pendiente de la recta secante entre x = a y x = b",
        vars: "a, b: abscisas de los dos puntos · m_sec: pendiente promedio",
      },
      {
        f: "y − f(a) = f′(a)·(x − a)",
        name: "Recta tangente en x = a",
        vars: "f(a): altura del punto · f′(a): pendiente · también sirve para aproximar f cerca de a",
      },
      {
        f: "y − f(a) = −[1 / f′(a)]·(x − a)",
        name: "Recta normal (perpendicular a la tangente)",
        vars: "La pendiente normal es la inversa cambiada de signo (si f′(a) ≠ 0)",
      },
      {
        f: "d/dx [xⁿ] = n·xⁿ⁻¹  ·  d/dx [c] = 0  ·  d/dx [c·f] = c·f′",
        name: "Reglas básicas para comprobar resultados",
        vars: "n: cualquier exponente real (√x = x^(1/2), 1/x = x⁻¹) · c: constante",
      },
      {
        f: "v(t) = s′(t)  ·  a(t) = v′(t) = s″(t)",
        name: "Velocidad y aceleración a partir de la posición",
        vars: "s: posición (m) · v: velocidad (m/s) · a: aceleración (m/s²) · t: tiempo (s)",
      },
      {
        f: "f′(x) > 0 → crece · f′(x) < 0 → decrece · f′(x) = 0 → tangente horizontal",
        name: "Signo de la derivada",
        vars: "Los puntos con f′(x) = 0 son candidatos a máximos o mínimos",
      },
    ],
    constants: [{ name: "π (pi)", value: "≈ 3,1416" }],
    units: [
      { mag: "Unidad de la derivada", unit: "(unidad de y)/(unidad de x)", note: "Ej.: posición en m y tiempo en s → velocidad en m/s" },
      { mag: "Velocidad", unit: "m/s" },
      { mag: "Aceleración", unit: "m/s²" },
    ],
    tips: [
      "No confundas f(a) (la altura) con f′(a) (la pendiente): para la tangente necesitas las dos.",
      "Con la definición, desarrolla f(x + h), cancela lo que no tiene h, divide entre h y solo al final haz h → 0.",
      "«Tangente horizontal» o «se detiene» significa derivada igual a cero.",
      "Rectas paralelas tienen la misma pendiente: iguala f′(x) a la pendiente de la recta dada.",
    ],
  },

  "calc-reglas": {
    formulas: [
      {
        f: "d/dx [xⁿ] = n·xⁿ⁻¹",
        name: "Regla de la potencia",
        vars: "n: exponente real · √x = x^(1/2) → 1/(2√x) · 1/x = x⁻¹ → −1/x²",
      },
      {
        f: "(f ± g)′ = f′ ± g′  ·  (c·f)′ = c·f′",
        name: "Suma, resta y constante",
        vars: "c: constante · se deriva término a término",
      },
      {
        f: "(f·g)′ = f′·g + f·g′",
        name: "Regla del producto",
        vars: "f, g: funciones de x",
      },
      {
        f: "(f/g)′ = (f′·g − f·g′) / g²",
        name: "Regla del cociente",
        vars: "El orden importa: primero f′·g, luego se resta f·g′",
      },
      {
        f: "[f(g(x))]′ = f′(g(x))·g′(x)",
        name: "Regla de la cadena",
        vars: "f: función de afuera · g: función de adentro · ej.: (3x + 2)⁵ → 5(3x + 2)⁴·3",
      },
      {
        f: "(sen x)′ = cos x · (cos x)′ = −sen x · (tan x)′ = sec² x",
        name: "Derivadas trigonométricas",
        vars: "x en radianes",
      },
      {
        f: "(eˣ)′ = eˣ · (ln x)′ = 1/x · (e^u)′ = e^u·u′ · (ln u)′ = u′/u",
        name: "Exponencial y logaritmo",
        vars: "u: función de x (se aplica la cadena)",
      },
      {
        f: "ln(a·b) = ln a + ln b · ln(a/b) = ln a − ln b · ln(aⁿ) = n·ln a",
        name: "Propiedades de ln (simplificar antes de derivar)",
        vars: "Ej.: ln(√(x² + 1)) = ½·ln(x² + 1)",
      },
    ],
    constants: [
      { name: "e (número de Euler)", value: "≈ 2,7183 (ln e = 1)" },
      { name: "Valores útiles", value: "sen 0 = 0 · cos 0 = 1 · e⁰ = 1 · ln 1 = 0" },
    ],
    units: [
      { mag: "Ángulos", unit: "radianes (rad)", note: "Las derivadas de sen y cos solo valen así en radianes" },
      { mag: "Rapidez de cambio", unit: "(unidad de y)/(unidad de x)", note: "Ej.: T en °C y t en min → T′ en °C/min" },
    ],
    tips: [
      "Antes de derivar, reescribe raíces y fracciones como potencias: √x = x^(1/2), 6/x² = 6x⁻².",
      "Si hay una función dentro de otra (sen(x²), e^(3x²), √(4x² + 9)), multiplica por la derivada de adentro.",
      "La derivada de sen es +cos; el signo menos aparece al derivar cos.",
      "Puntos críticos: f′ = 0. Inflexión: f″ = 0 y cambia de signo.",
    ],
  },

  "calc-integrales": {
    formulas: [
      {
        f: "∫ₐᵇ f(x) dx = F(b) − F(a),  con F′(x) = f(x)",
        name: "Teorema Fundamental del Cálculo (regla de Barrow)",
        vars: "a, b: límites de integración · F: antiderivada de f",
      },
      {
        f: "∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C   (n ≠ −1)  ·  ∫ (1/x) dx = ln|x| + C",
        name: "Integral de una potencia",
        vars: "n: exponente · C: constante de integración",
      },
      {
        f: "∫ sen x dx = −cos x + C · ∫ cos x dx = sen x + C · ∫ eˣ dx = eˣ + C · ∫ cos(kx) dx = sen(kx)/k + C",
        name: "Integrales básicas trigonométricas y exponencial",
        vars: "x en radianes · k: constante",
      },
      {
        f: "u = g(x), du = g′(x)dx  →  ∫ f(g(x))·g′(x) dx = ∫ f(u) du",
        name: "Sustitución (cambio de variable)",
        vars: "Ej.: ∫ x·e^(x²) dx con u = x², du = 2x dx · cambia también los límites a u",
      },
      {
        f: "Σ f(xᵢ)·Δx,  Δx = (b − a)/n",
        name: "Suma de Riemann (aproximación con n rectángulos)",
        vars: "n: número de rectángulos · xᵢ: punto izquierdo, derecho o medio de cada franja",
      },
      {
        f: "A = ∫ₐᵇ [f(x) − g(x)] dx   (f ≥ g)",
        name: "Área entre dos curvas",
        vars: "f: curva de arriba · g: curva de abajo · a, b: puntos de corte",
      },
      {
        f: "f̄ = [1/(b − a)]·∫ₐᵇ f(x) dx",
        name: "Valor promedio de una función",
        vars: "b − a: largo del intervalo",
      },
      {
        f: "d/dx ∫ₐˣ f(t) dt = f(x)  ·  ∫ₐᵇ f = −∫ᵦₐ f  ·  ∫ₐᵇ f + ∫ᵦᶜ f = ∫ₐᶜ f",
        name: "Propiedades (TFC 1.ª parte, invertir y partir límites)",
        vars: "Desplazamiento = ∫ v dt · trabajo W = ∫ F dx · volumen = ∫ q dt",
      },
    ],
    constants: [
      { name: "π (pi)", value: "≈ 3,1416" },
      { name: "e (número de Euler)", value: "≈ 2,7183 (ln e = 1, ln 1 = 0)" },
    ],
    units: [
      { mag: "Unidad de la integral", unit: "(unidad de f)·(unidad de x)", note: "Ej.: v en m/s por t en s → m · F en N por x en m → J" },
      { mag: "Caudal integrado", unit: "L/min · min = L" },
    ],
    tips: [
      "Para integrar una potencia: sube el exponente en 1 y divide entre el nuevo exponente; comprueba derivando.",
      "La integral da área CON signo: si la curva está bajo el eje, ese tramo resta. Para área total, separa en los cortes con el eje y suma valores absolutos.",
      "Distancia total ≠ desplazamiento: para la distancia integra |v(t)| partiendo donde v cambia de signo.",
      "En una sustitución con límites, cambia los límites a la nueva variable u (o vuelve a x antes de evaluar).",
    ],
  },

  "calc-aplicaciones": {
    formulas: [
      {
        f: "f′(x) = 0",
        name: "Puntos críticos (candidatos a máximo o mínimo)",
        vars: "x: valor donde la tangente es horizontal",
      },
      {
        f: "f″(x₀) < 0 → máximo · f″(x₀) > 0 → mínimo",
        name: "Criterio de la segunda derivada",
        vars: "x₀: punto crítico · si f″(x₀) = 0 usa el cambio de signo de f′",
      },
      {
        f: "x_v = −b/(2a)",
        name: "Vértice de una parábola f(x) = ax² + bx + c",
        vars: "a < 0 → máximo · a > 0 → mínimo",
      },
      {
        f: "P = 2x + 2y  ·  A = x·y",
        name: "Perímetro y área de un rectángulo",
        vars: "x, y: lados (m) · P: perímetro (m) · A: área (m²)",
      },
      {
        f: "V = πr²h  ·  A_total = 2πr² + 2πrh",
        name: "Cilindro cerrado: volumen y área total",
        vars: "r: radio · h: altura · V en cm³ o m³ · A en cm² o m²",
      },
      {
        f: "V = x·(L₁ − 2x)·(L₂ − 2x)",
        name: "Caja abierta recortando cuadrados de lado x",
        vars: "L₁, L₂: lados de la lámina · x: lado del cuadrado recortado",
      },
      {
        f: "d = √[(x₂ − x₁)² + (y₂ − y₁)²]",
        name: "Distancia entre dos puntos (minimiza d², es más fácil)",
        vars: "(x₁, y₁), (x₂, y₂): puntos del plano",
      },
      {
        f: "U = I − C = p·q − C(q)",
        name: "Utilidad (ganancia)",
        vars: "I: ingreso · p: precio · q: unidades · C: costo",
      },
    ],
    constants: [{ name: "π (pi)", value: "≈ 3,1416" }],
    units: [
      { mag: "Longitudes", unit: "m o cm", note: "Usa la misma unidad en todo el problema" },
      { mag: "Áreas", unit: "m² o cm²" },
      { mag: "Volúmenes", unit: "m³ o cm³", note: "1 L = 1000 cm³ · 1 m³ = 1000 L" },
    ],
    tips: [
      "Usa la restricción (perímetro, volumen, suma…) para dejar la cantidad a optimizar en función de UNA sola variable.",
      "Revisa que el punto crítico esté dentro del dominio físico (largos positivos, x menor que la mitad del lado…).",
      "Al final responde lo que piden: dimensiones, valor máximo o ambos, con unidades.",
      "Si optimizas una distancia, minimiza d² en vez de d: da el mismo punto y evita derivar raíces.",
    ],
  },

  "calc-vectores3d": {
    formulas: [
      {
        f: "|v| = √(x² + y² + z²)",
        name: "Módulo (largo) de un vector",
        vars: "x, y, z: componentes del vector",
      },
      {
        f: "AB = B − A = (x_B − x_A, y_B − y_A, z_B − z_A)  ·  d(A, B) = |AB|",
        name: "Vector entre dos puntos y distancia",
        vars: "A, B: puntos · M = (A + B)/2 es el punto medio",
      },
      {
        f: "û = v / |v|",
        name: "Vector unitario (largo 1, misma dirección)",
        vars: "Para un vector de módulo k en esa dirección: k·û",
      },
      {
        f: "a·b = aₓbₓ + a_yb_y + a_zb_z = |a||b|cos θ",
        name: "Producto punto (escalar) y ángulo",
        vars: "θ: ángulo entre a y b · a·b = 0 ⇔ perpendiculares · W = F·d (J)",
      },
      {
        f: "comp_b a = (a·b)/|b|  ·  proy_b a = [(a·b)/|b|²]·b",
        name: "Proyección escalar y vectorial de a sobre b",
        vars: "La componente perpendicular es a − proy_b a",
      },
      {
        f: "a × b = (a_yb_z − a_zb_y,  a_zbₓ − aₓb_z,  aₓb_y − a_ybₓ)",
        name: "Producto cruz (vectorial)",
        vars: "Resultado perpendicular a a y b · |a × b| = |a||b|sen θ",
      },
      {
        f: "A_paralelogramo = |a × b|  ·  A_triángulo = ½|a × b|  ·  V = |a·(b × c)|",
        name: "Áreas y volumen con productos",
        vars: "V: volumen del paralelepípedo · si a·(b × c) = 0 los vectores son coplanares",
      },
      {
        f: "n·(P − P₀) = 0  ·  d = |n·P − k| / |n|",
        name: "Plano y distancia de un punto al plano n·X = k",
        vars: "n: vector normal (sale de un producto cruz) · P₀: punto del plano · τ = r × F (N·m)",
      },
    ],
    constants: [
      { name: "cos de ángulos notables", value: "cos 0° = 1 · cos 60° = 0,5 · cos 90° = 0 · cos 120° = −0,5 · cos 180° = −1" },
      { name: "Vectores base", value: "i = (1, 0, 0) · j = (0, 1, 0) · k = (0, 0, 1) · i × j = k" },
    ],
    units: [
      { mag: "Trabajo (F·d)", unit: "J = N·m" },
      { mag: "Torque (r × F)", unit: "N·m" },
      { mag: "Ángulos", unit: "grados o radianes", note: "Revisa el modo de la calculadora al usar arccos" },
    ],
    tips: [
      "El producto punto da un NÚMERO; el producto cruz da un VECTOR.",
      "El producto cruz no es conmutativo: b × a = −(a × b). Usa el determinante con i, j, k para no confundir signos.",
      "Comprueba el producto cruz: el resultado punto a y punto b debe dar 0.",
      "Módulo: suma de CUADRADOS y luego raíz; no sumes las componentes directamente.",
    ],
  },
};
