import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'comparaciones', plantilla: 'def comparaciones(llaves, casillas):\n    # Cada llave se compara con todas las que ya hay en su casilla (llave mod casillas). No hay repetidas. Devuelve el total\n    return 0\n' },
    javascript: { funcion: 'comparaciones', plantilla: 'function comparaciones(llaves, casillas) {\n  // Cada llave se compara con todas las que ya hay en su casilla (llave mod casillas). No hay repetidas. Devuelve el total\n  return 0;\n}\n' },
    typescript: { funcion: 'comparaciones', plantilla: 'function comparaciones(llaves: number[], casillas: number): number {\n  // Cada llave se compara con todas las que ya hay en su casilla (llave mod casillas). No hay repetidas. Devuelve el total\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Llaves elegidas", argumentos: [[8, 16, 24, 32, 40, 48], 8], espera: 15 },
    { nombre: "Llaves corrientes", argumentos: [[13, 6, 24, 19, 47, 10], 8], espera: 0 },
    { nombre: "Dos y dos", argumentos: [[1, 2, 5, 6], 4], espera: 2 },
    { nombre: "Una casilla", argumentos: [[1, 2, 3, 4], 1], espera: 6 },
    { nombre: "Sin llaves", argumentos: [[], 8], espera: 0 },
  ],
  solucion: `function comparaciones(ls, m) { const n = Array(m).fill(0); let t = 0; for (const x of ls) t += n[x % m]++; return t; }`,
} satisfies Ejercicio;
