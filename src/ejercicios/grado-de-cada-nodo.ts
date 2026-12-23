import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'grados', plantilla: 'def grados(n, aristas):\n    # Un grafo no dirigido con n nodos. ¿Cuántas aristas toca cada nodo?\n    return []\n' },
    javascript: { funcion: 'grados', plantilla: 'function grados(n, aristas) {\n  // Un grafo no dirigido con n nodos. ¿Cuántas aristas toca cada nodo?\n  return [];\n}\n' },
    typescript: { funcion: 'grados', plantilla: 'function grados(n: number, aristas: number[][]): number[] {\n  // Un grafo no dirigido con n nodos. ¿Cuántas aristas toca cada nodo?\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Cinco nodos", argumentos: [5, [[0, 1], [0, 2], [1, 2], [1, 3], [3, 4]]], espera: [2, 3, 2, 2, 1] },
    { nombre: "Uno suelto", argumentos: [3, [[0, 1]]], espera: [1, 1, 0] },
    { nombre: "Una estrella", argumentos: [4, [[0, 1], [0, 2], [0, 3]]], espera: [3, 1, 1, 1] },
    { nombre: "Sin aristas", argumentos: [2, []], espera: [0, 0] },
  ],
  solucion: `function grados(n, as) { const g = Array(n).fill(0); for (const [a, b] of as) { g[a]++; g[b]++; } return g; }`,
} satisfies Ejercicio;
