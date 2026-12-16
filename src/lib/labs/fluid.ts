import type { LabPreset } from "./types";

/**
 * Variables de paso entero que en realidad son magnitudes continuas (km/h, mm, Ω, K…):
 * el dibujo se desliza suavemente entre un valor y otro. Las de paso decimal ya se animan siempre.
 * Las que cuentan cosas (protones, n de un bucle, índices) NO van aquí: cambian de golpe a propósito.
 */
export const LAB_SMOOTH: Record<string, string[]> = {
  "calc-aplicaciones": ["L"],
  "fis-unidades": ["kmh"],
  "fis-newton": ["F", "m", "f"],
  "fis-termo": ["P", "T0"],
  "qui-estequiometria": ["h", "o"],
  "qui-gases": ["T"],
  "dib-hexagono": ["r"],
  "dib-proyecciones": ["w", "h", "d", "sw"],
  "dib-acotacion": ["L", "H", "x", "D"],
  "dib-isometrico": ["a", "b", "c"],
  "dib-cortes": ["p"],
  "cir-magnitudes": ["V", "hrs"],
  "cir-ohm": ["R"],
  "cir-serie-paralelo": ["r1", "r2"],
  "cir-kirchhoff": ["iin", "i1"],
  "cir-rc": ["R", "C"],
};

