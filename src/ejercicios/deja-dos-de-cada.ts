import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'deja_dos', plantilla: 'def deja_dos(numeros):\n    # La lista está ordenada. Deja como mucho dos de cada número, sin crear otra lista para trabajar, y devuelve la parte que vale\n    return []\n' },
    javascript: { funcion: 'dejaDos', plantilla: 'function dejaDos(numeros) {\n  // La lista está ordenada. Deja como mucho dos de cada número, sin crear otra lista para trabajar, y devuelve la parte que vale\n  return [];\n}\n' },
    typescript: { funcion: 'dejaDos', plantilla: 'function dejaDos(numeros: number[]): number[] {\n  // La lista está ordenada. Deja como mucho dos de cada número, sin crear otra lista para trabajar, y devuelve la parte que vale\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Tres unos", argumentos: [[1, 1, 1, 2, 2, 3]], espera: [1, 1, 2, 2, 3] },
    { nombre: "Todos iguales", argumentos: [[7, 7, 7, 7, 7]], espera: [7, 7] },
    { nombre: "Sin repetir", argumentos: [[1, 2, 3]], espera: [1, 2, 3] },
    { nombre: "Vacía", argumentos: [[]], espera: [] },
    { nombre: "Al final", argumentos: [[0, 4, 4, 4]], espera: [0, 4, 4] },
  ],
  solucion: `function dejaDos(xs) { let k = 0; for (const x of xs) if (k < 2 || x !== xs[k - 2]) xs[k++] = x; return xs.slice(0, k); }`,
} satisfies Ejercicio;
