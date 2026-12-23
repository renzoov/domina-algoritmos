import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'treap', plantilla: 'def treap(valores, prioridades):\n    # valores[i] tiene prioridades[i], todas distintas. Por valores es un árbol de búsqueda; por prioridad, cada padre tiene más que sus hijos. Devuelve el preorden\n    return []\n' },
    javascript: { funcion: 'treap', plantilla: 'function treap(valores, prioridades) {\n  // valores[i] tiene prioridades[i], todas distintas. Por valores es un árbol de búsqueda; por prioridad, cada padre tiene más que sus hijos. Devuelve el preorden\n  return [];\n}\n' },
    typescript: { funcion: 'treap', plantilla: 'function treap(valores: number[], prioridades: number[]): number[] {\n  // valores[i] tiene prioridades[i], todas distintas. Por valores es un árbol de búsqueda; por prioridad, cada padre tiene más que sus hijos. Devuelve el preorden\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Manda el del medio", argumentos: [[1, 2, 3], [5, 9, 7]], espera: [2, 1, 3] },
    { nombre: "En orden creciente de prioridad", argumentos: [[1, 2, 3], [1, 2, 3]], espera: [3, 2, 1] },
    { nombre: "Cinco", argumentos: [[5, 1, 4, 2, 3], [10, 40, 30, 20, 50]], espera: [3, 1, 2, 4, 5] },
    { nombre: "Uno", argumentos: [[8], [1]], espera: [8] },
    { nombre: "Vacío", argumentos: [[], []], espera: [] },
  ],
  solucion: `function treap(v, p) { const f = (xs) => { if (!xs.length) return []; const r = xs.reduce((a, b) => (b[1] > a[1] ? b : a)); return [r[0], ...f(xs.filter((x) => x[0] < r[0])), ...f(xs.filter((x) => x[0] > r[0]))]; }; return f(v.map((x, i) => [x, p[i]])); }`,
} satisfies Ejercicio;
