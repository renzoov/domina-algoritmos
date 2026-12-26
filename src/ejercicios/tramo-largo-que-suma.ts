import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'tramo_largo', plantilla: 'def tramo_largo(numeros, k):\n    # ¿Cuánto mide el tramo más largo que suma exactamente k? Puede haber negativos. Si no hay ninguno, 0\n    return -1\n' },
    javascript: { funcion: 'tramoLargo', plantilla: 'function tramoLargo(numeros, k) {\n  // ¿Cuánto mide el tramo más largo que suma exactamente k? Puede haber negativos. Si no hay ninguno, 0\n  return -1;\n}\n' },
    typescript: { funcion: 'tramoLargo', plantilla: 'function tramoLargo(numeros: number[], k: number): number {\n  // ¿Cuánto mide el tramo más largo que suma exactamente k? Puede haber negativos. Si no hay ninguno, 0\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Con negativos", argumentos: [[1, -1, 5, -2, 3], 3], espera: 4 },
    { nombre: "Dos", argumentos: [[-2, -1, 2, 1], 1], espera: 2 },
    { nombre: "Todo", argumentos: [[1, 2, 3], 6], espera: 3 },
    { nombre: "Ninguno", argumentos: [[1, 2], 9], espera: 0 },
    { nombre: "Ceros", argumentos: [[0, 0, 0], 0], espera: 3 },
  ],
  solucion: `function tramoLargo(n, k) { let m = 0; for (let i = 0; i < n.length; i++) { let s = 0; for (let j = i; j < n.length; j++) { s += n[j]; if (s === k) m = Math.max(m, j - i + 1); } } return m; }`,
} satisfies Ejercicio;
