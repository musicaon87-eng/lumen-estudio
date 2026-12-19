import type { FlashQuestion, SubjectId } from "@/lib/types";

const c = (id: string, topicId: string, prompt: string, options: string[], correct: number, explain: string): FlashQuestion => ({
  id, topicId, kind: "choice", prompt, options, correct, explain,
});
const i = (id: string, topicId: string, prompt: string, answer: string, explain: string, accept?: string[]): FlashQuestion => ({
  id, topicId, kind: "input", prompt, answer, explain, accept,
});

/**
 * Banco de preguntas Flash por materia. Cada pregunta pertenece a un tema;
 * el motor de repetición espaciada (lib/flash.ts) mezcla temas anteriores
 * a medida que el estudiante avanza.
 */
export const FLASH_BANK: Record<SubjectId, FlashQuestion[]> = {
  calculo: [
    i("fc-l1", "calc-limites", "lím (x→2) de 3x", "6", "Sustitución directa: 3·2 = 6."),
    i("fc-l2", "calc-limites", "lím (x→0) de (x² + 5)", "5", "0² + 5 = 5. Si no hay indeterminación, sustituye."),
    c("fc-l3", "calc-limites", "0/0 en un límite significa…", ["Que el límite es 0", "Una indeterminación: hay que simplificar", "Que no existe"], 1, "0/0 no da respuesta: factoriza o racionaliza."),
    c("fc-l4", "calc-limites", "lím (x→∞) de 1/x", ["0", "∞", "1"], 0, "Dividir 1 entre números enormes da algo cada vez más cercano a 0."),
    i("fc-d1", "calc-derivadas", "Derivada de x² evaluada en x = 4", "8", "f′(x) = 2x → 2·4 = 8."),
    c("fc-d2", "calc-derivadas", "La derivada representa geométricamente…", ["El área bajo la curva", "La pendiente de la tangente", "La altura de la función"], 1, "Derivada = pendiente de la recta tangente."),
    i("fc-d3", "calc-derivadas", "Derivada de una constante (ej. 7)", "0", "Una constante no cambia: su pendiente es 0."),
    c("fc-d4", "calc-derivadas", "Si f′(x) > 0, la función…", ["Decrece", "Crece", "Es constante"], 1, "Pendiente positiva = la gráfica sube."),
    i("fc-r1", "calc-reglas", "Derivada de x³ (escribe: 3x^2)", "3x^2", "Regla de la potencia: n·xⁿ⁻¹.", ["3x²", "3*x^2", "3x**2"]),
    c("fc-r2", "calc-reglas", "Derivada de eˣ", ["x·eˣ⁻¹", "eˣ", "1"], 1, "eˣ es su propia derivada."),
    c("fc-r3", "calc-reglas", "d/dx [sen x]", ["cos x", "−cos x", "−sen x"], 0, "La derivada del seno es el coseno."),
    i("fc-i1", "calc-integrales", "∫₀¹ 2x dx", "1", "Antiderivada x²: 1² − 0² = 1."),
    c("fc-i2", "calc-integrales", "La integral definida representa…", ["Una pendiente", "Un área con signo", "Un límite lateral"], 1, "Suma de rectángulos → área bajo la curva."),
    c("fc-i3", "calc-integrales", "∫ x dx =", ["x²/2 + C", "1 + C", "2x + C"], 0, "Aumenta el exponente y divide: x²/2."),
    c("fc-o1", "calc-aplicaciones", "Un punto crítico cumple…", ["f(x) = 0", "f′(x) = 0", "f″(x) = 0 siempre"], 1, "Pendiente cero: candidato a máximo o mínimo."),
    c("fc-o2", "calc-aplicaciones", "Si f″ > 0 en un punto crítico, es un…", ["Máximo", "Mínimo", "Punto de inflexión"], 1, "Concavidad hacia arriba (sonrisa) = mínimo."),
    i("fc-v1", "calc-vectores3d", "Módulo de (3, 4, 0)", "5", "√(9 + 16 + 0) = 5."),
    i("fc-v2", "calc-vectores3d", "(1, 0, 0)·(0, 1, 0) =", "0", "Componente a componente: 0 + 0 + 0. Son perpendiculares."),
    c("fc-v3", "calc-vectores3d", "El producto cruz a × b da…", ["Un número", "Un vector perpendicular a ambos", "El ángulo entre ellos"], 1, "a × b es un vector perpendicular al plano de a y b."),
    c("fc-v4", "calc-vectores3d", "Si a·b = 0, el ángulo entre ellos es…", ["0°", "90°", "180°"], 1, "cos 90° = 0."),
  ],
  fisica: [
    c("ff-u1", "fis-unidades", "Unidad SI de fuerza", ["Joule", "Newton", "Watt"], 1, "1 N = 1 kg·m/s²."),
    i("ff-u2", "fis-unidades", "36 km/h en m/s", "10", "36 ÷ 3.6 = 10 m/s."),
    c("ff-u3", "fis-unidades", "¿Cuál es vectorial?", ["Masa", "Temperatura", "Velocidad"], 2, "La velocidad tiene dirección y sentido."),
    i("ff-u4", "fis-unidades", "1 km = ¿cuántos m?", "1000", "Kilo = 10³."),
    c("ff-c1", "fis-cinematica", "En el MRU la velocidad es…", ["Constante", "Creciente", "Cero"], 0, "MRU = movimiento rectilíneo uniforme."),
    i("ff-c2", "fis-cinematica", "v = 5 m/s durante 4 s. Distancia (m)", "20", "d = v·t = 20 m."),
    c("ff-c3", "fis-cinematica", "Valor aproximado de g en la Tierra", ["9.8 m/s²", "98 m/s²", "1 m/s²"], 0, "g ≈ 9.8 m/s² (a veces se redondea a 10)."),
    c("ff-n1", "fis-newton", "Fórmula de la 2ª ley de Newton", ["F = m/a", "F = m·a", "F = m + a"], 1, "Fuerza neta = masa × aceleración."),
    i("ff-n2", "fis-newton", "F = 10 N, m = 2 kg. a (m/s²)", "5", "a = F/m = 5."),
    c("ff-n3", "fis-newton", "La inercia es la tendencia a…", ["Acelerar", "Mantener el estado de movimiento", "Caer"], 1, "1ª ley: sin fuerza neta, nada cambia."),
    c("ff-e1", "fis-energia", "Energía cinética", ["mgh", "½mv²", "F·d"], 1, "Ec = ½mv²."),
    c("ff-e2", "fis-energia", "Unidad de energía", ["Joule", "Pascal", "Newton"], 0, "1 J = 1 N·m."),
    c("ff-t1", "fis-termo", "Fórmula del calor para calentar algo", ["Q = m·c·ΔT", "Q = m·g·h", "Q = F·d"], 0, "Masa × calor específico × cambio de temperatura."),
    c("ff-t2", "fis-termo", "¿A qué temperatura hierve el agua a nivel del mar?", ["90 °C", "100 °C", "120 °C"], 1, "100 °C a 1 atm."),
    c("ff-t3", "fis-termo", "Mientras hierve, la temperatura del agua…", ["Sube", "Se mantiene", "Baja"], 1, "La energía se usa en el cambio de fase."),
    i("ff-t4", "fis-termo", "20 °C a kelvin", "293", "20 + 273,15 ≈ 293 K.", ["293.15", "293 K", "293.15 K"]),
  ],
  quimica: [
    c("fq-a1", "qui-atomo", "El número atómico Z cuenta…", ["Neutrones", "Protones", "Protones + neutrones"], 1, "Z = número de protones."),
    c("fq-a2", "qui-atomo", "Carga del electrón", ["Positiva", "Negativa", "Neutra"], 1, "Electrón: −, protón: +, neutrón: 0."),
    i("fq-a3", "qui-atomo", "Átomo neutro con 8 protones. ¿Electrones?", "8", "Neutro: electrones = protones."),
    c("fq-t1", "qui-tabla", "Símbolo del sodio", ["So", "Na", "S"], 1, "Na viene del latín natrium."),
    c("fq-t2", "qui-tabla", "Las columnas de la tabla se llaman…", ["Periodos", "Grupos", "Bloques"], 1, "Columnas = grupos; filas = periodos."),
    c("fq-t3", "qui-tabla", "Elemento más electronegativo", ["Flúor", "Oxígeno", "Cesio"], 0, "F: arriba a la derecha."),
    c("fq-e1", "qui-enlaces", "NaCl tiene enlace…", ["Covalente", "Iónico", "Metálico"], 1, "Metal + no metal → iónico."),
    c("fq-e2", "qui-enlaces", "H₂O tiene enlace…", ["Covalente polar", "Iónico", "Metálico"], 0, "No metales que comparten electrones de forma desigual."),
    i("fq-s1", "qui-estequiometria", "Masa molar del H₂O (g/mol)", "18", "2·1 + 16 = 18."),
    i("fq-s2", "qui-estequiometria", "Moles en 44 g de CO₂ (M = 44)", "1", "n = m/M = 1."),
    c("fq-s3", "qui-estequiometria", "1 mol contiene…", ["6.022×10²³ partículas", "1000 partículas", "22.4 partículas"], 0, "Número de Avogadro."),
    c("fq-g1", "qui-gases", "En PV = nRT, T va en…", ["°C", "K", "°F"], 1, "Siempre en kelvin: K = °C + 273."),
    i("fq-g2", "qui-gases", "25 °C en K", "298", "25 + 273 = 298 K."),
    c("fq-p1", "qui-ph", "pH 7 es…", ["Ácido", "Neutro", "Básico"], 1, "Agua pura: pH 7."),
    c("fq-p2", "qui-ph", "El jugo de limón es…", ["Ácido", "Neutro", "Básico"], 0, "pH ≈ 2: muy ácido."),
    i("fq-p3", "qui-ph", "pH si [H⁺] = 10⁻⁴", "4", "pH = −log(10⁻⁴) = 4."),
    c("fq-p4", "qui-ph", "Ácido + base →", ["Sal + agua", "Gas + metal", "Solo agua"], 0, "Neutralización."),
  ],
  programacion: [
    c("fp-v1", "pro-variables", "Tipo de 3.14 en Python", ["int", "float", "str"], 1, "Decimales = float."),
    i("fp-v2", "pro-variables", "Resultado de 7 // 2", "3", "// es la división entera."),
    i("fp-v3", "pro-variables", "Resultado de 10 % 3", "1", "10 = 3·3 + 1."),
    c("fp-c1", "pro-condicionales", "Operador para comparar igualdad", ["=", "==", "==="], 1, "= asigna; == compara (en Python)."),
    c("fp-c2", "pro-condicionales", "True and False =", ["True", "False"], 1, "and necesita que ambos sean True."),
    i("fp-b1", "pro-bucles", "¿Cuántas veces itera for i in range(3)?", "3", "i = 0, 1, 2."),
    c("fp-b2", "pro-bucles", "Un while sin cambiar su condición…", ["Termina solo", "Puede ser infinito", "Da error de sintaxis"], 1, "Si la condición nunca cambia a False, no para."),
    c("fp-f1", "pro-funciones", "Palabra para definir una función", ["func", "def", "function"], 1, "def nombre(params):"),
    c("fp-r1", "pro-recursion", "Toda recursión necesita…", ["Un bucle for", "Un caso base", "Variables globales"], 1, "Sin caso base nunca termina."),
    i("fp-r2", "pro-recursion", "fact(3) =", "6", "3·2·1 = 6."),
    c("fp-a1", "pro-arreglos", "El primer índice de una lista es…", ["0", "1", "−1"], 0, "Python cuenta desde 0."),
    i("fp-a2", "pro-arreglos", "len([4, 8, 15, 16])", "4", "Tiene 4 elementos."),
    c("fp-a3", "pro-arreglos", "lista[-1] devuelve…", ["El primero", "El último", "Un error"], 1, "Índices negativos cuentan desde el final."),
    c("fp-a4", "pro-arreglos", "Para agregar al final se usa…", ["append", "insert(0, x)", "pop"], 0, "append agrega al final."),
  ],
  dibujo: [
    c("fd-l1", "dib-lineas", "Aristas visibles se dibujan con…", ["Línea continua gruesa", "Línea discontinua", "Trazo y punto"], 0, "La continua gruesa marca el contorno visible."),
    c("fd-l2", "dib-lineas", "Aristas ocultas se dibujan con…", ["Continua fina", "Discontinua", "Trazo y punto"], 1, "Discontinua = existe pero no se ve."),
    c("fd-l3", "dib-lineas", "Ejes de simetría:", ["Trazo y punto fina", "Continua gruesa", "Ondulada"], 0, "Trazo y punto fina para ejes y centros."),
    c("fd-l4", "dib-lineas", "Las líneas de cota son…", ["Gruesas", "Finas", "Discontinuas"], 1, "Las cotas usan línea continua fina."),
    c("fd-h1", "dib-hexagono", "Lado del hexágono inscrito =", ["Diámetro", "Radio", "Radio × 2"], 1, "Seis triángulos equiláteros de lado r."),
    c("fd-h2", "dib-hexagono", "Ángulo central de un hexágono regular", ["45°", "60°", "72°"], 1, "360° / 6 = 60°."),
    c("fd-h3", "dib-hexagono", "Área de un círculo", ["2πr", "πr²", "πd"], 1, "A = πr²; 2πr es el perímetro."),
    c("fd-h4", "dib-hexagono", "Suma de ángulos interiores de un triángulo", ["90°", "180°", "360°"], 1, "Siempre 180°."),
    c("fd-p1", "dib-proyecciones", "Sistema europeo: la planta va…", ["Encima del alzado", "Debajo del alzado", "A la derecha"], 1, "ISO-E: planta debajo."),
    c("fd-p2", "dib-proyecciones", "¿Qué dimensión comparten alzado y perfil?", ["Ancho", "Altura", "Profundidad"], 1, "Se alinean horizontalmente: misma altura."),
    c("fd-p3", "dib-proyecciones", "La línea a 45° sirve para…", ["Acotar", "Trasladar profundidades", "Marcar ejes"], 1, "Transfiere medidas de la planta al perfil."),
    c("fd-a1", "dib-acotacion", "Símbolo de diámetro", ["R", "Ø", "D"], 1, "Ø antes de la cifra."),
    c("fd-a2", "dib-acotacion", "Unidad por defecto en planos ISO", ["cm", "mm", "m"], 1, "Milímetros, sin escribir «mm»."),
    c("fd-i1", "dib-isometrico", "Ángulo entre ejes isométricos", ["90°", "120°", "135°"], 1, "360° / 3 = 120°."),
    c("fd-i2", "dib-isometrico", "Escuadra para los ejes inclinados", ["45°", "30°-60°", "15°"], 1, "Ejes a 30° de la horizontal."),
    c("fd-c1", "dib-cortes", "El rayado de un corte va a…", ["30°", "45°", "60°"], 1, "Rayado general a 45°."),
    c("fd-c2", "dib-cortes", "¿Se rayan los agujeros?", ["Sí", "No"], 1, "Los huecos no tienen material."),
    c("fd-c3", "dib-cortes", "El plano de corte se indica con…", ["Línea discontinua", "Trazo y punto con extremos gruesos", "Línea gruesa continua"], 1, "Y flechas con letras A–A."),
    i("fd-e1", "dib-escalas", "Una pieza de 300 mm a escala 1:5 mide en el plano… (mm)", "60", "300 / 5 = 60 mm."),
    c("fd-e2", "dib-escalas", "La escala 2:1 es…", ["Reducción", "Ampliación", "Tamaño real"], 1, "2 mm de dibujo por cada mm real: se amplía."),
    c("fd-e3", "dib-escalas", "Medidas del A4 (mm)", ["210 × 297", "297 × 420", "200 × 300"], 0, "A4 = 210 × 297; A3 = 297 × 420."),
    c("fd-e4", "dib-escalas", "En la cota de una pieza dibujada a 1:2 escribes…", ["La medida del dibujo", "La medida real", "La mitad de la real"], 1, "Las cotas siempre dicen la medida real."),
    c("fd-k1", "dib-construcciones", "La mediatriz de un segmento es…", ["Perpendicular por el punto medio", "Paralela al segmento", "La recta que pasa por un extremo"], 0, "Perpendicular que pasa por el punto medio."),
    c("fd-k2", "dib-construcciones", "Abertura del compás para la mediatriz", ["Menor que la mitad", "Mayor que la mitad", "Exactamente la mitad"], 1, "Mayor que la mitad para que los arcos se corten en dos puntos."),
    i("fd-k3", "dib-construcciones", "Segmento de 90 mm en 6 partes iguales: cada parte mide… (mm)", "15", "90 / 6 = 15 mm."),
    c("fd-k4", "dib-construcciones", "Dividir un segmento en partes iguales se basa en el teorema de…", ["Pitágoras", "Tales", "Euclides del área"], 1, "Las paralelas cortan tramos proporcionales (Tales)."),
    i("fd-t1", "dib-tangencias", "Ángulo entre tangente y radio en el punto de tangencia (°)", "90", "Siempre perpendiculares."),
    i("fd-t2", "dib-tangencias", "Tangentes exteriores R 20 y R 12: distancia entre centros (mm)", "32", "Exteriores: R₁ + R₂ = 32."),
    c("fd-t3", "dib-tangencias", "El punto de tangencia entre dos circunferencias está…", ["En la recta que une los centros", "En el punto medio entre centros", "Donde quieras"], 0, "Centros y punto de tangencia siempre alineados."),
    c("fd-t4", "dib-tangencias", "Para enlazar dos rectas con un arco, primero buscas…", ["Los puntos de tangencia", "El centro del arco", "El radio"], 1, "Centro (a distancia R de ambas rectas), luego tangencias, luego el arco."),
    i("fd-g1", "dib-poligonos", "Ángulo central de un hexágono regular (°)", "60", "360 / 6 = 60°."),
    i("fd-g2", "dib-poligonos", "Ángulo interior de un pentágono regular (°)", "108", "(5 − 2)·180 / 5 = 108°."),
    c("fd-g3", "dib-poligonos", "El octógono dentro de un cuadrado se construye con arcos de radio…", ["El lado del cuadrado", "La mitad de la diagonal", "La mitad del lado"], 1, "Arcos desde cada esquina con radio = media diagonal."),
    c("fd-g4", "dib-poligonos", "La señal de PARE es un…", ["Hexágono", "Octógono", "Pentágono"], 1, "Ocho lados: octógono."),
    c("fd-v1", "dib-caballera", "En caballera, la cara en verdadera magnitud es…", ["La frontal", "La superior", "La lateral"], 0, "El frente no se deforma."),
    i("fd-v2", "dib-caballera", "Profundidad 50 mm con coeficiente 0,5 se dibuja de… (mm)", "25", "50 × 0,5 = 25 mm.", ["25 mm"]),
    c("fd-v3", "dib-caballera", "Ángulo más usado para las fugas de la caballera", ["30°", "45°", "120°"], 1, "45°, con la escuadra."),
    c("fd-v4", "dib-caballera", "Un círculo en la cara frontal de la caballera se dibuja como…", ["Elipse", "Círculo", "Óvalo de 4 centros"], 1, "El frente está en verdadera magnitud: el círculo sigue siendo círculo."),
  ],
  ingles: [
    c("fi-v1", "ing-vocab", "«Measure» significa…", ["Medir", "Mezclar", "Mover"], 0, "Measure = medir."),
    c("fi-v2", "ing-vocab", "«Actually» significa…", ["Actualmente", "En realidad", "Activamente"], 1, "Falso amigo: actualmente = currently."),
    c("fi-v3", "ing-vocab", "«Wrench» es…", ["Llave inglesa", "Cable", "Tornillo"], 0, "Wrench = llave."),
    c("fi-p1", "ing-present", "«The motor ___ energy»", ["convert", "converts", "converting"], 1, "3ª persona: +s."),
    c("fi-s1", "ing-pasiva", "Pasiva de «They build bridges»", ["Bridges are built", "Bridges built", "Bridges are build"], 0, "be + participio (built)."),
    c("fi-m1", "ing-manuales", "«Pinout» describe…", ["La función de cada pin", "El precio", "El peso"], 0, "Configuración de pines."),
    c("fi-c1", "ing-comparatives", "Comparativo de «fast»", ["faster", "more fast", "fastest"], 0, "Adjetivo corto: + er."),
    c("fi-c2", "ing-comparatives", "Superlativo de «efficient»", ["efficientest", "the most efficient", "more efficient"], 1, "Adjetivo largo: the most …"),
    c("fi-c3", "ing-comparatives", "Comparativo de «good»", ["gooder", "better", "best"], 1, "Irregular: good → better → the best."),
    c("fi-pp1", "ing-past-perfect", "«We ___ the report yesterday.»", ["finished", "have finished", "finish"], 0, "Fecha concreta (yesterday) → past simple."),
    c("fi-pp2", "ing-past-perfect", "«I have ___ the files.» (ya está hecho)", ["already sent", "sent yesterday", "send"], 0, "Present perfect + already, sin fecha."),
    c("fi-pp3", "ing-past-perfect", "«since» y «for» suelen ir con…", ["Past simple", "Present perfect", "Future"], 1, "Unen el pasado con el presente."),
    c("fi-fu1", "ing-future", "Plan ya decidido en el cronograma", ["will", "going to", "would"], 1, "Plan decidido antes → going to."),
    c("fi-fu2", "ing-future", "Decisión en el momento: «I ___ call him now.»", ["will", "am going to", "would"], 0, "Decisión espontánea → will."),
    c("fi-mo1", "ing-modals", "Obligación de seguridad", ["should", "must", "may"], 1, "Must = obligatorio."),
    c("fi-mo2", "ing-modals", "«The filter ___ be cleaned monthly.» (recomendado)", ["must", "should", "can"], 1, "Should = recomendación."),
    c("fi-mo3", "ing-modals", "¿Cuál es correcta?", ["It can to work", "It cans work", "It can work"], 2, "Modal + verbo base."),
    c("fi-co1", "ing-conditionals", "Hecho científico: If you heat ice, it ___.", ["melts", "will melt", "would melt"], 0, "Zero conditional: present, present."),
    c("fi-co2", "ing-conditionals", "Posibilidad real: If it rains, we ___ cancel.", ["would", "will", "had"], 1, "First conditional: will + verbo."),
    c("fi-co3", "ing-conditionals", "Hipotético: If I ___ rich, I would buy a lab.", ["am", "were", "will be"], 1, "Second conditional: If + past."),
    c("fi-pr1", "ing-prepositions", "___ Monday", ["in", "on", "at"], 1, "Días → on."),
    c("fi-pr2", "ing-prepositions", "___ 2025", ["in", "on", "at"], 0, "Años y meses → in."),
    c("fi-pr3", "ing-prepositions", "«Por lo tanto» se dice…", ["however", "therefore", "although"], 1, "Therefore = consecuencia."),
    c("fi-em1", "ing-emails", "«Te adjunto el archivo»", ["Please find attached the file", "I attach you the file", "Here go the file"], 0, "Frase estándar en correos."),
    c("fi-em2", "ing-emails", "Cierre formal de un correo", ["See ya", "Best regards,", "Bye!!"], 1, "Best regards / Kind regards."),
  ],
  circuitos: [
    c("fe-m1", "cir-magnitudes", "Unidad de corriente", ["Volt", "Ampere", "Ohm"], 1, "Corriente → ampere (A)."),
    c("fe-m2", "cir-magnitudes", "Unidad de resistencia", ["Ohm", "Watt", "Farad"], 0, "Resistencia → ohm (Ω)."),
    i("fe-m3", "cir-magnitudes", "P con V = 5 V e I = 2 A (W)", "10", "P = V·I = 10 W."),
    c("fe-o1", "cir-ohm", "Ley de Ohm", ["V = I/R", "V = I·R", "V = R/I"], 1, "V = I·R."),
    i("fe-o2", "cir-ohm", "V = 12 V, R = 4 Ω. I (A)", "3", "I = V/R = 3 A."),
    i("fe-o3", "cir-ohm", "I = 2 A, R = 5 Ω. V (V)", "10", "V = I·R = 10 V."),
    i("fe-s1", "cir-serie-paralelo", "10 Ω + 20 Ω en serie (Ω)", "30", "En serie se suman."),
    c("fe-s2", "cir-serie-paralelo", "En paralelo, lo que es igual en cada rama es…", ["La corriente", "El voltaje", "La resistencia"], 1, "Mismo voltaje, corrientes distintas."),
    c("fe-k1", "cir-kirchhoff", "LCK se basa en la conservación de…", ["La energía", "La carga", "La masa"], 1, "La carga no se acumula en un nodo."),
    c("fe-c1", "cir-rc", "Unidad de capacidad", ["Faradio", "Henrio", "Ohm"], 0, "Faradio (F); en la práctica µF y nF."),
    i("fe-c2", "cir-rc", "τ con R = 1000 Ω y C = 0,001 F (s)", "1", "τ = R·C = 1 s."),
    c("fe-c3", "cir-rc", "En 1τ el capacitor llega al…", ["50 %", "63 %", "100 %"], 1, "63 % del voltaje de la fuente."),
    c("fe-c4", "cir-rc", "Se considera cargado después de…", ["1τ", "5τ", "10τ"], 1, "En 5τ llega al 99 %."),
  ],
};

