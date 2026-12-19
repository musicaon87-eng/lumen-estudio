import type { Subject } from "@/lib/types";

export const programacion: Subject = {
  id: "programacion",
  name: "Programación",
  tagline: "Pensar en pasos precisos",
  accent: "#6157A0",
  icon: "code",
  topics: [
    {
      id: "pro-variables",
      title: "Variables y tipos",
      summary: "Guardar datos con nombre: enteros, decimales, texto y booleanos.",
      difficulty: 1,
      minutes: 20,
      theory: [
        "Una variable es una «caja con etiqueta» en memoria. En Python: edad = 19.",
        "Tipos básicos: int (19), float (3.14), str (\"hola\"), bool (True/False).",
        "La división / siempre da float; // da la división entera y % el residuo.",
      ],
      videos: [{ title: "Variables en Python desde cero", channel: "Programación ATS", duration: "9:30", query: "variables en python principiantes" }],
      exercises: [
        {
          id: "var-1",
          type: "numeric",
          prompt: "¿Qué imprime print(17 % 5)?",
          answer: 2,
          hint: "% devuelve el residuo de la división.",
          why: "17 = 5·3 + 2, el residuo es 2.",
          commonMistakes: [{ value: 3, why: "3 es el cociente (17 // 5), no el residuo." }],
        },
      ],
    },
    {
      id: "pro-condicionales",
      title: "Condicionales",
      summary: "Tomar decisiones con if, elif y else.",
      difficulty: 1,
      minutes: 20,
      theory: [
        "if evalúa una condición booleana; si es True, ejecuta su bloque.",
        "Operadores: ==, !=, <, >, <=, >= y lógicos and, or, not.",
        "Cuidado: = asigna y == compara.",
      ],
      videos: [{ title: "if, elif, else con ejemplos", channel: "Programación ATS", duration: "10:45", query: "condicionales python if elif else" }],
      exercises: [
        {
          id: "con-1",
          type: "choice",
          prompt: "x = 7. ¿Qué evalúa True?",
          options: [
            { text: "x > 5 and x < 7", why: "7 < 7 es False, y con and basta un False." },
            { text: "x > 5 or x > 100", correct: true, why: "Con or basta que una sea True: 7 > 5." },
            { text: "not x == 7", why: "x == 7 es True y not lo invierte a False." },
          ],
        },
      ],
    },
    {
      id: "pro-bucles",
      title: "Bucles",
      summary: "Repetir instrucciones con for y while.",
      difficulty: 2,
      minutes: 25,
      theory: [
        "for recorre una secuencia: for i in range(5) da i = 0, 1, 2, 3, 4.",
        "while repite mientras la condición sea verdadera; asegúrate de que cambie o tendrás un bucle infinito.",
      ],
      videos: [{ title: "for y while explicados", channel: "Programación ATS", duration: "13:10", query: "bucles for while python" }],
      exercises: [
        {
          id: "buc-1",
          type: "numeric",
          prompt: "s = 0; for i in range(1, 5): s += i. ¿Cuánto vale s?",
          answer: 10,
          hint: "range(1, 5) es 1, 2, 3, 4 (el 5 no se incluye).",
          why: "1 + 2 + 3 + 4 = 10.",
          commonMistakes: [{ value: 15, why: "range no incluye el límite superior: el 5 queda fuera." }],
        },
      ],
    },
    {
      id: "pro-funciones",
      title: "Funciones",
      summary: "Encapsular lógica reutilizable con parámetros y retorno.",
      difficulty: 2,
      minutes: 25,
      theory: [
        "def area(b, h): return b * h / 2 define una función con dos parámetros.",
        "return devuelve un valor y termina la función. print solo muestra, no devuelve.",
      ],
      videos: [{ title: "Funciones en Python", channel: "Programación ATS", duration: "14:00", query: "funciones python return parametros" }],
      exercises: [
        {
          id: "fun-1",
          type: "choice",
          prompt: "¿Qué devuelve una función sin return?",
          options: [
            { text: "0", why: "Python no asume 0." },
            { text: "None", correct: true, why: "Toda función sin return explícito devuelve None." },
            { text: "Un error", why: "No es un error; es válido." },
          ],
        },
      ],
    },
    {
      id: "pro-recursion",
      title: "Recursión",
      summary: "Funciones que se llaman a sí mismas.",
      difficulty: 3,
      hard: true,
      minutes: 35,
      visual: "recursion",
      keyFormula: "n! = n · (n − 1)!",
      theory: [
        "Una función recursiva resuelve un problema llamándose con una versión más pequeña del mismo problema.",
        "Necesita dos partes: un caso base (cuándo parar) y un paso recursivo (cómo reducir el problema).",
        "Cada llamada se apila en la «pila de llamadas» hasta llegar al caso base; luego se resuelven en orden inverso.",
      ],
      deep: {
        origin:
          "Viene de la inducción matemática: si sabes resolver el caso más pequeño (n = 0) y sabes pasar de n − 1 a n, sabes resolver cualquier n. El factorial es el ejemplo clásico: 5! = 5 · 4!.",
        why:
          "Funciona porque cada llamada espera a que la siguiente termine. La pila guarda «lo que falta por multiplicar». Al tocar el caso base, las llamadas se desapilan devolviendo resultados. Usa el visualizador para ver la pila crecer y encogerse.",
        useFor: "Recorrer carpetas y árboles, algoritmos divide y vencerás (mergesort), fractales, análisis de expresiones en compiladores.",
      },
      videos: [{ title: "Recursión visualizada", channel: "Programación ATS", duration: "15:20", query: "recursividad explicada pila de llamadas" }],
      exercises: [
        {
          id: "rec-1",
          type: "choice",
          prompt: "def f(n): return n * f(n - 1). ¿Qué problema tiene?",
          options: [
            { text: "Ninguno", why: "Nunca se detiene: falta la condición de parada." },
            { text: "No tiene caso base", correct: true, why: "Sin «if n == 0: return 1» se llama infinitamente hasta desbordar la pila (RecursionError)." },
            { text: "Debería usar un for", why: "Podría, pero la recursión es válida si tiene caso base." },
          ],
        },
        {
          id: "rec-2",
          type: "numeric",
          prompt: "¿Cuántas llamadas a fact se hacen en total para fact(4), con caso base fact(0) = 1?",
          answer: 5,
          hint: "fact(4), fact(3), fact(2), fact(1), fact(0).",
          why: "Cinco llamadas: de 4 hasta 0, incluido el caso base.",
          commonMistakes: [{ value: 4, why: "Olvidaste contar la llamada del caso base fact(0)." }],
        },
      ],
    },
    {
      id: "pro-arreglos",
      title: "Arreglos (listas)",
      summary: "Guardar muchos datos en orden y acceder por posición.",
      difficulty: 2,
      minutes: 30,
      keyFormula: "lista[i]  ·  i va de 0 a len(lista) − 1",
      theory: [
        "Una lista guarda varios valores en orden: notas = [5.5, 6.0, 4.8]. Cada elemento tiene un índice que empieza en 0.",
        "len(notas) da la cantidad de elementos; el último índice es len − 1. Los índices negativos cuentan desde el final: notas[-1] es el último.",
        "Operaciones clave: append (agregar al final), insert (en una posición), pop (quitar), y slicing notas[a:b] que toma desde a hasta b − 1.",
      ],
      videos: [{ title: "Listas en Python", channel: "Programación ATS", duration: "16:00", query: "listas en python indices slicing append" }],
      exercises: [
        {
          id: "arr-1",
          type: "numeric",
          prompt: "a = [10, 20, 30, 40]. ¿Qué vale a[2]?",
          answer: 30,
          hint: "El primer índice es 0.",
          why: "a[0] = 10, a[1] = 20, a[2] = 30.",
          commonMistakes: [{ value: 20, why: "Contaste desde 1: en Python los índices empiezan en 0." }],
        },
        {
          id: "arr-2",
          type: "choice",
          prompt: "a = [3, 6, 9, 12, 15]. ¿Qué devuelve a[1:3]?",
          options: [
            { text: "[6, 9]", correct: true, why: "Desde el índice 1 hasta el 3 sin incluirlo: 6 y 9." },
            { text: "[6, 9, 12]", why: "El límite superior no se incluye." },
            { text: "[3, 6, 9]", why: "Empieza en el índice 1, que es el 6." },
          ],
        },
      ],
    },
  ],
};
