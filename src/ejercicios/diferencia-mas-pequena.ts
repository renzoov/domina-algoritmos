import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'diferencia', plantilla: 'def diferencia(a, b):\n    # Dos listas ordenadas. Toma un número de cada una: ¿cuál es la menor diferencia posible? Ninguna está vacía\n    return -1\n' },
    javascript: { funcion: 'diferencia', plantilla: 'function diferencia(a, b) {\n  // Dos listas ordenadas. Toma un número de cada una: ¿cuál es la menor diferencia posible? Ninguna está vacía\n  return -1;\n}\n' },
    typescript: { funcion: 'diferencia', plantilla: 'function diferencia(a: number[], b: number[]): number {\n  // Dos listas ordenadas. Toma un número de cada una: ¿cuál es la menor diferencia posible? Ninguna está vacía\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Cerca", argumentos: [[1, 8, 15], [4, 11, 20]], espera: 3 },
    { nombre: "Un igual", argumentos: [[2, 5], [5, 9]], espera: 0 },
    { nombre: "Separadas", argumentos: [[1, 2], [10, 20]], espera: 8 },
    { nombre: "De uno en uno", argumentos: [[-5], [5]], espera: 10 },
    { nombre: "Al final", argumentos: [[1, 100], [40, 60, 99]], espera: 1 },
  ],
  solucion: `function diferencia(a, b) { let i = 0, j = 0, m = Infinity; while (i < a.length && j < b.length) { m = Math.min(m, Math.abs(a[i] - b[j])); if (a[i] < b[j]) i++; else j++; } return m; }`,
} satisfies Ejercicio;
