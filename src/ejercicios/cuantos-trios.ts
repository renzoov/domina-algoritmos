import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'trios', plantilla: 'def trios(numeros, objetivo):\n    # ¿Cuántos grupos de tres números, en posiciones distintas, suman el objetivo?\n    return 0\n' },
    javascript: { funcion: 'trios', plantilla: 'function trios(numeros, objetivo) {\n  // ¿Cuántos grupos de tres números, en posiciones distintas, suman el objetivo?\n  return 0;\n}\n' },
    typescript: { funcion: 'trios', plantilla: 'function trios(numeros: number[], objetivo: number): number {\n  // ¿Cuántos grupos de tres números, en posiciones distintas, suman el objetivo?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Dos tríos", argumentos: [[1, 2, 3, 4, 5], 9], espera: 2 },
    { nombre: "Ninguno", argumentos: [[1, 1, 1], 5], espera: 0 },
    { nombre: "Con repetidos", argumentos: [[2, 2, 2, 2], 6], espera: 4 },
    { nombre: "Faltan números", argumentos: [[3, 4], 7], espera: 0 },
    { nombre: "Con negativos", argumentos: [[-1, 0, 1, 2], 0], espera: 1 },
  ],
  solucion: `function trios(x, o) { let c = 0; for (let i = 0; i < x.length; i++) for (let j = i + 1; j < x.length; j++) for (let k = j + 1; k < x.length; k++) if (x[i] + x[j] + x[k] === o) c++; return c; }`,
} satisfies Ejercicio;
