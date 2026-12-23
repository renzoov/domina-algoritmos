import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'se_puede', plantilla: 'def se_puede(vecinos):\n    # ¿Hay algún camino que pase por todos los nodos una sola vez? Puede empezar y acabar donde quiera\n    return False\n' },
    javascript: { funcion: 'sePuede', plantilla: 'function sePuede(vecinos) {\n  // ¿Hay algún camino que pase por todos los nodos una sola vez? Puede empezar y acabar donde quiera\n  return false;\n}\n' },
    typescript: { funcion: 'sePuede', plantilla: 'function sePuede(vecinos: number[][]): boolean {\n  // ¿Hay algún camino que pase por todos los nodos una sola vez? Puede empezar y acabar donde quiera\n  return false;\n}\n' },
  },
  pruebas: [
    { nombre: "Una fila", argumentos: [[[1], [0, 2], [1, 3], [2]]], espera: true },
    { nombre: "Una estrella", argumentos: [[[1, 2, 3], [0], [0], [0]]], espera: false },
    { nombre: "No empieza en el 0", argumentos: [[[1, 2], [0], [0]]], espera: true },
    { nombre: "Dos trozos", argumentos: [[[1], [0], [3], [2]]], espera: false },
    { nombre: "Un nodo", argumentos: [[[]]], espera: true },
  ],
  solucion: `function sePuede(g) { const n = g.length, f = (x, v) => v.size === n || g[x].some((y) => { if (v.has(y)) return false; v.add(y); const r = f(y, v); if (!r) v.delete(y); return r; }); return g.some((_, i) => f(i, new Set([i]))); }`,
} satisfies Ejercicio;
