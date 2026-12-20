import type { TopicFormulario } from "./tipos";

/**
 * Formulario de Programación (Python). Aquí «formulas» son estructuras y sintaxis,
 * «constants» son operadores y valores, y «units» son los tipos de datos.
 * Todos los ejemplos se comprobaron con python3.
 */
const TITULOS = { formulas: "Estructuras y sintaxis", constants: "Operadores y valores", units: "Tipos de datos" };

export const FORMULARIO_PROGRAMACION: Record<string, TopicFormulario> = {
  "pro-variables": {
    titles: TITULOS,
    formulas: [
      { f: "nombre = valor", name: "Guardar un valor en una variable (el nombre va a la izquierda)", vars: "edad = 19  →  edad vale 19" },
      { f: "x += 5   (también -=, *=, /=, //=)", name: "Actualizar una variable a partir de su valor anterior", vars: "x = 5; x += 3; x *= 2  →  x vale 16" },
      { f: "a, b = b, a", name: "Intercambiar dos variables en una línea", vars: "a, b = 3, 8; a, b = b, a  →  a = 8, b = 3" },
      { f: "int(x) · float(x) · str(x)", name: "Convertir un valor a otro tipo", vars: "int(7.9) → 7 (corta, no redondea) · float(3) → 3.0 · str(19) → '19'" },
      { f: 'f"texto {expresión}"', name: "Armar un texto con valores adentro (f-string)", vars: 'f"Total: {12.5 * 4}"  →  \'Total: 50.0\'' },
      { f: "n % 10 · n // 10", name: "Sacar la última cifra de un entero / quitársela", vars: "4827 % 10 → 7 · 4827 // 10 → 482" },
      { f: "round(x, d)", name: "Redondear a d decimales", vars: "round(5.666, 1) → 5.7 · round(0.1 + 0.2, 2) → 0.3" },
      { f: "type(x)", name: "Saber de qué tipo es un valor", vars: "type(3.0) → <class 'float'>" },
    ],
    constants: [
      { name: "/  (división)", value: "Siempre da float: 7 / 2 → 3.5" },
      { name: "//  (división entera)", value: "Redondea hacia abajo: 17 // 5 → 3 · -7 // 2 → -4" },
      { name: "%  (residuo o módulo)", value: "17 % 5 → 2 · -7 % 2 → 1 (n % 2 == 0 significa par)" },
      { name: "**  (potencia)", value: "2 ** 5 → 32 · 16 ** 0.5 → 4.0 (raíz cuadrada)" },
      { name: "+ y * con texto", value: '"3" + "4" → \'34\' (une) · "3" * 3 → \'333\' (repite)' },
      { name: "and · or · not", value: "10 > 3 and 2 > 5 → False · 10 > 3 or 2 > 5 → True · not (4 == 4) → False" },
      { name: "Decimales inexactos", value: "0.1 + 0.2 == 0.3 → False; compara redondeando: round(0.1 + 0.2, 2) == 0.3 → True" },
    ],
    units: [
      { mag: "int", unit: "Entero: 19, -7, 0", note: "Sin punto decimal. // y % entre enteros dan int." },
      { mag: "float", unit: "Decimal: 3.14, 7.0, 3.5", note: "Se escribe con punto, no con coma. / siempre devuelve float." },
      { mag: "str", unit: 'Texto: "hola", "42"', note: 'Va entre comillas. "42" es texto, no número: "42" + 1 da error.' },
      { mag: "bool", unit: "True / False", note: "Resultado de una comparación: 5 > 3 → True. Con mayúscula inicial." },
    ],
    tips: [
      'No sumes texto con número: "Tienes " + 19 da TypeError. Usa str(edad) o f"Tienes {edad} años".',
      "= guarda un valor; == pregunta si dos valores son iguales.",
      "Con números, b = a copia el valor: si después cambias a, b no cambia.",
      "round(7.5) → 8 pero round(2.5) → 2: Python redondea los «.5» al par más cercano.",
    ],
  },

  "pro-condicionales": {
    titles: TITULOS,
    formulas: [
      { f: "if condición:\n    bloque", name: "Ejecutar el bloque solo si la condición es True", vars: 'x = 8; if x > 5: print("grande")  →  grande' },
      { f: "if condición:\n    …\nelse:\n    …", name: "Elegir entre dos caminos", vars: 'n = 12; if n % 2 == 0: "par" else: "impar"  →  par' },
      { f: "if c1:\n    …\nelif c2:\n    …\nelse:\n    …", name: "Varias opciones: solo se ejecuta la PRIMERA rama verdadera", vars: 'x = 4; if x > 2: "1" elif x > 3: "2"  →  imprime solo 1' },
      { f: "if c1:\n    if c2:\n        …", name: "Condicional anidado: la segunda pregunta solo se hace si la primera es True", vars: 'x = 3, y = 7: if x > 2 → if y < 5 (no) → else  →  B' },
      { f: "return condición", name: "Función que responde True/False sin usar if", vars: "def es_positivo(n): return n > 0  →  es_positivo(-2) → False" },
      { f: "a == b == c · a < x <= b", name: "Comparaciones encadenadas", vars: "3 == 3 == 3 → True · 4.0 <= 5.2 < 5.5 → True" },
    ],
    constants: [
      { name: "== · !=", value: "Igual / distinto: 5 == 3 → False · 5 != 3 → True" },
      { name: "< · > · <= · >=", value: "Menor, mayor, menor o igual, mayor o igual: 4.0 >= 4.0 → True" },
      { name: "and", value: "True solo si las dos son True: True and False → False" },
      { name: "or", value: "True si al menos una es True: True or False → True" },
      { name: "not", value: "Invierte: not True → False" },
      { name: "Prioridad", value: "Primero not, luego and, al final or: True and False or True → True. Usa paréntesis si dudas." },
      { name: "Valores que cuentan como False", value: '0, 0.0, "", [] y None. if 0: no entra; if 5: sí entra.' },
    ],
    units: [
      { mag: "bool", unit: "True / False", note: "Toda condición termina siendo un bool." },
      { mag: "int / float", unit: "Se comparan entre sí sin problema", note: "4 == 4.0 → True." },
      { mag: "str", unit: 'Se comparan letra por letra', note: '"piedra" == "Piedra" → False: importan las mayúsculas.' },
      { mag: "None", unit: "«Sin valor»", note: "Se pregunta con is None / is not None." },
    ],
    tips: [
      "Ordena los elif del más exigente al menos exigente: pregunta n >= 90 antes que n >= 80, o el 95 caerá en «B».",
      "if x = 5: es un error de sintaxis; para comparar se usa ==.",
      "No olvides los dos puntos ( : ) al final del if/elif/else ni la sangría de 4 espacios.",
      "Dos if seguidos se revisan los dos; con if/elif, al cumplirse uno se saltan los demás.",
    ],
  },

  "pro-bucles": {
    titles: TITULOS,
    formulas: [
      { f: "for i in range(fin):", name: "Repetir fin veces; i va de 0 a fin − 1", vars: "range(4)  →  0, 1, 2, 3" },
      { f: "for i in range(inicio, fin, paso):", name: "Contar desde inicio hasta fin − 1 de paso en paso", vars: "range(2, 10, 3)  →  2, 5, 8" },
      { f: "for i in range(fin, inicio, -1):", name: "Contar hacia atrás", vars: "range(10, 0, -1)  →  10, 9, …, 1" },
      { f: "for elemento in secuencia:", name: "Recorrer un texto o una lista elemento por elemento", vars: 'for c in "sol": print(c)  →  s, o, l' },
      { f: "while condición:\n    …\n    actualizar", name: "Repetir mientras la condición sea True (hay que cambiarla adentro)", vars: "n = 3; while n > 0: print(n); n -= 1  →  3, 2, 1" },
      { f: "s = 0\nfor i in range(1, n + 1):\n    s += i", name: "Acumulador: sumar dentro del bucle", vars: "con n = 5  →  s = 15" },
      { f: "c = 0\nfor v in lista:\n    if condición:\n        c += 1", name: "Contador: contar cuántos cumplen algo", vars: "pares en [4, 8, 15, 16, 23, 42]  →  c = 4" },
      { f: "break · continue", name: "break sale del bucle; continue salta a la siguiente vuelta", vars: "for i in range(10): (i == 2 → continue, i == 5 → break)  →  0 1 3 4" },
    ],
    constants: [
      { name: "Vueltas de range", value: "range(n) da n vueltas · range(a, b) da b − a vueltas: range(3, 7) → 4" },
      { name: "Acumulador de suma", value: "Empieza en 0: s = 0" },
      { name: "Acumulador de producto", value: "Empieza en 1: p = 1 (si empieza en 0, todo da 0)" },
      { name: "n % d == 0", value: "d divide exactamente a n (útil para pares, múltiplos y primos)" },
      { name: "n % 10 · n //= 10", value: "Sacar la última cifra y quitarla, para recorrer las cifras con while" },
      { name: 'print(x, end="")', value: 'Imprime sin saltar de línea: tres veces print("*", end="") → ***' },
      { name: "Bucles anidados", value: "El de adentro da todas sus vueltas por cada vuelta del de afuera: 3 × 3 = 9 vueltas" },
    ],
    units: [
      { mag: "int", unit: "Contadores y acumuladores", note: "i, c, s, pasos…" },
      { mag: "range", unit: "Secuencia de enteros", note: "No incluye el valor fin." },
      { mag: "str", unit: "Se recorre letra por letra", note: 'for c in "hola"' },
      { mag: "list", unit: "Se recorre valor por valor", note: "for v in [4, 8, 15]" },
    ],
    tips: [
      "range(1, 10) llega hasta 9: para incluir n escribe range(1, n + 1).",
      "En un while, la variable de la condición debe cambiar dentro del bucle; si no, nunca termina.",
      "Inicializa contadores y acumuladores ANTES del bucle, no adentro.",
      "Usa for cuando sabes cuántas vueltas son; while cuando dependes de una condición.",
    ],
  },

  "pro-funciones": {
    titles: TITULOS,
    formulas: [
      { f: "def nombre(parámetros):\n    …\n    return valor", name: "Definir una función que devuelve un resultado", vars: "def doble(x): return x * 2  →  doble(6) → 12" },
      { f: "def f(a, b=valor):", name: "Parámetro con valor por defecto (opcional al llamar)", vars: "def potencia(b, e=2): return b ** e  →  potencia(3) → 9 · potencia(2, 5) → 32" },
      { f: "return a, b\nx, y = f(…)", name: "Devolver varios valores (una tupla) y desarmarlos", vars: "minmax(9, 4) → (4, 9)  →  lo, hi = minmax(9, 4) da lo = 4, hi = 9" },
      { f: "f(x) = g(x) + g(x + 1)", name: "Una función puede llamar a otra", vars: "g(x) = x * 2  →  f(3) = 6 + 8 = 14" },
      { f: "lambda x: expresión", name: "Función corta sin nombre, de una sola expresión", vars: "(lambda t: t * t)(3) → 9" },
      { f: "def g(h, v):\n    return h(h(v))", name: "Pasar una función como argumento", vars: "con f(x) = x + 1  →  g(f, 5) → 7" },
      { f: "import math\nmath.sqrt(x)", name: "Usar funciones de una biblioteca", vars: "math.sqrt(25) → 5.0" },
    ],
    constants: [
      { name: "return", value: "Entrega el valor y TERMINA la función: lo que está después no se ejecuta" },
      { name: "print", value: "Solo muestra en pantalla; no entrega nada para usar en una cuenta" },
      { name: "None", value: "Lo que devuelve una función sin return: r = f() → r es None" },
      { name: "Variable local", value: "x = 5 dentro de f no cambia la x de afuera" },
      { name: "Números como argumento", value: "f(k) no cambia k afuera (n = n + 1 crea un valor nuevo)" },
      { name: "Listas como argumento", value: "lista.append(99) dentro de la función SÍ cambia la lista de afuera" },
      { name: "x ** 0.5 · round(x, 1)", value: "Raíz cuadrada y redondeo: 16 ** 0.5 → 4.0 · round(5.666, 1) → 5.7" },
    ],
    units: [
      { mag: "Parámetro", unit: "El nombre en la definición", note: "def area(b, h): → b y h" },
      { mag: "Argumento", unit: "El valor real al llamar", note: "area(4, 3) → 4 y 3" },
      { mag: "tuple", unit: "Varios valores juntos: (4, 9)", note: "Es lo que devuelve return a, b." },
      { mag: "function", unit: "Una función también es un valor", note: "Se puede guardar o pasar sin paréntesis: g(f, 5)." },
    ],
    tips: [
      "Si vas a usar el resultado (2 * f(3), guardarlo, compararlo) necesitas return, no print.",
      "Revisa que TODOS los caminos tengan return; si no, en algún caso la función devuelve None.",
      "No uses una lista como valor por defecto (def f(a, lista=[])): se comparte entre llamadas. Usa lista=None y créala adentro.",
      "Definir la función no la ejecuta: hay que llamarla con paréntesis, f(…).",
    ],
  },

  "pro-recursion": {
    titles: TITULOS,
    formulas: [
      { f: "def f(n):\n    if caso_base:\n        return valor\n    return … f(n más pequeño) …", name: "Plantilla de toda función recursiva: caso base + paso recursivo", vars: "def fact(n): if n <= 1: return 1 / return n * fact(n - 1)  →  fact(5) → 120" },
      { f: "n! = n · (n − 1)!   con 0! = 1", name: "Factorial", vars: "5! = 5 · 4 · 3 · 2 · 1 = 120" },
      { f: "f(n) = n + f(n − 1)   con f(0) = 0", name: "Suma de 1 a n", vars: "f(4) = 4 + 3 + 2 + 1 + 0 = 10" },
      { f: "fib(n) = fib(n − 1) + fib(n − 2)   con fib(0) = 0, fib(1) = 1", name: "Fibonacci (dos llamadas por paso)", vars: "fib(7) → 13" },
      { f: "f(n) = n % 10 + f(n // 10)   con f(0) = 0", name: "Recorrer las cifras de un número", vars: "f(4729) = 9 + 2 + 7 + 4 = 22" },
      { f: "f(s) = f(s[1:]) + s[0]   con f(\"\") = \"\"", name: "Recorrer un texto (o lista) quitando el primero", vars: 'f("hola") → \'aloh\'' },
      { f: "mcd(a, b) = mcd(b, a % b)   con mcd(a, 0) = a", name: "Máximo común divisor (Euclides)", vars: "mcd(84, 36) → 12" },
      { f: "b**e = (b**(e // 2))² · (b si e es impar)", name: "Potencia rápida: divide el exponente a la mitad", vars: "potencia_rapida(2, 10) → 1024" },
    ],
    constants: [
      { name: "Llamadas de fact(n) con caso base 0", value: "n + 1 llamadas: fact(6) hace 7 y da 720" },
      { name: "Torres de Hanoi", value: "2ⁿ − 1 movimientos: con 3 discos, 7" },
      { name: "Subconjuntos de n elementos", value: "2ⁿ: con 4 elementos, 16" },
      { name: "C(n, k) = C(n−1, k−1) + C(n−1, k)", value: "Con C(n, 0) = C(n, n) = 1: C(5, 2) → 10" },
      { name: "Límite de recursión de Python", value: "≈ 1000 llamadas (sys.getrecursionlimit() → 1000); al pasarlo: RecursionError" },
      { name: "Orden de ejecución", value: "Lo que está ANTES de la llamada se hace al bajar; lo que está DESPUÉS, al volver (orden inverso)" },
    ],
    units: [
      { mag: "int", unit: "n se achica hacia el caso base", note: "n − 1, n // 2, n // 10" },
      { mag: "str", unit: "s[1:] quita la primera letra", note: 'Caso base típico: s == ""' },
      { mag: "list", unit: "lista[0] + f(lista[1:])", note: "Caso base típico: lista vacía []" },
      { mag: "None", unit: "Lo que devuelve si no hay return", note: "Por eso el paso debe decir return f(…)." },
    ],
    tips: [
      "Sin caso base (o si nunca se alcanza) la función se llama sin fin y Python lanza RecursionError.",
      "Cada llamada debe acercarse al caso base: f(n - 1) hacia 0, nunca f(n) ni f(n + 1).",
      "Escribe return f(…): llamar a f(…) sin return calcula el valor pero lo pierde.",
      "Para trazar, dibuja la pila: anota cada llamada hacia abajo y resuelve de vuelta hacia arriba.",
    ],
  },

  "pro-arreglos": {
    titles: TITULOS,
    formulas: [
      { f: "lista[i]   (i de 0 a len(lista) − 1)", name: "Leer o cambiar el elemento en la posición i", vars: "a = [10, 20, 30, 40]  →  a[0] → 10 · a[3] → 40" },
      { f: "lista[-1]", name: "Último elemento (los negativos cuentan desde el final)", vars: "[10, 20, 30, 40][-1] → 40" },
      { f: "lista[inicio:fin]", name: "Tajada (slicing) desde inicio hasta fin − 1", vars: "[3, 6, 9, 12, 15][1:4] → [6, 9, 12]" },
      { f: "lista[::paso]", name: "Tomar saltando; con -1 se invierte", vars: "[1, 2, 3, 4, 5, 6][::2] → [1, 3, 5] · [::-1] → [6, 5, 4, 3, 2, 1]" },
      { f: "append(x) · insert(i, x) · pop()", name: "Agregar al final, insertar en i, sacar el último (y devolverlo)", vars: "a = [5, 3, 8, 1]; a.insert(1, 99); a.pop() → 1  →  a = [5, 99, 3, 8]" },
      { f: "for i in range(len(lista)):", name: "Recorrer usando la posición (cuando necesitas i)", vars: "para comparar a[i] con a[i + 1] usa range(len(a) - 1)" },
      { f: "[expresión for x in lista if condición]", name: "Lista por comprensión: crear una lista nueva filtrando y transformando", vars: "[x * x for x in [2, 4, 6, 8] if x > 2] → [16, 36, 64]" },
      { f: "matriz[fila][columna]", name: "Lista de listas (matriz)", vars: "m = [[1, 2, 3], [4, 5, 6]]  →  m[1][2] → 6 · len(m) → 2 filas · len(m[0]) → 3 columnas" },
      { f: "a[i], a[j] = a[j], a[i]", name: "Intercambiar dos elementos (base de los ordenamientos)", vars: "a = [4, 7]; a[0], a[1] = a[1], a[0]  →  [7, 4]" },
    ],
    constants: [
      { name: "len · sum · max · min", value: "len([5, 8, 2, 7]) → 4 · sum([2, 4, 6]) → 12 · max([2, 9, 4]) → 9 · min([2, 9, 4]) → 2" },
      { name: "sorted(a) vs a.sort()", value: "sorted([3, 1, 2]) → [1, 2, 3] (lista nueva) · a.sort() ordena a y devuelve None" },
      { name: "b = a vs b = a[:]", value: "b = a es la MISMA lista (cambiar b cambia a) · a[:] hace una copia" },
      { name: "x in lista", value: "¿Está x? 1 in [3, 1, 4] → True · x not in r para evitar repetidos" },
      { name: "+ y * con listas", value: "[1, 2] + [3] → [1, 2, 3] · [1, 2] * 2 → [1, 2, 1, 2]" },
      { name: "Rotar con slicing", value: "a[2:] + a[:2] con [1, 2, 3, 4, 5] → [3, 4, 5, 1, 2]" },
    ],
    units: [
      { mag: "list", unit: "[5.5, 6.0, 4.8]", note: "Ordenada y modificable. Índices desde 0." },
      { mag: "list de listas", unit: "[[1, 2], [3, 4]]", note: "Matriz: primero fila, después columna." },
      { mag: "tuple", unit: "(4, 9)", note: "Como una lista, pero no se puede modificar." },
      { mag: "str", unit: '"python"', note: 'También usa índices y slicing: "python"[1:4] → \'yth\'.' },
    ],
    tips: [
      "En una lista de 8 elementos el último índice es 7; a[8] da IndexError.",
      "lista[a:b] NO incluye la posición b.",
      "No borres elementos de una lista mientras la recorres con for: se saltan elementos. Crea una lista nueva: [x for x in a if x % 2 != 0].",
      "Si necesitas la lista original intacta, trabaja sobre una copia (a[:] o sorted(a)).",
    ],
  },
};
