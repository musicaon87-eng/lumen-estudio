import type { TopicExtras } from "@/lib/types";
import { fx, F, arrow, axes, box, plot, txt } from "./helpers";

export const FISICA: Record<string, TopicExtras> = {
  "fis-unidades": {
    example: {
      title: "¿El camión cabe en la rampa a tiempo?",
      situation: "Un manual dice que la banda transportadora va a 72 km/h, pero tu cálculo de tiempos está en metros y segundos. ¿Cuántos m/s son?",
      steps: ["Escribir los factores de conversión: 1 km = 1000 m y 1 h = 3600 s.", "72 km/h × 1000 m/km × 1 h/3600 s.", "Las unidades km y h se cancelan, queda m/s.", "72 000 / 3600 = 20."],
      result: "La banda va a 20 m/s. Atajo: dividir km/h entre 3,6.",
    },
    lesson: [
      { title: "Unidades que se cancelan", keywords: ["factor de conversión", "cancelar"], say: "Para convertir, multiplicamos por fracciones que valen uno, como mil metros sobre un kilómetro. Las unidades repetidas arriba y abajo se cancelan.", clear: true, els: [box(18, 62, 84, 42, "72 km/h", "sky"), fx(arrow(108, 83, 206, 83, "accent", "× 1000 ÷ 3600"), { growX: true, dur: 0.9, delay: 0.6 }), fx(box(212, 62, 90, 42, "20 m/s", "lavender"), { pulse: true, delay: 1.5 }), txt(160, 140, "atajo: km/h ÷ 3,6 = m/s", "terra", 11), F(["72 km/h", "sky", "dato"], " × ", ["1000 m/1 km", "accent", "km se cancela"], " × ", ["1 h/3600 s", "terra", "h se cancela"], " = ", ["20 m/s", "lavender", "resultado"])] },
      { title: "Vectores: tienen dirección", keywords: ["escalar", "vector", "componentes"], say: "Un vector tiene tamaño y dirección. Lo descomponemos en una parte horizontal, A coseno de theta, y una vertical, A seno de theta.", clear: true, els: [...axes({ ox: 60, oy: 165, sx: 1, sy: 1 }, 220, 100, "x", "y"), arrow(60, 165, 220, 80, "accent", "A"), fx({ t: "line", x1: 60, y1: 165, x2: 220, y2: 165, c: "sky", w: 2.4, label: "" }, { growX: true, dur: 0.9, delay: 0.8 }), txt(140, 178, "Ax = A·cos θ", "sky", 10), fx({ t: "line", x1: 220, y1: 165, x2: 220, y2: 80, c: "terra", dash: true, tag: "Ay = A·sen θ", tagX: 268, tagY: 125 }, { pulse: true, delay: 1.6 }), txt(90, 158, "θ", "dim", 11)] },
      { title: "Sumar vectores", keywords: ["sumar componentes", "Pitágoras"], say: "Para sumar vectores, suma todas las componentes x, luego todas las y, y recompón el resultado con Pitágoras.", clear: true, els: [...axes({ ox: 40, oy: 165, sx: 1, sy: 1 }, 260, 140, "x", "y"), arrow(40, 165, 130, 125, "lavender", "A₁"), arrow(130, 125, 230, 60, "lavender", "A₂"), fx({ t: "line", x1: 40, y1: 165, x2: 230, y2: 165, c: "sky", w: 3, label: "ΣAx" }, { growX: true, dur: 1, delay: 0.6 }), fx({ t: "line", x1: 230, y1: 165, x2: 230, y2: 60, c: "terra", w: 3, dash: true, tag: "ΣAy", tagX: 250, tagY: 118 }, { pulse: true, delay: 1.4 }), { t: "line", x1: 40, y1: 165, x2: 230, y2: 60, c: "accent", w: 2.6, arrow: true, tag: "resultante", tagX: 112, tagY: 100 }, fx({ t: "circle", cx: 40, cy: 165, r: 5, c: "accent", label: "R" }, { dx: 190, dy: -105, dur: 2.2, loop: true, delay: 1.8 }), F(["R", "accent", "resultante"], " = √(", ["ΣAx", "sky", "suma en x"], "² + ", ["ΣAy", "terra", "suma en y"], "²)")] },
    ],
  },

  "fis-cinematica": {
    example: {
      title: "¿Le da tiempo de frenar?",
      situation: "Un auto arranca desde el semáforo con aceleración de 2 m/s². El siguiente cruce está a 25 m. ¿Cuánto tarda en llegar y a qué velocidad?",
      steps: ["Datos: v₀ = 0, a = 2 m/s², x = 25 m.", "x = ½·a·t² → 25 = ½·2·t² → t² = 25.", "t = 5 s.", "v = a·t = 2·5 = 10 m/s."],
      result: "Llega al cruce en 5 s a 10 m/s (36 km/h).",
    },
    lesson: [
      { title: "MRU: velocidad constante", keywords: ["x = v·t", "recta"], say: "Si la velocidad no cambia, la posición crece igual cada segundo: la gráfica posición tiempo es una recta.", clear: true, els: [...axes({ ox: 40, oy: 170, sx: 50, sy: 20 }, 250, 105, "t", "x"), plot((t) => 1 * t, 0, 4.6, { ox: 40, oy: 170, sx: 50, sy: 20 }, "sky"), txt(118, 118, "MRU: recta", "sky", 11), fx({ t: "circle", cx: 40, cy: 170, r: 5, c: "sky", tag: "posición", tagAt: "t" }, { dx: 230, dy: -92, dur: 3, loop: true, ease: "linear" })] },
      { title: "MRUV: la velocidad cambia", keywords: ["aceleración", "parábola"], say: "Con aceleración constante, cada segundo se avanza más que el anterior: la gráfica es una parábola.", els: [plot((t) => 0.22 * t * t, 0, 4.6, { ox: 40, oy: 170, sx: 50, sy: 20 }, "terra"), txt(232, 150, "MRUV: parábola", "terra", 11), { t: "line", x1: 40, y1: 30, x2: 300, y2: 30, c: "dim" }, { t: "line", x1: 40, y1: 52, x2: 300, y2: 52, c: "dim" }, fx({ t: "rect", x: 40, y: 18, w: 22, h: 12, c: "sky", fill: true, r: 3, tag: "MRU", tagAt: "l" }, { dx: 236, dur: 3, loop: true, ease: "linear" }), fx({ t: "rect", x: 40, y: 40, w: 22, h: 12, c: "terra", fill: true, r: 3, tag: "MRUV", tagAt: "l" }, { dx: 236, dur: 3, loop: true, ease: "in" })] },
      { links: [{ part: 0, graph: "el área del triángulo bajo la recta: esa área es la distancia recorrida." }, { part: 2, graph: "el triángulo: su área es base por altura entre dos, por eso aparece el ½." }, { part: 3, graph: "la inclinación de la recta v = a·t: más aceleración, más empinada." }, { part: 4, graph: "la base (t) multiplicada por la altura (a·t): de ahí sale t al cuadrado." }], title: "De dónde sale el ½", keywords: ["área bajo v–t", "triángulo"], say: "La distancia es el área bajo la gráfica velocidad tiempo. Si la velocidad crece en línea recta, esa área es un triángulo: base por altura entre dos. De ahí sale el un medio.", clear: true, els: [F(["x", "terra", "distancia"], " = ", ["½", "gold", "área de triángulo"], ["a", "accent", "aceleración"], ["t²", "sky", "tiempo al cuadrado"]), ...axes({ ox: 60, oy: 170, sx: 1, sy: 1 }, 210, 95, "t", "v"), { t: "path", d: "M 60 170 L 240 170 L 240 85 Z", c: "gold", fill: true, tag: "área = distancia", tagX: 192, tagY: 155 }, txt(150, 182, "t", "dim", 10), fx({ t: "circle", cx: 60, cy: 170, r: 4.5, c: "accent", tag: "v = a·t", tagAt: "l" }, { dx: 180, dy: -85, dur: 2.4, loop: true, ease: "linear" })] },
    ],
  },

  "fis-newton": {
    example: {
      title: "Empujar el carrito del supermercado",
      situation: "Empujas un carrito de 20 kg con 60 N y la fricción de las ruedas opone 20 N. ¿Qué aceleración tiene?",
      steps: ["Dibujar el diagrama de cuerpo libre: 60 N hacia adelante, 20 N hacia atrás.", "Fuerza neta: 60 − 20 = 40 N.", "Segunda ley: a = ΣF / m = 40 / 20.", "a = 2 m/s²."],
      result: "El carrito acelera a 2 m/s². Si se llena (más masa), con la misma fuerza acelerará menos.",
    },
    lesson: [
      { title: "Diagrama de cuerpo libre", keywords: ["fuerzas", "flechas"], say: "Primero dibujamos el objeto y todas las fuerzas que actúan sobre él como flechas: peso, normal, empuje y fricción.", clear: true, els: [box(130, 95, 60, 45, "20 kg", "sky"), fx(arrow(190, 117, 260, 117, "accent", "F = 60 N"), { growX: true, dur: 0.7, delay: 0.8 }), fx(arrow(128, 117, 40, 117, "terra", "fricción 20 N"), { growX: true, dur: 0.7, delay: 1.2 }), arrow(160, 140, 160, 175, "dim", ""), txt(178, 172, "peso", "dim", 10), arrow(160, 95, 160, 64, "dim", ""), txt(182, 72, "normal", "dim", 10)] },
      {
        title: "Fuerza neta",
        keywords: ["ΣF", "restar opuestas"],
        say: "Las fuerzas en sentidos opuestos se restan. La normal y el peso se anulan; en horizontal quedan 60 menos 20: 40 newtons.",
        clear: true,
        els: [
          txt(160, 24, "Solo cuentan las fuerzas horizontales", "dim", 10),
          fx(arrow(40, 62, 250, 62, "accent", "empuje 60 N"), { growX: true, dur: 0.9 }),
          fx(arrow(250, 98, 180, 98, "terra", "fricción 20 N"), { growX: true, dur: 0.7, delay: 0.9 }),
          fx({ t: "line", x1: 180, y1: 66, x2: 180, y2: 150, c: "dim", dash: true }, { pulse: false, delay: 1.4 }),
          fx(arrow(40, 140, 180, 140, "lavender", "ΣF = 40 N"), { growX: true, dur: 1, delay: 1.7 }),
          F(["ΣF", "lavender", "fuerza neta"], " = ", ["60", "accent", "empuje"], " − ", ["20", "terra", "fricción"], " = 40 N"),
        ],
      },
      {
        title: "Segunda ley",
        keywords: ["F = m·a", "inercia"],
        say: "La fuerza neta produce una aceleración: a igual a fuerza entre masa. Con la misma fuerza, el carrito de 40 kilos acelera la mitad que el de 20: más masa, más inercia.",
        clear: true,
        els: [
          { t: "line", x1: 10, y1: 84, x2: 310, y2: 84, c: "dim" },
          { t: "line", x1: 10, y1: 160, x2: 310, y2: 160, c: "dim" },
          fx({ ...box(16, 50, 44, 34, "20 kg", "sky"), tag: "a = 2 m/s²", tagAt: "b" }, { dx: 236, dur: 2.6, ease: "in", loop: true, delay: 0.3 }),
          fx(arrow(60, 67, 92, 67, "accent", "40 N"), { dx: 236, dur: 2.6, ease: "in", loop: true, delay: 0.3 }),
          fx({ ...box(16, 118, 56, 42, "40 kg", "terra"), tag: "a = 1 m/s²", tagAt: "b" }, { dx: 118, dur: 2.6, ease: "in", loop: true, delay: 0.3 }),
          fx(arrow(72, 139, 104, 139, "accent", "40 N"), { dx: 118, dur: 2.6, ease: "in", loop: true, delay: 0.3 }),
          F(["ΣF", "lavender", "fuerza neta (N)"], " = ", ["m", "sky", "masa (kg): inercia"], " · ", ["a", "accent", "aceleración (m/s²)"]),
        ],
        links: [
          { part: 0, graph: "es la flecha verde de 40 N: la misma en los dos carritos." },
          { part: 2, graph: "son los carritos: el de 20 kg (azul) y el de 40 kg." },
          { part: 4, graph: "es qué tan rápido gana velocidad cada carrito: el liviano llega más lejos." },
        ],
      },
      {
        title: "De dónde sale",
        keywords: ["momentum", "p = m·v"],
        say: "Newton la escribió como el cambio del momentum en el tiempo. Si la masa no cambia, ese cambio es masa por el cambio de velocidad: masa por aceleración.",
        clear: true,
        els: [
          { t: "line", x1: 10, y1: 120, x2: 310, y2: 120, c: "dim" },
          fx({ t: "circle", cx: 30, cy: 104, r: 15, c: "sky", fill: true, label: "m" }, { dx: 230, dur: 2.8, ease: "in", loop: true, delay: 0.3 }),
          fx(arrow(48, 104, 62, 104, "lavender", "v"), { dx: 230, dur: 2.8, ease: "in", loop: true, delay: 0.3 }),
          fx(arrow(30, 150, 280, 150, "sky", "p = m·v crece"), { growX: true, dur: 2.8, ease: "in", loop: true, delay: 0.3 }),
          F(["F", "lavender"], " = ", ["Δ(m·v)", "sky", "cambio de momentum"], " / ", ["Δt", "dim", "tiempo"], " = m·", ["Δv/Δt", "accent", "= a"]),
        ],
      },
    ],
  },

  "fis-energia": {
    example: {
      title: "La montaña rusa",
      situation: "Un carrito de montaña rusa se suelta desde 5 m de altura sin fricción. ¿Con qué velocidad pasa por el punto más bajo? (g = 10 m/s²)",
      steps: ["Arriba: toda la energía es potencial, mgh.", "Abajo: toda es cinética, ½mv².", "Igualar: mgh = ½mv² → la masa se cancela.", "v = √(2gh) = √(100) = 10 m/s."],
      result: "Pasa a 10 m/s, sin importar cuánto pese el carrito.",
    },
    lesson: [
      { title: "Energía que se transforma", keywords: ["potencial", "cinética"], say: "Arriba, el carrito tiene energía potencial por su altura. Al bajar, esa energía se transforma en cinética, en velocidad.", clear: true, els: [{ t: "path", d: "M 20 80 Q 90 80 140 160 Q 170 175 200 160 Q 250 120 300 100", c: "dim", w: 2.5, tag: "riel", tagX: 262, tagY: 106 }, fx({ t: "circle", cx: 30, cy: 72, r: 8, c: "terra", label: "Ep = mgh" }, { pulse: true, delay: 0.6 }), fx({ t: "circle", cx: 172, cy: 160, r: 8, c: "accent", label: "Ec = ½mv²" }, { pulse: true, delay: 1.4 }), { ...arrow(50, 85, 150, 150, "lavender"), tag: "se transforma", tagX: 130, tagY: 110 }, { t: "line", x1: 10, y1: 80, x2: 10, y2: 168, c: "dim", dash: true, label: "" }, txt(18, 126, "h", "dim", 11, "start")] },
      { title: "Conservación", keywords: ["Ec + Ep = constante"], say: "Sin fricción, la suma de energía cinética y potencial nunca cambia: lo que se pierde en altura se gana en velocidad.", els: [{ t: "rect", x: 182, y: 22, w: 120, h: 14, c: "terra", fill: true, r: 3, tag: "Ep", tagAt: "l" }, fx({ t: "rect", x: 182, y: 22, w: 120, h: 14, c: "accent", fill: true, r: 3 }, { growX: true, dur: 2.4, loop: true, ease: "in" }), { t: "rect", x: 179, y: 19, w: 126, h: 20, c: "lavender", r: 5 }, txt(242, 52, "Ep → Ec · el total no cambia", "lavender", 9), fx({ t: "circle", cx: 172, cy: 160, r: 11, c: "accent", hollow: true, tag: "v máxima", tagAt: "r" }, { pulse: true, delay: 0.8 }), F(["mgh", "terra", "energía arriba"], " = ", ["½mv²", "accent", "energía abajo"], "  →  v = ", ["√(2gh)", "lavender", "la masa se cancela"])] },
      { title: "Trabajo", keywords: ["W = F·d", "transferir energía"], say: "El trabajo es la energía que entrega una fuerza al mover algo una distancia. Solo cuenta la parte de la fuerza en la dirección del movimiento.", clear: true, els: [F(["W", "lavender", "trabajo (J)"], " = ", ["F", "accent", "fuerza"], " · ", ["d", "sky", "distancia"], " · ", ["cos θ", "terra", "parte útil"]), { ...box(80, 110, 50, 35, "", "sky"), tag: "caja", tagAt: "t" }, arrow(105, 127, 200, 85, "accent", "F"), { t: "line", x1: 105, y1: 127, x2: 200, y2: 127, c: "terra", dash: true, tag: "parte útil", tagAt: "r" }, fx(arrow(135, 160, 260, 160, "sky", "d"), { growX: true, dur: 1.4, delay: 0.6 })] },
    ],
  },
};
