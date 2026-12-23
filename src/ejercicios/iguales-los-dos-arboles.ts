import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'iguales', plantilla: 'def iguales(valores_a, izq_a, der_a, valores_b, izq_b, der_b):\n    # Dos árboles con raíz en la posición 0. izq[i] y der[i] dicen en qué posición está cada hijo, o -1. ¿Tienen la misma forma y los mismos valores?\n    return True\n' },
    javascript: { funcion: 'iguales', plantilla: 'function iguales(valoresA, izqA, derA, valoresB, izqB, derB) {\n  // Dos árboles con raíz en la posición 0. izq[i] y der[i] dicen en qué posición está cada hijo, o -1. ¿Tienen la misma forma y los mismos valores?\n  return true;\n}\n' },
    typescript: { funcion: 'iguales', plantilla: 'function iguales(valoresA: number[], izqA: number[], derA: number[], valoresB: number[], izqB: number[], derB: number[]): boolean {\n  // Dos árboles con raíz en la posición 0. izq[i] y der[i] dicen en qué posición está cada hijo, o -1. ¿Tienen la misma forma y los mismos valores?\n  return true;\n}\n' },
  },
  pruebas: [
    { nombre: "Guardados en otro orden", argumentos: [[1, 2, 3], [1, -1, -1], [2, -1, -1], [1, 3, 2], [2, -1, -1], [1, -1, -1]], espera: true },
    { nombre: "Otro valor", argumentos: [[1, 2], [1, -1], [-1, -1], [1, 5], [1, -1], [-1, -1]], espera: false },
    { nombre: "Otro lado", argumentos: [[1, 2], [1, -1], [-1, -1], [1, 2], [-1, -1], [1, -1]], espera: false },
    { nombre: "Solo la raíz", argumentos: [[7], [-1], [-1], [7], [-1], [-1]], espera: true },
  ],
  solucion: `function iguales(a, ia, da, b, ib, db) { const v = (x, y) => x === -1 || y === -1 ? x === y : a[x] === b[y] && v(ia[x], ib[y]) && v(da[x], db[y]); return v(0, 0); }`,
} satisfies Ejercicio;
