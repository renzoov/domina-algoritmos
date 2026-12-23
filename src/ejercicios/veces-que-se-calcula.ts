import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'veces', plantilla: 'def veces(n, k):\n    # fib(n) llama a fib(n - 1) y a fib(n - 2), salvo si n es 0 o 1. Al pedir fib(n), ¿cuántas veces se llama a fib(k)?\n    return 0\n' },
    javascript: { funcion: 'veces', plantilla: 'function veces(n, k) {\n  // fib(n) llama a fib(n - 1) y a fib(n - 2), salvo si n es 0 o 1. Al pedir fib(n), ¿cuántas veces se llama a fib(k)?\n  return 0;\n}\n' },
    typescript: { funcion: 'veces', plantilla: 'function veces(n: number, k: number): number {\n  // fib(n) llama a fib(n - 1) y a fib(n - 2), salvo si n es 0 o 1. Al pedir fib(n), ¿cuántas veces se llama a fib(k)?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "fib(2) dentro de fib(5)", argumentos: [5, 2], espera: 3 },
    { nombre: "fib(1) dentro de fib(5)", argumentos: [5, 1], espera: 5 },
    { nombre: "La misma", argumentos: [6, 6], espera: 1 },
    { nombre: "Una mayor", argumentos: [3, 5], espera: 0 },
    { nombre: "fib(2) dentro de fib(20)", argumentos: [20, 2], espera: 4181 },
  ],
  solucion: `function veces(n, k) { return n === k ? 1 : n < 2 || n < k ? 0 : veces(n - 1, k) + veces(n - 2, k); }`,
} satisfies Ejercicio;
