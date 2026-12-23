import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'ultimas', plantilla: 'def ultimas(a, n, cifras):\n    # ¿Cuáles son las últimas cifras de a elevado a n, como número? Se piden 6 cifras como mucho\n    return -1\n' },
    javascript: { funcion: 'ultimas', plantilla: 'function ultimas(a, n, cifras) {\n  // ¿Cuáles son las últimas cifras de a elevado a n, como número? Se piden 6 cifras como mucho\n  return -1;\n}\n' },
    typescript: { funcion: 'ultimas', plantilla: 'function ultimas(a: number, n: number, cifras: number): number {\n  // ¿Cuáles son las últimas cifras de a elevado a n, como número? Se piden 6 cifras como mucho\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "2 elevado a 10", argumentos: [2, 10, 3], espera: 24 },
    { nombre: "Exponente cero", argumentos: [5, 0, 2], espera: 1 },
    { nombre: "Un millón de sietes", argumentos: [7, 1000000, 3], espera: 1 },
    { nombre: "Enorme", argumentos: [3, 1000000000005, 6], espera: 243 },
    { nombre: "Dos cifras", argumentos: [12, 2, 2], espera: 44 },
  ],
  solucion: `function ultimas(a, n, c) { const m = 10 ** c; let r = 1; a %= m; while (n > 0) { if (n % 2 === 1) r = r * a % m; a = a * a % m; n = Math.floor(n / 2); } return r; }`,
} satisfies Ejercicio;
