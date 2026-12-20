import type { TopicFormulario } from "./tipos";

/** Formulario de Física: lo que hay que tener a mano para resolver los ejercicios de cada tema. */
export const FORMULARIO_FISICA: Record<string, TopicFormulario> = {
  "fis-unidades": {
    formulas: [
      {
        f: "Aₓ = A·cos θ  ·  A_y = A·sen θ",
        name: "Componentes de un vector",
        vars: "A: módulo del vector · θ: ángulo medido desde el eje +x · Aₓ, A_y: componentes (misma unidad que A)",
      },
      {
        f: "|A| = √(Aₓ² + A_y²)",
        name: "Módulo a partir de las componentes (Pitágoras)",
        vars: "Aₓ, A_y: componentes del vector",
      },
      {
        f: "θ = arctan(A_y / Aₓ)",
        name: "Ángulo del vector respecto al eje +x",
        vars: "Si Aₓ < 0 suma 180° (2.º o 3.er cuadrante)",
      },
      {
        f: "R = A + B = (Aₓ + Bₓ, A_y + B_y)",
        name: "Suma de vectores por componentes",
        vars: "Para restar: A − B = (Aₓ − Bₓ, A_y − B_y)",
      },
      {
        f: "A·B = |A||B|cos θ  ·  |A + B|máx = A + B  ·  |A + B|mín = |A − B|",
        name: "Producto punto y valores extremos de una suma",
        vars: "θ: ángulo entre A y B · a 90°: |A + B| = √(A² + B²)",
      },
      {
        f: "valor nuevo = valor × (unidad nueva / unidad vieja)",
        name: "Factor de conversión (vale 1)",
        vars: "Ej.: 72 km/h × (1000 m / 1 km) × (1 h / 3600 s) = 20 m/s",
      },
      {
        f: "W = m·g  ·  P = F/A  ·  ρ = m/V  ·  E = P·t",
        name: "Relaciones básicas usadas en conversiones",
        vars: "W: peso (N) · m: masa (kg) · g (m/s²) · P: presión (Pa) o potencia (W) · A: área (m²) · ρ: densidad (kg/m³) · V: volumen (m³) · E: energía (J) · t: tiempo (s)",
      },
    ],
    constants: [
      { name: "g (gravedad en la Tierra)", value: "9,8 m/s²" },
      { name: "c (rapidez de la luz)", value: "3,0 × 10⁸ m/s" },
      { name: "ρ del agua", value: "1000 kg/m³ = 1 g/cm³" },
      { name: "1 atm", value: "101 325 Pa" },
      { name: "1 milla", value: "1609 m" },
    ],
    units: [
      { mag: "Velocidad", unit: "km/h → m/s", note: "÷ 3,6 (y m/s → km/h: × 3,6)" },
      { mag: "Longitud", unit: "1 km = 1000 m · 1 m = 100 cm · 1 μm = 10⁻⁶ m" },
      { mag: "Tiempo", unit: "1 h = 60 min = 3600 s" },
      { mag: "Masa", unit: "1 kg = 1000 g" },
      { mag: "Volumen", unit: "1 L = 0,001 m³ = 1000 cm³" },
      { mag: "Prefijos", unit: "k = 10³ · m = 10⁻³ · μ = 10⁻⁶ · M = 10⁶" },
      { mag: "Derivadas SI", unit: "1 N = 1 kg·m/s² · 1 Pa = 1 N/m² · 1 J = 1 N·m · 1 W = 1 J/s", note: "1 kWh = 3,6 × 10⁶ J" },
    ],
    tips: [
      "Escribe el factor de conversión de modo que la unidad vieja quede abajo y se cancele.",
      "km/h a m/s el número baja (÷ 3,6); si te sale más grande, convertiste al revés.",
      "Mide el ángulo siempre desde el eje +x para usar cos en x y sen en y sin pensar.",
      "Escalares: masa, temperatura, rapidez, tiempo. Vectoriales: fuerza, velocidad, desplazamiento, aceleración.",
    ],
  },

  "fis-cinematica": {
    formulas: [
      {
        f: "x = x₀ + v·t",
        name: "Posición en MRU (velocidad constante)",
        vars: "x: posición (m) · x₀: posición inicial (m) · v: velocidad (m/s) · t: tiempo (s)",
      },
      {
        f: "v_media = Δx / Δt",
        name: "Velocidad (o rapidez) media",
        vars: "Δx: desplazamiento o distancia (m) · Δt: tiempo total (s)",
      },
      {
        f: "v = v₀ + a·t",
        name: "Velocidad en MRUV",
        vars: "v: velocidad final (m/s) · v₀: velocidad inicial (m/s) · a: aceleración (m/s²) · t (s)",
      },
      {
        f: "x = x₀ + v₀·t + ½·a·t²",
        name: "Posición en MRUV",
        vars: "x₀ (m) · v₀ (m/s) · a (m/s²) · t (s)",
      },
      {
        f: "v² = v₀² + 2·a·Δx",
        name: "Ecuación sin tiempo",
        vars: "Δx: desplazamiento (m) · útil para distancia de frenado: Δx = v₀²/(2|a|)",
      },
      {
        f: "Δx = [(v₀ + v)/2]·t",
        name: "Desplazamiento con velocidad promedio (MRUV)",
        vars: "Es el área bajo la gráfica v–t",
      },
      {
        f: "y = y₀ + v₀·t − ½·g·t²  ·  v = v₀ − g·t",
        name: "Caída libre y tiro vertical (hacia arriba +)",
        vars: "y: altura (m) · g = 9,8 m/s² · altura máxima: h = v₀²/(2g) · tiempo de subida: t = v₀/g",
      },
    ],
    constants: [
      { name: "g (gravedad)", value: "9,8 m/s² (algunos ejercicios usan 10 m/s²)" },
      { name: "Rapidez del sonido en el aire", value: "≈ 340 m/s" },
    ],
    units: [
      { mag: "Velocidad", unit: "m/s", note: "km/h ÷ 3,6 = m/s" },
      { mag: "Aceleración", unit: "m/s²" },
      { mag: "Tiempo", unit: "s", note: "1 min = 60 s · 1 h = 3600 s" },
    ],
    tips: [
      "Elige un sentido positivo y respétalo: si arriba es +, la gravedad es −9,8 m/s².",
      "«Parte del reposo» = v₀ = 0; «se detiene» = v = 0; «altura máxima» = v = 0.",
      "Si no te dan ni te piden el tiempo, usa v² = v₀² + 2aΔx.",
      "En persecuciones o encuentros, escribe x(t) de cada móvil con el mismo origen e iguálalas.",
    ],
  },

  "fis-newton": {
    formulas: [
      {
        f: "ΣF = m·a",
        name: "Segunda ley de Newton",
        vars: "ΣF: fuerza neta (N) · m: masa (kg) · a: aceleración (m/s²)",
      },
      {
        f: "W = m·g",
        name: "Peso",
        vars: "W: peso (N) · m: masa (kg) · g = 9,8 m/s²",
      },
      {
        f: "N = m·g  (horizontal)  ·  N = m·g·cos θ  (plano inclinado)",
        name: "Fuerza normal",
        vars: "N: normal (N) · θ: ángulo del plano · si una fuerza F tira hacia arriba a un ángulo α: N = mg − F·sen α",
      },
      {
        f: "f_c = μ_c·N  ·  f_e,máx = μ_e·N",
        name: "Fricción cinética y estática máxima",
        vars: "μ_c, μ_e: coeficientes (sin unidad) · N: normal (N)",
      },
      {
        f: "a = g·(sen θ − μ_c·cos θ)",
        name: "Bloque que baja por un plano inclinado",
        vars: "θ: inclinación · sin fricción: a = g·sen θ · componente del peso a lo largo del plano: mg·sen θ",
      },
      {
        f: "T = m·(g + a)  (sube acelerando)  ·  T = m·(g − a)  (baja acelerando)",
        name: "Tensión de un ascensor / lectura de una báscula",
        vars: "T: tensión o fuerza normal (N) · a: aceleración del ascensor (m/s²)",
      },
      {
        f: "a = (m₁ − m₂)·g / (m₁ + m₂)  ·  T = 2·m₁·m₂·g / (m₁ + m₂)",
        name: "Máquina de Atwood",
        vars: "m₁ > m₂: masas colgantes (kg) · T: tensión de la cuerda (N)",
      },
      {
        f: "a = F_ext / m_total",
        name: "Sistemas de bloques unidos (se mueven juntos)",
        vars: "Primero la aceleración del conjunto; luego aplica ΣF = m·a a un solo bloque para la tensión o el contacto",
      },
    ],
    constants: [{ name: "g (gravedad)", value: "9,8 m/s²" }],
    units: [
      { mag: "Fuerza", unit: "N = kg·m/s²" },
      { mag: "Masa", unit: "kg", note: "Si te dan el peso en N, m = W/g" },
      { mag: "Velocidad", unit: "m/s", note: "km/h ÷ 3,6" },
    ],
    tips: [
      "Empieza SIEMPRE con el diagrama de cuerpo libre y elige un eje positivo en el sentido del movimiento.",
      "La 2.ª ley usa la fuerza NETA: la fricción se resta, no se suma.",
      "En un plano inclinado, gira los ejes: x a lo largo del plano (mg·sen θ) e y perpendicular (mg·cos θ).",
      "Acción y reacción actúan sobre cuerpos DISTINTOS: peso y normal no son un par de la 3.ª ley.",
    ],
  },

  "fis-energia": {
    formulas: [
      {
        f: "W = F·d·cos θ",
        name: "Trabajo de una fuerza constante",
        vars: "W: trabajo (J) · F: fuerza (N) · d: desplazamiento (m) · θ: ángulo entre F y d",
      },
      {
        f: "Ec = ½·m·v²",
        name: "Energía cinética",
        vars: "Ec (J) · m: masa (kg) · v: rapidez (m/s)",
      },
      {
        f: "Ep = m·g·h",
        name: "Energía potencial gravitatoria",
        vars: "Ep (J) · g = 9,8 m/s² · h: altura sobre el nivel de referencia (m)",
      },
      {
        f: "W_neto = ΔEc = ½·m·v² − ½·m·v₀²",
        name: "Teorema trabajo-energía",
        vars: "W_neto: suma del trabajo de todas las fuerzas (J)",
      },
      {
        f: "½·m·v₀² + m·g·h₀ = ½·m·v² + m·g·h",
        name: "Conservación de la energía mecánica (sin fricción)",
        vars: "Caída desde h: v = √(2gh) · altura máxima: h = v₀²/(2g)",
      },
      {
        f: "Em_final = Em_inicial + W_fricción  ·  W_fricción = −μ_c·N·d",
        name: "Energía con fricción (fuerzas no conservativas)",
        vars: "W_fricción es negativo · N: normal (N) · d: distancia (m)",
      },
      {
        f: "P = W / t = F·v  ·  η = P_útil / P_entrada",
        name: "Potencia y eficiencia",
        vars: "P: potencia (W) · t: tiempo (s) · v: rapidez (m/s) · η: eficiencia (0 a 1 o %)",
      },
      {
        f: "h = L·(1 − cos θ)",
        name: "Altura que baja un péndulo",
        vars: "L: largo de la cuerda (m) · θ: ángulo con la vertical",
      },
    ],
    constants: [
      { name: "g (gravedad)", value: "9,8 m/s² (algunos ejercicios usan 10 m/s²)" },
      { name: "cos de ángulos notables", value: "cos 0° = 1 · cos 60° = 0,5 · cos 90° = 0 · cos 120° = −0,5" },
    ],
    units: [
      { mag: "Trabajo y energía", unit: "J = N·m = kg·m²/s²", note: "1 kJ = 1000 J · 1 kWh = 3,6 × 10⁶ J" },
      { mag: "Potencia", unit: "W = J/s", note: "1 kW = 1000 W" },
      { mag: "Longitud", unit: "m", note: "5 cm = 0,05 m" },
    ],
    tips: [
      "Si una fuerza es perpendicular al movimiento (normal, peso en horizontal), no hace trabajo: cos 90° = 0.",
      "Con energía no necesitas el tiempo; la masa suele cancelarse cuando solo actúa la gravedad.",
      "La v de ½mv² va al cuadrado: duplicar la rapidez cuadruplica la energía cinética.",
      "Con fricción, la energía mecánica NO se conserva: suma el trabajo (negativo) de la fricción.",
    ],
  },

  "fis-termo": {
    formulas: [
      {
        f: "Q = m·c·ΔT",
        name: "Calor sensible (cambia la temperatura)",
        vars: "Q: calor (J) · m: masa (kg) · c: calor específico (J/kg·°C) · ΔT = T_final − T_inicial (°C o K)",
      },
      {
        f: "Q = m·L",
        name: "Calor latente (cambio de fase, T constante)",
        vars: "L: calor latente (J/kg) · L_f para fundir · L_v para evaporar",
      },
      {
        f: "ΣQ = 0  →  Q_ganado = −Q_cedido",
        name: "Equilibrio térmico en recipiente aislado",
        vars: "Mismo material: T_f = (m₁T₁ + m₂T₂)/(m₁ + m₂)",
      },
      {
        f: "ΔU = Q − W",
        name: "Primera ley de la termodinámica",
        vars: "ΔU: cambio de energía interna (J) · Q > 0 si entra calor · W > 0 si el gas hace trabajo (se expande)",
      },
      {
        f: "W = P·ΔV",
        name: "Trabajo de un gas a presión constante",
        vars: "P: presión (Pa) · ΔV = V_f − V_i (m³) · W (J)",
      },
      {
        f: "Q = P·t  ·  η = W / Q_entrada",
        name: "Calor de un calentador y eficiencia",
        vars: "P: potencia (W) · t: tiempo (s) · con eficiencia: P_útil = η·P",
      },
      {
        f: "T(K) = T(°C) + 273,15  ·  T(°F) = 1,8·T(°C) + 32",
        name: "Conversión de escalas de temperatura",
        vars: "ΔT en °C es igual a ΔT en K",
      },
    ],
    constants: [
      { name: "c del agua", value: "4186 J/kg·°C" },
      { name: "c del hielo", value: "2090 J/kg·°C" },
      { name: "c del aluminio · cobre · hierro", value: "900 · 385 · 450 J/kg·°C" },
      { name: "L_f del agua (fusión)", value: "3,34 × 10⁵ J/kg" },
      { name: "L_v del agua (evaporación)", value: "2,26 × 10⁶ J/kg" },
    ],
    units: [
      { mag: "Calor y energía", unit: "J", note: "1 kJ = 1000 J · 1 MJ = 10⁶ J · 1 cal = 4,186 J" },
      { mag: "Volumen", unit: "m³", note: "1 L = 0,001 m³ · 1 L de agua ≈ 1 kg" },
      { mag: "Presión", unit: "Pa = N/m²", note: "1 atm = 101 325 Pa" },
      { mag: "Tiempo", unit: "s", note: "Q/P da segundos; ÷ 60 para minutos" },
    ],
    tips: [
      "ΔT es la DIFERENCIA de temperaturas, no la temperatura final.",
      "Si hay cambio de fase, divide el proceso en tramos: calentar (mcΔT), cambiar de fase (mL) y seguir calentando; suma los Q.",
      "En mezclas, el calor que cede el cuerpo caliente es el que gana el frío: plantea una ecuación y despeja T_f.",
      "Cuida los signos en ΔU = Q − W: calor que sale es negativo; trabajo hecho SOBRE el gas es negativo.",
    ],
  },
};
