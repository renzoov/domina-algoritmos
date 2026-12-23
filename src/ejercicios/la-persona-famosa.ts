import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'famosa', plantilla: 'def famosa(n, sigue):\n    # Cada [a, b] dice que a sigue a b. La famosa es a quien siguen todas las demás y no sigue a nadie. Si no hay, -1\n    return -1\n' },
    javascript: { funcion: 'famosa', plantilla: 'function famosa(n, sigue) {\n  // Cada [a, b] dice que a sigue a b. La famosa es a quien siguen todas las demás y no sigue a nadie. Si no hay, -1\n  return -1;\n}\n' },
    typescript: { funcion: 'famosa', plantilla: 'function famosa(n: number, sigue: number[][]): number {\n  // Cada [a, b] dice que a sigue a b. La famosa es a quien siguen todas las demás y no sigue a nadie. Si no hay, -1\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Hay una", argumentos: [3, [[0, 2], [1, 2], [0, 1]]], espera: 2 },
    { nombre: "Sigue a alguien", argumentos: [3, [[0, 2], [1, 2], [2, 0]]], espera: -1 },
    { nombre: "Le falta una", argumentos: [3, [[0, 2], [0, 1]]], espera: -1 },
    { nombre: "Sola en el mundo", argumentos: [1, []], espera: 0 },
  ],
  solucion: `function famosa(n, s) { const g = Array(n).fill(0); for (const [a, b] of s) { g[a]--; g[b]++; } return g.indexOf(n - 1); }`,
} satisfies Ejercicio;
