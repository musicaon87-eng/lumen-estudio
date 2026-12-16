import type { Topic, VideoRef } from "@/lib/types";

/**
 * Videos de demostración por tema, con su resumen.
 *
 * Desde aquí no se puede comprobar que un video concreto de YouTube siga existiendo,
 * así que cada tarjeta abre una BÚSQUEDA de YouTube con el canal y el tema
 * (se indica en la tarjeta como «Buscar en YouTube»).
 */
export interface DemoVideo extends VideoRef {
  /** De qué trata (1–2 frases). */
  about: string;
  /** Qué vas a ver en pantalla (1 frase). */
  see: string;
  kind?: "Demostración" | "Explicación" | "Ejercicios" | "Experimento";
}

type Row = [title: string, channel: string, duration: string, query: string, about: string, see: string, kind?: DemoVideo["kind"]];
const rows = (r: Row[]): DemoVideo[] => r.map(([title, channel, duration, query, about, see, kind]) => ({ title, channel, duration, query, about, see, kind }));

/** Videos extra (de demostración) por tema. */
export const TOPIC_VIDEOS: Record<string, DemoVideo[]> = {
  /* ------------------------------------------------------------- Cálculo */
  "calc-limites": rows([
    ["Límites por tabla de valores y gráfica", "Khan Academy en español", "8 min", "Khan Academy en español estimar límites con tablas y gráficas", "Muestra cómo adivinar un límite acercándote al punto con valores cada vez más cercanos y mirando la gráfica.", "Una tabla que se acerca a x = 2 por izquierda y derecha, y la curva con el hueco.", "Demostración"],
    ["Límites laterales y cuándo no existe el límite", "Julioprofe", "12 min", "Julioprofe límites laterales", "Explica por qué el límite solo existe si ambos lados llegan al mismo valor.", "Funciones a trozos con un salto y el cálculo de cada lado.", "Explicación"],
    ["Límites al infinito con fracciones", "Math2me", "10 min", "Math2me límites al infinito funciones racionales", "Cómo dividir entre la mayor potencia para ver hacia dónde va una fracción cuando x crece sin parar.", "Tres ejercicios resueltos en pizarra, de menor a mayor dificultad.", "Ejercicios"],
  ]),
  "calc-derivadas": rows([
    ["La derivada como pendiente de la recta tangente", "Khan Academy en español", "9 min", "Khan Academy en español derivada pendiente recta tangente", "Une la idea de pendiente de una recta con la de la curva: la secante se convierte en tangente.", "La secante girando hasta tocar la curva en un solo punto.", "Demostración"],
    ["Velocidad instantánea con un carrito", "Física en Fácil", "7 min", "velocidad instantánea derivada ejemplo física explicación", "Usa el movimiento de un objeto para mostrar que la velocidad en un instante es una derivada.", "Una gráfica posición–tiempo y la tangente en distintos momentos.", "Demostración"],
    ["Derivadas por definición: 3 ejercicios", "Profe Alex", "15 min", "Profe Alex derivada por definición ejercicios", "Aplica el límite (f(x+h) − f(x))/h paso a paso hasta simplificar.", "El desarrollo algebraico completo, cancelando la h.", "Ejercicios"],
  ]),
  "calc-reglas": rows([
    ["Regla del producto y del cociente con ejemplos", "Julioprofe", "14 min", "Julioprofe regla del producto y cociente derivadas", "Cuándo usar cada regla y cómo no confundir el orden en el cociente.", "Ejercicios resueltos con colores para cada factor.", "Ejercicios"],
    ["Regla de la cadena, explicada visualmente", "3Blue1Brown Español", "16 min", "3Blue1Brown español regla de la cadena", "Muestra por qué las razones de cambio se multiplican cuando una función está dentro de otra.", "Rectas numéricas encadenadas que se estiran una tras otra.", "Explicación"],
    ["Derivadas de funciones trigonométricas", "Profe Alex", "12 min", "Profe Alex derivadas trigonométricas", "Repasa las derivadas de seno, coseno y tangente y cómo combinarlas con la regla de la cadena.", "Una tabla resumen y ejercicios combinados.", "Ejercicios"],
  ]),
  "calc-integrales": rows([
    ["Área bajo la curva con rectángulos", "Khan Academy en español", "10 min", "Khan Academy en español aproximar área bajo la curva rectángulos", "Aproxima el área con rectángulos y muestra cómo mejora al hacerlos más delgados.", "Rectángulos que se multiplican hasta llenar el área.", "Demostración"],
    ["Integral definida: método paso a paso", "Julioprofe", "13 min", "Julioprofe integral definida paso a paso", "Calcula la antiderivada y evalúa entre los límites con la regla de Barrow.", "Ejercicios con la resta F(b) − F(a) bien ordenada.", "Ejercicios"],
    ["La integral como distancia recorrida", "Física en Fácil", "8 min", "integral área bajo la curva velocidad distancia recorrida", "El área bajo la gráfica velocidad–tiempo es el camino recorrido.", "Una gráfica v–t con el área coloreada y su valor.", "Demostración"],
  ]),
  "calc-aplicaciones": rows([
    ["La caja de volumen máximo", "Math2me", "12 min", "Math2me caja volumen máximo optimización", "Problema clásico: recortar esquinas de una lámina para que la caja guarde lo máximo.", "El modelo V(x), su derivada y el punto donde se anula.", "Ejercicios"],
    ["Optimización: cerca con el mínimo material", "Profe Alex", "11 min", "Profe Alex optimización cerca área máxima", "Plantea la función, aplica la restricción y encuentra el máximo con la derivada.", "Un dibujo del terreno y la tabla de signos de f'.", "Ejercicios"],
    ["Criterio de la segunda derivada", "Khan Academy en español", "9 min", "Khan Academy en español criterio de la segunda derivada máximos mínimos", "Cómo saber si un punto crítico es máximo o mínimo mirando la concavidad.", "Curvas cóncavas hacia arriba y hacia abajo.", "Explicación"],
  ]),
  "calc-vectores3d": rows([
    ["Ubicar puntos y vectores en 3D", "Khan Academy en español", "8 min", "Khan Academy en español vectores en tres dimensiones", "Cómo leer las coordenadas (x, y, z) y dibujar el vector desde el origen.", "Un sistema de ejes en perspectiva con el vector y sus componentes.", "Demostración"],
    ["Producto cruz con la regla de la mano derecha", "Julioprofe", "12 min", "Julioprofe producto cruz determinante", "Calcula el producto cruz con un determinante y comprueba su dirección.", "El determinante 3×3 y la mano derecha señalando el resultado.", "Ejercicios"],
    ["Ángulo entre vectores con producto punto", "Math2me", "10 min", "Math2me ángulo entre dos vectores producto punto", "Usa a·b = |a||b|cos θ para hallar el ángulo entre dos vectores.", "El cálculo de magnitudes y el coseno inverso.", "Ejercicios"],
  ]),
  /* -------------------------------------------------------------- Física */
  "fis-unidades": rows([
    ["Conversión de unidades con factores", "Profe Alex", "10 min", "Profe Alex conversión de unidades factor de conversión", "El método de multiplicar por «1» para pasar km/h a m/s sin equivocarte.", "Fracciones que se cancelan una a una.", "Ejercicios"],
    ["Suma de vectores por componentes", "Khan Academy en español", "9 min", "Khan Academy en español suma de vectores componentes", "Descompone cada vector en x e y, suma y vuelve a armar el resultado.", "Flechas en una cuadrícula y el vector resultante.", "Demostración"],
    ["Notación científica y cifras significativas", "Física en Fácil", "8 min", "notación científica cifras significativas física", "Cómo escribir números muy grandes o pequeños y cuántos decimales reportar.", "Ejemplos con datos reales de laboratorio.", "Explicación"],
  ]),
  "fis-cinematica": rows([
    ["Caída libre: experimento con dos objetos", "Física en Fácil", "6 min", "experimento caída libre objetos diferente masa", "Demuestra que, sin aire, todos los objetos caen con la misma aceleración.", "Dos objetos soltados a la vez y medidos en cámara lenta.", "Experimento"],
    ["MRU y MRUV con gráficas", "Khan Academy en español", "11 min", "Khan Academy en español gráficas posición velocidad tiempo", "Cómo leer las gráficas posición–tiempo y velocidad–tiempo de cada movimiento.", "Gráficas que se dibujan mientras se mueve un objeto.", "Demostración"],
    ["Problemas de encuentro de dos móviles", "Profesor Sergio Llanos", "14 min", "Profesor Sergio Llanos problema de encuentro MRU", "Plantea una ecuación para cada móvil e iguala posiciones.", "El diagrama de la carretera y la solución paso a paso.", "Ejercicios"],
  ]),
  "fis-newton": rows([
    ["Tercera ley: acción y reacción en patines", "Física en Fácil", "5 min", "experimento tercera ley de Newton acción reacción", "Muestra que las fuerzas siempre vienen en pares iguales y opuestos.", "Dos personas en patines que se empujan y se separan.", "Experimento"],
    ["Plano inclinado con rozamiento", "Profesor Sergio Llanos", "15 min", "Profesor Sergio Llanos plano inclinado con rozamiento", "Descompone el peso en el plano y calcula la aceleración con fricción.", "El diagrama de cuerpo libre y las ecuaciones por eje.", "Ejercicios"],
    ["Segunda ley F = m·a con un carrito", "Khan Academy en español", "9 min", "Khan Academy en español segunda ley de Newton ejemplos", "Relaciona la fuerza neta con la aceleración y la masa.", "Un carrito con distintas cargas y la misma fuerza.", "Demostración"],
  ]),
  "fis-energia": rows([
    ["El péndulo y la conservación de la energía", "Física en Fácil", "6 min", "péndulo conservación de la energía demostración", "La energía pasa de potencial a cinética y vuelve, sin perderse (casi).", "Un péndulo con barras de energía que suben y bajan.", "Demostración"],
    ["Trabajo de una fuerza: ejemplos", "Profe Alex", "12 min", "Profe Alex trabajo mecánico ejercicios", "Calcula W = F·d·cos θ y explica cuándo el trabajo es cero o negativo.", "Cajas arrastradas con fuerzas en distintos ángulos.", "Ejercicios"],
    ["Potencia: el mismo trabajo, en menos tiempo", "Khan Academy en español", "8 min", "Khan Academy en español potencia mecánica", "La potencia mide qué tan rápido se hace un trabajo, en watts.", "Comparación de dos motores que suben la misma carga.", "Explicación"],
  ]),
  "fis-termo": rows([
    ["Calorimetría: mezclar agua caliente y fría", "Física en Fácil", "9 min", "calorimetría mezcla agua caliente fría temperatura de equilibrio", "El calor que pierde uno lo gana el otro hasta igualar temperaturas.", "El montaje con termómetro y el cálculo de la temperatura final.", "Experimento"],
    ["Dilatación térmica en puentes y vías", "Profe Alex", "10 min", "dilatación térmica lineal ejercicios puentes", "Por qué los materiales se alargan con el calor y cómo calcularlo.", "Juntas de dilatación reales y el cálculo de ΔL.", "Demostración"],
    ["Conducción, convección y radiación", "Khan Academy en español", "8 min", "Khan Academy en español conducción convección radiación", "Las tres formas en que viaja el calor, con ejemplos de casa.", "Una olla, un radiador y el Sol explicados uno a uno.", "Explicación"],
  ]),
  /* ------------------------------------------------------------- Química */
  "qui-atomo": rows([
    ["El experimento de Rutherford", "Amigos de la Química", "8 min", "experimento de Rutherford lámina de oro explicación", "Cómo un rayo contra una lámina de oro reveló que el átomo es casi vacío.", "Una animación de partículas que rebotan en el núcleo.", "Demostración"],
    ["Configuración electrónica paso a paso", "Breaking Vlad", "12 min", "Breaking Vlad configuración electrónica", "Llena los orbitales en orden con el diagrama de Moeller.", "El diagrama de flechas y ejemplos con varios elementos.", "Ejercicios"],
    ["Protones, neutrones y electrones de un ion", "Profe Alex", "9 min", "Profe Alex protones neutrones electrones iones isótopos", "Cuenta partículas con el número atómico, el másico y la carga.", "Una tabla para Na⁺, Cl⁻ e isótopos del carbono.", "Ejercicios"],
  ]),
  "qui-tabla": rows([
    ["Cómo está organizada la tabla periódica", "Amigos de la Química", "10 min", "Amigos de la Química tabla periódica grupos periodos", "Grupos, periodos y bloques: lo que te dice la posición de cada elemento.", "La tabla coloreada por bloques s, p, d y f.", "Explicación"],
    ["Metales alcalinos en agua", "Física en Fácil", "5 min", "metales alcalinos en agua reacción sodio potasio", "Muestra la reactividad creciente al bajar en el grupo 1.", "Sodio y potasio reaccionando cada vez con más fuerza.", "Experimento"],
    ["Radio atómico y electronegatividad", "Breaking Vlad", "11 min", "Breaking Vlad radio atómico electronegatividad tendencia", "Por qué cambian así las propiedades a lo largo de la tabla.", "Flechas de tendencia sobre la tabla y ejemplos.", "Explicación"],
  ]),
  "qui-enlaces": rows([
    ["Estructuras de Lewis paso a paso", "Breaking Vlad", "13 min", "Breaking Vlad estructuras de Lewis", "Cuenta electrones de valencia y reparte pares hasta cumplir el octeto.", "Moléculas como H₂O, CO₂ y NH₃ dibujadas en pizarra.", "Ejercicios"],
    ["Iónico vs covalente con conductividad", "Física en Fácil", "6 min", "experimento conductividad sal azúcar enlace iónico covalente", "La sal disuelta conduce la electricidad; el azúcar no.", "Un circuito con un foco que enciende o no.", "Experimento"],
    ["Geometría molecular (VSEPR)", "Amigos de la Química", "12 min", "Amigos de la Química geometría molecular VSEPR", "Los pares de electrones se repelen y dan la forma a la molécula.", "Modelos 3D de formas lineal, angular y tetraédrica.", "Demostración"],
  ]),
  "qui-estequiometria": rows([
    ["Balanceo de ecuaciones por tanteo", "Profe Alex", "10 min", "Profe Alex balanceo de ecuaciones por tanteo", "Ajusta coeficientes hasta tener los mismos átomos a cada lado.", "Una tabla de conteo de átomos que se va igualando.", "Ejercicios"],
    ["Mol y masa molar sin complicarse", "Amigos de la Química", "9 min", "Amigos de la Química mol masa molar", "Qué es un mol y cómo pasar de gramos a moles y al revés.", "Conversiones con la masa molar de la tabla.", "Explicación"],
    ["Rendimiento de una reacción", "Breaking Vlad", "11 min", "Breaking Vlad rendimiento porcentual reacción", "Compara lo que obtuviste con lo que debías obtener.", "Un ejercicio completo de reactivo limitante y rendimiento.", "Ejercicios"],
  ]),
  "qui-gases": rows([
    ["Globo en nitrógeno líquido: ley de Charles", "Física en Fácil", "5 min", "globo nitrógeno líquido ley de Charles demostración", "Al enfriar el gas su volumen baja; al calentarlo, el globo vuelve a inflarse.", "Un globo que se encoge y se recupera.", "Experimento"],
    ["Ley de Boyle con una jeringa", "Amigos de la Química", "7 min", "ley de Boyle jeringa presión volumen experimento", "A temperatura constante, si aprietas el gas, sube la presión.", "Una jeringa tapada y la relación P·V constante.", "Experimento"],
    ["Ecuación PV = nRT: ejercicios", "Profe Alex", "12 min", "Profe Alex ecuación de los gases ideales ejercicios", "Cómo elegir el valor de R y convertir unidades antes de reemplazar.", "Tres ejercicios con litros, atmósferas y kelvin.", "Ejercicios"],
  ]),
  "qui-ph": rows([
    ["Indicador de col morada", "Física en Fácil", "6 min", "indicador de pH col morada experimento", "Un extracto de col cambia de color según el pH de cada sustancia.", "Vasos que pasan de rojo a verde según lo que se añade.", "Experimento"],
    ["Calcular pH y pOH", "Profe Alex", "11 min", "Profe Alex calcular pH pOH ejercicios", "Usa pH = −log[H⁺] y pH + pOH = 14.", "Ejercicios con calculadora paso a paso.", "Ejercicios"],
    ["Neutralización y titulación", "Amigos de la Química", "10 min", "Amigos de la Química titulación ácido base", "Cómo se mide la concentración de un ácido con una base de concentración conocida.", "Una bureta, el cambio de color y el cálculo final.", "Demostración"],
  ]),
  /* -------------------------------------------------------- Programación */
  "pro-variables": rows([
    ["Tipos de datos en Python", "Programación ATS", "9 min", "Programación ATS tipos de datos Python", "Enteros, decimales, texto y booleanos, y cómo saber qué tipo tiene una variable.", "Código en vivo con type() y conversiones.", "Demostración"],
    ["Entrada y salida: input() y print()", "Programación ATS", "8 min", "Programación ATS input print Python", "Cómo pedir datos al usuario y mostrar resultados con formato.", "Un pequeño programa que saluda y calcula una suma.", "Demostración"],
    ["Operadores aritméticos y división entera", "Píldoras Informáticas", "10 min", "Python operadores aritméticos división entera módulo tutorial español", "La diferencia entre /, // y %, con ejemplos útiles.", "Resultados en consola para cada operador.", "Explicación"],
  ]),
  "pro-condicionales": rows([
    ["Operadores lógicos and, or, not", "Programación ATS", "8 min", "Programación ATS operadores lógicos Python", "Cómo combinar condiciones y cómo se evalúan.", "Tablas de verdad y ejemplos en el editor.", "Explicación"],
    ["Proyecto: calculadora de notas", "Píldoras Informáticas", "12 min", "Python condicionales ejercicio calculadora de notas tutorial español", "Usa if/elif/else para clasificar una nota en aprobado o reprobado.", "El programa escrito y probado con varios valores.", "Ejercicios"],
    ["Diagramas de flujo para decidir", "Khan Academy en español", "7 min", "diagramas de flujo condicionales explicación", "Cómo dibujar una decisión antes de programarla.", "Rombos de decisión y su código equivalente.", "Explicación"],
  ]),
  "pro-bucles": rows([
    ["for con range() paso a paso", "Programación ATS", "9 min", "Programación ATS bucle for range Python", "Cómo range genera los números y cómo recorrerlos.", "La variable cambiando en cada vuelta, mostrada en pantalla.", "Demostración"],
    ["while y cómo evitar bucles infinitos", "Píldoras Informáticas", "10 min", "Python bucle while tutorial español", "La condición debe cambiar en algún momento o el bucle no termina.", "Un contador y un menú que se repite.", "Explicación"],
    ["Ejercicios: sumas, tablas y patrones", "Programación ATS", "14 min", "Programación ATS ejercicios bucles Python", "Practica acumuladores y bucles anidados.", "Tablas de multiplicar y triángulos de asteriscos.", "Ejercicios"],
  ]),
  "pro-funciones": rows([
    ["Parámetros y return", "Programación ATS", "10 min", "Programación ATS funciones parámetros return Python", "Diferencia entre imprimir un resultado y devolverlo.", "Funciones que se llaman con distintos argumentos.", "Explicación"],
    ["Ámbito de las variables (scope)", "Píldoras Informáticas", "9 min", "Python ámbito de variables local global tutorial español", "Por qué una variable creada dentro de una función no existe fuera.", "Errores típicos y cómo corregirlos.", "Explicación"],
    ["Ejercicios de funciones", "Programación ATS", "13 min", "Programación ATS ejercicios funciones Python", "Convierte problemas cotidianos en funciones reutilizables.", "Área de figuras, conversión de unidades y más.", "Ejercicios"],
  ]),
  "pro-recursion": rows([
    ["Factorial recursivo y la pila de llamadas", "Programación ATS", "10 min", "Programación ATS recursividad factorial Python", "Cada llamada espera a la siguiente hasta llegar al caso base.", "La pila de llamadas dibujada mientras se resuelve.", "Demostración"],
    ["Torres de Hanói", "Derivando", "12 min", "Torres de Hanói recursión explicación", "Un problema clásico que se resuelve fácil pensando de forma recursiva.", "Discos moviéndose paso a paso.", "Demostración"],
    ["Fibonacci: recursión vs bucle", "Píldoras Informáticas", "11 min", "Fibonacci recursivo vs iterativo Python", "Compara la versión recursiva con la iterativa y su velocidad.", "El árbol de llamadas que se repite.", "Explicación"],
  ]),
  "pro-arreglos": rows([
    ["Métodos de listas: append, insert, remove", "Programación ATS", "11 min", "Programación ATS métodos de listas Python", "Cómo agregar, quitar y buscar elementos.", "La lista cambiando después de cada método.", "Demostración"],
    ["Recorrer listas e índices", "Píldoras Informáticas", "9 min", "Python recorrer listas índices enumerate tutorial español", "Usa for, índices negativos y slicing.", "Ejemplos con notas de estudiantes.", "Explicación"],
    ["Ejercicios: promedio, máximo y búsqueda", "Programación ATS", "14 min", "Programación ATS ejercicios listas Python", "Resuelve problemas típicos de examen con listas.", "Código escrito y probado en vivo.", "Ejercicios"],
  ]),
  /* ------------------------------------------------------ Dibujo técnico */
  "dib-lineas": rows([
    ["Uso de escuadra y cartabón", "Bettina Laspina", "8 min", "uso de escuadra y cartabón paralelas perpendiculares dibujo técnico", "Cómo trazar paralelas y perpendiculares deslizando una plantilla sobre la otra.", "Las manos moviendo las escuadras sobre el papel.", "Demostración"],
    ["Grosores de línea con portaminas", "Dibujo Técnico", "6 min", "grosores de línea dibujo técnico portaminas 0.5 0.3", "Qué portaminas usar para líneas gruesas, finas y de eje.", "Una lámina con cada tipo de línea trazada.", "Demostración"],
    ["El rotulado y el cuadro de rótulo", "Bettina Laspina", "9 min", "cuadro de rótulo lámina dibujo técnico cómo hacerlo", "Cómo preparar la lámina: márgenes, recuadro y rótulo.", "La lámina A4 preparada desde cero.", "Demostración"],
  ]),
  "dib-hexagono": rows([
    ["Polígonos regulares inscritos", "Bettina Laspina", "10 min", "polígonos regulares inscritos en circunferencia compás", "Triángulo, cuadrado y hexágono con el mismo radio.", "El compás marcando divisiones sobre la circunferencia.", "Demostración"],
    ["Hexágono dado el lado", "Dibujo Técnico", "6 min", "hexágono regular dado el lado construcción", "Si conoces el lado, conoces el radio: son iguales.", "Construcción completa con compás y regla.", "Demostración"],
    ["Pentágono inscrito", "Bettina Laspina", "9 min", "pentágono regular inscrito construcción compás", "Un método preciso para dividir la circunferencia en 5.", "Los arcos auxiliares y el pentágono final.", "Demostración"],
  ]),
  "dib-proyecciones": rows([
    ["Vistas de una pieza desde cero", "Bettina Laspina", "12 min", "vistas de una pieza alzado planta perfil ejercicio", "Cómo decidir el alzado y obtener planta y perfil.", "Una pieza real girando y sus tres vistas.", "Demostración"],
    ["Sistema europeo vs americano", "Dibujo Técnico", "8 min", "sistema europeo americano proyecciones diferencia", "Dónde va cada vista en cada sistema y cómo reconocerlo.", "Las dos disposiciones lado a lado.", "Explicación"],
    ["Ejercicios de vistas con aristas ocultas", "Bettina Laspina", "14 min", "ejercicios vistas aristas ocultas dibujo técnico", "Cuándo una arista se dibuja discontinua.", "Piezas con agujeros y ranuras resueltas paso a paso.", "Ejercicios"],
  ]),
  "dib-acotacion": rows([
    ["Acotación de una pieza completa", "Bettina Laspina", "11 min", "acotación de piezas norma ejercicio", "Qué cotas son necesarias y cuáles sobran.", "Una pieza acotada de forma ordenada.", "Demostración"],
    ["Acotar diámetros y radios", "Dibujo Técnico", "7 min", "acotar diámetros y radios dibujo técnico", "Uso de los símbolos Ø y R, y dónde colocarlos.", "Circunferencias y arcos acotados correctamente.", "Explicación"],
    ["Errores comunes de acotación", "Bettina Laspina", "9 min", "errores de acotación dibujo técnico", "Cotas cruzadas, repetidas o encima de la pieza.", "Antes y después de corregir una lámina.", "Explicación"],
  ]),
  "dib-isometrico": rows([
    ["Isométrico de una pieza escalonada", "Bettina Laspina", "12 min", "perspectiva isométrica pieza escalonada paso a paso", "Construye el volumen desde una caja que se va recortando.", "La caja envolvente y los cortes en 30°.", "Demostración"],
    ["Circunferencias en isométrico (óvalos)", "Dibujo Técnico", "10 min", "circunferencia en perspectiva isométrica óvalo de cuatro centros", "Cómo dibujar un agujero redondo que se ve como óvalo.", "El óvalo de cuatro centros trazado con compás.", "Demostración"],
    ["De las vistas al isométrico", "Bettina Laspina", "13 min", "de las vistas a la perspectiva isométrica ejercicio", "Leer alzado, planta y perfil para armar la pieza en 3D.", "Las vistas y el isométrico creciendo a su lado.", "Ejercicios"],
  ]),
  "dib-cortes": rows([
    ["Corte total paso a paso", "Bettina Laspina", "10 min", "corte total dibujo técnico paso a paso", "Dónde pasa el plano de corte y qué se raya.", "Una pieza cortada y su vista rayada a 45°.", "Demostración"],
    ["Medio corte en piezas simétricas", "Dibujo Técnico", "8 min", "medio corte dibujo técnico", "Mostrar mitad interior y mitad exterior en una sola vista.", "Una pieza de revolución con medio corte.", "Explicación"],
    ["Secciones abatidas y desplazadas", "Bettina Laspina", "9 min", "sección abatida y desplazada dibujo técnico", "Cómo mostrar la forma de un perfil sin dibujar más vistas.", "Ejemplos con ejes y nervios.", "Explicación"],
  ]),
  "dib-escalas": rows([
    ["Escalas de ampliación y reducción", "Bettina Laspina", "9 min", "escalas dibujo técnico ampliación reducción ejercicios", "Qué significa 1:2 o 2:1 y cómo pasar de la medida real a la del papel.", "Una pieza dibujada a tres escalas distintas.", "Explicación"],
    ["Formatos de papel A4, A3 y márgenes", "Dibujo Técnico", "7 min", "formatos de papel normalizados A4 A3 márgenes recuadro", "Por qué los formatos A se doblan a la mitad y cómo se ubica el recuadro.", "Hojas plegadas y la lámina con márgenes medidos.", "Demostración"],
    ["Usar el escalímetro", "Bettina Laspina", "6 min", "cómo usar el escalímetro", "Leer medidas a escala directamente, sin hacer cuentas.", "Primeros planos del escalímetro sobre un plano.", "Demostración"],
  ]),
  "dib-construcciones": rows([
    ["Mediatriz y bisectriz con compás", "Bettina Laspina", "8 min", "mediatriz y bisectriz con compás construcción", "Las dos construcciones básicas que se usan en casi todos los ejercicios.", "El compás trazando arcos que se cortan.", "Demostración"],
    ["Perpendicular desde un punto", "Dibujo Técnico", "6 min", "trazar perpendicular desde un punto compás", "Cómo trazar una perpendicular exacta sin escuadra.", "Arcos auxiliares y la línea final.", "Demostración"],
    ["Dividir un segmento en partes iguales (Tales)", "Bettina Laspina", "8 min", "dividir segmento en partes iguales teorema de Tales", "El método de Tales para dividir en 5, 7 o las partes que quieras.", "Una recta auxiliar con divisiones y paralelas.", "Demostración"],
  ]),
  "dib-tangencias": rows([
    ["Recta tangente a una circunferencia", "Bettina Laspina", "8 min", "recta tangente a una circunferencia desde un punto exterior", "El radio y la tangente siempre forman 90° en el punto de contacto.", "La construcción con el arco capaz.", "Demostración"],
    ["Enlace de dos rectas con un arco", "Dibujo Técnico", "9 min", "enlace de dos rectas con arco de radio dado", "Cómo redondear una esquina con un radio exacto, como en una pieza real.", "Paralelas a distancia R y el centro del arco.", "Demostración"],
    ["Enlace de dos circunferencias", "Bettina Laspina", "11 min", "enlace de dos circunferencias tangencia exterior interior", "Tangencias interiores y exteriores con radios sumados o restados.", "Arcos auxiliares que localizan los centros.", "Ejercicios"],
  ]),
  "dib-poligonos": rows([
    ["Método general para polígonos regulares", "Bettina Laspina", "10 min", "método general polígonos regulares inscritos", "Un método que sirve para cualquier número de lados.", "El diámetro dividido y los vértices marcados.", "Demostración"],
    ["Octógono inscrito en un cuadrado", "Dibujo Técnico", "6 min", "octógono regular construcción compás", "Construcción rápida de un octógono a partir de un cuadrado.", "Arcos desde las esquinas y el octógono final.", "Demostración"],
    ["Polígonos dado el lado", "Bettina Laspina", "9 min", "polígono regular dado el lado construcción", "Cómo construir un polígono cuando te dan el lado, no el radio.", "Construcción de pentágono y heptágono.", "Ejercicios"],
  ]),
  "dib-caballera": rows([
    ["Perspectiva caballera desde cero", "Bettina Laspina", "10 min", "perspectiva caballera paso a paso", "El frente en verdadera magnitud y la profundidad oblicua reducida.", "Un cubo y una pieza simple construidos paso a paso.", "Demostración"],
    ["Coeficiente de reducción en caballera", "Dibujo Técnico", "7 min", "perspectiva caballera coeficiente de reducción", "Por qué la profundidad se multiplica por 0,5 y cómo cambia la imagen.", "La misma pieza con distintos coeficientes.", "Explicación"],
    ["Circunferencias en caballera", "Bettina Laspina", "9 min", "circunferencias en perspectiva caballera", "En la cara frontal se ven redondas; en las caras oblicuas, ovaladas.", "Un cilindro dibujado en caballera.", "Ejercicios"],
  ]),
  /* --------------------------------------------------------------- Inglés */
  "ing-vocab": rows([
    ["Engineering vocabulary: tools and materials", "English with Lucy", "12 min", "engineering vocabulary English tools materials lesson", "Palabras de herramientas y materiales que verás en el taller y en los manuales.", "Objetos reales con su nombre y pronunciación.", "Explicación"],
    ["Pronunciación de palabras técnicas difíciles", "BBC Learning English", "8 min", "BBC Learning English pronunciation technical words", "Cómo se dicen palabras como «thorough», «circuit» o «engineer».", "Primeros planos de la boca y repetición lenta.", "Demostración"],
    ["Falsos amigos para ingenieros", "Inglés con Andrés", "10 min", "falsos amigos inglés español técnico", "Palabras que parecen iguales pero significan otra cosa (actual, eventually…).", "Ejemplos de frases bien y mal traducidas.", "Explicación"],
  ]),
  "ing-present": rows([
    ["Present simple: la -s de la tercera persona", "English with Lucy", "10 min", "English with Lucy present simple third person s", "Cuándo y cómo se agrega -s/-es y cómo se pronuncia.", "Ejemplos con he, she e it.", "Explicación"],
    ["Describing a process in English", "BBC Learning English", "7 min", "describe a process in English sequencing words", "Uso de first, then, next, finally para contar pasos.", "Un proceso explicado paso a paso con imágenes.", "Demostración"],
    ["Ejercicios de present simple", "Inglés con Andrés", "12 min", "present simple ejercicios explicado en español", "Practica afirmativas, negativas y preguntas.", "Frases que se completan en pantalla.", "Ejercicios"],
  ]),
  "ing-pasiva": rows([
    ["Passive voice explained", "English with Lucy", "13 min", "English with Lucy passive voice", "Cuándo usar la voz pasiva y cómo se forma con be + participio.", "Frases transformadas de activa a pasiva.", "Explicación"],
    ["Pasiva en textos científicos", "BBC Learning English", "6 min", "passive voice scientific writing", "Por qué los informes técnicos dicen «was measured» y no «I measured».", "Fragmentos de informes reales comentados.", "Demostración"],
    ["Ejercicios de voz pasiva", "Inglés con Andrés", "11 min", "voz pasiva inglés ejercicios explicado en español", "Transforma oraciones en distintos tiempos verbales.", "La estructura en una tabla y ejemplos resueltos.", "Ejercicios"],
  ]),
  "ing-manuales": rows([
    ["How to read a datasheet", "SparkFun Electronics", "12 min", "how to read a datasheet SparkFun", "Qué partes de una hoja de datos importan y cuáles puedes saltar.", "Una datasheet real con las secciones señaladas.", "Demostración"],
    ["Skimming y scanning", "BBC Learning English", "7 min", "skimming and scanning reading strategies", "Dos formas de leer rápido: idea general o dato concreto.", "Un texto con la vista recorriéndolo de dos maneras.", "Explicación"],
    ["Imperativos en instrucciones", "English with Lucy", "9 min", "imperative sentences instructions English lesson", "Los manuales dan órdenes: «Do not open», «Press and hold».", "Etiquetas y advertencias reales traducidas.", "Explicación"],
  ]),
  "ing-comparatives": rows([
    ["Comparatives and superlatives", "English with Lucy", "12 min", "English with Lucy comparatives superlatives", "Reglas de -er/-est y more/most, con irregulares.", "Una tabla con adjetivos cortos y largos.", "Explicación"],
    ["Comparing products in English", "BBC Learning English", "8 min", "comparing products English as as not as as", "Uso de «as … as» y «not as … as» para comparar especificaciones.", "Dos productos comparados característica por característica.", "Demostración"],
    ["Ejercicios de comparativos", "Inglés con Andrés", "10 min", "comparativos y superlativos inglés ejercicios", "Practica con frases de especificaciones técnicas.", "Oraciones que se corrigen en pantalla.", "Ejercicios"],
  ]),
  "ing-past-perfect": rows([
    ["Present perfect vs past simple", "English with Lucy", "14 min", "English with Lucy present perfect vs past simple", "La diferencia entre un momento terminado y una experiencia hasta ahora.", "Líneas de tiempo para cada tiempo verbal.", "Explicación"],
    ["Already, yet, just, since, for", "BBC Learning English", "8 min", "already yet just since for present perfect", "Las palabras que acompañan al present perfect.", "Ejemplos en diálogos cortos.", "Explicación"],
    ["Ejercicios: ¿cuál uso?", "Inglés con Andrés", "11 min", "past simple vs present perfect ejercicios explicado en español", "Decide el tiempo verbal en frases de trabajo.", "Respuestas explicadas una a una.", "Ejercicios"],
  ]),
  "ing-future": rows([
    ["Will vs going to", "English with Lucy", "11 min", "English with Lucy will vs going to", "Decisiones del momento frente a planes ya decididos.", "Situaciones cotidianas con cada forma.", "Explicación"],
    ["Present continuous para el futuro", "BBC Learning English", "6 min", "present continuous for future arrangements", "Citas y planes fijos: «We are meeting on Monday».", "Una agenda con eventos programados.", "Explicación"],
    ["Predicciones en informes técnicos", "Inglés con Andrés", "9 min", "futuro will predicciones inglés técnico", "Cómo hablar de resultados esperados en un proyecto.", "Frases de informes con will y be likely to.", "Ejercicios"],
  ]),
  "ing-modals": rows([
    ["Modal verbs explained", "English with Lucy", "15 min", "English with Lucy modal verbs", "Obligación, consejo, posibilidad y permiso con un solo tipo de verbo.", "Una escala de «must» a «might».", "Explicación"],
    ["Safety signs in English", "BBC Learning English", "7 min", "safety signs English must not should vocabulary", "Cómo se expresan prohibiciones y obligaciones en las señales.", "Señales reales de taller traducidas.", "Demostración"],
    ["Ejercicios de modales", "Inglés con Andrés", "10 min", "verbos modales inglés ejercicios", "Elige el modal correcto según la situación.", "Oraciones con la respuesta explicada.", "Ejercicios"],
  ]),
  "ing-conditionals": rows([
    ["Zero, first and second conditional", "English with Lucy", "16 min", "English with Lucy conditionals zero first second", "Hechos, posibilidades reales e hipótesis.", "Un esquema con la estructura de cada uno.", "Explicación"],
    ["Conditionals in troubleshooting guides", "BBC Learning English", "7 min", "if clauses troubleshooting instructions English", "«If the light blinks, restart the device»: condicionales en manuales.", "Fragmentos de guías de solución de problemas.", "Demostración"],
    ["Ejercicios de condicionales", "Inglés con Andrés", "12 min", "condicionales inglés ejercicios explicado en español", "Completa frases con el tiempo verbal correcto.", "Ejercicios resueltos con explicación.", "Ejercicios"],
  ]),
  "ing-prepositions": rows([
    ["In, on, at: time and place", "English with Lucy", "13 min", "English with Lucy in on at prepositions", "La regla del triángulo: de lo general a lo específico.", "Un esquema de triángulo invertido con ejemplos.", "Explicación"],
    ["Linking words: however, therefore", "BBC Learning English", "8 min", "linking words however therefore although", "Conectores para unir ideas en textos formales.", "Párrafos antes y después de usar conectores.", "Explicación"],
    ["Ejercicios de preposiciones", "Inglés con Andrés", "10 min", "preposiciones in on at ejercicios", "Practica con fechas, lugares y objetos.", "Frases completadas en pantalla.", "Ejercicios"],
  ]),
  "ing-emails": rows([
    ["How to write a formal email", "English with Lucy", "14 min", "English with Lucy formal email", "Saludo, propósito, cuerpo y cierre de un correo formal.", "Un email escrito desde cero con frases útiles.", "Demostración"],
    ["Useful phrases for reports", "BBC Learning English", "9 min", "useful phrases for writing reports English", "Frases para introducir, resumir y concluir un informe.", "Una plantilla de informe comentada.", "Explicación"],
    ["Errores comunes en correos en inglés", "Inglés con Andrés", "10 min", "errores correos formales en inglés", "Lo que suena demasiado directo o informal.", "Correos corregidos línea por línea.", "Explicación"],
  ]),
  /* ----------------------------------------------------------- Circuitos */
  "cir-magnitudes": rows([
    ["Cómo usar un multímetro", "SparkFun Electronics", "12 min", "cómo usar un multímetro medir voltaje corriente resistencia", "Medir voltaje en paralelo, corriente en serie y resistencia sin alimentación.", "El multímetro en cada modo con las puntas bien conectadas.", "Demostración"],
    ["Potencia eléctrica en casa", "Khan Academy en español", "8 min", "potencia eléctrica watts consumo explicación", "Qué significan los watts de tus aparatos y cómo se calcula el consumo.", "Etiquetas de aparatos y el cálculo P = V·I.", "Explicación"],
    ["Corriente continua vs alterna", "Física en Fácil", "7 min", "corriente continua vs corriente alterna explicación", "La diferencia entre la pila y el enchufe.", "Gráficas de voltaje en el tiempo para cada una.", "Explicación"],
  ]),
  "cir-ohm": rows([
    ["Comprobar la ley de Ohm con un multímetro", "Electrónica Fácil", "9 min", "comprobar ley de Ohm experimento multímetro resistencia", "Varía el voltaje y mide la corriente: la relación es una recta.", "Una protoboard, la fuente y la tabla de medidas.", "Experimento"],
    ["Resistencia para un LED", "SparkFun Electronics", "8 min", "calcular resistencia para LED", "Cuánta resistencia poner para que el LED no se queme.", "El cálculo (V − Vf)/I y el LED encendido.", "Ejercicios"],
    ["Código de colores de resistencias", "Profe Alex", "10 min", "código de colores de resistencias cómo leer", "Cómo leer las bandas de colores y la tolerancia.", "Resistencias reales leídas una a una.", "Ejercicios"],
  ]),
  "cir-serie-paralelo": rows([
    ["Focos en serie y en paralelo", "Física en Fácil", "7 min", "focos en serie y paralelo experimento brillo", "Por qué en serie brillan menos y si uno se apaga, se apagan todos.", "Dos montajes con focos y una pila.", "Experimento"],
    ["Resistencia equivalente: ejercicios mixtos", "Julioprofe", "15 min", "Julioprofe resistencia equivalente circuito mixto", "Reduce un circuito mixto por partes hasta una sola resistencia.", "El circuito redibujado en cada paso.", "Ejercicios"],
    ["Divisor de voltaje", "SparkFun Electronics", "9 min", "divisor de voltaje explicación", "Dos resistencias en serie reparten el voltaje en proporción.", "La fórmula y una medida real con multímetro.", "Demostración"],
  ]),
  "cir-kirchhoff": rows([
    ["Mallas paso a paso", "Julioprofe", "16 min", "Julioprofe análisis de mallas Kirchhoff", "Plantea una ecuación por malla y resuelve el sistema.", "Circuito con dos mallas y el sistema de ecuaciones.", "Ejercicios"],
    ["Ley de nodos con ejemplos", "Khan Academy en español", "8 min", "ley de corrientes de Kirchhoff nodos ejemplos", "Lo que entra a un nodo es igual a lo que sale.", "Flechas de corriente en un nodo y su suma.", "Explicación"],
    ["Comprobar Kirchhoff en protoboard", "Electrónica Fácil", "10 min", "comprobar leyes de Kirchhoff protoboard medición", "Mide voltajes en una malla y comprueba que suman cero.", "Un circuito real medido punto por punto.", "Experimento"],
  ]),
  "cir-rc": rows([
    ["Carga de un capacitor en el osciloscopio", "Electrónica Fácil", "8 min", "carga y descarga capacitor osciloscopio experimento", "La curva exponencial vista en un osciloscopio real.", "La pantalla del osciloscopio con la curva de carga.", "Experimento"],
    ["Constante de tiempo τ = RC", "Khan Academy en español", "9 min", "constante de tiempo RC capacitor explicación", "Qué significa τ y cuánto tarda en cargarse un capacitor.", "La gráfica con 63 % en τ y casi 100 % en 5τ.", "Explicación"],
    ["LED que se apaga lento con un capacitor", "SparkFun Electronics", "7 min", "LED capacitor descarga lenta circuito", "Un capacitor alimenta el LED unos segundos tras desconectar.", "El montaje en protoboard y el LED apagándose.", "Demostración"],
  ]),
};

