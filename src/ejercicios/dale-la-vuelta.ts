import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'al_reves', plantilla: 'def al_reves(vecinos):\n    # La lista de adyacencia de un grafo dirigido. Dale la vuelta a todas las flechas. Cada lista, de menor a mayor\n    return []\n' },
    javascript: { funcion: 'alReves', plantilla: 'function alReves(vecinos) {\n  // La lista de adyacencia de un grafo dirigido. Dale la vuelta a todas las flechas. Cada lista, de menor a mayor\n  return [];\n}\n' },
    typescript: { funcion: 'alReves', plantilla: 'function alReves(vecinos: number[][]): number[][] {\n  // La lista de adyacencia de un grafo dirigido. Dale la vuelta a todas las flechas. Cada lista, de menor a mayor\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Tres flechas", argumentos: [[[1, 2], [2], []]], espera: [[], [0], [0, 1]] },
    { nombre: "Un círculo", argumentos: [[[1], [2], [0]]], espera: [[2], [0], [1]] },
    { nombre: "Sin flechas", argumentos: [[[], []]], espera: [[], []] },
  ],
  solucion: `function alReves(v) { const r = v.map(() => []); v.forEach((x, a) => x.forEach((b) => r[b].push(a))); return r; }`,
} satisfies Ejercicio;
