import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'vecinos', plantilla: 'def vecinos(n, aristas):\n    # Un grafo no dirigido. Devuelve la lista de vecinos de cada nodo, de menor a mayor\n    return []\n' },
    javascript: { funcion: 'vecinos', plantilla: 'function vecinos(n, aristas) {\n  // Un grafo no dirigido. Devuelve la lista de vecinos de cada nodo, de menor a mayor\n  return [];\n}\n' },
    typescript: { funcion: 'vecinos', plantilla: 'function vecinos(n: number, aristas: number[][]): number[][] {\n  // Un grafo no dirigido. Devuelve la lista de vecinos de cada nodo, de menor a mayor\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Cinco nodos", argumentos: [5, [[0, 1], [0, 2], [1, 2], [1, 3], [3, 4]]], espera: [[1, 2], [0, 2, 3], [0, 1], [1, 4], [3]] },
    { nombre: "Hay que ordenar", argumentos: [3, [[0, 2], [0, 1]]], espera: [[1, 2], [0], [0]] },
    { nombre: "Uno suelto", argumentos: [2, []], espera: [[], []] },
  ],
  solucion: `function vecinos(n, as) { const v = Array.from({ length: n }, () => []); for (const [a, b] of as) { v[a].push(b); v[b].push(a); } return v.map((x) => x.sort((a, b) => a - b)); }`,
} satisfies Ejercicio;
