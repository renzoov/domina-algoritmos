import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'inorden', plantilla: 'def inorden(arbol):\n    # El árbol viene por niveles (hijos en 2i+1 y 2i+2). Devuelve sus valores en inorden\n    return []\n' },
    javascript: { funcion: 'inorden', plantilla: 'function inorden(arbol) {\n  // El árbol viene por niveles (hijos en 2i+1 y 2i+2). Devuelve sus valores en inorden\n  return [];\n}\n' },
    typescript: { funcion: 'inorden', plantilla: 'function inorden(arbol: (number | null)[]): number[] {\n  // El árbol viene por niveles (hijos en 2i+1 y 2i+2). Devuelve sus valores en inorden\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Siete nodos", argumentos: [[4, 2, 6, 1, 3, 5, 7]], espera: [1, 2, 3, 4, 5, 6, 7] },
    { nombre: "Con huecos", argumentos: [[8, 3, 10, 1, 6, null, 14]], espera: [1, 3, 6, 8, 10, 14] },
    { nombre: "Sin orden en los valores", argumentos: [[1, 9, 2]], espera: [9, 1, 2] },
    { nombre: "Solo la raíz", argumentos: [[5]], espera: [5] },
    { nombre: "Vacío", argumentos: [[]], espera: [] },
  ],
  solucion: `function inorden(a) { const r = [], v = (i) => { if (i >= a.length || a[i] === null) return; v(2 * i + 1); r.push(a[i]); v(2 * i + 2); }; v(0); return r; }`,
} satisfies Ejercicio;
