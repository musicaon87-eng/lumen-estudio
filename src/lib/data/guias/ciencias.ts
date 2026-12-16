import type { Guide } from "./types";

export const UNIDADES: Guide = {
  id: "unidades-si",
  title: "Unidades y prefijos SI",
  subtitle: "Magnitudes, prefijos, conversiones y análisis dimensional",
  icon: "ruler",
  minutes: 14,
  color: "#D4A59A",
  sections: [
    {
      id: "base",
      title: "Magnitudes base",
      blocks: [
        { t: "p", text: "Todo el Sistema Internacional se construye con 7 unidades base. Cualquier otra unidad es una combinación de estas." },
        {
          t: "table",
          head: ["Magnitud", "Unidad", "Símbolo"],
          rows: [
            ["Longitud", "metro", "m"],
            ["Masa", "kilogramo", "kg"],
            ["Tiempo", "segundo", "s"],
            ["Corriente eléctrica", "ampere", "A"],
            ["Temperatura", "kelvin", "K"],
            ["Cantidad de sustancia", "mol", "mol"],
            ["Intensidad luminosa", "candela", "cd"],
          ],
        },
      ],
    },
    {
      id: "derivadas",
      title: "Unidades derivadas",
      blocks: [
        {
          t: "table",
          head: ["Magnitud", "Unidad", "En unidades base"],
          rows: [
            ["Fuerza", "newton (N)", "kg·m/s²"],
            ["Energía / trabajo", "joule (J)", "N·m = kg·m²/s²"],
            ["Potencia", "watt (W)", "J/s"],
            ["Presión", "pascal (Pa)", "N/m²"],
            ["Voltaje", "volt (V)", "W/A"],
            ["Resistencia", "ohm (Ω)", "V/A"],
            ["Carga", "coulomb (C)", "A·s"],
            ["Frecuencia", "hertz (Hz)", "1/s"],
          ],
        },
      ],
    },
    {
      id: "prefijos",
      title: "Prefijos",
      blocks: [
        { t: "svg", id: "prefijos", caption: "Cada salto de prefijo es un factor de 1000 (salvo c)." },
        {
          t: "table",
          head: ["Prefijo", "Símbolo", "Factor", "Ejemplo"],
          rows: [
            ["giga", "G", "10⁹", "3 GHz (procesador)"],
            ["mega", "M", "10⁶", "1 MΩ"],
            ["kilo", "k", "10³", "2,2 kΩ = 2200 Ω"],
            ["centi", "c", "10⁻²", "15 cm"],
            ["mili", "m", "10⁻³", "20 mA = 0,02 A"],
            ["micro", "µ", "10⁻⁶", "100 µF"],
            ["nano", "n", "10⁻⁹", "100 nF"],
            ["pico", "p", "10⁻¹²", "22 pF"],
          ],
        },
        { t: "tip", text: "Ojo con las mayúsculas: m (mili) ≠ M (mega). 1 mΩ es mil millones de veces más pequeño que 1 MΩ." },
      ],
    },
    {
      id: "conversiones",
      title: "Convertir con factores",
      blocks: [
        { t: "p", text: "Multiplica por fracciones que valen 1 (como 1000 m / 1 km). Las unidades que aparecen arriba y abajo se cancelan, como si fueran letras." },
        { t: "example", title: "72 km/h a m/s", steps: ["72 km/h × (1000 m / 1 km) × (1 h / 3600 s)", "Se cancelan km y h.", "72 000 / 3600 = 20."], result: "20 m/s (atajo: dividir entre 3,6)" },
        { t: "example", title: "Área: 2 m² a cm²", steps: ["1 m = 100 cm, entonces 1 m² = (100 cm)² = 10 000 cm².", "2 × 10 000 = 20 000."], result: "20 000 cm² (¡el factor también se eleva al cuadrado!)" },
      ],
    },
    {
      id: "dimensional",
      title: "Análisis dimensional: comprobar fórmulas",
      blocks: [
        { t: "p", text: "Las unidades de ambos lados de una igualdad deben coincidir. Si no coinciden, la fórmula (o tu despeje) está mal. Es la forma más rápida de detectar errores en un examen." },
        { t: "example", title: "¿Es correcta x = v·t²?", steps: ["Lado izquierdo: m.", "Lado derecho: (m/s)·s² = m·s.", "m ≠ m·s."], result: "No puede ser correcta: falta dividir algo o sobra una t." },
      ],
    },
  ],
  cheat: [
    ["N", "kg·m/s²"],
    ["J", "N·m"],
    ["W", "J/s"],
    ["Ω", "V/A"],
    ["k", "×10³"],
    ["M", "×10⁶"],
    ["m", "×10⁻³"],
    ["µ", "×10⁻⁶"],
    ["n", "×10⁻⁹"],
    ["km/h → m/s", "÷ 3,6"],
    ["m² → cm²", "× 10 000"],
    ["Regla", "mismas unidades a ambos lados"],
  ],
  quiz: [
    { id: "un1", kind: "num", q: "¿Cuántos ohm son 4,7 kΩ?", answer: 4700, unit: "Ω", why: "k = 10³: 4,7 × 1000 = 4700 Ω." },
    { id: "un2", kind: "num", q: "20 mA son ¿cuántos amperes?", answer: 0.02, tol: 0.0001, unit: "A", why: "m = 10⁻³: 20 × 0,001 = 0,02 A." },
    { id: "un3", kind: "num", q: "Convierte 36 km/h a m/s", answer: 10, unit: "m/s", why: "36 ÷ 3,6 = 10 m/s." },
    { id: "un4", kind: "choice", q: "La unidad newton (N) en unidades base es…", options: ["kg·m/s²", "kg·m/s", "kg/m²"], correct: 0, why: "F = m·a: kg por m/s²." },
    { id: "un5", kind: "choice", q: "¿Qué prefijo es 10⁻⁶?", options: ["mili (m)", "micro (µ)", "nano (n)"], correct: 1, why: "micro = 10⁻⁶. mili es 10⁻³ y nano 10⁻⁹." },
    { id: "un6", kind: "num", q: "¿Cuántos cm² hay en 1 m²?", answer: 10000, unit: "cm²", why: "(100 cm)² = 10 000 cm²." },
    { id: "un7", kind: "choice", q: "Un watt (W) es…", options: ["un joule por segundo", "un newton por metro", "un volt por ohm"], correct: 0, why: "Potencia = energía por unidad de tiempo: J/s." },
    { id: "un8", kind: "choice", q: "¿Es dimensionalmente correcta v = x/t² (v en m/s)?", options: ["Sí", "No: da m/s²"], correct: 1, why: "x/t² tiene unidades m/s², que es aceleración, no velocidad." },
    { id: "un9", kind: "num", q: "100 nF en µF", answer: 0.1, tol: 0.0001, unit: "µF", why: "1 µF = 1000 nF, así que 100 nF = 0,1 µF." },
    { id: "un10", kind: "choice", q: "¿Cuál es la unidad base de temperatura en el SI?", options: ["grado Celsius", "kelvin", "grado Fahrenheit"], correct: 1, why: "El kelvin es la unidad base; °C se usa a diario pero se convierte sumando 273." },
  ],
};

