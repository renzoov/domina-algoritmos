import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'sumas_mas_pequenas', plantilla: 'def sumas_mas_pequenas(a, b, k):\n    # Las dos listas están en orden. Se suma un número de cada una. Devuelve las k sumas más pequeñas, de menor a mayor; si no hay tantas parejas, todas\n    return None\n' },
    javascript: { funcion: 'sumasMasPequenas', plantilla: 'function sumasMasPequenas(a, b, k) {\n  // Las dos listas están en orden. Se suma un número de cada una. Devuelve las k sumas más pequeñas, de menor a mayor; si no hay tantas parejas, todas\n  return null;\n}\n' },
    typescript: { funcion: 'sumasMasPequenas', plantilla: 'function sumasMasPequenas(a: number[], b: number[], k: number): number[] {\n  // Las dos listas están en orden. Se suma un número de cada una. Devuelve las k sumas más pequeñas, de menor a mayor; si no hay tantas parejas, todas\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Tres", argumentos: [[1, 7, 11], [2, 4, 6], 3], espera: [3, 5, 7] },
    { nombre: "Repetidas", argumentos: [[1, 1, 2], [1, 2, 3], 4], espera: [2, 2, 3, 3] },
    { nombre: "Pocas parejas", argumentos: [[1, 2], [3], 5], espera: [4, 5] },
    { nombre: "Vacía", argumentos: [[], [1], 2], espera: [] },
  ],
  solucion: `function sumasMasPequenas(a, b, k) { return a.flatMap((x) => b.map((y) => x + y)).sort((x, y) => x - y).slice(0, k); }`,
} satisfies Ejercicio;
