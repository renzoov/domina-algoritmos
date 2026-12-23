// Lección 11.6: el ejemplo que se ejecuta y el ejercicio.
import type { Pagina } from '../pagina';

export default {
  ejemplo: 'Con la matriz de 3 filas y 4 columnas',
  salida: '1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7',
  enPagina: {
    python: { llamada: 'print(espiral([[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]))', funcion: 'espiral', plantilla: `def espiral(matriz):\n    # Devuelve los números en espiral, desde la esquina de arriba a la izquierda\n    return []\n` },
    javascript: { llamada: 'console.log(espiral([[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]));', funcion: 'espiral', plantilla: `function espiral(matriz) {\n  // Devuelve los números en espiral, desde la esquina de arriba a la izquierda\n  return [];\n}\n` },
    typescript: { llamada: 'console.log(espiral([[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]));', funcion: 'espiral', plantilla: `function espiral(matriz: number[][]): number[] {\n  // Devuelve los números en espiral, desde la esquina de arriba a la izquierda\n  return [];\n}\n` },
  },
  pruebas: [
    { nombre: 'Tres filas y cuatro columnas', argumentos: [[[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]], espera: [1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7] },
    { nombre: 'Cuadrada', argumentos: [[[1, 2], [3, 4]]], espera: [1, 2, 4, 3] },
    { nombre: 'Una sola fila', argumentos: [[[1, 2, 3]]], espera: [1, 2, 3] },
    { nombre: 'Una sola columna', argumentos: [[[1], [2], [3]]], espera: [1, 2, 3] },
    { nombre: 'Una casilla', argumentos: [[[7]]], espera: [7] },
  ],
} satisfies Pagina;
