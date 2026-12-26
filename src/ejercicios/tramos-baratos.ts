import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'tramos_baratos', plantilla: 'def tramos_baratos(precios, limite):\n    # ¿Cuántos tramos de precios seguidos suman como mucho el límite? Un solo precio también es un tramo. Todos son positivos\n    return -1\n' },
    javascript: { funcion: 'tramosBaratos', plantilla: 'function tramosBaratos(precios, limite) {\n  // ¿Cuántos tramos de precios seguidos suman como mucho el límite? Un solo precio también es un tramo. Todos son positivos\n  return -1;\n}\n' },
    typescript: { funcion: 'tramosBaratos', plantilla: 'function tramosBaratos(precios: number[], limite: number): number {\n  // ¿Cuántos tramos de precios seguidos suman como mucho el límite? Un solo precio también es un tramo. Todos son positivos\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Algunos", argumentos: [[2, 1, 3], 4], espera: 5 },
    { nombre: "Todos", argumentos: [[1, 1, 1], 10], espera: 6 },
    { nombre: "Ninguno", argumentos: [[5, 6], 4], espera: 0 },
    { nombre: "Uno caro en medio", argumentos: [[1, 9, 1], 3], espera: 2 },
    { nombre: "Vacío", argumentos: [[], 5], espera: 0 },
  ],
  solucion: `function tramosBaratos(p, l) { let i = 0, s = 0, t = 0; p.forEach((x, j) => { s += x; while (s > l) s -= p[i++]; t += j - i + 1; }); return t; }`,
} satisfies Ejercicio;
