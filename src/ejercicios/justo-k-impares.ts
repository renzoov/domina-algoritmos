import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'justo_k_impares', plantilla: 'def justo_k_impares(numeros, k):\n    # ¿Cuántos tramos seguidos tienen exactamente k números impares? k es 1 o más\n    return -1\n' },
    javascript: { funcion: 'justoKImpares', plantilla: 'function justoKImpares(numeros, k) {\n  // ¿Cuántos tramos seguidos tienen exactamente k números impares? k es 1 o más\n  return -1;\n}\n' },
    typescript: { funcion: 'justoKImpares', plantilla: 'function justoKImpares(numeros: number[], k: number): number {\n  // ¿Cuántos tramos seguidos tienen exactamente k números impares? k es 1 o más\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Dos impares", argumentos: [[1, 1, 2, 1, 1], 2], espera: 5 },
    { nombre: "Con pares alrededor", argumentos: [[2, 2, 1, 2], 1], espera: 6 },
    { nombre: "Ninguno", argumentos: [[2, 4], 1], espera: 0 },
    { nombre: "Uno", argumentos: [[3], 1], espera: 1 },
    { nombre: "Vacía", argumentos: [[], 1], espera: 0 },
  ],
  solucion: `function justoKImpares(n, k) { let t = 0; for (let i = 0; i < n.length; i++) { let c = 0; for (let j = i; j < n.length; j++) { if (n[j] % 2) c++; if (c === k) t++; } } return t; }`,
} satisfies Ejercicio;
