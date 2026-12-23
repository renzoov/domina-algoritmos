import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'ruta', plantilla: 'def ruta(n, aristas, a, b):\n    # Aristas no dirigidas [x, y, precio]. Los nodos del camino más barato de a a b. Si no hay, una lista vacía. En las pruebas nunca hay empates\n    return []\n' },
    javascript: { funcion: 'ruta', plantilla: 'function ruta(n, aristas, a, b) {\n  // Aristas no dirigidas [x, y, precio]. Los nodos del camino más barato de a a b. Si no hay, una lista vacía. En las pruebas nunca hay empates\n  return [];\n}\n' },
    typescript: { funcion: 'ruta', plantilla: 'function ruta(n: number, aristas: number[][], a: number, b: number): number[] {\n  // Aristas no dirigidas [x, y, precio]. Los nodos del camino más barato de a a b. Si no hay, una lista vacía. En las pruebas nunca hay empates\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "El mapa del dibujo", argumentos: [6, [[0, 1, 7], [0, 2, 3], [1, 2, 2], [1, 3, 4], [2, 3, 8], [2, 4, 9], [3, 4, 2], [3, 5, 5], [4, 5, 1]], 0, 5], espera: [0, 2, 1, 3, 4, 5] },
    { nombre: "Al revés", argumentos: [3, [[0, 1, 1], [1, 2, 1], [0, 2, 5]], 2, 0], espera: [2, 1, 0] },
    { nombre: "Sin camino", argumentos: [3, [[0, 1, 1]], 0, 2], espera: [] },
    { nombre: "Ya está allí", argumentos: [2, [[0, 1, 1]], 1, 1], espera: [1] },
  ],
  solucion: `function ruta(n, as, a, b) { const d = Array(n).fill(Infinity), p = Array(n).fill(-1), q = [[0, a]]; d[a] = 0; while (q.length) { q.sort((x, y) => x[0] - y[0]); const [e, x] = q.shift(); if (e > d[x]) continue; for (const [u, v, w] of as) for (const [s, t] of [[u, v], [v, u]]) if (s === x && e + w < d[t]) { d[t] = e + w; p[t] = x; q.push([d[t], t]); } } if (d[b] === Infinity) return []; const r = [b]; while (r[0] !== a) r.unshift(p[r[0]]); return r; }`,
} satisfies Ejercicio;
