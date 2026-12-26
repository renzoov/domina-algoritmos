import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'rectangulos', plantilla: 'def rectangulos(matriz, meta):\n    # ¿Cuántos rectángulos de la matriz suman exactamente la meta? Puede haber negativos\n    return -1\n' },
    javascript: { funcion: 'rectangulos', plantilla: 'function rectangulos(matriz, meta) {\n  // ¿Cuántos rectángulos de la matriz suman exactamente la meta? Puede haber negativos\n  return -1;\n}\n' },
    typescript: { funcion: 'rectangulos', plantilla: 'function rectangulos(matriz: number[][], meta: number): number {\n  // ¿Cuántos rectángulos de la matriz suman exactamente la meta? Puede haber negativos\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Cruz", argumentos: [[[0, 1, 0], [1, 1, 1], [0, 1, 0]], 0], espera: 4 },
    { nombre: "Con negativos", argumentos: [[[1, -1], [-1, 1]], 0], espera: 5 },
    { nombre: "Una casilla", argumentos: [[[7]], 7], espera: 1 },
    { nombre: "Ninguno", argumentos: [[[1, 2], [3, 4]], 100], espera: 0 },
    { nombre: "Una fila", argumentos: [[[1, 2, 1, 2]], 3], espera: 3 },
  ],
  solucion: `function rectangulos(m, meta) { let t = 0; const R = m.length, C = m[0].length; for (let a = 0; a < R; a++) { const s = Array(C).fill(0); for (let b = a; b < R; b++) { for (let c = 0; c < C; c++) s[c] += m[b][c]; const v = new Map([[0, 1]]); let p = 0; for (const x of s) { p += x; t += v.get(p - meta) || 0; v.set(p, (v.get(p) || 0) + 1); } } } return t; }`,
} satisfies Ejercicio;
