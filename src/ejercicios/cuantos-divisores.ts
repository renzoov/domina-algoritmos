import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'cuantos', plantilla: 'def cuantos(n):\n    # ¿Cuántos divisores tiene n? Calcúlalo con sus factores primos, sin buscar los divisores\n    return 0\n' },
    javascript: { funcion: 'cuantos', plantilla: 'function cuantos(n) {\n  // ¿Cuántos divisores tiene n? Calcúlalo con sus factores primos, sin buscar los divisores\n  return 0;\n}\n' },
    typescript: { funcion: 'cuantos', plantilla: 'function cuantos(n: number): number {\n  // ¿Cuántos divisores tiene n? Calcúlalo con sus factores primos, sin buscar los divisores\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "El 360", argumentos: [360], espera: 24 },
    { nombre: "Un primo", argumentos: [97], espera: 2 },
    { nombre: "El uno", argumentos: [1], espera: 1 },
    { nombre: "Un billón", argumentos: [1000000000000], espera: 169 },
  ],
  solucion: `function cuantos(n) { let r = 1; for (let p = 2; p * p <= n; p++) { let e = 0; while (n % p === 0) { e++; n /= p; } r *= e + 1; } return n > 1 ? r * 2 : r; }`,
} satisfies Ejercicio;
