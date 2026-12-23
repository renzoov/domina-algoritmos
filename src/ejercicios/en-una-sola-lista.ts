import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'solo_en_una', plantilla: 'def solo_en_una(a, b):\n    # Devuelve los números que están en una de las listas pero no en las dos, sin repetir y de menor a mayor\n    return a\n' },
    javascript: { funcion: 'soloEnUna', plantilla: 'function soloEnUna(a, b) {\n  // Devuelve los números que están en una de las listas pero no en las dos, sin repetir y de menor a mayor\n  return a;\n}\n' },
    typescript: { funcion: 'soloEnUna', plantilla: 'function soloEnUna(a: number[], b: number[]): number[] {\n  // Devuelve los números que están en una de las listas pero no en las dos, sin repetir y de menor a mayor\n  return a;\n}\n' },
  },
  pruebas: [
    { nombre: "Uno de cada", argumentos: [[1, 2, 3], [2, 3, 10]], espera: [1, 10] },
    { nombre: "Iguales", argumentos: [[4, 5], [5, 4]], espera: [] },
    { nombre: "Con repetidos", argumentos: [[7, 7, 1], [1]], espera: [7] },
    { nombre: "Una vacía", argumentos: [[], [3, 2]], espera: [2, 3] },
  ],
  solucion: `function soloEnUna(a, b) { const x = new Set(a), y = new Set(b); return [...x].filter((n) => !y.has(n)).concat([...y].filter((n) => !x.has(n))).sort((p, q) => p - q); }`,
} satisfies Ejercicio;
