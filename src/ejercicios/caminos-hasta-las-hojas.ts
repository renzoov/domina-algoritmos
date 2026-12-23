import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'caminos', plantilla: 'def caminos(arbol):\n    # El árbol viene por niveles (hijos en 2i+1 y 2i+2). Devuelve el camino de la raíz a cada hoja, de izquierda a derecha\n    return []\n' },
    javascript: { funcion: 'caminos', plantilla: 'function caminos(arbol) {\n  // El árbol viene por niveles (hijos en 2i+1 y 2i+2). Devuelve el camino de la raíz a cada hoja, de izquierda a derecha\n  return [];\n}\n' },
    typescript: { funcion: 'caminos', plantilla: 'function caminos(arbol: (number | null)[]): number[][] {\n  // El árbol viene por niveles (hijos en 2i+1 y 2i+2). Devuelve el camino de la raíz a cada hoja, de izquierda a derecha\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Tres hojas", argumentos: [[8, 3, 10, 1, 6, null, 14]], espera: [[8, 3, 1], [8, 3, 6], [8, 10, 14]] },
    { nombre: "Un lado", argumentos: [[1, 2, null, 3]], espera: [[1, 2, 3]] },
    { nombre: "Solo la raíz", argumentos: [[5]], espera: [[5]] },
    { nombre: "Vacío", argumentos: [[]], espera: [] },
  ],
  solucion: `function caminos(a) { const r = [], hay = (i) => i < a.length && a[i] !== null, v = (i, c) => { if (!hay(i)) return; c = [...c, a[i]]; if (!hay(2 * i + 1) && !hay(2 * i + 2)) r.push(c); v(2 * i + 1, c); v(2 * i + 2, c); }; v(0, []); return r; }`,
} satisfies Ejercicio;