/** Escenarios rápidos por laboratorio: valores distintos e interesantes para comparar. */
export const LAB_PRESETS: Record<string, LabPreset[]> = {
  "calc-limites": [
    { label: "Lejos (d = 1,5)", v: { d: 1.5 } },
    { label: "Cerca (d = 0,1)", v: { d: 0.1 } },
    { label: "Casi encima (d = 0,01)", v: { d: 0.01 } },
  ],
  "calc-derivadas": [
    { label: "Secante larga (h = 1,5)", v: { h: 1.5 } },
    { label: "Más cerca (h = 0,5)", v: { h: 0.5 } },
    { label: "Casi tangente (h = 0,02)", v: { h: 0.02 } },
  ],
  "calc-reglas": [
    { label: "x²", v: { c: 1, n: 2 } },
    { label: "3x³", v: { c: 3, n: 3 } },
    { label: "4x⁴", v: { c: 4, n: 4 } },
  ],
  "calc-integrales": [
    { label: "2 rectángulos", v: { n: 2 } },
    { label: "10 rectángulos", v: { n: 10 } },
    { label: "40 rectángulos", v: { n: 40 } },
  ],
  "calc-aplicaciones": [
    { label: "Corte pequeño (1 cm)", v: { L: 12, x: 1 } },
    { label: "Corte óptimo (L/6 = 2 cm)", v: { L: 12, x: 2 } },
    { label: "Corte grande (5 cm)", v: { L: 12, x: 5 } },
  ],
  "fis-unidades": [
    { label: "Ciudad · 36 km/h", v: { kmh: 36 } },
    { label: "Carretera · 72 km/h", v: { kmh: 72 } },
    { label: "Autopista · 120 km/h", v: { kmh: 120 } },
  ],
  "fis-cinematica": [
    { label: "Arranque suave", v: { v0: 0, a: 1 } },
    { label: "Arranque fuerte", v: { v0: 0, a: 4 } },
    { label: "Velocidad constante", v: { v0: 10, a: 0 } },
  ],
  "fis-newton": [
    { label: "Fuerzas iguales", v: { F: 20, m: 20, f: 20 } },
    { label: "Carrito vacío, empujón fuerte", v: { F: 120, m: 5, f: 10 } },
    { label: "Carrito lleno", v: { F: 60, m: 60, f: 20 } },
  ],
  "fis-energia": [
    { label: "Caída desde 1 m", v: { h: 1 } },
    { label: "Desde 10 m", v: { h: 10 } },
    { label: "Desde 20 m", v: { h: 20 } },
  ],
  "fis-termo": [
    { label: "Poca agua, cocina fuerte", v: { m: 0.5, P: 3000, T0: 20 } },
    { label: "Mucha agua, cocina débil", v: { m: 3, P: 500, T0: 20 } },
    { label: "Agua de la nevera", v: { m: 1, P: 2000, T0: 5 } },
  ],
  "qui-atomo": [
    { label: "Carbono-12", v: { z: 6, n: 6, q: 0 } },
    { label: "Ion sodio Na⁺", v: { z: 11, n: 12, q: 1 } },
    { label: "Ion cloruro Cl⁻", v: { z: 17, n: 18, q: -1 } },
    { label: "Ion óxido O²⁻", v: { z: 8, n: 8, q: -2 } },
  ],
  "qui-tabla": [
    { label: "Hidrógeno", v: { z: 1 } },
    { label: "Carbono", v: { z: 6 } },
    { label: "Sodio", v: { z: 11 } },
    { label: "Argón", v: { z: 18 } },
  ],
  "qui-estequiometria": [
    { label: "Proporción justa (4 g : 32 g)", v: { h: 4, o: 32 } },
    { label: "Sobra hidrógeno", v: { h: 12, o: 32 } },
    { label: "Sobra oxígeno", v: { h: 2, o: 64 } },
  ],
  "qui-gases": [
    { label: "Calentar (600 K)", v: { T: 600, V: 6, n: 1 } },
    { label: "Comprimir (2 L)", v: { T: 300, V: 2, n: 1 } },
    { label: "Más gas (3 mol)", v: { T: 300, V: 6, n: 3 } },
  ],
  "qui-ph": [
    { label: "Jugo gástrico (pH 1)", v: { k: 1 } },
    { label: "Vinagre (pH 3)", v: { k: 3 } },
    { label: "Agua pura (pH 7)", v: { k: 7 } },
    { label: "Lejía (pH 13)", v: { k: 13 } },
  ],
  "pro-variables": [
    { label: "17 entre 5", v: { a: 17, b: 5 } },
    { label: "Reparto exacto 20 entre 4", v: { a: 20, b: 4 } },
    { label: "Menos porciones que personas", v: { a: 3, b: 8 } },
  ],
  "pro-condicionales": [
    { label: "Casi (3,9)", v: { nota: 3.9 } },
    { label: "Justo 4,0", v: { nota: 4 } },
    { label: "Nota máxima", v: { nota: 7 } },
  ],
  "pro-bucles": [
    { label: "n = 1", v: { n: 1 } },
    { label: "n = 5", v: { n: 5 } },
    { label: "n = 10", v: { n: 10 } },
  ],
  "pro-funciones": [
    { label: "Cuadrado 4 × 4", v: { b: 4, h: 4 } },
    { label: "Alargado 12 × 2", v: { b: 12, h: 2 } },
    { label: "Grande 12 × 8", v: { b: 12, h: 8 } },
  ],
  "pro-recursion": [
    { label: "Caso base (n = 0)", v: { n: 0 } },
    { label: "n = 3", v: { n: 3 } },
    { label: "Pila alta (n = 6)", v: { n: 6 } },
  ],
  "dib-lineas": [
    { label: "Fina (0,35 mm)", v: { g: 0.35 } },
    { label: "Estándar (0,5 mm)", v: { g: 0.5 } },
    { label: "Gruesa (1 mm)", v: { g: 1 } },
  ],
  "dib-hexagono": [
    { label: "Tuerca chica (r = 10)", v: { r: 10 } },
    { label: "Mediano (r = 40)", v: { r: 40 } },
    { label: "Grande (r = 60)", v: { r: 60 } },
  ],
  "dib-proyecciones": [
    { label: "Escalón ancho", v: { w: 80, h: 40, d: 40, sw: 60 } },
    { label: "Pieza alta", v: { w: 40, h: 50, d: 30, sw: 20 } },
    { label: "Pieza plana", v: { w: 80, h: 20, d: 50, sw: 30 } },
  ],
  "dib-acotacion": [
    { label: "Agujero chico", v: { L: 80, H: 50, x: 30, D: 6 } },
    { label: "Agujero centrado", v: { L: 100, H: 60, x: 50, D: 20 } },
    { label: "Placa larga", v: { L: 120, H: 30, x: 90, D: 12 } },
  ],
  "dib-isometrico": [
    { label: "Cubo", v: { a: 40, b: 40, c: 40 } },
    { label: "Plancha", v: { a: 60, b: 50, c: 10 } },
    { label: "Torre", v: { a: 20, b: 20, c: 60 } },
  ],
  "dib-cortes": [
    { label: "Plano a 10 mm", v: { p: 10 } },
    { label: "Plano al centro", v: { p: 30 } },
    { label: "Plano a 50 mm", v: { p: 50 } },
  ],
  "ing-manuales": [
    { label: "3,3 V", v: { V: 3.3 } },
    { label: "5 V", v: { V: 5 } },
    { label: "8 V (¡ojo!)", v: { V: 8 } },
  ],
  "cir-magnitudes": [
    { label: "Lámpara de escritorio", v: { V: 12, I: 0.5, hrs: 4 } },
    { label: "Uso normal", v: { V: 12, I: 2, hrs: 4 } },
    { label: "Uso intenso", v: { V: 24, I: 5, hrs: 12 } },
  ],
  "cir-ohm": [
    { label: "Resistencia muy baja (47 Ω)", v: { V: 9, R: 47 } },
    { label: "Bien calculada (390 Ω)", v: { V: 9, R: 390 } },
    { label: "Muy alta (1000 Ω, 3 V)", v: { V: 3, R: 1000 } },
  ],
  "cir-serie-paralelo": [
    { label: "Serie, iguales", v: { mode: 0, r1: 220, r2: 220 } },
    { label: "Paralelo, iguales", v: { mode: 1, r1: 220, r2: 220 } },
    { label: "Paralelo, distintas", v: { mode: 1, r1: 100, r2: 1000 } },
  ],
  "cir-kirchhoff": [
    { label: "Reparto típico", v: { iin: 15, i1: 9 } },
    { label: "Mitad y mitad", v: { iin: 20, i1: 10 } },
    { label: "Todo por la rama 1", v: { iin: 12, i1: 12 } },
  ],
  "cir-rc": [
    { label: "Rápido (1 kΩ · 10 µF)", v: { R: 1, C: 10 } },
    { label: "Medio (10 kΩ · 100 µF)", v: { R: 10, C: 100 } },
    { label: "Lento (100 kΩ · 1000 µF)", v: { R: 100, C: 1000 } },
  ],
  "calc-vectores3d": [
    { label: "Perpendiculares", v: { ax: 3, ay: 0, az: 0, bx: 0, by: 3, bz: 0 } },
    { label: "Paralelos", v: { ax: 1, ay: 2, az: 1, bx: 2, by: 4, bz: 2 } },
    { label: "Opuestos", v: { ax: 2, ay: 1, az: 1, bx: -2, by: -1, bz: -1 } },
  ],
  "ing-comparatives": [
    { label: "A gana", v: { a: 9, b: 3 } },
    { label: "Empate", v: { a: 5, b: 5 } },
    { label: "B gana", v: { a: 2, b: 8 } },
  ],
};