/** Resúmenes de los videos que ya traía cada tema (por título). */
export const VIDEO_SUMMARIES: Record<string, { about: string; see: string }> = {
  "Límites: idea intuitiva desde cero": { about: "Explica qué significa que una función «se acerque» a un valor sin necesidad de llegar.", see: "Gráficas y tablas en pizarra, sin fórmulas complicadas." },
  "Indeterminación 0/0 por factorización": { about: "Cómo salir de 0/0 factorizando y cancelando el factor que molesta.", see: "Ejercicios con diferencia de cuadrados y trinomios." },
  "¿Qué es realmente una derivada? (visual)": { about: "La derivada como la razón de cambio en un instante, explicada con animaciones.", see: "Animaciones de pendientes que se acercan a la tangente." },
  "Derivada por definición paso a paso": { about: "Aplica el límite del cociente incremental a funciones sencillas.", see: "El desarrollo algebraico completo en pizarra." },
  "Todas las reglas de derivación en 15 minutos": { about: "Un repaso rápido de potencia, producto, cociente y cadena.", see: "Una tabla resumen y ejemplos cortos." },
  "Sumas de Riemann explicadas con dibujos": { about: "El área se aproxima con rectángulos y se vuelve exacta en el límite.", see: "Rectángulos cada vez más finos bajo la curva." },
  "Teorema fundamental del cálculo": { about: "Por qué derivar e integrar son operaciones inversas.", see: "Animaciones del área que crece al mover el extremo." },
  "Problemas de optimización paso a paso": { about: "Cómo plantear la función a optimizar y usar la derivada para encontrar el mejor valor.", see: "Dibujo del problema, la función y la tabla de signos." },
  "Vectores en 3D desde cero": { about: "Coordenadas en el espacio, componentes y magnitud de un vector.", see: "Ejes x, y, z en perspectiva y cálculos de magnitud." },
  "Producto punto y producto cruz": { about: "Las dos multiplicaciones de vectores y para qué sirve cada una.", see: "Fórmulas, determinante y ejemplos con números." },
  "Descomposición de vectores fácil": { about: "Separar un vector en componentes con seno y coseno.", see: "El triángulo rectángulo dibujado sobre el vector." },
  "MRUV con ejemplos de examen": { about: "Las ecuaciones del movimiento con aceleración constante aplicadas a problemas.", see: "Problemas resueltos con datos, fórmula y resultado." },
  "Diagramas de cuerpo libre sin errores": { about: "Cómo dibujar todas las fuerzas sobre un objeto sin olvidar ninguna.", see: "Bloques, cuerdas y planos con sus flechas de fuerza." },
  "Las 3 leyes de Newton con experimentos": { about: "Inercia, F = m·a y acción-reacción con ejemplos cotidianos.", see: "Pequeños experimentos con carritos y masas." },
  "Conservación de la energía": { about: "La energía mecánica se mantiene si no hay rozamiento.", see: "Problemas con alturas y velocidades resueltos." },
  "Calor específico y calor latente": { about: "Calentar sube la temperatura; cambiar de estado no, aunque absorba calor.", see: "La curva de calentamiento del agua explicada por tramos." },
  "Primera ley de la termodinámica": { about: "El calor que entra se reparte entre trabajo y energía interna.", see: "Un pistón con gas y el balance ΔU = Q − W." },
  "El átomo en 10 minutos": { about: "Núcleo, electrones y los números que identifican a cada átomo.", see: "Esquemas del átomo y ejemplos con la tabla." },
  "Tendencias periódicas sin memorizar": { about: "Cómo deducir radio, electronegatividad y energía de ionización por la posición.", see: "Flechas sobre la tabla periódica." },
  "Tipos de enlace con ejemplos": { about: "Iónico, covalente y metálico, y cómo distinguirlos.", see: "Ejemplos con sal, agua y metales." },
  "Estequiometría: el método del puente": { about: "Pasar de gramos a moles, usar la ecuación y volver a gramos.", see: "Un esquema de puente con las conversiones." },
  "Reactivo limitante paso a paso": { about: "Cuál reactivo se acaba primero y cuánto producto se forma.", see: "Un ejercicio completo con tabla de moles." },
  "Ley de los gases ideales": { about: "La relación PV = nRT y cómo usarla.", see: "Ejercicios con conversión de unidades." },
  "pH explicado fácil": { about: "Qué mide el pH y por qué la escala es logarítmica.", see: "La escala de 0 a 14 con sustancias de casa." },
  "Variables en Python desde cero": { about: "Qué es una variable y cómo guardar datos en Python.", see: "Código escrito en vivo en el editor." },
  "if, elif, else con ejemplos": { about: "Cómo tomar decisiones en un programa según condiciones.", see: "Programas cortos que responden distinto según el dato." },
  "for y while explicados": { about: "Las dos formas de repetir instrucciones y cuándo usar cada una.", see: "Ejemplos de conteo y repetición con condición." },
  "Funciones en Python": { about: "Cómo crear funciones con parámetros y valores de retorno.", see: "Funciones definidas y llamadas en el editor." },
  "Recursión visualizada": { about: "Una función que se llama a sí misma hasta llegar al caso base.", see: "La pila de llamadas animada." },
  "Listas en Python": { about: "Cómo crear, recorrer y modificar listas.", see: "Ejemplos de índices, append y bucles sobre listas." },
  "Tipos de líneas según norma": { about: "Qué significa cada línea: visible, oculta, de eje y de cota.", see: "Una lámina con cada tipo de línea." },
  "Hexágono con compás en 2 minutos": { about: "El radio cabe seis veces en la circunferencia: así sale el hexágono.", see: "El compás marcando seis puntos." },
  "Vistas de una pieza paso a paso": { about: "Cómo obtener alzado, planta y perfil de una pieza.", see: "La pieza y sus vistas proyectadas." },
  "La caja de vidrio: entender las proyecciones": { about: "Imaginar la pieza dentro de una caja y proyectar sobre cada cara.", see: "La caja que se despliega en un plano." },
  "Reglas de acotación ISO": { about: "Normas para colocar líneas de cota, flechas y cifras.", see: "Ejemplos correctos e incorrectos lado a lado." },
  "Isométrico desde cero": { about: "Los tres ejes a 120° y cómo levantar una pieza simple.", see: "Una caja que se dibuja en perspectiva." },
  "Cortes y secciones en dibujo técnico": { about: "Cómo mostrar el interior de una pieza cortándola con un plano.", see: "La pieza cortada y el rayado a 45°." },
  "Vocabulario técnico para ingenieros": { about: "Palabras frecuentes en manuales y fichas técnicas.", see: "Listas de palabras con ejemplos en contexto." },
  "Present simple técnico": { about: "El presente simple para describir cómo funciona algo.", see: "Frases de manuales explicadas." },
  "Voz pasiva en textos técnicos": { about: "Por qué los textos técnicos prefieren la pasiva.", see: "Frases activas transformadas en pasivas." },
  "Cómo leer un datasheet": { about: "Qué buscar primero en una hoja de datos.", see: "Una datasheet con las secciones señaladas." },
  "Comparativos y superlativos": { about: "Cómo comparar características en inglés.", see: "Ejemplos con especificaciones de productos." },
  "Past simple vs present perfect": { about: "Cuándo usar cada tiempo verbal en contextos de trabajo.", see: "Líneas de tiempo y ejemplos." },
  "Will vs going to": { about: "Planes, predicciones y decisiones rápidas.", see: "Diálogos cortos con cada forma." },
  "Modal verbs en manuales": { about: "Must, should, can y may en instrucciones y advertencias.", see: "Fragmentos reales de manuales." },
  "Conditionals 0, 1, 2": { about: "Los tres condicionales más usados y su estructura.", see: "Esquemas con if + tiempo verbal." },
  "Preposiciones in, on, at": { about: "Las preposiciones de tiempo y lugar más usadas.", see: "Ejemplos con fechas y lugares." },
  "Cómo escribir emails formales en inglés": { about: "Estructura y frases para un correo profesional.", see: "Un email modelo comentado." },
  "Voltaje, corriente y resistencia con la analogía del agua": { about: "La presión, el caudal y el estrechamiento del tubo como voltaje, corriente y resistencia.", see: "Tanques y tuberías al lado de un circuito." },
  "Ley de Ohm con ejemplos": { about: "V = I·R aplicada a circuitos simples.", see: "Circuitos con valores y el cálculo de cada magnitud." },
  "Serie vs paralelo, de una vez": { about: "Cómo se comportan la corriente y el voltaje en cada conexión.", see: "Dos circuitos comparados lado a lado." },
  "Kirchhoff paso a paso": { about: "Ley de nodos y de mallas para resolver circuitos.", see: "Un circuito resuelto con ecuaciones." },
  "Carga y descarga de un capacitor": { about: "Cómo se llena y vacía un capacitor a través de una resistencia.", see: "Las curvas exponenciales de carga y descarga." },
};

