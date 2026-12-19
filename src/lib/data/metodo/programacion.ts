import type { TopicMethod } from "./tipos";

export const METODO_PROGRAMACION: Record<string, TopicMethod> = {
  "pro-variables": {
    terms: [
      { term: "Variable", def: "Nombre que apunta a un valor guardado en memoria. En Python se crea al asignarle un valor: edad = 19." },
      { term: "int", def: "Tipo para números enteros, sin decimales. Ej.: 19, −4, 0." },
      { term: "float", def: "Tipo para números con decimales. Ej.: 3.14. La división / siempre devuelve float: 6 / 2 da 3.0." },
      { term: "str", def: "Tipo para texto (cadenas de caracteres), escrito entre comillas. Ej.: \"hola\"." },
      { term: "bool", def: "Tipo lógico con solo dos valores: True o False. Es el resultado de las comparaciones." },
      { term: "Operadores // y %", def: "// da la división entera (7 // 2 = 3) y % da el residuo (7 % 2 = 1)." },
    ],
    keys: ["variable", "memoria", "int", "float", "str", "bool"],
    questions: [
      "¿Qué pasa en la memoria cuando escribo edad = 19?",
      "¿Cómo sabe Python si un número es int o float?",
      "¿Por qué 6 / 2 da 3.0 y no 3?",
      "¿Para qué me sirve el residuo % en un programa real?",
    ],
    why: {
      origin: "Las variables vienen del álgebra, pero en programación representan posiciones de memoria del computador a las que se les da un nombre.",
      why: "Los tipos le dicen al computador cómo interpretar los bits guardados y qué operaciones se pueden hacer con ellos.",
      useFor: "Todo programa guarda datos: notas, mediciones de sensores, nombres de usuarios o el estado de un juego.",
    },
    challenge: "En Python, ¿qué imprime cada línea? print(7 / 2), print(7 // 2), print(7 % 2)",
    challengeAnswer: "3.5, 3 y 1.",
    move: "Toma tres o cuatro vasos o cajas y pégales un papel con un nombre (edad, nombre, aprobado). Mete dentro un papel con un valor de distinto tipo (19, «Ana», True). Luego «reasigna» una variable cambiando el papel de adentro.",
    draw: "Dibuja una tabla de dos columnas «nombre → valor (tipo)» con 4 variables: edad, altura, nombre y aprobado. Dibuja una flecha desde cada nombre a su caja en memoria.",
  },

  "pro-condicionales": {
    terms: [
      { term: "if", def: "Instrucción que ejecuta un bloque solo si la condición es True." },
      { term: "elif", def: "Condición alternativa que se revisa solo si las anteriores fueron False." },
      { term: "else", def: "Bloque que se ejecuta cuando ninguna de las condiciones anteriores se cumplió. No lleva condición." },
      { term: "Condición booleana", def: "Expresión que da True o False. Ej.: nota >= 4.0." },
      { term: "Operadores lógicos", def: "and (ambas verdaderas), or (al menos una verdadera) y not (invierte el valor)." },
      { term: "= vs ==", def: "= asigna un valor a una variable; == compara dos valores y devuelve True o False." },
    ],
    keys: ["if", "elif", "else", "condición", "booleana", "bloque"],
    questions: [
      "¿Qué pasa si la condición del if es False y no hay else?",
      "Si varias condiciones son verdaderas, ¿se ejecutan todos los elif?",
      "¿Cuándo conviene usar and y cuándo or?",
      "¿Por qué Python usa == para comparar en vez de =?",
    ],
    why: {
      origin: "Vienen de la lógica de Boole (siglo XIX) y de las instrucciones de salto condicional de los primeros procesadores.",
      why: "El programa evalúa una expresión verdadero/falso y, según el resultado, sigue un camino u otro: así deja de ser una lista fija de pasos.",
      useFor: "Validar contraseñas, decidir si un alumno aprueba, activar una alarma cuando un sensor supera un umbral.",
    },
    challenge: "x = 15\nif x > 10 and x % 2 == 0:\n    print(\"A\")\nelif x > 10:\n    print(\"B\")\nelse:\n    print(\"C\")\n¿Qué imprime?",
    challengeAnswer: "B. 15 es mayor que 10 pero es impar, así que falla el primer if y se cumple el elif.",
    move: "Juega a «semáforo humano»: un compañero dice un número del 1 al 7 como nota. Si es 4 o más, levanta ambos brazos (aprobado); si es entre 3 y 3.9, levanta uno (examen); si no, cruza los brazos (reprobado).",
    draw: "Dibuja un diagrama de flujo con rombos para las condiciones: nota >= 4 → «Aprobado»; si no, nota >= 3 → «Examen»; si no → «Reprobado». Marca cada salida con Sí/No.",
  },

  "pro-bucles": {
    terms: [
      { term: "for", def: "Bucle que recorre los elementos de una secuencia uno por uno, por ejemplo una lista o un range." },
      { term: "range(n)", def: "Genera los enteros de 0 a n − 1. range(1, 5) da 1, 2, 3, 4 (el final no se incluye)." },
      { term: "while", def: "Bucle que repite su bloque mientras la condición siga siendo True." },
      { term: "Bucle infinito", def: "Bucle cuya condición nunca se vuelve False, por lo que no termina. Suele pasar si olvidas actualizar la variable." },
      { term: "Acumulador", def: "Variable que suma o junta resultados en cada vuelta del bucle. Ej.: total += i." },
    ],
    keys: ["for", "while", "secuencia", "range", "condición", "infinito"],
    questions: [
      "¿Por qué range(5) empieza en 0 y termina en 4?",
      "¿Cuándo es mejor usar for y cuándo while?",
      "¿Cómo sé que mi while va a terminar?",
      "¿Qué hago si mi programa quedó atrapado en un bucle infinito?",
    ],
    why: {
      origin: "Los bucles nacen de las instrucciones de salto de los primeros computadores, que permitían volver atrás y repetir un grupo de instrucciones.",
      why: "En vez de escribir la misma instrucción mil veces, se escribe una vez y una condición controla cuántas veces se repite.",
      useFor: "Recorrer listas de datos, leer mediciones continuas de un sensor, calcular sumas y promedios o repetir hasta que el usuario acierte.",
    },
    challenge: "total = 0\nfor i in range(1, 5):\n    total += i\nprint(total)\n¿Qué imprime?",
    challengeAnswer: "10, porque suma 1 + 2 + 3 + 4 (el 5 no se incluye).",
    move: "Haz un for con el cuerpo: «for i in range(5): sentadilla». Cuenta en voz alta desde 0 hasta 4 mientras haces 5 sentadillas. Luego haz un while: aplaude mientras no hayas llegado a 10 aplausos.",
    draw: "Dibuja el diagrama de flujo de un while: inicio → rombo «¿condición?» → Sí → bloque → flecha de regreso al rombo; No → fin. Marca con rojo dónde se actualiza la variable para evitar el bucle infinito.",
  },

  "pro-funciones": {
    terms: [
      { term: "Función", def: "Bloque de código con nombre que realiza una tarea y se puede reutilizar llamándolo las veces que quieras." },
      { term: "def", def: "Palabra clave de Python para definir una función. Ej.: def area(b, h):" },
      { term: "Parámetro", def: "Variable de entrada declarada en la definición. En area(b, h), b y h son parámetros." },
      { term: "Argumento", def: "Valor concreto que se entrega al llamar la función. En area(4, 3), 4 y 3 son argumentos." },
      { term: "return", def: "Devuelve un valor a quien llamó la función y la termina de inmediato. Sin return, la función devuelve None." },
      { term: "print vs return", def: "print solo muestra un valor en pantalla; return lo entrega para guardarlo o usarlo en otro cálculo." },
    ],
    keys: ["parámetros", "retorno", "def", "return", "función", "print"],
    questions: [
      "¿Por qué conviene escribir una función en vez de copiar el mismo código?",
      "¿Cuál es la diferencia entre un parámetro y un argumento?",
      "¿Qué pasa con el código que escribo después de un return?",
      "Si print muestra el resultado, ¿por qué necesito return?",
    ],
    why: {
      origin: "Vienen de las funciones matemáticas f(x) y de las subrutinas de los primeros lenguajes, creadas para no repetir código.",
      why: "Dividir un problema en tareas pequeñas con nombre hace que cada parte sea fácil de probar, entender y reutilizar.",
      useFor: "Calcular áreas, convertir unidades, validar datos o cualquier tarea que el programa necesite hacer muchas veces.",
    },
    challenge: "def doble(x):\n    print(x * 2)\ny = doble(4)\nprint(y)\n¿Qué se ve en pantalla?",
    challengeAnswer: "Primero 8 (el print de adentro) y luego None, porque la función no tiene return.",
    move: "Sé una «función humana»: un compañero te pasa dos objetos (argumentos), tú los juntas y le devuelves el resultado en la mano (return). Luego hazlo solo mostrándolo sin entregarlo (print) y nota la diferencia.",
    draw: "Dibuja una función como una máquina: entrada con flechas b y h, una caja con «b * h / 2» y una salida con la flecha return. Al lado dibuja una pantalla con print para comparar.",
  },

  "pro-recursion": {
    terms: [
      { term: "Función recursiva", def: "Función que se llama a sí misma con una versión más pequeña del problema." },
      { term: "Caso base", def: "Condición en la que la función responde directo sin llamarse otra vez. Sin él, la recursión no termina." },
      { term: "Paso recursivo", def: "Parte donde la función se llama con un problema reducido. Ej.: n * factorial(n − 1)." },
      { term: "Pila de llamadas", def: "Estructura donde se guardan las llamadas pendientes; se resuelven en orden inverso, de la última a la primera." },
      { term: "RecursionError", def: "Error de Python cuando hay demasiadas llamadas apiladas, típico de olvidar o nunca alcanzar el caso base." },
    ],
    keys: ["recursiva", "caso", "base", "paso", "recursivo", "problema"],
    questions: [
      "¿Cómo puede una función usarse a sí misma sin quedar en un ciclo eterno?",
      "¿Cómo elijo cuál es el caso base?",
      "¿Qué se guarda en la pila de llamadas mientras espero el resultado?",
      "¿Cuándo es mejor usar un bucle en vez de recursión?",
    ],
    challenge: "def f(n):\n    if n == 0:\n        return 0\n    return n + f(n - 1)\n¿Cuánto vale f(4)?",
    challengeAnswer: "10, porque f(4) = 4 + 3 + 2 + 1 + 0.",
    move: "Haz una muñeca rusa con objetos: apila 4 vasos o cajas una dentro de otra. Ábrelas una por una diciendo «llamo a f(n − 1)» y, al llegar a la más pequeña (caso base), ciérralas en orden inverso diciendo el resultado.",
    draw: "Dibuja la pila de llamadas de factorial(4) como una torre de bloques: factorial(4) abajo y factorial(1) arriba. Luego, con flechas hacia abajo, escribe los valores que se devuelven: 1, 2, 6, 24.",
  },

  "pro-arreglos": {
    terms: [
      { term: "Lista", def: "Colección ordenada de valores en una variable. Ej.: notas = [5.5, 6.0, 4.8]." },
      { term: "Índice", def: "Posición de un elemento en la lista; empieza en 0. notas[0] es el primero." },
      { term: "len()", def: "Función que devuelve la cantidad de elementos de la lista. El último índice válido es len − 1." },
      { term: "Índice negativo", def: "Cuenta desde el final: notas[−1] es el último elemento y notas[−2] el penúltimo." },
      { term: "append / pop", def: "append agrega un elemento al final; pop quita un elemento (por defecto el último) y lo devuelve." },
      { term: "Slicing", def: "lista[a:b] extrae los elementos desde el índice a hasta b − 1. Ej.: [10, 20, 30][0:2] da [10, 20]." },
    ],
    keys: ["lista", "índice", "posición", "elemento", "len", "negativos"],
    questions: [
      "¿Por qué los índices empiezan en 0 y no en 1?",
      "¿Qué pasa si pido un índice igual a len(lista)?",
      "¿Para qué sirven los índices negativos?",
      "¿Por qué el slicing no incluye el índice final b?",
    ],
    why: {
      origin: "Los arreglos son una de las estructuras más antiguas: guardan datos en posiciones consecutivas de memoria, y el índice mide cuánto avanzar desde el inicio.",
      why: "Como el primer elemento está a distancia 0 del inicio, su índice es 0; así se puede llegar a cualquier elemento de forma inmediata.",
      useFor: "Guardar notas de un curso, mediciones de un experimento, puntos de una gráfica o la lista de productos de una tienda.",
    },
    challenge: "a = [10, 20, 30, 40, 50]\n¿Qué dan a[1:3], a[-2] y len(a)?",
    challengeAnswer: "a[1:3] = [20, 30], a[-2] = 40 y len(a) = 5.",
    move: "Pon 5 objetos en fila sobre la mesa y numéralos con papelitos desde 0. Señala el elemento [−1], luego haz «append» poniendo uno al final y «pop» quitándolo. Por último, separa con las manos el slicing [1:3].",
    draw: "Dibuja una fila de 5 casillas con los valores 10, 20, 30, 40, 50. Escribe arriba los índices 0 a 4 y abajo los negativos −5 a −1. Encierra en un rectángulo el tramo [1:3].",
  },
};
