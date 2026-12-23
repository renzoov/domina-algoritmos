import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'maneras', plantilla: 'def maneras(n):\n    # Subes una escalera de n peldaños de 1 en 1, de 2 en 2 o de 3 en 3. ¿De cuántas maneras? Da el resto entre 10007, porque n llega a mil billones\n    return -1\n' },
    javascript: { funcion: 'maneras', plantilla: 'function maneras(n) {\n  // Subes una escalera de n peldaños de 1 en 1, de 2 en 2 o de 3 en 3. ¿De cuántas maneras? Da el resto entre 10007, porque n llega a mil billones\n  return -1;\n}\n' },
    typescript: { funcion: 'maneras', plantilla: 'function maneras(n: number): number {\n  // Subes una escalera de n peldaños de 1 en 1, de 2 en 2 o de 3 en 3. ¿De cuántas maneras? Da el resto entre 10007, porque n llega a mil billones\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Cuatro peldaños", argumentos: [4], espera: 7 },
    { nombre: "Ocho", argumentos: [8], espera: 81 },
    { nombre: "Ninguno", argumentos: [0], espera: 1 },
    { nombre: "Cien mil", argumentos: [100000], espera: 1436 },
    { nombre: "Mil billones", argumentos: [1000000000000000], espera: 1840 },
  ],
  solucion: `function maneras(n) { const M = 10007, por = (a, b) => a.map((f) => b[0].map((_, c) => f.reduce((s, x, k) => s + x * b[k][c], 0) % M)); let r = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], b = [[1, 1, 1], [1, 0, 0], [0, 1, 0]]; while (n > 0) { if (n % 2 === 1) r = por(r, b); b = por(b, b); n = Math.floor(n / 2); } return r[0][0]; }`,
} satisfies Ejercicio;
