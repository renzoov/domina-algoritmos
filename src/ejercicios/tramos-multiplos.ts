import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'tramos_multiplos', plantilla: 'def tramos_multiplos(numeros, k):\n    # ¿Cuántos tramos seguidos suman un múltiplo de k? El 0 también es múltiplo, y puede haber negativos\n    return -1\n' },
    javascript: { funcion: 'tramosMultiplos', plantilla: 'function tramosMultiplos(numeros, k) {\n  // ¿Cuántos tramos seguidos suman un múltiplo de k? El 0 también es múltiplo, y puede haber negativos\n  return -1;\n}\n' },
    typescript: { funcion: 'tramosMultiplos', plantilla: 'function tramosMultiplos(numeros: number[], k: number): number {\n  // ¿Cuántos tramos seguidos suman un múltiplo de k? El 0 también es múltiplo, y puede haber negativos\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Varios", argumentos: [[4, 5, 0, -2, -3, 1], 5], espera: 7 },
    { nombre: "Uno", argumentos: [[5], 5], espera: 1 },
    { nombre: "Ninguno", argumentos: [[1, 1], 3], espera: 0 },
    { nombre: "Con negativos", argumentos: [[-1, 2, 9], 2], espera: 2 },
    { nombre: "Todos", argumentos: [[2, 4], 2], espera: 3 },
  ],
  solucion: `function tramosMultiplos(n, k) { let t = 0; for (let i = 0; i < n.length; i++) { let s = 0; for (let j = i; j < n.length; j++) { s += n[j]; if (s % k === 0) t++; } } return t; }`,
} satisfies Ejercicio;
