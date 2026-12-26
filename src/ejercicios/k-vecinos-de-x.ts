import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'k_vecinos', plantilla: 'def k_vecinos(numeros, k, x):\n    # La lista está ordenada. Devuelve los k más cercanos a x, también en orden. En un empate, gana el menor\n    return None\n' },
    javascript: { funcion: 'kVecinos', plantilla: 'function kVecinos(numeros, k, x) {\n  // La lista está ordenada. Devuelve los k más cercanos a x, también en orden. En un empate, gana el menor\n  return null;\n}\n' },
    typescript: { funcion: 'kVecinos', plantilla: 'function kVecinos(numeros: number[], k: number, x: number): number[] {\n  // La lista está ordenada. Devuelve los k más cercanos a x, también en orden. En un empate, gana el menor\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "En medio", argumentos: [[1, 2, 3, 4, 5], 4, 3], espera: [1, 2, 3, 4] },
    { nombre: "Por la izquierda", argumentos: [[1, 2, 3, 4, 5], 4, -1], espera: [1, 2, 3, 4] },
    { nombre: "Por la derecha", argumentos: [[1, 5, 8, 20], 2, 99], espera: [8, 20] },
    { nombre: "Con huecos", argumentos: [[1, 10, 15, 25, 35], 2, 16], espera: [10, 15] },
    { nombre: "Repetidos", argumentos: [[1, 1, 1, 10, 10, 10], 1, 9], espera: [10] },
  ],
  solucion: `function kVecinos(n, k, x) { let a = 0, b = n.length - k; while (a < b) { const m = (a + b) >> 1; if (x - n[m] > n[m + k] - x) a = m + 1; else b = m; } return n.slice(a, a + k); }`,
} satisfies Ejercicio;
