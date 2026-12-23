import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'tribonacci', plantilla: 'def tribonacci(n):\n    # Empieza con 0, 0 y 1. Cada número siguiente es la suma de los tres anteriores. ¿Cuál está en la posición n, contando desde 0?\n    return -1\n' },
    javascript: { funcion: 'tribonacci', plantilla: 'function tribonacci(n) {\n  // Empieza con 0, 0 y 1. Cada número siguiente es la suma de los tres anteriores. ¿Cuál está en la posición n, contando desde 0?\n  return -1;\n}\n' },
    typescript: { funcion: 'tribonacci', plantilla: 'function tribonacci(n: number): number {\n  // Empieza con 0, 0 y 1. Cada número siguiente es la suma de los tres anteriores. ¿Cuál está en la posición n, contando desde 0?\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Primero", argumentos: [0], espera: 0 },
    { nombre: "Tercero", argumentos: [2], espera: 1 },
    { nombre: "Diez", argumentos: [10], espera: 81 },
    { nombre: "Cuarenta", argumentos: [40], espera: 7046319384 },
  ],
  solucion: `function tribonacci(n) { let a = 0, b = 0, c = 1; for (let i = 0; i < n; i++) [a, b, c] = [b, c, a + b + c]; return a; }`,
} satisfies Ejercicio;
