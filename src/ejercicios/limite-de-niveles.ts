import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'limite', plantilla: 'def limite(n):\n    # Devuelve el doble de las veces que n se puede dividir entre 2, sin decimales, hasta llegar a 1\n    return 0\n' },
    javascript: { funcion: 'limite', plantilla: 'function limite(n) {\n  // Devuelve el doble de las veces que n se puede dividir entre 2, sin decimales, hasta llegar a 1\n  return 0;\n}\n' },
    typescript: { funcion: 'limite', plantilla: 'function limite(n: number): number {\n  // Devuelve el doble de las veces que n se puede dividir entre 2, sin decimales, hasta llegar a 1\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Mil", argumentos: [1000], espera: 18 },
    { nombre: "Mil veinticuatro", argumentos: [1024], espera: 20 },
    { nombre: "Uno", argumentos: [1], espera: 0 },
    { nombre: "Dos", argumentos: [2], espera: 2 },
    { nombre: "Un millón", argumentos: [1000000], espera: 38 },
  ],
  solucion: `function limite(n) { let k = 0; while (n > 1) { n = Math.floor(n / 2); k++; } return 2 * k; }`,
} satisfies Ejercicio;
