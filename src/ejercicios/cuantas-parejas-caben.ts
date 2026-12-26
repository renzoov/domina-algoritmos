import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'cuantas_parejas', plantilla: 'def cuantas_parejas(precios, dinero):\n    # Los precios están ordenados. ¿Cuántas parejas de productos distintos puedes pagar con ese dinero?\n    return -1\n' },
    javascript: { funcion: 'cuantasParejas', plantilla: 'function cuantasParejas(precios, dinero) {\n  // Los precios están ordenados. ¿Cuántas parejas de productos distintos puedes pagar con ese dinero?\n  return -1;\n}\n' },
    typescript: { funcion: 'cuantasParejas', plantilla: 'function cuantasParejas(precios: number[], dinero: number): number {\n  // Los precios están ordenados. ¿Cuántas parejas de productos distintos puedes pagar con ese dinero?\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Algunas", argumentos: [[2, 3, 5, 8, 9], 10], espera: 4 },
    { nombre: "Todas", argumentos: [[1, 1, 1], 5], espera: 3 },
    { nombre: "Ninguna", argumentos: [[6, 7], 5], espera: 0 },
    { nombre: "Justo", argumentos: [[4, 6], 10], espera: 1 },
    { nombre: "Vacío", argumentos: [[], 10], espera: 0 },
  ],
  solucion: `function cuantasParejas(p, d) { let i = 0, j = p.length - 1, n = 0; while (i < j) { if (p[i] + p[j] <= d) { n += j - i; i++; } else j--; } return n; }`,
} satisfies Ejercicio;
