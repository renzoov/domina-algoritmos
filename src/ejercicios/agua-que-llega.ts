import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'agua', plantilla: 'def agua(n, tuberias):\n    # Tuberías [de, a, lo que cabe]. ¿Cuánta agua puede llegar, como mucho, del nodo 0 al nodo n - 1?\n    return 0\n' },
    javascript: { funcion: 'agua', plantilla: 'function agua(n, tuberias) {\n  // Tuberías [de, a, lo que cabe]. ¿Cuánta agua puede llegar, como mucho, del nodo 0 al nodo n - 1?\n  return 0;\n}\n' },
    typescript: { funcion: 'agua', plantilla: 'function agua(n: number, tuberias: number[][]): number {\n  // Tuberías [de, a, lo que cabe]. ¿Cuánta agua puede llegar, como mucho, del nodo 0 al nodo n - 1?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Seis nodos", argumentos: [6, [[0, 1, 9], [0, 2, 6], [1, 2, 3], [1, 3, 5], [2, 4, 8], [4, 3, 2], [3, 5, 7], [4, 5, 7]]], espera: 13 },
    { nombre: "Hay que devolver", argumentos: [4, [[0, 1, 3], [0, 2, 3], [1, 2, 3], [1, 3, 3], [2, 3, 3]]], espera: 6 },
    { nombre: "No llega", argumentos: [3, [[0, 1, 4]]], espera: 0 },
    { nombre: "Dos tuberías iguales", argumentos: [2, [[0, 1, 2], [0, 1, 3]]], espera: 5 },
  ],
  solucion: `function agua(n, ts) { const r = Array.from({ length: n }, () => Array(n).fill(0)); for (const [a, b, c] of ts) r[a][b] += c; const f = (x, g, s) => { if (x === n - 1) return g; s.add(x); for (let v = 0; v < n; v++) if (r[x][v] > 0 && !s.has(v)) { const p = f(v, Math.min(g, r[x][v]), s); if (p) { r[x][v] -= p; r[v][x] += p; return p; } } return 0; }; let t = 0, p; while ((p = f(0, Infinity, new Set()))) t += p; return t; }`,
} satisfies Ejercicio;
