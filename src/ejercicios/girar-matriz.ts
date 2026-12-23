import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'girar_matriz', plantilla: 'def girar_matriz(matriz):\n    # Gira la matriz cuadrada 90 grados a la derecha, sin crear otra, y devuélvela\n    return matriz\n' },
    javascript: { funcion: 'girarMatriz', plantilla: 'function girarMatriz(matriz) {\n  // Gira la matriz cuadrada 90 grados a la derecha, sin crear otra, y devuélvela\n  return matriz;\n}\n' },
    typescript: { funcion: 'girarMatriz', plantilla: 'function girarMatriz(matriz: number[][]): number[][] {\n  // Gira la matriz cuadrada 90 grados a la derecha, sin crear otra, y devuélvela\n  return matriz;\n}\n' },
  },
  pruebas: [
    { nombre: 'Tres por tres', argumentos: [[[1, 2, 3], [4, 5, 6], [7, 8, 9]]], espera: [[7, 4, 1], [8, 5, 2], [9, 6, 3]] },
    { nombre: 'Dos por dos', argumentos: [[[1, 2], [3, 4]]], espera: [[3, 1], [4, 2]] },
    { nombre: 'Cuatro por cuatro', argumentos: [[[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12], [13, 14, 15, 16]]], espera: [[13, 9, 5, 1], [14, 10, 6, 2], [15, 11, 7, 3], [16, 12, 8, 4]] },
    { nombre: 'Una casilla', argumentos: [[[5]]], espera: [[5]] },
  ],
  solucion: 'function girarMatriz(m) { for (let f = 0; f < m.length; f++) for (let c = f + 1; c < m.length; c++) [m[f][c], m[c][f]] = [m[c][f], m[f][c]]; for (const fila of m) fila.reverse(); return m; }',
} satisfies Ejercicio;
