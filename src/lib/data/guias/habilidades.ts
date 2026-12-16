import type { Guide } from "./types";

export const GRAFICAS: Guide = {
  id: "leer-graficas",
  title: "Cómo leer gráficas",
  subtitle: "Ejes, pendiente, área, tipos de curvas y escalas",
  icon: "chart",
  minutes: 14,
  color: "#D9B46B",
  sections: [
    {
      id: "ejes",
      title: "Primero, los ejes",
      blocks: [
        {
          t: "list",
          items: [
            "Lee qué magnitud hay en cada eje y en qué unidades (t en s, x en m…).",
            "El eje horizontal suele ser la causa (lo que controlas, a menudo el tiempo); el vertical, el efecto.",
            "Mira la escala: ¿cada cuadro vale 1, 10 o 100? ¿Empieza en cero?",
          ],
        },
        { t: "tip", text: "Antes de mirar la curva pregúntate: «si me muevo a la derecha en el eje x, ¿qué pasa con y?»." },
      ],
    },
    {
      id: "pendiente",
      title: "La pendiente: qué tan rápido cambia",
      blocks: [
        { t: "svg", id: "pendiente", caption: "Pendiente = cuánto sube ÷ cuánto avanza." },
        { t: "formula", text: "m = Δy / Δx = (y₂ − y₁) / (x₂ − x₁)" },
        { t: "example", title: "Gráfica posición–tiempo", steps: ["Entre t = 1 s y t = 3 s, x pasa de 2 m a 8 m.", "Δx = 6 m, Δt = 2 s.", "Pendiente = 6/2 = 3."], result: "La pendiente es la velocidad: 3 m/s. Sus unidades son (unidades de y) / (unidades de x)." },
      ],
    },
    {
      id: "area",
      title: "El área bajo la curva",
      blocks: [
        { t: "svg", id: "area", caption: "Área de una gráfica v–t = distancia recorrida." },
        { t: "p", text: "Si multiplicar las unidades de los dos ejes da algo con sentido, el área tiene significado. En v–t: (m/s)·s = m, la distancia. En potencia–tiempo: W·s = J, la energía." },
      ],
    },
    {
      id: "tipos",
      title: "Formas típicas",
      blocks: [
        { t: "svg", id: "tipos-graficas", caption: "Lineal, cuadrática y exponencial." },
        {
          t: "table",
          head: ["Forma", "Ecuación", "Ejemplo"],
          rows: [
            ["Recta", "y = m·x + b", "MRU, ley de Ohm"],
            ["Parábola", "y = a·x²", "caída libre, MRUV"],
            ["Exponencial", "y = a·eᵏˣ", "carga de un capacitor, poblaciones"],
            ["Hipérbola", "y = k / x", "I = V/R con V fija"],
          ],
        },
      ],
    },
    {
      id: "log",
      title: "Escalas logarítmicas",
      blocks: [
        { t: "p", text: "En una escala logarítmica cada marca vale 10 veces la anterior (1, 10, 100, 1000…). Sirven cuando los datos abarcan muchos órdenes de magnitud, como el pH, los decibeles o la respuesta en frecuencia de un circuito." },
        { t: "tip", text: "En escala log, una exponencial se ve como una recta. Si ves una recta en papel log, el fenómeno es exponencial." },
      ],
    },
    {
      id: "xt-vt",
      title: "Gráficas x–t y v–t",
      blocks: [
        { t: "svg", id: "xt-vt", caption: "El mismo movimiento contado de dos formas." },
        {
          t: "list",
          items: [
            "x–t recta inclinada → velocidad constante (MRU).",
            "x–t curva que se empina → acelera.",
            "v–t horizontal → velocidad constante; v–t inclinada → aceleración constante (la pendiente es a).",
            "x–t horizontal → está quieto. v–t en cero → está quieto.",
          ],
        },
      ],
    },
  ],
  cheat: [
    ["Pendiente", "Δy / Δx"],
    ["Pendiente x–t", "velocidad"],
    ["Pendiente v–t", "aceleración"],
    ["Área v–t", "distancia"],
    ["Área P–t", "energía"],
    ["Recta", "y = mx + b"],
    ["Parábola", "y = ax²"],
    ["Exponencial", "y = a·eᵏˣ"],
    ["Escala log", "cada marca ×10"],
  ],
  quiz: [
    { id: "gr1", kind: "choice", q: "En una gráfica x–t, la pendiente representa…", options: ["la aceleración", "la velocidad", "la distancia"], correct: 1, why: "Δx/Δt es velocidad." },
    { id: "gr2", kind: "num", q: "Una recta pasa por (0, 2) y (4, 10). ¿Pendiente?", answer: 2, why: "(10 − 2) / (4 − 0) = 8/4 = 2." },
    { id: "gr3", kind: "choice", q: "El área bajo una gráfica v–t es…", options: ["la aceleración", "la distancia recorrida", "el tiempo"], correct: 1, why: "(m/s) · s = m: distancia." },
    { id: "gr4", kind: "num", q: "v = 4 m/s constante durante 5 s. ¿Área bajo v–t (m)?", answer: 20, unit: "m", why: "Rectángulo: 4 · 5 = 20 m." },
    { id: "gr5", kind: "choice", q: "La caída libre en una gráfica x–t tiene forma de…", options: ["recta", "parábola", "hipérbola"], correct: 1, why: "x = ½·g·t²: cuadrática → parábola." },
    { id: "gr6", kind: "choice", q: "Una gráfica v–t horizontal significa…", options: ["está quieto", "velocidad constante", "acelera"], correct: 1, why: "v no cambia: velocidad constante (cero solo si la recta está en v = 0)." },
    { id: "gr7", kind: "num", q: "En escala log, después de 1, 10 y 100 viene…", answer: 1000, why: "Cada marca multiplica por 10." },
    { id: "gr8", kind: "choice", q: "I = V/R con V fija, graficando I contra R, da una…", options: ["recta", "hipérbola", "parábola"], correct: 1, why: "y = k/x es una hipérbola: baja cada vez más lento." },
    { id: "gr9", kind: "num", q: "v–t pasa de 2 m/s a 8 m/s en 3 s. ¿Aceleración (m/s²)?", answer: 2, unit: "m/s²", why: "Pendiente = (8 − 2)/3 = 2 m/s²." },
  ],
};

