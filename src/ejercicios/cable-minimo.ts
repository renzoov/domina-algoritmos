import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'costo', plantilla: 'def costo(n, cables):\n    # Cables posibles [a, b, precio]. ¿Cuánto cuesta, como mínimo, unir los n nodos? Si no se puede, -1\n    return 0\n' },
    javascript: { funcion: 'costo', plantilla: 'function costo(n, cables) {\n  // Cables posibles [a, b, precio]. ¿Cuánto cuesta, como mínimo, unir los n nodos? Si no se puede, -1\n  return 0;\n}\n' },
    typescript: { funcion: 'costo', plantilla: 'function costo(n: number, cables: number[][]): number {\n  // Cables posibles [a, b, precio]. ¿Cuánto cuesta, como mínimo, unir los n nodos? Si no se puede, -1\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Las seis casas", argumentos: [6, [[0, 1, 6], [0, 2, 5], [1, 2, 2], [1, 3, 7], [2, 3, 8], [2, 4, 9], [3, 4, 3], [3, 5, 4], [4, 5, 1]]], espera: 18 },
    { nombre: "Un triángulo", argumentos: [3, [[0, 1, 5], [1, 2, 6], [0, 2, 1]]], espera: 6 },
    { nombre: "No se puede", argumentos: [4, [[0, 1, 3], [2, 3, 4]]], espera: -1 },
    { nombre: "Un nodo", argumentos: [1, []], espera: 0 },
  ],
  solucion: `function costo(n, cs) { const j = Array.from({ length: n }, (_, i) => i), b = (x) => (j[x] === x ? x : (j[x] = b(j[x]))); let s = 0, k = 1; for (const [x, y, p] of [...cs].sort((a, c) => a[2] - c[2])) if (b(x) !== b(y)) { j[b(x)] = b(y); s += p; k++; } return k >= n ? s : -1; }`,
} satisfies Ejercicio;
