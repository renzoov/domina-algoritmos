import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'camino', plantilla: 'def camino(vecinos, a, b):\n    # Los nodos del camino con menos pasos entre a y b, los dos incluidos. Si no se puede llegar, una lista vacía\n    return []\n' },
    javascript: { funcion: 'camino', plantilla: 'function camino(vecinos, a, b) {\n  // Los nodos del camino con menos pasos entre a y b, los dos incluidos. Si no se puede llegar, una lista vacía\n  return [];\n}\n' },
    typescript: { funcion: 'camino', plantilla: 'function camino(vecinos: number[][], a: number, b: number): number[] {\n  // Los nodos del camino con menos pasos entre a y b, los dos incluidos. Si no se puede llegar, una lista vacía\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Cuatro pasos", argumentos: [[[2, 4], [4, 6], [0, 3], [2, 4, 5], [0, 1, 3], [3], [1]], 5, 6], espera: [5, 3, 4, 1, 6] },
    { nombre: "Hay un atajo", argumentos: [[[1, 3], [0, 2], [1, 3], [2, 0]], 0, 3], espera: [0, 3] },
    { nombre: "No se llega", argumentos: [[[1], [0], []], 0, 2], espera: [] },
    { nombre: "Ya está allí", argumentos: [[[1], [0]], 1, 1], espera: [1] },
  ],
  solucion: `function camino(r, a, b) { const p = new Map([[a, null]]), c = [a]; for (let i = 0; i < c.length; i++) for (const y of r[c[i]]) if (!p.has(y)) { p.set(y, c[i]); c.push(y); } if (!p.has(b)) return []; const s = []; for (let x = b; x !== null; x = p.get(x)) s.unshift(x); return s; }`,
} satisfies Ejercicio;