export const TRIGONOMETRIA: Guide = {
  id: "trigonometria",
  title: "Trigonometría básica",
  subtitle: "Seno, coseno, tangente, radianes y vectores",
  icon: "triangle",
  minutes: 15,
  color: "#B8A9C9",
  sections: [
    {
      id: "triangulo",
      title: "El triángulo rectángulo",
      blocks: [
        { t: "svg", id: "triangulo", caption: "Los lados se nombran respecto al ángulo θ." },
        {
          t: "list",
          items: [
            "Hipotenusa: el lado más largo, frente al ángulo recto.",
            "Cateto opuesto: el que está frente a θ.",
            "Cateto adyacente: el que toca a θ (y no es la hipotenusa).",
            "Pitágoras: hipotenusa² = opuesto² + adyacente².",
          ],
        },
      ],
    },
    {
      id: "soh",
      title: "SOH · CAH · TOA",
      blocks: [
        {
          t: "table",
          head: ["Razón", "Fórmula", "Truco"],
          rows: [
            ["seno", "sen θ = opuesto / hipotenusa", "SOH"],
            ["coseno", "cos θ = adyacente / hipotenusa", "CAH"],
            ["tangente", "tan θ = opuesto / adyacente", "TOA"],
          ],
        },
        {
          t: "table",
          head: ["θ", "sen", "cos", "tan"],
          rows: [
            ["0°", "0", "1", "0"],
            ["30°", "0,5", "0,866", "0,577"],
            ["45°", "0,707", "0,707", "1"],
            ["60°", "0,866", "0,5", "1,732"],
            ["90°", "1", "0", "—"],
          ],
        },
        { t: "example", title: "Altura de una rampa", steps: ["Rampa de 10 m inclinada 30°.", "Altura = opuesto = hipotenusa · sen 30°.", "10 · 0,5 = 5."], result: "La rampa sube 5 m." },
      ],
    },
    {
      id: "radianes",
      title: "Grados y radianes",
      blocks: [
        { t: "p", text: "Un radián es el ángulo que abarca un arco igual al radio. Una vuelta completa son 2π radianes = 360°." },
        { t: "formula", text: "rad = grados · π / 180", read: "180° = π rad · 90° = π/2 · 60° = π/3 · 45° = π/4 · 30° = π/6" },
        { t: "tip", text: "Revisa el modo de tu calculadora (DEG o RAD). sen(30) en modo RAD da −0,988, no 0,5." },
      ],
    },
    {
      id: "circulo",
      title: "El círculo unitario",
      blocks: [
        { t: "svg", id: "circulo-unitario", caption: "En un círculo de radio 1, el punto en el ángulo θ es (cos θ, sen θ)." },
        { t: "p", text: "Así se entiende por qué el coseno es la parte horizontal y el seno la vertical, y por qué cambian de signo en cada cuadrante." },
      ],
    },
    {
      id: "vectores",
      title: "Componentes de un vector",
      blocks: [
        { t: "svg", id: "vector", caption: "Un vector se descompone en su sombra horizontal y vertical." },
        { t: "formula", text: "Fx = F · cos θ    Fy = F · sen θ" },
        { t: "example", title: "Tirar de un carrito con una cuerda", steps: ["F = 100 N a 60° sobre la horizontal.", "Fx = 100 · cos 60° = 50 N (lo que lo hace avanzar).", "Fy = 100 · sen 60° ≈ 86,6 N (lo que lo levanta)."], result: "Solo 50 N empujan hacia adelante." },
      ],
    },
  ],
  cheat: [
    ["SOH", "sen = op / hip"],
    ["CAH", "cos = ady / hip"],
    ["TOA", "tan = op / ady"],
    ["Pitágoras", "h² = a² + b²"],
    ["sen 30°", "0,5"],
    ["cos 60°", "0,5"],
    ["tan 45°", "1"],
    ["360°", "2π rad"],
    ["180°", "π rad"],
    ["Fx", "F·cos θ"],
    ["Fy", "F·sen θ"],
  ],
  quiz: [
    { id: "tr1", kind: "choice", q: "sen θ es…", options: ["adyacente / hipotenusa", "opuesto / hipotenusa", "opuesto / adyacente"], correct: 1, why: "SOH: Seno = Opuesto / Hipotenusa." },
    { id: "tr2", kind: "num", q: "Catetos de 3 y 4. ¿Hipotenusa?", answer: 5, why: "√(3² + 4²) = √25 = 5." },
    { id: "tr3", kind: "num", q: "¿Cuánto vale sen 30°?", answer: 0.5, tol: 0.001, why: "Valor clásico: sen 30° = 1/2." },
    { id: "tr4", kind: "choice", q: "¿A cuántos grados equivale π radianes?", options: ["90°", "180°", "360°"], correct: 1, why: "Media vuelta: π rad = 180°." },
    { id: "tr5", kind: "num", q: "Rampa de 20 m inclinada 30°. ¿Cuánto sube? (m)", answer: 10, unit: "m", why: "Altura = 20 · sen 30° = 20 · 0,5 = 10 m." },
    { id: "tr6", kind: "num", q: "F = 10 N a 0° de la horizontal. ¿Fx? (N)", answer: 10, unit: "N", why: "cos 0° = 1: toda la fuerza es horizontal." },
    { id: "tr7", kind: "choice", q: "En el círculo unitario, la coordenada x del punto en θ es…", options: ["sen θ", "cos θ", "tan θ"], correct: 1, why: "El punto es (cos θ, sen θ): x = cos θ." },
    { id: "tr8", kind: "num", q: "tan 45° = ?", answer: 1, why: "A 45° el opuesto y el adyacente miden lo mismo: 1." },
    { id: "tr9", kind: "choice", q: "Tu calculadora da sen(30) = −0,988. ¿Qué pasa?", options: ["Está en radianes", "Está rota", "Es correcto"], correct: 0, why: "En modo RAD, 30 son 30 radianes, no 30 grados. Cambia a DEG." },
    { id: "tr10", kind: "num", q: "Convierte 90° a radianes (usa π ≈ 3,1416)", answer: 1.5708, tol: 0.01, why: "90 · π/180 = π/2 ≈ 1,5708 rad." },
  ],
};
