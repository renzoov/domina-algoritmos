import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'valor_del_medio', plantilla: 'def valor_del_medio(a, b, c):\n    # Devuelve el que queda en el medio de los tres, sin ordenarlos en una lista\n    return a\n' },
    javascript: { funcion: 'valorDelMedio', plantilla: 'function valorDelMedio(a, b, c) {\n  // Devuelve el que queda en el medio de los tres, sin ordenarlos en una lista\n  return a;\n}\n' },
    typescript: { funcion: 'valorDelMedio', plantilla: 'function valorDelMedio(a: number, b: number, c: number): number {\n  // Devuelve el que queda en el medio de los tres, sin ordenarlos en una lista\n  return a;\n}\n' },
  },
  pruebas: [
    { nombre: "El tercero", argumentos: [9, 2, 5], espera: 5 },
    { nombre: "El primero", argumentos: [4, 1, 8], espera: 4 },
    { nombre: "El segundo", argumentos: [1, 2, 3], espera: 2 },
    { nombre: "Dos iguales", argumentos: [7, 7, 1], espera: 7 },
    { nombre: "Tres iguales", argumentos: [3, 3, 3], espera: 3 },
  ],
  solucion: `function valorDelMedio(a, b, c) { return Math.max(Math.min(a, b), Math.min(Math.max(a, b), c)); }`,
} satisfies Ejercicio;
