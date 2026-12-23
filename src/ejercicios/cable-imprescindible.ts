import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'imprescindible', plantilla: 'def imprescindible(n, cables, i):\n    # Si quitas el cable de la posición i, ¿unirlo todo sale más caro, o deja de ser posible?\n    return False\n' },
    javascript: { funcion: 'imprescindible', plantilla: 'function imprescindible(n, cables, i) {\n  // Si quitas el cable de la posición i, ¿unirlo todo sale más caro, o deja de ser posible?\n  return false;\n}\n' },
    typescript: { funcion: 'imprescindible', plantilla: 'function imprescindible(n: number, cables: number[][], i: number): boolean {\n  // Si quitas el cable de la posición i, ¿unirlo todo sale más caro, o deja de ser posible?\n  return false;\n}\n' },
  },
  pruebas: [
    { nombre: "El más barato", argumentos: [3, [[0, 1, 1], [1, 2, 2], [0, 2, 3]], 0], espera: true },
    { nombre: "Uno que no se usa", argumentos: [3, [[0, 1, 1], [1, 2, 2], [0, 2, 3]], 2], espera: false },
    { nombre: "Hay otro igual", argumentos: [3, [[0, 1, 1], [1, 2, 2], [0, 2, 2]], 1], espera: false },
    { nombre: "El único camino", argumentos: [2, [[0, 1, 9]], 0], espera: true },
  ],
  solucion: `function imprescindible(n, cs, i) { const k = (as) => { const j = Array.from({ length: n }, (_, q) => q), b = (x) => (j[x] === x ? x : (j[x] = b(j[x]))); let s = 0, t = 1; for (const [x, y, p] of [...as].sort((a, c) => a[2] - c[2])) if (b(x) !== b(y)) { j[b(x)] = b(y); s += p; t++; } return t === n ? s : Infinity; }; return k(cs.filter((_, q) => q !== i)) > k(cs); }`,
} satisfies Ejercicio;
