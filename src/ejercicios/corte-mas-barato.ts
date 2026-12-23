import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'corta', plantilla: 'def corta(n, calles):\n    # Calles de doble sentido [a, b, lo que cuesta cerrarla]. ¿Cuánto cuesta, como mínimo, que no se pueda ir del cruce 0 al n - 1?\n    return 0\n' },
    javascript: { funcion: 'corta', plantilla: 'function corta(n, calles) {\n  // Calles de doble sentido [a, b, lo que cuesta cerrarla]. ¿Cuánto cuesta, como mínimo, que no se pueda ir del cruce 0 al n - 1?\n  return 0;\n}\n' },
    typescript: { funcion: 'corta', plantilla: 'function corta(n: number, calles: number[][]): number {\n  // Calles de doble sentido [a, b, lo que cuesta cerrarla]. ¿Cuánto cuesta, como mínimo, que no se pueda ir del cruce 0 al n - 1?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Una fila", argumentos: [4, [[0, 1, 5], [1, 2, 2], [2, 3, 7]]], espera: 2 },
    { nombre: "Dos caminos", argumentos: [4, [[0, 1, 3], [1, 3, 4], [0, 2, 6], [2, 3, 1]]], espera: 4 },
    { nombre: "Con una calle en medio", argumentos: [4, [[0, 1, 5], [0, 2, 1], [1, 2, 9], [1, 3, 2], [2, 3, 8]]], espera: 6 },
    { nombre: "Ya están separados", argumentos: [3, [[0, 1, 4]]], espera: 0 },
  ],
  solucion: `function corta(n, cs) { const r = Array.from({ length: n }, () => Array(n).fill(0)); for (const [a, b, c] of cs) { r[a][b] += c; r[b][a] += c; } const f = (x, g, s) => { if (x === n - 1) return g; s.add(x); for (let v = 0; v < n; v++) if (r[x][v] > 0 && !s.has(v)) { const p = f(v, Math.min(g, r[x][v]), s); if (p) { r[x][v] -= p; r[v][x] += p; return p; } } return 0; }; let t = 0, p; while ((p = f(0, Infinity, new Set()))) t += p; return t; }`,
} satisfies Ejercicio;
