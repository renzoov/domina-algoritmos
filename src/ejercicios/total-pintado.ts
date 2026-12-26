import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'total_pintado', plantilla: 'def total_pintado(tramos):\n    # Cada brochazo pinta la pared de un punto a otro. ¿Cuántos metros quedan pintados en total? Lo pintado dos veces cuenta una. Las posiciones llegan a mil millones\n    return -1\n' },
    javascript: { funcion: 'totalPintado', plantilla: 'function totalPintado(tramos) {\n  // Cada brochazo pinta la pared de un punto a otro. ¿Cuántos metros quedan pintados en total? Lo pintado dos veces cuenta una. Las posiciones llegan a mil millones\n  return -1;\n}\n' },
    typescript: { funcion: 'totalPintado', plantilla: 'function totalPintado(tramos: [number, number][]): number {\n  // Cada brochazo pinta la pared de un punto a otro. ¿Cuántos metros quedan pintados en total? Lo pintado dos veces cuenta una. Las posiciones llegan a mil millones\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Se pisan", argumentos: [[[1, 4], [2, 6], [8, 10]]], espera: 7 },
    { nombre: "Enorme", argumentos: [[[0, 1000000000], [5, 10]]], espera: 1000000000 },
    { nombre: "Se tocan", argumentos: [[[1, 2], [2, 3]]], espera: 2 },
    { nombre: "Ninguno", argumentos: [[]], espera: 0 },
    { nombre: "Desordenados", argumentos: [[[7, 9], [1, 3], [2, 8]]], espera: 8 },
  ],
  solucion: `function totalPintado(t) { let s = 0, h = -Infinity; for (const [a, b] of [...t].sort((x, y) => x[0] - y[0])) { if (b > h) { s += b - Math.max(a, h); h = b; } } return s; }`,
} satisfies Ejercicio;
