import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'minimos', plantilla: 'def minimos(xs, tramos):\n    # Los datos no cambian. Para cada tramo [a, b], los dos incluidos, su mínimo\n    return []\n' },
    javascript: { funcion: 'minimos', plantilla: 'function minimos(xs, tramos) {\n  // Los datos no cambian. Para cada tramo [a, b], los dos incluidos, su mínimo\n  return [];\n}\n' },
    typescript: { funcion: 'minimos', plantilla: 'function minimos(xs: number[], tramos: number[][]): number[] {\n  // Los datos no cambian. Para cada tramo [a, b], los dos incluidos, su mínimo\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Tres tramos", argumentos: [[5, 2, 4, 7, 1, 3, 6], [[0, 3], [1, 6], [2, 3]]], espera: [2, 1, 4] },
    { nombre: "Una posición", argumentos: [[9, 8], [[0, 0], [1, 1]]], espera: [9, 8] },
    { nombre: "Con negativos", argumentos: [[3, -1, 2, -5], [[0, 2], [0, 3]]], espera: [-1, -5] },
    { nombre: "Sin tramos", argumentos: [[1, 2], []], espera: [] },
  ],
  solucion: `function minimos(xs, ts) { return ts.map(([a, b]) => Math.min(...xs.slice(a, b + 1))); }`,
} satisfies Ejercicio;
