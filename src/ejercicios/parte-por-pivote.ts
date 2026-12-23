import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'parte', plantilla: 'def parte(lista, pivote):\n    # Devuelve tres listas: los menores que el pivote, los iguales y los mayores, en el orden en que estaban\n    return [[], [], []]\n' },
    javascript: { funcion: 'parte', plantilla: 'function parte(lista, pivote) {\n  // Devuelve tres listas: los menores que el pivote, los iguales y los mayores, en el orden en que estaban\n  return [[], [], []];\n}\n' },
    typescript: { funcion: 'parte', plantilla: 'function parte(lista: number[], pivote: number): number[][] {\n  // Devuelve tres listas: los menores que el pivote, los iguales y los mayores, en el orden en que estaban\n  return [[], [], []];\n}\n' },
  },
  pruebas: [
    { nombre: "Con un igual", argumentos: [[6, 2, 8, 4, 1], 4], espera: [[2, 1], [4], [6, 8]] },
    { nombre: "Varios iguales", argumentos: [[3, 5, 3, 1], 3], espera: [[1], [3, 3], [5]] },
    { nombre: "Todos mayores", argumentos: [[7, 9], 2], espera: [[], [], [7, 9]] },
    { nombre: "Vacía", argumentos: [[], 5], espera: [[], [], []] },
  ],
  solucion: `function parte(l, p) { return [l.filter((x) => x < p), l.filter((x) => x === p), l.filter((x) => x > p)]; }`,
} satisfies Ejercicio;
