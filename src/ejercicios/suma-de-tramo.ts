import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'sumas_de_tramos', plantilla: 'def sumas_de_tramos(lista, tramos):\n    # Cada tramo es [desde, hasta], con los dos extremos incluidos.\n    # Devuelve la suma de cada tramo. Prepara antes una tabla de sumas\n    return [null]\n' },
    javascript: { funcion: 'sumasDeTramos', plantilla: 'function sumasDeTramos(lista, tramos) {\n  // Cada tramo es [desde, hasta], con los dos extremos incluidos.\n  // Devuelve la suma de cada tramo. Prepara antes una tabla de sumas\n  return [null];\n}\n' },
    typescript: { funcion: 'sumasDeTramos', plantilla: 'function sumasDeTramos(lista: number[], tramos: number[][]): number[] {\n  // Cada tramo es [desde, hasta], con los dos extremos incluidos.\n  // Devuelve la suma de cada tramo. Prepara antes una tabla de sumas\n  return [null];\n}\n' },
  },
  pruebas: [
    { nombre: 'Varios tramos', argumentos: [[3, 1, 4, 1, 5], [[0, 1], [2, 4], [0, 4]]], espera: [4, 10, 14] },
    { nombre: 'Un solo elemento', argumentos: [[3, 1, 4], [[1, 1]]], espera: [1] },
    { nombre: 'Con negativos', argumentos: [[-2, 5, -3], [[0, 2], [1, 2]]], espera: [0, 2] },
    { nombre: 'Ningún tramo', argumentos: [[1, 2], []], espera: [] },
  ],
  solucion: 'function sumasDeTramos(lista, tramos) { const s = [0]; for (const x of lista) s.push(s.at(-1) + x); return tramos.map(([a, b]) => s[b + 1] - s[a]); }',
} satisfies Ejercicio;