/** Videos genéricos (búsquedas) para un tema que todavía no tiene lista propia. */
function fallbackVideos(topic: Topic, subjectName: string): DemoVideo[] {
  const t = topic.title;
  return rows([
    [`${t}: explicación desde cero`, "Búsqueda en YouTube", "≈10 min", `${t} ${subjectName} explicación desde cero`, `Una explicación introductoria de «${t}» para entender la idea antes de practicar.`, "Videos de varios canales educativos; elige el que tenga mejor valoración.", "Explicación"],
    [`${t}: paso a paso`, "Búsqueda en YouTube", "≈10 min", `${t} ${subjectName} paso a paso`, `Demostraciones de cómo se hace «${t}» con cada paso visible.`, "La construcción o el procedimiento completo, sin saltos.", "Demostración"],
    [`${t}: ejercicios resueltos`, "Búsqueda en YouTube", "≈12 min", `${t} ${subjectName} ejercicios resueltos`, `Ejercicios de «${t}» resueltos de menor a mayor dificultad.`, "Problemas tipo examen con la solución explicada.", "Ejercicios"],
  ]);
}

/** Todos los videos de un tema (los que ya tenía + los de demostración), con resumen. */
export function videosFor(topic: Topic, subjectName: string): DemoVideo[] {
  const own: DemoVideo[] = topic.videos.map((v) => {
    const sum = VIDEO_SUMMARIES[v.title];
    return {
      ...v,
      about: sum?.about ?? `Explica «${v.title}» paso a paso, ideal para repasar ${topic.title.toLowerCase()} antes de practicar.`,
      see: sum?.see ?? "El procedimiento en pantalla con ejemplos resueltos.",
    };
  });
  const extra = TOPIC_VIDEOS[topic.id] ?? fallbackVideos(topic, subjectName);
  const seen = new Set(own.map((v) => v.title));
  const all = [...own, ...extra.filter((v) => !seen.has(v.title))];
  return all.length >= 3 ? all : [...all, ...fallbackVideos(topic, subjectName)].slice(0, 3);
}

export const youtubeSearchUrl = (query: string) => `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
