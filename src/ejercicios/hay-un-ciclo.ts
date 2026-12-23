import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'ciclo', plantilla: 'def ciclo(n, aristas):\n    # Un grafo NO dirigido con n nodos, sin aristas repetidas. ¿Tiene algún ciclo?\n    return False\n' },
    javascript: { funcion: 'ciclo', plantilla: 'function ciclo(n, aristas) {\n  // Un grafo NO dirigido con n nodos, sin aristas repetidas. ¿Tiene algún ciclo?\n  return false;\n}\n' },
    typescript: { funcion: 'ciclo', plantilla: 'function ciclo(n: number, aristas: number[][]): boolean {\n  // Un grafo NO dirigido con n nodos, sin aristas repetidas. ¿Tiene algún ciclo?\n  return false;\n}\n' },
  },
  pruebas: [
    { nombre: "Un triángulo", argumentos: [4, [[0, 1], [1, 2], [2, 0], [2, 3]]], espera: true },
    { nombre: "Un árbol", argumentos: [4, [[0, 1], [1, 2], [1, 3]]], espera: false },
    { nombre: "El ciclo está en otro trozo", argumentos: [6, [[0, 1], [2, 3], [3, 4], [4, 5], [5, 2]]], espera: true },
    { nombre: "Una sola arista", argumentos: [2, [[0, 1]]], espera: false },
  ],
  solucion: `function ciclo(n, as) { const r = Array.from({ length: n }, () => []); for (const [a, b] of as) { r[a].push(b); r[b].push(a); } const v = new Set(), b = (x, p) => { v.add(x); return r[x].some((y) => y !== p && (v.has(y) || b(y, x))); }; for (let i = 0; i < n; i++) if (!v.has(i) && b(i, -1)) return true; return false; }`,
} satisfies Ejercicio;
