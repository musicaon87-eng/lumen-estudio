import type { TopicExtras } from "@/lib/types";
import { F, arrow, box, txt } from "./helpers";

export const PROGRAMACION: Record<string, TopicExtras> = {
  "pro-variables": {
    example: {
      title: "Repartir pizzas en el grupo de estudio",
      situation: "Son 17 porciones de pizza y 5 personas. Quieres un programa que diga cuántas porciones le tocan a cada uno y cuántas sobran.",
      steps: ["porciones = 17 y personas = 5 (dos variables int).", "por_persona = porciones // personas → 3 (división entera).", "sobran = porciones % personas → 2 (residuo).", "print(por_persona, sobran)."],
      result: "A cada persona le tocan 3 porciones y sobran 2. // y % resuelven repartos así.",
    },
    lesson: [
      { title: "Una caja con etiqueta", keywords: ["variable", "asignar ="], say: "Una variable es como una caja con etiqueta en la memoria. El signo igual guarda un valor dentro de la caja.", clear: true, els: [box(40, 90, 100, 60, "17", "accent"), txt(90, 82, "porciones", "accent", 11), box(180, 90, 100, 60, "5", "sky"), txt(230, 82, "personas", "sky", 11)] },
      { title: "Tipos de datos", keywords: ["int", "float", "str", "bool"], say: "Cada valor tiene un tipo: enteros, decimales, texto entre comillas y verdadero o falso.", clear: true, els: [box(10, 95, 70, 45, "int: 17", "accent"), box(87, 95, 70, 45, "float: 3.14", "sky"), box(164, 95, 72, 45, "str: \"hola\"", "terra"), box(243, 95, 70, 45, "bool: True", "lavender")] },
      { title: "Dividir de tres formas", keywords: ["/", "//", "%"], say: "La barra sola da un decimal. La doble barra da la parte entera. Y el porcentaje da el residuo, lo que sobra.", els: [F(["17 / 5 = 3.4", "sky", "división normal"], "   ", ["17 // 5 = 3", "accent", "parte entera"], "   ", ["17 % 5 = 2", "terra", "lo que sobra"])] },
    ],
  },

  "pro-condicionales": {
    example: {
      title: "¿Apruebo el ramo?",
      situation: "Un programa recibe tu nota final (1 a 7) y debe decir si apruebas (≥ 4), si vas a examen (entre 3 y 4) o si repruebas.",
      steps: ["if nota >= 4: print(\"Aprobado\")", "elif nota >= 3: print(\"Vas a examen\")", "else: print(\"Reprobado\")", "Con nota = 3.5 se salta el primer bloque y entra al elif."],
      result: "Imprime «Vas a examen». Solo se ejecuta el primer bloque cuya condición sea verdadera.",
    },
    lesson: [
      { title: "Tomar una decisión", keywords: ["if", "condición"], say: "Un if pregunta algo que es verdadero o falso. Si es verdadero, ejecuta su bloque; si no, lo salta.", clear: true, els: [{ t: "path", d: "M160 72 L205 102 L160 132 L115 102 Z", c: "lavender", fill: true }, txt(160, 106, "nota ≥ 4 ?", "lavender", 10), arrow(205, 102, 255, 102, "accent", "sí"), box(255, 88, 60, 28, "Aprobado", "accent"), arrow(160, 132, 160, 160, "terra", ""), txt(174, 150, "no", "terra", 10), box(120, 158, 80, 20, "siguiente pregunta", "terra")] },
      { title: "elif y else", keywords: ["elif", "else", "en orden"], say: "Con elif añades más preguntas en orden, y else atrapa todo lo demás. Solo se ejecuta la primera rama verdadera.", els: [F(["if", "accent", "1ª pregunta"], " … ", ["elif", "lavender", "si no, 2ª pregunta"], " … ", ["else", "terra", "todo lo demás"])] },
      { title: "Comparar no es asignar", keywords: ["== compara", "= asigna"], say: "Cuidado: un igual guarda un valor; dos iguales comparan. Además and exige que ambas condiciones sean verdaderas y or que al menos una lo sea.", clear: true, els: [F(["x = 7", "sky", "guarda 7"], "   ", ["x == 7", "accent", "¿es 7? → True"], "   ", ["and / or", "lavender", "combinar condiciones"])] },
    ],
  },

  "pro-bucles": {
    example: {
      title: "Promedio de notas automático",
      situation: "Tienes las notas [5.5, 6.0, 4.8, 6.3] y quieres el promedio sin sumarlas a mano.",
      steps: ["suma = 0", "for n in notas: suma += n  → 5.5, 11.5, 16.3, 22.6", "promedio = suma / len(notas)", "22.6 / 4 = 5.65"],
      result: "El promedio es 5,65. El bucle repite la misma instrucción con cada nota.",
    },
    lesson: [
      { title: "Repetir sin copiar", keywords: ["for", "iterar"], say: "Un bucle for repite un bloque una vez por cada elemento. La variable toma un valor distinto en cada vuelta.", clear: true, els: [...[0, 1, 2, 3].map((i) => box(25 + i * 72, 95, 60, 40, ["5.5", "6.0", "4.8", "6.3"][i], "sky")), { t: "path", d: "M 55 145 Q 160 185 265 145", c: "accent", w: 2 }, txt(160, 176, "n toma cada valor", "accent", 10)] },
      { title: "range", keywords: ["range(inicio, fin)", "fin no se incluye"], say: "range genera números. Ojo: el número final no se incluye. range de 1 a 5 da 1, 2, 3 y 4.", els: [F("range(", ["1", "accent", "empieza aquí"], ", ", ["5", "terra", "se detiene ANTES"], ") → 1, 2, 3, 4")] },
      { title: "while", keywords: ["mientras", "bucle infinito"], say: "while repite mientras la condición sea verdadera. Algo dentro del bucle debe cambiarla, o nunca terminará.", clear: true, els: [box(110, 80, 100, 36, "¿x < 10?", "lavender"), arrow(210, 98, 260, 98, "accent", "sí"), box(255, 80, 60, 36, "x += 1", "accent"), { t: "path", d: "M 285 116 Q 285 150 160 150 L 160 118", c: "accent" }, arrow(110, 98, 60, 98, "terra", "no"), txt(35, 102, "fin", "terra", 11)] },
    ],
  },

  "pro-funciones": {
    example: {
      title: "Área de varias piezas triangulares",
      situation: "Debes calcular el área de 20 triángulos de una estructura. En vez de repetir b*h/2 veinte veces, creas una función.",
      steps: ["def area(b, h):", "    return b * h / 2", "area(4, 3) → 6.0", "Llamarla con cada par de medidas en un bucle."],
      result: "Escribes la fórmula una sola vez y la reutilizas; si hay un error, se corrige en un solo lugar.",
    },
    lesson: [
      { title: "Una máquina", keywords: ["entrada", "salida"], say: "Una función es como una máquina: recibe datos de entrada, los procesa y devuelve un resultado.", clear: true, els: [arrow(20, 120, 95, 120, "sky", "b=4, h=3"), box(100, 92, 120, 56, "area(b, h)", "accent"), arrow(222, 120, 300, 120, "terra", "6.0")] },
      { title: "Sus partes", keywords: ["def", "parámetros", "return"], say: "def la define, los parámetros son las entradas y return entrega el resultado y termina la función.", els: [F(["def", "lavender", "definir"], " ", ["area", "accent", "nombre"], ["(b, h)", "sky", "parámetros"], ": ", ["return", "terra", "devuelve"], " b*h/2")] },
      { title: "print no es return", keywords: ["None", "devolver vs mostrar"], say: "print solo muestra en pantalla. Si una función no tiene return, devuelve None y no puedes usar su resultado.", clear: true, els: [box(30, 95, 115, 50, "print → muestra", "dim"), box(175, 95, 115, 50, "return → entrega", "accent")] },
    ],
  },

  "pro-recursion": {
    example: {
      title: "Contar archivos en carpetas dentro de carpetas",
      situation: "Quieres contar todos los archivos de un proyecto, pero hay carpetas dentro de carpetas sin saber cuántos niveles hay.",
      steps: ["Caso base: si es un archivo, cuenta 1.", "Paso recursivo: si es una carpeta, suma lo que cuente la función en cada elemento interno.", "La función se llama a sí misma en cada subcarpeta.", "Cuando llega a archivos, empieza a devolver resultados hacia arriba."],
      result: "Cuenta todo sin importar la profundidad. Así funcionan buscadores de archivos y compiladores.",
    },
    lesson: [
      { title: "Un problema más pequeño", keywords: ["se llama a sí misma"], say: "Una función recursiva resuelve un problema llamándose con una versión más pequeña del mismo problema. Por ejemplo, 4 factorial es 4 por 3 factorial.", clear: true, els: [F(["4!", "accent"], " = 4 · ", ["3!", "lavender", "el mismo problema, más pequeño"])] },
      { title: "La pila de llamadas", keywords: ["pila", "esperar"], say: "Cada llamada se apila y espera a la siguiente: factorial de 4 espera a la de 3, que espera a la de 2, hasta llegar al final.", clear: true, els: [...[4, 3, 2, 1].map((n, i) => box(95, 150 - i * 24, 130, 20, `fact(${n}) espera…`, "lavender")), box(95, 54, 130, 20, "fact(0) → 1", "accent")] },
      { title: "Caso base", keywords: ["condición de parada"], say: "El caso base detiene la recursión. Sin él, la función se llamaría para siempre. Al llegar a él, las respuestas vuelven hacia abajo: 1, 1, 2, 6, 24.", els: [F(["if n == 0", "accent", "caso base"], ": return 1  else: return n · ", ["fact(n−1)", "lavender", "paso recursivo"])] },
    ],
  },
};
