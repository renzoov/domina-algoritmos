import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'limites', plantilla: 'def limites(arbol, pos):\n    # Un árbol de búsqueda por niveles (hijos en 2i+1 y 2i+2). Devuelve [a, b]: en esa posición solo cabe un número mayor que a y menor que b. Usa null si no hay límite\n    return [None, None]\n' },
    javascript: { funcion: 'limites', plantilla: 'function limites(arbol, pos) {\n  // Un árbol de búsqueda por niveles (hijos en 2i+1 y 2i+2). Devuelve [a, b]: en esa posición solo cabe un número mayor que a y menor que b. Usa null si no hay límite\n  return [null, null];\n}\n' },
    typescript: { funcion: 'limites', plantilla: 'function limites(arbol: (number | null)[], pos: number): (number | null)[] {\n  // Un árbol de búsqueda por niveles (hijos en 2i+1 y 2i+2). Devuelve [a, b]: en esa posición solo cabe un número mayor que a y menor que b. Usa null si no hay límite\n  return [null, null];\n}\n' },
  },
  pruebas: [
    { nombre: "Entre dos", argumentos: [[8, 3, 10, 1, 6], 4], espera: [3, 8] },
    { nombre: "Solo por arriba", argumentos: [[8, 3, 10, 1, 6], 3], espera: [null, 3] },
    { nombre: "La raíz", argumentos: [[8, 3, 10], 0], espera: [null, null] },
    { nombre: "Un hueco", argumentos: [[8, 3, 10, 1, 6], 5], espera: [8, 10] },
    { nombre: "Más hondo", argumentos: [[8, 3, 10, 1, 6], 9], espera: [3, 6] },
  ],
  solucion: `function limites(t, p) { let a = null, b = null; while (p > 0) { const q = Math.floor((p - 1) / 2); if (p === 2 * q + 1) { if (b === null) b = t[q]; } else if (a === null) a = t[q]; p = q; } return [a, b]; }`,
} satisfies Ejercicio;
