import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'donde_se_juntan', plantilla: 'def donde_se_juntan(siguiente, a, b):\n    # Dos listas empiezan en a y en b y quizá acaban compartiendo nodos. ¿Cuál es el primer nodo compartido? Si no hay, -1. Con O(1) de memoria extra\n    return None\n' },
    javascript: { funcion: 'dondeSeJuntan', plantilla: 'function dondeSeJuntan(siguiente, a, b) {\n  // Dos listas empiezan en a y en b y quizá acaban compartiendo nodos. ¿Cuál es el primer nodo compartido? Si no hay, -1. Con O(1) de memoria extra\n  return null;\n}\n' },
    typescript: { funcion: 'dondeSeJuntan', plantilla: 'function dondeSeJuntan(siguiente: number[], a: number, b: number): number {\n  // Dos listas empiezan en a y en b y quizá acaban compartiendo nodos. ¿Cuál es el primer nodo compartido? Si no hay, -1. Con O(1) de memoria extra\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Distinto largo", argumentos: [[1, 2, 3, -1, 5, 2], 0, 4], espera: 2 },
    { nombre: "Una más corta", argumentos: [[1, 2, 3, 4, -1, 3], 0, 5], espera: 3 },
    { nombre: "No se juntan", argumentos: [[1, -1, 3, -1], 0, 2], espera: -1 },
    { nombre: "Una está dentro de la otra", argumentos: [[1, 2, -1], 0, 1], espera: 1 },
    { nombre: "La misma", argumentos: [[1, -1], 0, 0], espera: 0 },
  ],
  solucion: `function dondeSeJuntan(s, a, b) { let x = a, y = b; while (x !== y) { x = x === -1 ? b : s[x]; y = y === -1 ? a : s[y]; } return x; }`,
} satisfies Ejercicio;
