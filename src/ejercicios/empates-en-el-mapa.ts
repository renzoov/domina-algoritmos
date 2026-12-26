import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'caminos_minimos', plantilla: 'def caminos_minimos(n, calles, desde, hasta):\n    # Cada calle [a, b, minutos] se recorre en los dos sentidos. ¿Cuántos caminos distintos tardan justo el tiempo mínimo?\n    return -1\n' },
    javascript: { funcion: 'caminosMinimos', plantilla: 'function caminosMinimos(n, calles, desde, hasta) {\n  // Cada calle [a, b, minutos] se recorre en los dos sentidos. ¿Cuántos caminos distintos tardan justo el tiempo mínimo?\n  return -1;\n}\n' },
    typescript: { funcion: 'caminosMinimos', plantilla: 'function caminosMinimos(n: number, calles: [number, number, number][], desde: number, hasta: number): number {\n  // Cada calle [a, b, minutos] se recorre en los dos sentidos. ¿Cuántos caminos distintos tardan justo el tiempo mínimo?\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Dos empatan", argumentos: [4, [[0, 1, 1], [0, 2, 2], [1, 3, 2], [2, 3, 1]], 0, 3], espera: 2 },
    { nombre: "Uno gana", argumentos: [3, [[0, 1, 1], [1, 2, 1], [0, 2, 3]], 0, 2], espera: 1 },
    { nombre: "No llega", argumentos: [3, [[0, 1, 1]], 0, 2], espera: 0 },
    { nombre: "Se multiplican", argumentos: [5, [[0, 1, 1], [0, 2, 1], [1, 3, 1], [2, 3, 1], [3, 4, 5], [0, 4, 7]], 0, 4], espera: 3 },
  ],
  solucion: `function caminosMinimos(n, c, a, b) { const d = Array(n).fill(Infinity), w = Array(n).fill(0), h = new Set(); d[a] = 0; w[a] = 1; while (true) { let u = -1; for (let v = 0; v < n; v++) if (!h.has(v) && d[v] < Infinity && (u < 0 || d[v] < d[u])) u = v; if (u < 0) return w[b]; h.add(u); for (const [x, y, t] of c) for (const [p, q] of [[x, y], [y, x]]) if (p === u) { if (d[u] + t < d[q]) { d[q] = d[u] + t; w[q] = w[u]; } else if (d[u] + t === d[q]) w[q] += w[u]; } } }`,
} satisfies Ejercicio;