export const ESTUDIAR: Guide = {
  id: "como-estudiar",
  title: "Cómo estudiar ingeniería",
  subtitle: "Técnicas con evidencia y cómo aprovechar Lumen",
  icon: "brain",
  minutes: 10,
  color: "#A3B18A",
  sections: [
    {
      id: "recuerdo",
      title: "Recuerdo activo",
      blocks: [
        { t: "p", text: "Releer se siente productivo pero se olvida rápido. Recordar sin mirar (responder, explicar, escribir de memoria) es lo que fortalece la memoria." },
        {
          t: "list",
          items: [
            "Cierra el apunte y escribe lo que recuerdas. Después compara.",
            "Explica el tema en voz alta como si se lo enseñaras a alguien.",
            "Usa preguntas: los Repasos Flash y los tests de estas guías son recuerdo activo.",
          ],
        },
      ],
    },
    {
      id: "espaciado",
      title: "Repetición espaciada",
      blocks: [
        { t: "svg", id: "olvido", caption: "Cada repaso a tiempo hace que la curva del olvido caiga más lento." },
        { t: "p", text: "Repasar un poco varios días seguidos vence a estudiar todo de una vez la noche anterior. Lumen mezcla preguntas de temas anteriores en los Repasos Flash justamente por esto." },
        { t: "table", head: ["Repaso", "Cuándo"], rows: [["1º", "el mismo día"], ["2º", "al día siguiente"], ["3º", "a los 3 días"], ["4º", "a la semana"], ["5º", "antes del examen"]] },
      ],
    },
    {
      id: "pomodoro",
      title: "Pomodoro y descansos",
      blocks: [
        { t: "svg", id: "pomodoro", caption: "25 min de foco + 5 de descanso; cada 4 bloques, un descanso largo." },
        { t: "list", items: ["Un solo objetivo por bloque («resolver 3 ejercicios de Ohm»).", "Celular lejos o en modo enfoque.", "En el descanso, levántate: agua, estirarte, mirar lejos."] },
      ],
    },
    {
      id: "resolver",
      title: "Resuelve antes de mirar la solución",
      blocks: [
        {
          t: "example",
          title: "Método para cualquier ejercicio",
          steps: ["Lee y anota datos con unidades.", "Dibuja la situación (diagrama, circuito, triángulo).", "Escribe la fórmula y despeja ANTES de poner números.", "Calcula y revisa las unidades.", "Pregúntate: ¿el resultado tiene sentido? (¿un auto a 3000 m/s?)."],
          result: "Si te trabas, mira solo la pista. Equivocarte y entender por qué enseña más que copiar la solución.",
        },
      ],
    },
    {
      id: "lumen",
      title: "Cómo usar Lumen",
      blocks: [
        {
          t: "list",
          items: [
            "Antes de un tema: un Repaso Flash de 2 minutos para activar la memoria.",
            "Lección animada → laboratorio (cambia valores y predice antes de mover el control) → ejemplo práctico → ejercicios.",
            "Usa la Explicación profunda cuando algo «no te cierra».",
            "Agrega tus exámenes: Lumen arma el plan y te recuerda.",
            "Escribe en el Diario qué entendiste y qué te costó: es recuerdo activo y te ayuda a ver tu avance.",
          ],
        },
      ],
    },
  ],
  cheat: [
    ["Releer", "poco efectivo solo"],
    ["Recuerdo activo", "responder sin mirar"],
    ["Espaciado", "repasar varios días"],
    ["Pomodoro", "25 + 5 min"],
    ["Ejercicios", "intentar antes de mirar"],
    ["Revisar", "unidades y sentido común"],
    ["Lumen", "Flash → lección → lab → ejercicios"],
  ],
  quiz: [
    { id: "es1", kind: "choice", q: "¿Qué técnica fortalece más la memoria?", options: ["Releer el apunte varias veces", "Intentar recordar sin mirar", "Subrayar todo"], correct: 1, why: "El recuerdo activo obliga al cerebro a reconstruir la información." },
    { id: "es2", kind: "choice", q: "Para un examen en 10 días, es mejor…", options: ["estudiar 8 horas la noche anterior", "estudiar un poco varios días y repasar", "estudiar solo el día 1"], correct: 1, why: "La repetición espaciada vence a la «maratón» final." },
    { id: "es3", kind: "num", q: "¿Cuántos minutos dura un bloque Pomodoro clásico de foco?", answer: 25, unit: "min", why: "25 minutos de foco y 5 de descanso." },
    { id: "es4", kind: "choice", q: "Al resolver un ejercicio, ¿cuándo pones los números?", options: ["Al principio", "Después de despejar la fórmula", "Nunca"], correct: 1, why: "Despejar primero reduce errores y deja ver si la fórmula es la correcta." },
    { id: "es5", kind: "choice", q: "Obtienes que un auto va a 3000 m/s. ¿Qué haces?", options: ["Lo entrego así", "Reviso: no tiene sentido", "Redondeo"], correct: 1, why: "3000 m/s son 10 800 km/h: seguro hay un error de unidades o de despeje." },
    { id: "es6", kind: "choice", q: "Los Repasos Flash de Lumen incluyen temas anteriores para…", options: ["confundirte", "aplicar repetición espaciada", "hacerlos más largos"], correct: 1, why: "Repasar lo anterior a intervalos evita que se olvide." },
    { id: "es7", kind: "choice", q: "En un laboratorio de Lumen, lo más útil es…", options: ["mover controles al azar", "predecir qué pasará antes de mover el control", "solo mirar la fórmula"], correct: 1, why: "Predecir y comprobar es recuerdo activo: si fallas la predicción, aprendes algo." },
    { id: "es8", kind: "choice", q: "En el descanso del Pomodoro conviene…", options: ["revisar redes sociales", "levantarse, tomar agua y estirarse", "seguir estudiando"], correct: 1, why: "Un descanso físico recupera la atención para el siguiente bloque." },
  ],
};
