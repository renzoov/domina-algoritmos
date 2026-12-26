import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'repetido', plantilla: 'def repetido(numeros):\n    # Hay n + 1 números, todos entre 1 y n, y solo uno se repite, quizá varias veces. Encuéntralo sin cambiar la lista y con O(1) de memoria extra\n    return 0\n' },
    javascript: { funcion: 'repetido', plantilla: 'function repetido(numeros) {\n  // Hay n + 1 números, todos entre 1 y n, y solo uno se repite, quizá varias veces. Encuéntralo sin cambiar la lista y con O(1) de memoria extra\n  return 0;\n}\n' },
    typescript: { funcion: 'repetido', plantilla: 'function repetido(numeros: number[]): number {\n  // Hay n + 1 números, todos entre 1 y n, y solo uno se repite, quizá varias veces. Encuéntralo sin cambiar la lista y con O(1) de memoria extra\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Dos veces", argumentos: [[1, 3, 4, 2, 2]], espera: 2 },
    { nombre: "Al principio", argumentos: [[3, 1, 3, 4, 2]], espera: 3 },
    { nombre: "Todos iguales", argumentos: [[2, 2, 2, 2]], espera: 2 },
    { nombre: "El más corto", argumentos: [[1, 1]], espera: 1 },
    { nombre: "Largo", argumentos: [[8, 7, 1, 10, 2, 9, 5, 3, 6, 4, 9]], espera: 9 },
  ],
  solucion: `function repetido(x) { let l = 0, r = 0; do { l = x[l]; r = x[x[r]]; } while (l !== r); l = 0; while (l !== r) { l = x[l]; r = x[r]; } return l; }`,
} satisfies Ejercicio;