/** Preguntas aritméticas generadas al vuelo (calentamiento matemático). */
export function arithmeticQuestion(seed: number, level: number): FlashQuestion {
  const rnd = mulberry32(seed);
  const pick = (min: number, max: number) => Math.floor(rnd() * (max - min + 1)) + min;
  const ops = ["+", "−", "×", "÷"] as const;
  const op = ops[Math.floor(rnd() * ops.length)];
  const scale = level >= 2 ? 3 : level >= 1 ? 2 : 1;
  let a = 0, b = 0, ans = 0;
  switch (op) {
    case "+": a = pick(3, 12 * scale * 2); b = pick(2, 12 * scale * 2); ans = a + b; break;
    case "−": a = pick(10, 20 * scale * 2); b = pick(1, a); ans = a - b; break;
    case "×": a = pick(2, 6 + 3 * scale); b = pick(2, 9 + scale); ans = a * b; break;
    case "÷": b = pick(2, 9 + scale); ans = pick(2, 9 + scale); a = b * ans; break;
  }
  const verb = { "+": "sumar", "−": "restar", "×": "multiplicar", "÷": "dividir" }[op];
  return {
    id: `arit-${seed}`,
    topicId: "aritmetica",
    kind: "input",
    prompt: `${a} ${op} ${b}`,
    answer: String(ans),
    explain:
      op === "×"
        ? `${a} × ${b} = ${ans}. Truco: ${a} × ${b} = ${a} × ${b - 1} + ${a}.`
        : op === "÷"
          ? `${a} ÷ ${b} = ${ans}, porque ${b} × ${ans} = ${a}.`
          : `Al ${verb} ${a} y ${b} obtienes ${ans}.`,
  };
}

function mulberry32(a: number) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
