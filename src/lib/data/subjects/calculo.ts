import type { Subject } from "@/lib/types";

export const calculo: Subject = {
  id: "calculo",
  name: "Cálculo",
  tagline: "El lenguaje del cambio",
  accent: "#3E7D6B",
  icon: "sigma",
  topics: [
    {
      id: "calc-limites",
      title: "Límites",
      summary: "Qué valor «se acerca» una función cuando x se aproxima a un punto.",
      difficulty: 2,
      minutes: 25,
      keyFormula: "lím₍ₓ→ₐ₎ f(x) = L",
      theory: [
        "Un límite describe hacia dónde tiende f(x) cuando x se acerca a un valor a, sin importar lo que ocurra exactamente en a. La función puede incluso no estar definida ahí.",
        "Para calcularlo, primero sustituye directamente. Si obtienes una indeterminación como 0/0, factoriza, racionaliza o simplifica la expresión y vuelve a sustituir.",
        "Los límites laterales (por izquierda y por derecha) deben coincidir para que el límite exista.",
      ],
      videos: [
        { title: "Límites: idea intuitiva desde cero", channel: "Julioprofe", duration: "12:40", query: "julioprofe limites introducción" },
        { title: "Indeterminación 0/0 por factorización", channel: "Math2me", duration: "8:15", query: "math2me limites factorizacion 0/0" },
      ],
      exercises: [
        {
          id: "lim-1",
          steps: ["Datos: queremos saber a qué valor se acerca (x² − 9)/(x − 3) cuando x se acerca a 3 (sin llegar a ser 3).", "Primero sustituimos x = 3: arriba 9 − 9 = 0 y abajo 3 − 3 = 0. Sale 0/0, que NO es un resultado: es una señal de que hay un factor escondido que se repite arriba y abajo.", "Factorizamos el numerador como diferencia de cuadrados: x² − 9 = (x − 3)(x + 3). Ahora la fracción es (x − 3)(x + 3)/(x − 3).", "Cancelamos (x − 3). Se puede porque en un límite x solo se acerca a 3, así que x − 3 nunca vale exactamente 0. Queda x + 3.", "Sustituimos de nuevo: 3 + 3 = 6. Comprobación rápida: con x = 3,01 la fracción original da 6,01, muy cerca de 6. El límite es 6."],
          type: "numeric",
          prompt: "Calcula lím (x→3) de (x² − 9)/(x − 3).",
          answer: 6,
          hint: "Sustituir da 0/0. Factoriza x² − 9 como diferencia de cuadrados.",
          why: "(x² − 9)/(x − 3) = (x − 3)(x + 3)/(x − 3) = x + 3. Al sustituir x = 3 obtienes 6. La división por (x − 3) es válida porque en el límite x ≠ 3.",
          commonMistakes: [
            { value: 0, why: "0/0 no es 0: es una indeterminación, una señal de que hay que simplificar antes de sustituir." },
            { value: 3, why: "Cancelaste (x − 3) pero sustituiste en x en lugar de en x + 3." },
          ],
        },
        {
          id: "lim-2",
          steps: ["El límite pregunta a qué ÚNICO valor se acerca la función cuando x se acerca al punto, venga desde donde venga.", "Por la izquierda la función se acerca a 2 y por la derecha a 5: en la gráfica hay un salto, los dos lados no se encuentran.", "Como no hay un solo valor al que lleguen ambos lados, la respuesta correcta es «no existe».", "Promediar (3,5) no sirve porque la función nunca se acerca a 3,5; y ningún lado «manda» sobre el otro: los dos tienen que coincidir."],
          type: "choice",
          prompt: "Si el límite por la izquierda es 2 y por la derecha es 5, el límite…",
          options: [
            { text: "Es 3.5 (el promedio)", why: "No se promedian: el límite exige un único valor al que se acerquen ambos lados." },
            { text: "No existe", correct: true, why: "Correcto: los límites laterales deben coincidir. Aquí hay un «salto» en la gráfica." },
            { text: "Es 5, porque manda la derecha", why: "Ningún lado tiene prioridad; ambos deben dar el mismo valor." },
          ],
        },
      ],
    },
    {
      id: "calc-derivadas",
      title: "La derivada",
      summary: "La pendiente de la recta tangente: la rapidez instantánea del cambio.",
      difficulty: 3,
      hard: true,
      minutes: 35,
      visual: "tangente",
      keyFormula: "f′(x) = lím₍ₕ→₀₎ [f(x + h) − f(x)] / h",
      theory: [
        "La derivada f′(x) mide cuánto cambia f cuando x cambia un poquito. Geométricamente es la pendiente de la recta tangente a la curva en ese punto.",
        "Se obtiene como el límite del cociente incremental: tomas dos puntos de la curva, calculas la pendiente de la recta secante que los une y haces que el segundo punto se acerque al primero.",
        "Si f′(x) > 0 la función crece, si f′(x) < 0 decrece y si f′(x) = 0 la tangente es horizontal (posible máximo o mínimo).",
      ],
      deep: {
        origin:
          "Sale de la fórmula de pendiente que ya conoces: m = Δy/Δx. Entre los puntos (x, f(x)) y (x + h, f(x + h)) la pendiente es [f(x + h) − f(x)]/h. El problema es que con dos puntos solo tienes la recta secante, no la tangente. Solución: hacer h cada vez más pequeño. En el límite h → 0, la secante «se convierte» en tangente.",
        why:
          "Funciona porque las curvas suaves, vistas con suficiente zoom, parecen rectas. Al encoger h estás haciendo zoom: el pedacito de curva entre los dos puntos se vuelve casi recto y su pendiente se estabiliza en un valor fijo: la derivada.",
        useFor:
          "Velocidad (derivada de la posición), aceleración (derivada de la velocidad), optimizar costos o materiales (máximos y mínimos), corriente en un capacitor (i = C·dv/dt), sensibilidad de un sistema ante cambios.",
        formula: "f′(x) = lím₍ₕ→₀₎ Δy/Δx",
      },
      videos: [
        { title: "¿Qué es realmente una derivada? (visual)", channel: "3Blue1Brown Español", duration: "17:05", query: "3blue1brown español esencia del calculo derivada" },
        { title: "Derivada por definición paso a paso", channel: "Julioprofe", duration: "10:22", query: "julioprofe derivada por definicion" },
      ],
      exercises: [
        {
          id: "der-1",
          steps: ["Datos: f(x) = x² y nos piden la pendiente de la tangente en x = 3, es decir, f′(3).", "La derivada de x² es f′(x) = 2x (regla de la potencia: el 2 baja multiplicando y el exponente queda en 1).", "Si quieres verlo con la definición: [(3 + h)² − 9]/h = (6h + h²)/h = 6 + h, y cuando h → 0 queda 6.", "Evaluamos: f′(3) = 2·3 = 6. La tangente sube 6 unidades por cada unidad que avanza.", "Ojo: 9 es la altura f(3), no la pendiente. La pendiente dice qué tan inclinada está la curva, no qué tan alta."],
          type: "numeric",
          prompt: "Si f(x) = x², ¿cuál es la pendiente de la tangente en x = 3?",
          answer: 6,
          hint: "f′(x) = 2x. Evalúa en x = 3.",
          why: "Por definición: [(3 + h)² − 9]/h = (6h + h²)/h = 6 + h → 6 cuando h → 0. Es lo mismo que usar la regla f′(x) = 2x.",
          commonMistakes: [
            { value: 9, why: "9 es f(3), el valor de la función (la altura), no la pendiente." },
            { value: 2, why: "2 es el coeficiente de 2x; falta multiplicar por x = 3." },
          ],
        },
        {
          id: "der-2",
          steps: ["s(t) dice dónde está la piedra en cada instante. Su derivada s′(t) mide qué tan rápido cambia esa posición.", "«Qué tan rápido cambia la posición» es justamente la velocidad, y como la derivada se calcula en un instante (h → 0), es la velocidad instantánea.", "La distancia total no es una derivada: se obtiene sumando (integrando) la rapidez en el tiempo.", "La aceleración es el cambio de la velocidad, o sea, derivar dos veces: s″(t). Por eso la correcta es «velocidad instantánea»."],
          type: "choice",
          prompt: "Una piedra tiene posición s(t). ¿Qué representa s′(t)?",
          options: [
            { text: "La distancia total recorrida", why: "Eso sería el área bajo |v(t)|, no la derivada." },
            { text: "La velocidad instantánea", correct: true, why: "Exacto: la derivada de la posición es la tasa de cambio de la posición respecto al tiempo." },
            { text: "La aceleración", why: "La aceleración es la segunda derivada s″(t), es decir, la derivada de la velocidad." },
          ],
        },
        {
          id: "der-3",
          steps: ["La derivada f′(x) es la pendiente de la recta tangente en ese punto.", "Si f′(x) = 0, la tangente tiene pendiente cero: no sube ni baja, así que es horizontal.", "Una recta vertical tendría pendiente «infinita» (no definida), no cero; y la tangente sí existe, solo que está plana.", "Por eso estos puntos son candidatos a máximos o mínimos: en la cima o el fondo de una curva suave la tangente queda horizontal."],
          type: "choice",
          prompt: "En un punto donde f′(x) = 0, la recta tangente es…",
          options: [
            { text: "Vertical", why: "Una tangente vertical tendría pendiente infinita (no definida), no cero." },
            { text: "Horizontal", correct: true, why: "Pendiente cero = recta horizontal. Son candidatos a máximos o mínimos." },
            { text: "Inexistente", why: "Sí existe; simplemente no está inclinada." },
          ],
        },
      ],
    },
    {
      id: "calc-reglas",
      title: "Reglas de derivación",
      summary: "Atajos para derivar sin usar la definición cada vez.",
      difficulty: 2,
      minutes: 30,
      keyFormula: "d/dx [xⁿ] = n·xⁿ⁻¹",
      theory: [
        "Regla de la potencia: d/dx(xⁿ) = n·xⁿ⁻¹. La constante sale multiplicando: d/dx(c·f) = c·f′.",
        "Producto: (f·g)′ = f′g + fg′. Cociente: (f/g)′ = (f′g − fg′)/g².",
        "Regla de la cadena: (f(g(x)))′ = f′(g(x))·g′(x). Derivas «de afuera hacia adentro».",
      ],
      videos: [{ title: "Todas las reglas de derivación en 15 minutos", channel: "Math2me", duration: "15:30", query: "reglas de derivacion resumen" }],
      exercises: [
        {
          id: "reg-1",
          steps: ["Datos: f(x) = 4x³. Nos piden la derivada evaluada en x = 1, o sea f′(1).", "Regla de la potencia: el exponente 3 baja multiplicando y se le resta 1 → x³ pasa a 3x².", "La constante 4 se queda multiplicando: f′(x) = 4·3x² = 12x².", "Evaluamos en x = 1: 12·1² = 12.", "Comprobación: f(1) = 4 es la altura, no la pendiente; la pendiente (12) es mayor porque x³ crece rápido."],
          type: "numeric",
          prompt: "Deriva f(x) = 4x³ y evalúa en x = 1.",
          answer: 12,
          hint: "Baja el exponente multiplicando y réstale uno.",
          why: "f′(x) = 4·3x² = 12x². En x = 1: 12.",
          commonMistakes: [{ value: 4, why: "Evaluaste f(1) en lugar de f′(1)." }],
        },
        {
          id: "reg-2",
          steps: ["sen(3x) es una función dentro de otra: afuera está sen( ) y adentro está 3x. Eso pide la regla de la cadena.", "Derivamos la de afuera dejando igual la de adentro: la derivada de sen es cos, así que queda cos(3x).", "Multiplicamos por la derivada de la de adentro: la derivada de 3x es 3.", "Resultado: 3cos(3x). «cos(3x)» olvida multiplicar por 3, y el signo menos solo aparece al derivar coseno, no seno."],
          type: "choice",
          prompt: "¿Cuál es la derivada de sen(3x)?",
          options: [
            { text: "cos(3x)", why: "Falta la regla de la cadena: hay que multiplicar por la derivada de 3x." },
            { text: "3cos(3x)", correct: true, why: "Derivada de afuera cos(3x) por la de adentro 3." },
            { text: "−3cos(3x)", why: "El signo negativo aparece al derivar coseno, no seno." },
          ],
        },
      ],
    },
    {
      id: "calc-integrales",
      title: "La integral definida",
      summary: "Sumar infinitos rectángulos para obtener un área.",
      difficulty: 3,
      hard: true,
      minutes: 40,
      visual: "area",
      keyFormula: "∫ₐᵇ f(x) dx = F(b) − F(a)",
      theory: [
        "La integral definida ∫ₐᵇ f(x)dx representa el área con signo entre la curva y el eje x, desde a hasta b.",
        "Se aproxima con sumas de Riemann: divides [a, b] en n franjas de ancho Δx, construyes un rectángulo en cada una y sumas sus áreas. Cuantas más franjas, mejor la aproximación.",
        "El Teorema Fundamental del Cálculo dice que esa suma infinita se calcula con una antiderivada F de f (una función cuya derivada es f): F(b) − F(a).",
      ],
      deep: {
        origin:
          "El área de un rectángulo es base × altura. Una curva no es un rectángulo, pero puedes cortarla en franjas delgadas de ancho Δx; cada una se parece a un rectángulo de altura f(x). Sumas: Σ f(xᵢ)Δx. Cuando n → ∞, esa suma se escribe ∫ f(x)dx: la «S» alargada es una suma y dx es el ancho infinitamente pequeño.",
        why:
          "Funciona porque el error de cada rectángulo (el pedacito que sobra o falta) se vuelve despreciable al reducir Δx, y la suma de los errores tiende a cero. Que F(b) − F(a) dé el área se debe a que derivar e integrar son operaciones inversas: la tasa a la que crece el área bajo f es justamente f.",
        useFor:
          "Trabajo de una fuerza variable, carga acumulada en un capacitor, volumen de piezas de revolución, centroides en estática, energía consumida a partir de la potencia.",
        formula: "∫ₐᵇ f(x)dx = lím₍ₙ→∞₎ Σ f(xᵢ)·Δx",
      },
      videos: [
        { title: "Sumas de Riemann explicadas con dibujos", channel: "Khan Academy Español", duration: "9:48", query: "khan academy español sumas de riemann" },
        { title: "Teorema fundamental del cálculo", channel: "3Blue1Brown Español", duration: "20:12", query: "3blue1brown español integrales teorema fundamental" },
      ],
      exercises: [
        {
          id: "int-1",
          steps: ["Datos: queremos el área bajo y = 3x² desde x = 0 hasta x = 2.", "Buscamos una antiderivada: una función cuya derivada sea 3x². Como la derivada de x³ es 3x², F(x) = x³.", "Teorema Fundamental: ∫₀² 3x² dx = F(2) − F(0) = 2³ − 0³ = 8 − 0.", "Resultado: 8. Comprobación: el área cabe en un rectángulo de 2 de ancho por 12 de alto (24) y es bastante menor porque la curva empieza en 0; 8 es razonable."],
          type: "numeric",
          prompt: "Calcula ∫₀² 3x² dx.",
          answer: 8,
          hint: "Una antiderivada de 3x² es x³.",
          why: "F(x) = x³. F(2) − F(0) = 8 − 0 = 8.",
          commonMistakes: [
            { value: 12, why: "12 es f(2) = 3·4. Evaluaste la función, no su antiderivada." },
            { value: 24, why: "Usaste 3x³ como antiderivada: al subir el exponente también hay que dividir entre él (3x³/3 = x³)." },
          ],
        },
        {
          id: "int-2",
          steps: ["En una suma de Riemann aproximamos el área con rectángulos; cada uno deja un pedacito que sobra o que falta.", "Si usamos más rectángulos, cada uno es más delgado y ese pedacito de error se achica.", "Por eso la suma se acerca cada vez más al área real (y en el límite, con infinitos rectángulos, es exactamente la integral).", "No «siempre aumenta»: si los rectángulos sobraban, la suma baja al refinar. Y la forma de la función sigue mandando: define la altura de cada rectángulo."],
          type: "choice",
          prompt: "Al aumentar el número de rectángulos en una suma de Riemann…",
          options: [
            { text: "El área aproximada siempre aumenta", why: "Puede aumentar o disminuir; lo que hace es acercarse al valor real." },
            { text: "La aproximación se acerca al área real", correct: true, why: "Cada rectángulo es más delgado y el error total tiende a cero." },
            { text: "Deja de importar la forma de la función", why: "La forma sigue importando: define la altura de cada rectángulo." },
          ],
        },
      ],
    },
    {
      id: "calc-aplicaciones",
      title: "Optimización",
      summary: "Usar la derivada para encontrar máximos y mínimos reales.",
      difficulty: 3,
      minutes: 35,
      theory: [
        "Para optimizar: 1) escribe la cantidad a maximizar/minimizar en función de una sola variable; 2) deriva e iguala a cero; 3) verifica con la segunda derivada o los extremos del intervalo.",
        "Si f″(x) > 0 en el punto crítico es un mínimo (curva «sonrisa»); si f″(x) < 0, es un máximo.",
      ],
      videos: [{ title: "Problemas de optimización paso a paso", channel: "Julioprofe", duration: "18:02", query: "julioprofe optimizacion derivadas" }],
      exercises: [
        {
          id: "opt-1",
          steps: ["Datos: 40 m de cerca forman el perímetro. Si los lados son x e y: 2x + 2y = 40, así que y = 20 − x.", "Lo que queremos maximizar es el área: A = x·y = x(20 − x) = 20x − x². Ahora depende de una sola variable.", "Derivamos e igualamos a cero: A′ = 20 − 2x = 0 → x = 10 m, y entonces y = 20 − 10 = 10 m.", "Verificamos que sea máximo: A″ = −2 < 0 (curva en forma de montaña), así que es un máximo.", "Área máxima: 10 · 10 = 100 m². Comprobación: un rectángulo de 5 × 15 da solo 75 m², menos que el cuadrado."],
          type: "numeric",
          prompt: "Con 40 m de cerca haces un rectángulo. ¿Cuál es el área máxima (m²)?",
          answer: 100,
          hint: "Perímetro 2x + 2y = 40 → y = 20 − x. Maximiza A = x(20 − x).",
          why: "A′ = 20 − 2x = 0 → x = 10, y = 10. Un cuadrado de 10 × 10 = 100 m². Entre todos los rectángulos con el mismo perímetro, el cuadrado es el de mayor área.",
        },
      ],
    },
    {
      id: "calc-vectores3d",
      title: "Vectores en el espacio (3D)",
      summary: "Componentes x, y, z, módulo, producto punto y producto cruz.",
      difficulty: 3,
      hard: true,
      minutes: 40,
      keyFormula: "|v| = √(x² + y² + z²)  ·  a·b = |a||b|cos θ",
      theory: [
        "Un vector en el espacio tiene tres componentes: v = (x, y, z). Cada una dice cuánto avanza en cada eje. Su módulo (largo) se calcula con Pitágoras en 3D: |v| = √(x² + y² + z²).",
        "El producto punto a·b = aₓbₓ + a_yb_y + a_zb_z da un número. También vale |a||b|cos θ, así que sirve para hallar el ángulo entre dos vectores: si da 0, son perpendiculares.",
        "El producto cruz a × b da un vector perpendicular a ambos, cuyo largo es el área del paralelogramo que forman. Su sentido sigue la regla de la mano derecha.",
      ],
      deep: {
        origin: "El módulo sale de aplicar Pitágoras dos veces: primero en el piso (√(x² + y²)) y luego con la altura z. El producto punto sale de la ley de cosenos aplicada al triángulo que forman a, b y a − b.",
        why: "El producto punto mide «cuánto apunta un vector en la dirección del otro»: es la proyección de uno sobre el otro multiplicada por el largo del otro. Por eso es máximo si son paralelos y cero si son perpendiculares.",
        useFor: "Calcular el trabajo de una fuerza (W = F·d), torques y momentos (τ = r × F), normales de superficies en CAD y videojuegos, y fuerzas en estructuras 3D.",
        formula: "cos θ = (a·b) / (|a||b|)",
      },
      videos: [
        { title: "Vectores en 3D desde cero", channel: "Julioprofe", duration: "14:20", query: "vectores en el espacio R3 componentes modulo" },
        { title: "Producto punto y producto cruz", channel: "Math2me", duration: "12:05", query: "producto punto y producto cruz explicacion" },
      ],
      exercises: [
        {
          id: "v3d-1",
          steps: ["Datos: v = (2, 3, 6). El módulo es el largo de la flecha.", "Fórmula: |v| = √(x² + y² + z²), que es Pitágoras aplicado en tres dimensiones.", "Sustituimos: √(2² + 3² + 6²) = √(4 + 9 + 36) = √49.", "Resultado: |v| = 7. Comprobación: el largo debe ser mayor que la componente más grande (6) y menor que la suma (11); 7 cumple."],
          type: "numeric",
          prompt: "¿Cuál es el módulo del vector v = (2, 3, 6)?",
          answer: 7,
          hint: "√(2² + 3² + 6²).",
          why: "√(4 + 9 + 36) = √49 = 7.",
          commonMistakes: [
            { value: 11, why: "Sumaste las componentes (2 + 3 + 6). El módulo es la raíz de la suma de los cuadrados." },
            { value: 49, why: "Te faltó sacar la raíz cuadrada." },
          ],
        },
        {
          id: "v3d-2",
          steps: ["Datos: a = (1, 2, 3) y b = (4, −1, 2). El producto punto multiplica componente con componente y suma.", "Fórmula: a·b = aₓbₓ + a_yb_y + a_zb_z.", "Sustituimos: 1·4 + 2·(−1) + 3·2 = 4 − 2 + 6.", "Resultado: 8. Como es positivo, los vectores forman un ángulo menor de 90° (apuntan más o menos hacia el mismo lado)."],
          type: "numeric",
          prompt: "Calcula a·b con a = (1, 2, 3) y b = (4, −1, 2).",
          answer: 8,
          hint: "Multiplica componente a componente y suma.",
          why: "1·4 + 2·(−1) + 3·2 = 4 − 2 + 6 = 8.",
          commonMistakes: [{ value: 12, why: "Olvidaste el signo negativo de la componente y de b." }],
        },
        {
          id: "v3d-3",
          steps: ["El producto punto también vale a·b = |a||b|cos θ, donde θ es el ángulo entre los vectores.", "Si ninguno es el vector cero, |a| y |b| no son 0. Para que el producto dé 0, tiene que ser cos θ = 0.", "cos θ = 0 ocurre cuando θ = 90°: los vectores son perpendiculares.", "Si fueran paralelos, cos θ sería 1 o −1 (el producto no se anula), y un vector consigo mismo da |a|², que es positivo."],
          type: "choice",
          prompt: "Si a·b = 0 (y ninguno es el vector cero), los vectores son…",
          options: [
            { text: "Paralelos", why: "Paralelos dan |a||b| o −|a||b|, no cero." },
            { text: "Perpendiculares", correct: true, why: "cos 90° = 0: el producto punto se anula." },
            { text: "Iguales", why: "Un vector por sí mismo da |a|², que no es cero." },
          ],
        },
      ],
    },
  ],
};
