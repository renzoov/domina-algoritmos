import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'esfuerzo', plantilla: 'def esfuerzo(alturas):\n    # El mapa de alturas de una montaña. Lo duro de un camino es el MAYOR salto de altura entre dos casillas seguidas. ¿Cuánto mide, como mínimo, de la esquina de arriba a la izquierda a la de abajo a la derecha?\n    return 0\n' },
    javascript: { funcion: 'esfuerzo', plantilla: 'function esfuerzo(alturas) {\n  // El mapa de alturas de una montaña. Lo duro de un camino es el MAYOR salto de altura entre dos casillas seguidas. ¿Cuánto mide, como mínimo, de la esquina de arriba a la izquierda a la de abajo a la derecha?\n  return 0;\n}\n' },
    typescript: { funcion: 'esfuerzo', plantilla: 'function esfuerzo(alturas: number[][]): number {\n  // El mapa de alturas de una montaña. Lo duro de un camino es el MAYOR salto de altura entre dos casillas seguidas. ¿Cuánto mide, como mínimo, de la esquina de arriba a la izquierda a la de abajo a la derecha?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Tres por tres", argumentos: [[[1, 2, 2], [3, 8, 2], [5, 3, 5]]], espera: 2 },
    { nombre: "Rodeando", argumentos: [[[1, 2, 3], [3, 8, 4], [5, 3, 5]]], espera: 1 },
    { nombre: "Todo llano", argumentos: [[[4, 4], [4, 4]]], espera: 0 },
    { nombre: "Sin elección", argumentos: [[[1, 10, 2]]], espera: 9 },
  ],
  solucion: `function esfuerzo(h) { const H = h.length, W = h[0].length, d = h.map(() => Array(W).fill(Infinity)), q = [[0, 0, 0]]; d[0][0] = 0; while (q.length) { q.sort((a, b) => a[0] - b[0]); const [e, f, c] = q.shift(); for (const [x, y] of [[f - 1, c], [f + 1, c], [f, c - 1], [f, c + 1]]) { if (x < 0 || y < 0 || x >= H || y >= W) continue; const n = Math.max(e, Math.abs(h[f][c] - h[x][y])); if (n < d[x][y]) { d[x][y] = n; q.push([n, x, y]); } } } return d[H - 1][W - 1]; }`,
} satisfies Ejercicio;
