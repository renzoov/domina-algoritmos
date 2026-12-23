import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'siguiente', plantilla: 'def siguiente(arbol, x):\n    # Un árbol de búsqueda por niveles (hijos en 2i+1 y 2i+2). Devuelve el menor valor que sea mayor que x, o null si no hay\n    return None\n' },
    javascript: { funcion: 'siguiente', plantilla: 'function siguiente(arbol, x) {\n  // Un árbol de búsqueda por niveles (hijos en 2i+1 y 2i+2). Devuelve el menor valor que sea mayor que x, o null si no hay\n  return null;\n}\n' },
    typescript: { funcion: 'siguiente', plantilla: 'function siguiente(arbol: (number | null)[], x: number): number | null {\n  // Un árbol de búsqueda por niveles (hijos en 2i+1 y 2i+2). Devuelve el menor valor que sea mayor que x, o null si no hay\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Está más abajo", argumentos: [[8, 3, 10, 1, 6, null, 14], 3], espera: 6 },
    { nombre: "Está más arriba", argumentos: [[8, 3, 10, 1, 6, null, 14], 6], espera: 8 },
    { nombre: "x no está en el árbol", argumentos: [[8, 3, 10, 1, 6, null, 14], 11], espera: 14 },
    { nombre: "Es el mayor", argumentos: [[8, 3, 10], 10], espera: null },
    { nombre: "Vacío", argumentos: [[], 1], espera: null },
  ],
  solucion: `function siguiente(a, x) { let i = 0, m = null; while (i < a.length && a[i] !== null) { if (a[i] > x) { m = a[i]; i = 2 * i + 1; } else i = 2 * i + 2; } return m; }`,
} satisfies Ejercicio;
