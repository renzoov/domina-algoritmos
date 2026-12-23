import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'siguiente', plantilla: 'def siguiente(n):\n    # ¿Cuál es la menor potencia de dos que es igual o mayor que n?\n    return 0\n' },
    javascript: { funcion: 'siguiente', plantilla: 'function siguiente(n) {\n  // ¿Cuál es la menor potencia de dos que es igual o mayor que n?\n  return 0;\n}\n' },
    typescript: { funcion: 'siguiente', plantilla: 'function siguiente(n: number): number {\n  // ¿Cuál es la menor potencia de dos que es igual o mayor que n?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Cuarenta", argumentos: [40], espera: 64 },
    { nombre: "Ya lo es", argumentos: [64], espera: 64 },
    { nombre: "El uno", argumentos: [1], espera: 1 },
    { nombre: "Muy grande", argumentos: [3000000000], espera: 4294967296 },
  ],
  solucion: `function siguiente(n) { let p = 1; while (p < n) p *= 2; return p; }`,
} satisfies Ejercicio;
