import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'sin_flechas', plantilla: 'def sin_flechas(m):\n    # Una matriz de adyacencia con ceros y unos. ¿Es de un grafo no dirigido y sin aristas de un nodo a sí mismo?\n    return False\n' },
    javascript: { funcion: 'sinFlechas', plantilla: 'function sinFlechas(m) {\n  // Una matriz de adyacencia con ceros y unos. ¿Es de un grafo no dirigido y sin aristas de un nodo a sí mismo?\n  return false;\n}\n' },
    typescript: { funcion: 'sinFlechas', plantilla: 'function sinFlechas(m: number[][]): boolean {\n  // Una matriz de adyacencia con ceros y unos. ¿Es de un grafo no dirigido y sin aristas de un nodo a sí mismo?\n  return false;\n}\n' },
  },
  pruebas: [
    { nombre: "Sí", argumentos: [[[0, 1, 1], [1, 0, 0], [1, 0, 0]]], espera: true },
    { nombre: "Solo de ida", argumentos: [[[0, 1], [0, 0]]], espera: false },
    { nombre: "Consigo mismo", argumentos: [[[1, 1], [1, 0]]], espera: false },
    { nombre: "Un nodo", argumentos: [[[0]]], espera: true },
  ],
  solucion: `function sinFlechas(m) { return m.every((f, i) => f.every((x, j) => x === m[j][i] && (i !== j || !x))); }`,
} satisfies Ejercicio;
