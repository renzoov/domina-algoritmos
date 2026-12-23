import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'criticos', plantilla: 'def criticos(n, cables):\n    # Una red con todos sus nodos unidos. ¿Qué cables, si se cortan, la parten? Cada uno como [menor, mayor], y la lista ordenada por el primero y después por el segundo\n    return []\n' },
    javascript: { funcion: 'criticos', plantilla: 'function criticos(n, cables) {\n  // Una red con todos sus nodos unidos. ¿Qué cables, si se cortan, la parten? Cada uno como [menor, mayor], y la lista ordenada por el primero y después por el segundo\n  return [];\n}\n' },
    typescript: { funcion: 'criticos', plantilla: 'function criticos(n: number, cables: number[][]): number[][] {\n  // Una red con todos sus nodos unidos. ¿Qué cables, si se cortan, la parten? Cada uno como [menor, mayor], y la lista ordenada por el primero y después por el segundo\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Dos puentes", argumentos: [7, [[0, 1], [0, 2], [1, 2], [1, 3], [3, 4], [3, 5], [4, 5], [5, 6]]], espera: [[1, 3], [5, 6]] },
    { nombre: "Un círculo", argumentos: [3, [[0, 1], [1, 2], [2, 0]]], espera: [] },
    { nombre: "Una fila", argumentos: [4, [[3, 2], [2, 1], [1, 0]]], espera: [[0, 1], [1, 2], [2, 3]] },
  ],
  solucion: `function criticos(n, cs) { const r = Array.from({ length: n }, () => []); for (const [a, b] of cs) { r[a].push(b); r[b].push(a); } let t = 0; const e = Array(n).fill(0), b = Array(n).fill(0), s = [], f = (x, p) => { e[x] = b[x] = ++t; for (const y of r[x]) { if (y === p) continue; if (e[y]) { b[x] = Math.min(b[x], e[y]); continue; } f(y, x); b[x] = Math.min(b[x], b[y]); if (b[y] > e[x]) s.push([Math.min(x, y), Math.max(x, y)]); } }; f(0, -1); return s.sort((p, q) => p[0] - q[0] || p[1] - q[1]); }`,
} satisfies Ejercicio;
