import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'mejor', plantilla: 'def mejor(numeros):\n    # Elige un tramo seguido, de al menos un número. ¿Cuál es la mayor suma posible?\n    return 0\n' },
    javascript: { funcion: 'mejor', plantilla: 'function mejor(numeros) {\n  // Elige un tramo seguido, de al menos un número. ¿Cuál es la mayor suma posible?\n  return 0;\n}\n' },
    typescript: { funcion: 'mejor', plantilla: 'function mejor(numeros: number[]): number {\n  // Elige un tramo seguido, de al menos un número. ¿Cuál es la mayor suma posible?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Con subidas y bajadas", argumentos: [[3, -5, 4, -1, 2, 1, -6, 3]], espera: 6 },
    { nombre: "Todo positivo", argumentos: [[1, 2, 3]], espera: 6 },
    { nombre: "Todo negativo", argumentos: [[-4, -2, -7]], espera: -2 },
    { nombre: "Cruza el medio", argumentos: [[-1, 5, 5, -1]], espera: 10 },
    { nombre: "Un número", argumentos: [[8]], espera: 8 },
  ],
  solucion: `function mejor(x) { let m = -Infinity, s = 0; for (const v of x) { s = Math.max(v, s + v); m = Math.max(m, s); } return m; }`,
} satisfies Ejercicio;
