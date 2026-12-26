import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'ahorro', plantilla: 'def ahorro(antes, despues):\n    # ¿Qué tanto por ciento se ha ahorrado, sin decimales y redondeando hacia abajo? Si ocupa más que antes, negativo\n    return -1000\n' },
    javascript: { funcion: 'ahorro', plantilla: 'function ahorro(antes, despues) {\n  // ¿Qué tanto por ciento se ha ahorrado, sin decimales y redondeando hacia abajo? Si ocupa más que antes, negativo\n  return -1000;\n}\n' },
    typescript: { funcion: 'ahorro', plantilla: 'function ahorro(antes: number, despues: number): number {\n  // ¿Qué tanto por ciento se ha ahorrado, sin decimales y redondeando hacia abajo? Si ocupa más que antes, negativo\n  return -1000;\n}\n' },
  },
  pruebas: [
    { nombre: "La cuarta parte", argumentos: [1000, 250], espera: 75 },
    { nombre: "Nada", argumentos: [500, 500], espera: 0 },
    { nombre: "Ha crecido", argumentos: [100, 110], espera: -10 },
    { nombre: "Con decimales", argumentos: [3, 1], espera: 66 },
    { nombre: "Vacío", argumentos: [0, 0], espera: 0 },
  ],
  solucion: `function ahorro(a, d) { return a ? Math.floor((a - d) * 100 / a) : 0; }`,
} satisfies Ejercicio;
