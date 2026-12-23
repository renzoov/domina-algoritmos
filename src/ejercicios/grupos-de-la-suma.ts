import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'cuenta', plantilla: 'def cuenta(numeros, meta):\n    # ¿Cuántos grupos de números suman la meta? El grupo vacío cuenta, y suma 0. Puede haber negativos\n    return 0\n' },
    javascript: { funcion: 'cuenta', plantilla: 'function cuenta(numeros, meta) {\n  // ¿Cuántos grupos de números suman la meta? El grupo vacío cuenta, y suma 0. Puede haber negativos\n  return 0;\n}\n' },
    typescript: { funcion: 'cuenta', plantilla: 'function cuenta(numeros: number[], meta: number): number {\n  // ¿Cuántos grupos de números suman la meta? El grupo vacío cuenta, y suma 0. Puede haber negativos\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Dos grupos", argumentos: [[7, 5, 4, 2], 9], espera: 2 },
    { nombre: "El vacío", argumentos: [[1, 2, 3], 0], espera: 1 },
    { nombre: "Con negativos", argumentos: [[1, -1, 2], 2], espera: 2 },
    { nombre: "Ninguno", argumentos: [[4, 6], 5], espera: 0 },
    { nombre: "Repetidos", argumentos: [[1, 1, 1], 2], espera: 3 },
  ],
  solucion: `function cuenta(x, m) { const va = (k, s) => (k === x.length ? (s === m ? 1 : 0) : va(k + 1, s + x[k]) + va(k + 1, s)); return va(0, 0); }`,
} satisfies Ejercicio;
