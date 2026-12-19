import type { Subject } from "@/lib/types";

export const fisica: Subject = {
  id: "fisica",
  name: "Física",
  tagline: "Por qué las cosas se mueven",
  accent: "#3F6B93",
  icon: "atom",
  topics: [
    {
      id: "fis-unidades",
      title: "Unidades y vectores",
      summary: "Sistema Internacional, conversiones y magnitudes con dirección.",
      difficulty: 1,
      minutes: 20,
      theory: [
        "El SI usa metro (m), kilogramo (kg), segundo (s), ampere (A), kelvin (K), mol y candela. Todas las demás unidades se derivan de estas: 1 N = 1 kg·m/s².",
        "Una magnitud escalar solo tiene valor (masa, temperatura). Una vectorial tiene valor, dirección y sentido (fuerza, velocidad).",
        "Para sumar vectores, descompón cada uno en x e y: Ax = A·cosθ, Ay = A·senθ. Suma componentes y recompón con Pitágoras.",
      ],
      videos: [{ title: "Descomposición de vectores fácil", channel: "Profesor Sergio Llanos", duration: "11:20", query: "sergio llanos descomposicion de vectores" }],
      exercises: [
        {
          id: "uni-1",
          type: "numeric",
          prompt: "Convierte 72 km/h a m/s.",
          answer: 20,
          unit: "m/s",
          hint: "Divide entre 3.6 (porque 1000 m / 3600 s).",
          why: "72 km/h × (1000 m / 1 km) × (1 h / 3600 s) = 20 m/s. El atajo ÷3.6 sale de 3600/1000.",
          commonMistakes: [{ value: 259.2, why: "Multiplicaste por 3.6: eso convierte de m/s a km/h, al revés." }],
        },
        {
          id: "uni-2",
          type: "numeric",
          prompt: "Un vector de 10 N forma 90° con el eje x. ¿Cuánto vale su componente x?",
          answer: 0,
          unit: "N",
          hint: "cos 90° = ?",
          why: "Fx = 10·cos90° = 0. El vector apunta totalmente hacia arriba, no tiene proyección horizontal.",
        },
      ],
    },
    {
      id: "fis-cinematica",
      title: "Cinemática (MRU y MRUV)",
      summary: "Describir el movimiento: posición, velocidad y aceleración.",
      difficulty: 2,
      minutes: 30,
      keyFormula: "x = x₀ + v₀t + ½at²",
      theory: [
        "MRU: velocidad constante, x = x₀ + vt. La gráfica x–t es una recta.",
        "MRUV: aceleración constante. v = v₀ + at y x = x₀ + v₀t + ½at². La gráfica x–t es una parábola.",
        "La caída libre es un MRUV con a = −g ≈ −9.8 m/s² (tomando hacia arriba como positivo).",
      ],
      videos: [{ title: "MRUV con ejemplos de examen", channel: "Profesor Sergio Llanos", duration: "16:44", query: "sergio llanos mruv ejercicios" }],
      exercises: [
        {
          id: "cin-1",
          type: "numeric",
          prompt: "Un auto parte del reposo con a = 2 m/s². ¿Qué distancia recorre en 5 s?",
          answer: 25,
          unit: "m",
          hint: "x = ½at² porque v₀ = 0.",
          why: "x = ½·2·5² = 25 m. Sin el ½ obtendrías el doble: ese ½ sale del área del triángulo en la gráfica v–t.",
          commonMistakes: [
            { value: 50, why: "Olvidaste el ½. Viene del área del triángulo bajo la recta v = at." },
            { value: 10, why: "10 m/s es la velocidad final (v = at), no la distancia." },
          ],
        },
      ],
    },
    {
      id: "fis-newton",
      title: "Leyes de Newton",
      summary: "Fuerza, masa y aceleración: la base de toda la mecánica.",
      difficulty: 3,
      hard: true,
      minutes: 40,
      visual: "newton",
      keyFormula: "ΣF = m·a",
      theory: [
        "1ª ley (inercia): si la fuerza neta es cero, el objeto mantiene su velocidad (reposo incluido).",
        "2ª ley: la fuerza neta produce una aceleración proporcional: ΣF = m·a. Siempre empieza con un diagrama de cuerpo libre.",
        "3ª ley: las fuerzas vienen en pares acción-reacción, iguales y opuestas, aplicadas sobre cuerpos distintos.",
      ],
      deep: {
        origin:
          "Newton la formuló como «el cambio del momentum es proporcional a la fuerza»: F = Δ(mv)/Δt. Si la masa es constante, Δ(mv)/Δt = m·Δv/Δt = m·a. Así aparece la versión que usas.",
        why:
          "La masa mide la «resistencia» a cambiar de velocidad (inercia). Con la misma fuerza, el doble de masa da la mitad de aceleración. Por eso la relación es lineal: a = F/m. Mueve los controles del simulador y observa cómo la flecha de aceleración crece con F y se encoge con m.",
        useFor:
          "Dimensionar motores y frenos, calcular tensiones en cables, diseñar estructuras (ΣF = 0), entender cinturones de seguridad y airbags (reducir a aumentando el tiempo de frenado).",
        formula: "F = dp/dt = m·a",
      },
      videos: [
        { title: "Diagramas de cuerpo libre sin errores", channel: "Profesor Sergio Llanos", duration: "14:10", query: "diagrama de cuerpo libre ejercicios" },
        { title: "Las 3 leyes de Newton con experimentos", channel: "Khan Academy Español", duration: "10:05", query: "khan academy leyes de newton" },
      ],
      exercises: [
        {
          id: "new-1",
          type: "numeric",
          prompt: "Empujas una caja de 20 kg con 60 N y la fricción es 20 N. ¿Aceleración (m/s²)?",
          answer: 2,
          unit: "m/s²",
          hint: "Fuerza NETA = 60 − 20.",
          why: "ΣF = 60 − 20 = 40 N. a = 40/20 = 2 m/s². La clave es restar la fricción antes de dividir.",
          commonMistakes: [
            { value: 3, why: "Usaste 60 N sin restar la fricción: la ley habla de la fuerza NETA." },
            { value: 4, why: "Sumaste la fricción. La fricción se opone al movimiento, por eso resta." },
          ],
        },
        {
          id: "new-2",
          type: "choice",
          prompt: "Un libro en reposo sobre la mesa: el par acción-reacción del peso es…",
          options: [
            { text: "La normal que ejerce la mesa", why: "Error clásico: ambas actúan sobre el libro, así que no son par acción-reacción (aunque se equilibren)." },
            { text: "La fuerza con que el libro atrae a la Tierra", correct: true, why: "La Tierra atrae al libro y el libro atrae a la Tierra: misma interacción, cuerpos distintos." },
            { text: "No tiene par", why: "Toda fuerza tiene su par según la 3ª ley." },
          ],
        },
      ],
    },
    {
      id: "fis-energia",
      title: "Trabajo y energía",
      summary: "Una forma más rápida de resolver problemas de movimiento.",
      difficulty: 3,
      hard: true,
      minutes: 35,
      keyFormula: "W = F·d·cosθ  ·  Ec = ½mv²",
      theory: [
        "El trabajo W = F·d·cosθ es la energía que una fuerza transfiere al desplazar un cuerpo.",
        "Energía cinética Ec = ½mv²; potencial gravitatoria Ep = mgh.",
        "Sin fricción, la energía mecánica se conserva: Ec + Ep = constante.",
      ],
      deep: {
        origin:
          "Combina ΣF = ma con v² = v₀² + 2ad. Multiplica por m/2: ½mv² − ½mv₀² = m·a·d = F·d. A la cantidad ½mv² se le llamó energía cinética y a F·d, trabajo.",
        why:
          "Porque solo reordenaste la 2ª ley de Newton eliminando el tiempo. Por eso con energía no necesitas saber cuánto dura el movimiento.",
        useFor: "Montañas rusas, frenado regenerativo, cálculo de potencia de motores, bombas de agua (subir masa a cierta altura).",
        formula: "W_neto = ΔEc",
      },
      videos: [{ title: "Conservación de la energía", channel: "Profesor Sergio Llanos", duration: "13:30", query: "conservacion de la energia mecanica ejercicios" }],
      exercises: [
        {
          id: "ene-1",
          type: "numeric",
          prompt: "Una pelota cae desde 5 m (sin fricción, g = 10 m/s²). ¿Velocidad al llegar al suelo (m/s)?",
          answer: 10,
          unit: "m/s",
          hint: "mgh = ½mv² → la masa se cancela.",
          why: "v = √(2gh) = √(100) = 10 m/s. La masa se cancela: por eso todos los objetos caen igual sin aire.",
          commonMistakes: [{ value: 100, why: "Falta la raíz: 100 es v², no v." }],
        },
      ],
    },
    {
      id: "fis-termo",
      title: "Termodinámica: calor y temperatura",
      summary: "Cuánta energía hace falta para calentar algo y qué pasa al hervir.",
      difficulty: 3,
      hard: true,
      minutes: 35,
      keyFormula: "Q = m·c·ΔT  ·  ΔU = Q − W",
      theory: [
        "La temperatura mide qué tan agitadas están las partículas; el calor (Q) es la energía que pasa de un cuerpo caliente a uno frío.",
        "Para calentar una sustancia sin que cambie de fase: Q = m·c·ΔT, donde c es el calor específico (agua: 4186 J/kg·°C, uno de los más altos).",
        "En un cambio de fase la temperatura NO sube: toda la energía rompe enlaces. Para hervir agua hace falta el calor latente L = 2,26 MJ/kg. La primera ley dice que la energía interna cambia según el calor que entra menos el trabajo que el sistema hace: ΔU = Q − W.",
      ],
      deep: {
        origin: "Joule midió (1845) que agitar agua con una paleta la calentaba siempre en la misma proporción: el calor es energía. De ahí sale que Q sea proporcional a la masa y al cambio de temperatura, con c como constante de cada material.",
        why: "Más masa significa más partículas que agitar; más ΔT, más agitación por partícula. El agua tiene un c alto porque sus puentes de hidrógeno «absorben» energía antes de que las moléculas se muevan más rápido.",
        useFor: "Dimensionar calentadores y calderas, refrigeración de motores y computadores, climatización de edificios y procesos industriales.",
        formula: "Q = m·c·ΔT  y  Q = m·L en un cambio de fase",
      },
      videos: [
        { title: "Calor específico y calor latente", channel: "Profesor Sergio Llanos", duration: "15:10", query: "calor especifico calor latente ejercicios" },
        { title: "Primera ley de la termodinámica", channel: "Khan Academy Español", duration: "11:30", query: "primera ley de la termodinamica explicacion" },
      ],
      exercises: [
        {
          id: "ter-1",
          type: "numeric",
          prompt: "¿Cuánto calor (en kJ) necesitas para calentar 2 kg de agua de 20 °C a 70 °C? (c = 4,186 kJ/kg·°C)",
          answer: 418.6,
          tolerance: 1,
          unit: "kJ",
          hint: "Q = m·c·ΔT con ΔT = 50 °C.",
          why: "Q = 2 · 4,186 · 50 = 418,6 kJ.",
          commonMistakes: [{ value: 586.04, why: "Usaste 70 °C en vez de ΔT = 70 − 20 = 50 °C." }],
        },
        {
          id: "ter-2",
          type: "choice",
          prompt: "Mientras el agua hierve a 100 °C y sigues calentando, su temperatura…",
          options: [
            { text: "Sigue subiendo", why: "No: la energía se usa en el cambio de fase (calor latente)." },
            { text: "Se mantiene en 100 °C", correct: true, why: "Toda la energía convierte líquido en vapor; la temperatura no cambia hasta que se evapora toda el agua." },
            { text: "Baja", why: "Al recibir energía no puede bajar." },
          ],
        },
      ],
    },
  ],
};
