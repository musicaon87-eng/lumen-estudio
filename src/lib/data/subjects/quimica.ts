import type { Subject } from "@/lib/types";

export const quimica: Subject = {
  id: "quimica",
  name: "Química",
  tagline: "La materia y sus transformaciones",
  accent: "#A97C24",
  icon: "flask",
  topics: [
    {
      id: "qui-atomo",
      title: "Estructura atómica",
      summary: "Protones, neutrones, electrones y cómo se organizan.",
      difficulty: 1,
      minutes: 20,
      theory: [
        "Número atómico Z = protones. Número másico A = protones + neutrones.",
        "En un átomo neutro, electrones = protones. Los iones ganan (aniones, −) o pierden (cationes, +) electrones.",
        "Los isótopos tienen el mismo Z pero distinto número de neutrones.",
      ],
      videos: [{ title: "El átomo en 10 minutos", channel: "Breaking Vlad", duration: "10:12", query: "breaking vlad estructura atomica" }],
      exercises: [
        {
          id: "ato-1",
          type: "numeric",
          prompt: "El carbono-14 tiene Z = 6. ¿Cuántos neutrones tiene?",
          answer: 8,
          hint: "Neutrones = A − Z.",
          why: "14 − 6 = 8 neutrones. El «14» es la suma de protones y neutrones.",
          commonMistakes: [{ value: 14, why: "14 es el número másico (protones + neutrones), no solo neutrones." }],
        },
      ],
    },
    {
      id: "qui-tabla",
      title: "Tabla periódica",
      summary: "Grupos, periodos y tendencias periódicas.",
      difficulty: 1,
      minutes: 20,
      theory: [
        "Los grupos (columnas) tienen el mismo número de electrones de valencia y por eso tienen propiedades similares.",
        "El radio atómico aumenta hacia abajo y hacia la izquierda. La electronegatividad aumenta hacia arriba y a la derecha (el flúor es el más electronegativo).",
      ],
      videos: [{ title: "Tendencias periódicas sin memorizar", channel: "Breaking Vlad", duration: "12:00", query: "propiedades periodicas explicacion" }],
      exercises: [
        {
          id: "tab-1",
          type: "choice",
          prompt: "¿Cuál es más electronegativo?",
          options: [
            { text: "Sodio (Na)", why: "Los metales alcalinos tienden a perder electrones: electronegatividad baja." },
            { text: "Oxígeno (O)", correct: true, why: "Está arriba a la derecha: núcleo con mucha carga efectiva y radio pequeño, atrae fuerte los electrones." },
            { text: "Potasio (K)", why: "Aún más abajo que el sodio: radio grande, atrae poco." },
          ],
        },
      ],
    },
    {
      id: "qui-enlaces",
      title: "Enlaces químicos",
      summary: "Iónico, covalente y metálico: por qué se unen los átomos.",
      difficulty: 2,
      minutes: 25,
      theory: [
        "Iónico: transferencia de electrones entre metal y no metal (gran diferencia de electronegatividad). Ej.: NaCl.",
        "Covalente: compartición de electrones entre no metales. Puede ser polar (H₂O) o apolar (Cl₂).",
        "Metálico: «mar de electrones» deslocalizados; explica la conductividad de los metales.",
      ],
      videos: [{ title: "Tipos de enlace con ejemplos", channel: "Breaking Vlad", duration: "14:25", query: "tipos de enlace quimico ionico covalente metalico" }],
      exercises: [
        {
          id: "enl-1",
          type: "choice",
          prompt: "El cobre conduce electricidad porque…",
          options: [
            { text: "Tiene enlaces iónicos", why: "Los compuestos iónicos sólidos no conducen; sus iones están fijos." },
            { text: "Sus electrones de valencia están deslocalizados", correct: true, why: "En el enlace metálico los electrones se mueven libremente por la red." },
            { text: "Es muy electronegativo", why: "Al contrario: los metales ceden electrones con facilidad." },
          ],
        },
      ],
    },
    {
      id: "qui-estequiometria",
      title: "Estequiometría",
      summary: "Cuánto reactivo necesitas y cuánto producto obtienes.",
      difficulty: 3,
      hard: true,
      minutes: 40,
      visual: "estequiometria",
      keyFormula: "n = m / M",
      theory: [
        "Una ecuación balanceada indica proporciones en moles, no en gramos: 2H₂ + O₂ → 2H₂O significa 2 mol de H₂ por cada 1 mol de O₂.",
        "El camino siempre es: gramos → moles (÷ masa molar) → moles del otro compuesto (× razón de coeficientes) → gramos (× masa molar).",
        "El reactivo limitante es el que se acaba primero y determina cuánto producto se forma.",
      ],
      deep: {
        origin:
          "Viene de la ley de conservación de la masa (Lavoisier) y de que los átomos reaccionan en números enteros. Como contar átomos uno por uno es imposible, se agrupan en «docenas gigantes»: 1 mol = 6.022×10²³ partículas. La masa molar te dice cuántos gramos pesa esa docena gigante.",
        why:
          "Los coeficientes cuentan partículas. Gramos de sustancias distintas no son comparables (un átomo de O pesa 16 veces más que uno de H), pero moles sí: 1 mol de cualquier cosa tiene el mismo número de partículas. Por eso siempre hay que pasar por moles.",
        useFor:
          "Calcular combustible y oxígeno en motores, dosificar reactivos en plantas químicas, tratamiento de aguas, baterías (cuánto litio se necesita por kWh).",
        formula: "g → mol → mol → g",
      },
      videos: [
        { title: "Estequiometría: el método del puente", channel: "Breaking Vlad", duration: "18:40", query: "breaking vlad estequiometria" },
        { title: "Reactivo limitante paso a paso", channel: "Amigos de la Química", duration: "11:55", query: "reactivo limitante ejercicio resuelto" },
      ],
      exercises: [
        {
          id: "est-1",
          type: "numeric",
          prompt: "¿Cuántos moles hay en 36 g de agua (M = 18 g/mol)?",
          answer: 2,
          unit: "mol",
          hint: "n = m/M.",
          why: "n = 36/18 = 2 mol. Es el primer paso del puente: gramos → moles.",
          commonMistakes: [{ value: 648, why: "Multiplicaste 36 × 18; la masa molar se divide para pasar de gramos a moles." }],
        },
        {
          id: "est-2",
          type: "numeric",
          prompt: "En 2H₂ + O₂ → 2H₂O, ¿cuántos moles de H₂O se forman con 3 mol de O₂ (H₂ en exceso)?",
          answer: 6,
          unit: "mol",
          hint: "Razón de coeficientes: 2 H₂O por cada 1 O₂.",
          why: "3 mol O₂ × (2 mol H₂O / 1 mol O₂) = 6 mol H₂O.",
          commonMistakes: [{ value: 1.5, why: "Invertiste la razón: el coeficiente del compuesto que buscas va arriba." }],
        },
      ],
    },
    {
      id: "qui-gases",
      title: "Gases ideales",
      summary: "PV = nRT y cómo se relacionan presión, volumen y temperatura.",
      difficulty: 2,
      hard: true,
      minutes: 30,
      keyFormula: "PV = nRT",
      theory: [
        "P en atm, V en L, T en kelvin (¡siempre!) y R = 0.082 atm·L/(mol·K).",
        "A temperatura constante, P y V son inversamente proporcionales (Boyle). A presión constante, V y T son proporcionales (Charles).",
      ],
      deep: {
        origin: "Une tres leyes experimentales (Boyle, Charles y Avogadro) en una sola: V ∝ nT/P. La constante de proporcionalidad es R.",
        why: "Las moléculas chocan contra las paredes: más moléculas (n) o más rápidas (T) → más choques → más presión, a menos que el volumen crezca y diluya los choques.",
        useFor: "Neumáticos, tanques de gas, airbags, compresores y motores de combustión.",
      },
      videos: [{ title: "Ley de los gases ideales", channel: "Breaking Vlad", duration: "13:12", query: "ley de gases ideales ejercicios" }],
      exercises: [
        {
          id: "gas-1",
          type: "choice",
          prompt: "Si duplicas la temperatura (en K) a volumen constante, la presión…",
          options: [
            { text: "Se duplica", correct: true, why: "P = nRT/V: con n y V fijos, P es directamente proporcional a T." },
            { text: "Se reduce a la mitad", why: "Eso pasaría si duplicaras el volumen a T constante." },
            { text: "No cambia", why: "Las moléculas más rápidas golpean más fuerte las paredes." },
          ],
        },
      ],
    },
    {
      id: "qui-ph",
      title: "Ácidos, bases y pH",
      summary: "Medir qué tan ácida o básica es una sustancia y neutralizarla.",
      difficulty: 2,
      minutes: 30,
      keyFormula: "pH = −log[H⁺]",
      theory: [
        "Un ácido libera iones H⁺ en agua; una base libera OH⁻ (o capta H⁺). El pH mide la concentración de H⁺ en una escala que normalmente va de 0 a 14.",
        "pH 7 es neutro (agua pura a 25 °C); menos de 7 es ácido y más de 7 es básico. Como es logarítmico, cada unidad de pH es 10 veces más (o menos) ácida.",
        "En una neutralización, ácido + base → sal + agua. Los indicadores (como el repollo morado o la fenolftaleína) cambian de color según el pH.",
      ],
      videos: [{ title: "pH explicado fácil", channel: "Breaking Vlad", duration: "11:45", query: "que es el pH escala acidos bases" }],
      exercises: [
        {
          id: "ph-1",
          type: "numeric",
          prompt: "Una solución tiene [H⁺] = 0,001 mol/L. ¿Cuál es su pH?",
          answer: 3,
          hint: "0,001 = 10⁻³.",
          why: "pH = −log(10⁻³) = 3: ácida.",
          commonMistakes: [{ value: -3, why: "Falta el signo menos de la fórmula: pH = −log[H⁺]." }],
        },
        {
          id: "ph-2",
          type: "choice",
          prompt: "Un jugo de pH 3 comparado con uno de pH 5 es…",
          options: [
            { text: "2 veces más ácido", why: "La escala es logarítmica, no lineal." },
            { text: "100 veces más ácido", correct: true, why: "Dos unidades = 10 × 10 = 100 veces más H⁺." },
            { text: "Menos ácido", why: "Menor pH significa más ácido." },
          ],
        },
      ],
    },
  ],
};
