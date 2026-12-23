import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'camino', plantilla: 'def camino(arbol, x):\n    # Un árbol de búsqueda por niveles (hijos en 2i+1 y 2i+2). Devuelve los valores que se miran al buscar x, esté o no\n    return []\n' },
    javascript: { funcion: 'camino', plantilla: 'function camino(arbol, x) {\n  // Un árbol de búsqueda por niveles (hijos en 2i+1 y 2i+2). Devuelve los valores que se miran al buscar x, esté o no\n  return [];\n}\n' },
    typescript: { funcion: 'camino', plantilla: 'function camino(arbol: (number | null)[], x: number): number[] {\n  // Un árbol de búsqueda por niveles (hijos en 2i+1 y 2i+2). Devuelve los valores que se miran al buscar x, esté o no\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Está", argumentos: [[8, 3, 10, 1, 6, null, 14], 6], espera: [8, 3, 6] },
    { nombre: "No está", argumentos: [[8, 3, 10, 1, 6, null, 14], 9], espera: [8, 10] },
    { nombre: "La raíz", argumentos: [[8, 3, 10], 8], espera: [8] },
    { nombre: "Mayor que todos", argumentos: [[8, 3, 10, 1, 6, null, 14], 20], espera: [8, 10, 14] },
    { nombre: "Vacío", argumentos: [[], 5], espera: [] },
  ],
  solucion: `function camino(a, x) { const r = []; let i = 0; while (i < a.length && a[i] !== null) { r.push(a[i]); if (a[i] === x) break; i = 2 * i + (x < a[i] ? 1 : 2); } return r; }`,
} satisfies Ejercicio;
