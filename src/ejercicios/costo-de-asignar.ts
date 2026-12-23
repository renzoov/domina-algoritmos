import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'costo', plantilla: 'def costo(precios):\n    # precios[p][t] es lo que cobra la persona p por la tarea t. Hay tantas personas como tareas. Da una a cada persona. ¿Cuánto cuesta, como mínimo?\n    return 0\n' },
    javascript: { funcion: 'costo', plantilla: 'function costo(precios) {\n  // precios[p][t] es lo que cobra la persona p por la tarea t. Hay tantas personas como tareas. Da una a cada persona. ¿Cuánto cuesta, como mínimo?\n  return 0;\n}\n' },
    typescript: { funcion: 'costo', plantilla: 'function costo(precios: number[][]): number {\n  // precios[p][t] es lo que cobra la persona p por la tarea t. Hay tantas personas como tareas. Da una a cada persona. ¿Cuánto cuesta, como mínimo?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Tres personas", argumentos: [[[1, 2, 6], [2, 6, 7], [5, 4, 6]]], espera: 10 },
    { nombre: "Con prisa sale mal", argumentos: [[[1, 2], [2, 100]]], espera: 4 },
    { nombre: "Una sola", argumentos: [[[7]]], espera: 7 },
    { nombre: "Cuatro", argumentos: [[[9, 2, 7, 8], [6, 4, 3, 7], [5, 8, 1, 8], [7, 6, 9, 4]]], espera: 13 },
  ],
  solucion: `function costo(c) { const n = c.length, m = new Map(), f = (p, u) => { if (p === n) return 0; if (m.has(u)) return m.get(u); let r = Infinity; for (let t = 0; t < n; t++) if (!(u & (1 << t))) r = Math.min(r, c[p][t] + f(p + 1, u | (1 << t))); m.set(u, r); return r; }; return f(0, 0); }`,
} satisfies Ejercicio;
