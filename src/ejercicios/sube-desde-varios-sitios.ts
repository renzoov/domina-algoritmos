import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'mejor_cima', plantilla: 'def mejor_cima(alturas, salidas):\n    # Desde cada posición de salida, muévete al vecino más alto mientras sea más alto que tú; si los dos son igual de altos, al de la izquierda. ¿Cuál es la mayor altura a la que se llega?\n    return -1\n' },
    javascript: { funcion: 'mejorCima', plantilla: 'function mejorCima(alturas, salidas) {\n  // Desde cada posición de salida, muévete al vecino más alto mientras sea más alto que tú; si los dos son igual de altos, al de la izquierda. ¿Cuál es la mayor altura a la que se llega?\n  return -1;\n}\n' },
    typescript: { funcion: 'mejorCima', plantilla: 'function mejorCima(alturas: number[], salidas: number[]): number {\n  // Desde cada posición de salida, muévete al vecino más alto mientras sea más alto que tú; si los dos son igual de altos, al de la izquierda. ¿Cuál es la mayor altura a la que se llega?\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Atascado", argumentos: [[1, 4, 2, 3, 9, 5], [0]], espera: 4 },
    { nombre: "Dos salidas", argumentos: [[1, 4, 2, 3, 9, 5], [0, 3]], espera: 9 },
    { nombre: "Ya en la cima", argumentos: [[7, 1, 2], [0]], espera: 7 },
    { nombre: "En el valle", argumentos: [[8, 3, 6], [1]], espera: 8 },
    { nombre: "Llano", argumentos: [[2, 2, 5], [0]], espera: 2 },
  ],
  solucion: `function mejorCima(h, ss) { const v = (i) => h[i] ?? -Infinity; return Math.max(...ss.map((i) => { for (;;) { const j = v(i + 1) > v(i - 1) ? i + 1 : i - 1; if (v(j) <= h[i]) return h[i]; i = j; } })); }`,
} satisfies Ejercicio;
