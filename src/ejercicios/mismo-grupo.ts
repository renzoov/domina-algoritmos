import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'juntos', plantilla: 'def juntos(n, uniones, a, b):\n    # Hay n personas, de la 0 a la n − 1. Cada unión junta los grupos de dos. ¿Acaban a y b en el mismo grupo?\n    return False\n' },
    javascript: { funcion: 'juntos', plantilla: 'function juntos(n, uniones, a, b) {\n  // Hay n personas, de la 0 a la n − 1. Cada unión junta los grupos de dos. ¿Acaban a y b en el mismo grupo?\n  return false;\n}\n' },
    typescript: { funcion: 'juntos', plantilla: 'function juntos(n: number, uniones: number[][], a: number, b: number): boolean {\n  // Hay n personas, de la 0 a la n − 1. Cada unión junta los grupos de dos. ¿Acaban a y b en el mismo grupo?\n  return false;\n}\n' },
  },
  pruebas: [
    { nombre: "Por medio de otros", argumentos: [5, [[0, 1], [2, 3], [1, 2]], 0, 3], espera: true },
    { nombre: "Grupos distintos", argumentos: [5, [[0, 1], [2, 3]], 0, 3], espera: false },
    { nombre: "Consigo mismo", argumentos: [3, [], 2, 2], espera: true },
    { nombre: "Sin uniones", argumentos: [3, [], 0, 1], espera: false },
    { nombre: "Unión repetida", argumentos: [3, [[0, 1], [1, 0]], 1, 2], espera: false },
  ],
  solucion: `function juntos(n, us, a, b) { const g = Array.from({ length: n }, (_, i) => i); for (const [x, y] of us) { const v = g[y], w = g[x]; for (let i = 0; i < n; i++) if (g[i] === v) g[i] = w; } return g[a] === g[b]; }`,
} satisfies Ejercicio;
