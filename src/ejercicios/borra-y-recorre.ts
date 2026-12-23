import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'borra', plantilla: 'def borra(valores, x):\n    # Inserta los valores en un árbol de búsqueda, borra x y devuelve el preorden. Con dos hijos, sube el menor de la derecha\n    return []\n' },
    javascript: { funcion: 'borra', plantilla: 'function borra(valores, x) {\n  // Inserta los valores en un árbol de búsqueda, borra x y devuelve el preorden. Con dos hijos, sube el menor de la derecha\n  return [];\n}\n' },
    typescript: { funcion: 'borra', plantilla: 'function borra(valores: number[], x: number): number[] {\n  // Inserta los valores en un árbol de búsqueda, borra x y devuelve el preorden. Con dos hijos, sube el menor de la derecha\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Una hoja", argumentos: [[8, 3, 10, 1, 6], 1], espera: [8, 3, 6, 10] },
    { nombre: "Un hijo", argumentos: [[8, 3, 10, 14], 10], espera: [8, 3, 14] },
    { nombre: "Dos hijos", argumentos: [[8, 3, 10, 1, 6, 4, 7], 3], espera: [8, 4, 1, 6, 7, 10] },
    { nombre: "La raíz", argumentos: [[8, 3, 10], 8], espera: [10, 3] },
    { nombre: "No está", argumentos: [[8, 3], 5], espera: [8, 3] },
    { nombre: "El único", argumentos: [[5], 5], espera: [] },
  ],
  solucion: `function borra(xs, x) { const m = (n, v) => { if (!n) return { v, i: null, d: null }; if (v < n.v) n.i = m(n.i, v); else if (v > n.v) n.d = m(n.d, v); return n; }; const b = (n, v) => { if (!n) return null; if (v < n.v) n.i = b(n.i, v); else if (v > n.v) n.d = b(n.d, v); else if (!n.i) return n.d; else if (!n.d) return n.i; else { let k = n.d; while (k.i) k = k.i; n.v = k.v; n.d = b(n.d, k.v); } return n; }; let r = null; for (const v of xs) r = m(r, v); r = b(r, x); const p = (n) => n ? [n.v, ...p(n.i), ...p(n.d)] : []; return p(r); }`,
} satisfies Ejercicio;
