import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'largo', plantilla: 'def largo(aristas, camino):\n    # Un grafo no dirigido con aristas [a, b, peso]. ¿Cuánto mide el camino? Si le falta alguna arista, -1\n    return -1\n' },
    javascript: { funcion: 'largo', plantilla: 'function largo(aristas, camino) {\n  // Un grafo no dirigido con aristas [a, b, peso]. ¿Cuánto mide el camino? Si le falta alguna arista, -1\n  return -1;\n}\n' },
    typescript: { funcion: 'largo', plantilla: 'function largo(aristas: number[][], camino: number[]): number {\n  // Un grafo no dirigido con aristas [a, b, peso]. ¿Cuánto mide el camino? Si le falta alguna arista, -1\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Tres tramos", argumentos: [[[0, 1, 9], [0, 2, 3], [2, 3, 2], [3, 4, 4]], [0, 2, 3, 4]], espera: 9 },
    { nombre: "Al revés", argumentos: [[[0, 1, 9], [0, 2, 3]], [2, 0, 1]], espera: 12 },
    { nombre: "No existe", argumentos: [[[0, 1, 9], [2, 3, 2]], [0, 1, 2]], espera: -1 },
    { nombre: "Un solo nodo", argumentos: [[[0, 1, 9]], [1]], espera: 0 },
  ],
  solucion: `function largo(as, c) { const m = new Map(); for (const [a, b, p] of as) { m.set(a + '-' + b, p); m.set(b + '-' + a, p); } let s = 0; for (let i = 1; i < c.length; i++) { const p = m.get(c[i - 1] + '-' + c[i]); if (p === undefined) return -1; s += p; } return s; }`,
} satisfies Ejercicio;
