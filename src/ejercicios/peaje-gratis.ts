import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'con_vale', plantilla: 'def con_vale(n, aristas, a, b):\n    # Carreteras de doble sentido [x, y, peaje]. Tienes UN vale para pasar gratis por una sola. ¿Cuánto cuesta, como mínimo, ir de a a b? Si no se puede, -1\n    return 0\n' },
    javascript: { funcion: 'conVale', plantilla: 'function conVale(n, aristas, a, b) {\n  // Carreteras de doble sentido [x, y, peaje]. Tienes UN vale para pasar gratis por una sola. ¿Cuánto cuesta, como mínimo, ir de a a b? Si no se puede, -1\n  return 0;\n}\n' },
    typescript: { funcion: 'conVale', plantilla: 'function conVale(n: number, aristas: number[][], a: number, b: number): number {\n  // Carreteras de doble sentido [x, y, peaje]. Tienes UN vale para pasar gratis por una sola. ¿Cuánto cuesta, como mínimo, ir de a a b? Si no se puede, -1\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Cambia el camino", argumentos: [4, [[0, 1, 2], [1, 3, 2], [0, 2, 1], [2, 3, 9]], 0, 3], espera: 1 },
    { nombre: "Una sola carretera", argumentos: [2, [[0, 1, 50]], 0, 1], espera: 0 },
    { nombre: "Sin camino", argumentos: [3, [[0, 1, 5]], 0, 2], espera: -1 },
    { nombre: "Tres tramos", argumentos: [4, [[0, 1, 5], [1, 2, 8], [2, 3, 4]], 0, 3], espera: 9 },
  ],
  solucion: `function conVale(n, as, a, b) { const d = Array.from({ length: n }, () => [Infinity, Infinity]), q = [[0, a, 0]]; d[a][0] = 0; while (q.length) { q.sort((x, y) => x[0] - y[0]); const [e, x, u] = q.shift(); if (e > d[x][u]) continue; if (x === b) return e; for (const [s, t, w] of as) for (const [i, j] of [[s, t], [t, s]]) if (i === x) for (const [c, v] of u ? [[w, 1]] : [[w, 0], [0, 1]]) if (e + c < d[j][v]) { d[j][v] = e + c; q.push([e + c, j, v]); } } return -1; }`,
} satisfies Ejercicio;
