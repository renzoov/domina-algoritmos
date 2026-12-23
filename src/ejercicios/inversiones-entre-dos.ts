import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'inversiones_entre', plantilla: 'def inversiones_entre(a, b):\n    # a y b están en orden, y a va antes que b. Devuelve cuántas parejas (uno de a, uno de b) están al revés\n    return 0\n' },
    javascript: { funcion: 'inversionesEntre', plantilla: 'function inversionesEntre(a, b) {\n  // a y b están en orden, y a va antes que b. Devuelve cuántas parejas (uno de a, uno de b) están al revés\n  return 0;\n}\n' },
    typescript: { funcion: 'inversionesEntre', plantilla: 'function inversionesEntre(a: number[], b: number[]): number {\n  // a y b están en orden, y a va antes que b. Devuelve cuántas parejas (uno de a, uno de b) están al revés\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Cinco", argumentos: [[2, 5, 8], [1, 4, 9]], espera: 5 },
    { nombre: "Ninguna", argumentos: [[1, 2], [3, 4]], espera: 0 },
    { nombre: "Todas", argumentos: [[3, 4], [1, 2]], espera: 4 },
    { nombre: "Los iguales no cuentan", argumentos: [[2, 2], [2, 2]], espera: 0 },
    { nombre: "Una vacía", argumentos: [[], [1]], espera: 0 },
  ],
  solucion: `function inversionesEntre(a, b) { let i = 0, t = 0; for (const y of b) { while (i < a.length && a[i] <= y) i++; t += a.length - i; } return t; }`,
} satisfies Ejercicio;
