import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'trasponer', plantilla: 'def trasponer(matriz):\n    # Devuelve otra matriz en la que cada fila es una columna de esta\n    return matriz\n' },
    javascript: { funcion: 'trasponer', plantilla: 'function trasponer(matriz) {\n  // Devuelve otra matriz en la que cada fila es una columna de esta\n  return matriz;\n}\n' },
    typescript: { funcion: 'trasponer', plantilla: 'function trasponer(matriz: number[][]): number[][] {\n  // Devuelve otra matriz en la que cada fila es una columna de esta\n  return matriz;\n}\n' },
  },
  pruebas: [
    { nombre: 'Dos filas y tres columnas', argumentos: [[[1, 2, 3], [4, 5, 6]]], espera: [[1, 4], [2, 5], [3, 6]] },
    { nombre: 'Cuadrada', argumentos: [[[1, 2], [3, 4]]], espera: [[1, 3], [2, 4]] },
    { nombre: 'Una sola fila', argumentos: [[[7, 8, 9]]], espera: [[7], [8], [9]] },
    { nombre: 'Una sola columna', argumentos: [[[7], [8]]], espera: [[7, 8]] },
    { nombre: 'Una casilla', argumentos: [[[5]]], espera: [[5]] },
  ],
  solucion: 'function trasponer(m) { return m[0].map((_, c) => m.map((f) => f[c])); }',
} satisfies Ejercicio;
