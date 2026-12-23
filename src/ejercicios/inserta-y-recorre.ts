import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'preorden', plantilla: 'def preorden(valores):\n    # Inserta los valores uno a uno en un árbol de búsqueda vacío, sin repetidos. Devuelve su preorden\n    return []\n' },
    javascript: { funcion: 'preorden', plantilla: 'function preorden(valores) {\n  // Inserta los valores uno a uno en un árbol de búsqueda vacío, sin repetidos. Devuelve su preorden\n  return [];\n}\n' },
    typescript: { funcion: 'preorden', plantilla: 'function preorden(valores: number[]): number[] {\n  // Inserta los valores uno a uno en un árbol de búsqueda vacío, sin repetidos. Devuelve su preorden\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Siete valores", argumentos: [[8, 3, 10, 1, 6, 14, 4]], espera: [8, 3, 1, 6, 4, 10, 14] },
    { nombre: "Con repetidos", argumentos: [[5, 2, 5, 9, 2]], espera: [5, 2, 9] },
    { nombre: "En orden", argumentos: [[1, 2, 3]], espera: [1, 2, 3] },
    { nombre: "Uno", argumentos: [[4]], espera: [4] },
    { nombre: "Vacío", argumentos: [[]], espera: [] },
  ],
  solucion: `function preorden(xs) { const m = (n, x) => { if (!n) return { x, i: null, d: null }; if (x < n.x) n.i = m(n.i, x); else if (x > n.x) n.d = m(n.d, x); return n; }; let r = null; for (const x of xs) r = m(r, x); const p = (n) => n ? [n.x, ...p(n.i), ...p(n.d)] : []; return p(r); }`,
} satisfies Ejercicio;
