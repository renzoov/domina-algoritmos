import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'comparaciones', plantilla: 'def comparaciones(lista):\n    # El pivote es siempre el último y no hay repetidos. Partir n datos cuesta n - 1 comparaciones. Devuelve el total, conservando el orden dentro de cada parte\n    return 0\n' },
    javascript: { funcion: 'comparaciones', plantilla: 'function comparaciones(lista) {\n  // El pivote es siempre el último y no hay repetidos. Partir n datos cuesta n - 1 comparaciones. Devuelve el total, conservando el orden dentro de cada parte\n  return 0;\n}\n' },
    typescript: { funcion: 'comparaciones', plantilla: 'function comparaciones(lista: number[]): number {\n  // El pivote es siempre el último y no hay repetidos. Partir n datos cuesta n - 1 comparaciones. Devuelve el total, conservando el orden dentro de cada parte\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Siete números", argumentos: [[6, 2, 8, 1, 7, 3, 4]], espera: 11 },
    { nombre: "Ya ordenada", argumentos: [[1, 2, 3, 4, 5]], espera: 10 },
    { nombre: "El pivote parte bien", argumentos: [[1, 3, 2]], espera: 2 },
    { nombre: "Uno", argumentos: [[9]], espera: 0 },
    { nombre: "Vacía", argumentos: [[]], espera: 0 },
  ],
  solucion: `function comparaciones(l) { if (l.length < 2) return 0; const p = l[l.length - 1]; return l.length - 1 + comparaciones(l.filter((x) => x < p)) + comparaciones(l.filter((x) => x > p)); }`,
} satisfies Ejercicio;
