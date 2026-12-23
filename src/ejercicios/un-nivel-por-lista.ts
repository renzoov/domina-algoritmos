import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'niveles', plantilla: 'def niveles(arbol):\n    # El árbol viene por niveles (hijos en 2i+1 y 2i+2). Devuelve una lista por cada nivel, sin los huecos\n    return []\n' },
    javascript: { funcion: 'niveles', plantilla: 'function niveles(arbol) {\n  // El árbol viene por niveles (hijos en 2i+1 y 2i+2). Devuelve una lista por cada nivel, sin los huecos\n  return [];\n}\n' },
    typescript: { funcion: 'niveles', plantilla: 'function niveles(arbol: (number | null)[]): number[][] {\n  // El árbol viene por niveles (hijos en 2i+1 y 2i+2). Devuelve una lista por cada nivel, sin los huecos\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Tres niveles", argumentos: [[4, 2, 6, 1, 3, 5, 7]], espera: [[4], [2, 6], [1, 3, 5, 7]] },
    { nombre: "Con huecos", argumentos: [[8, 3, 10, null, 6, null, 14]], espera: [[8], [3, 10], [6, 14]] },
    { nombre: "Último nivel a medias", argumentos: [[1, 2, 3, 4]], espera: [[1], [2, 3], [4]] },
    { nombre: "Solo la raíz", argumentos: [[5]], espera: [[5]] },
    { nombre: "Vacío", argumentos: [[]], espera: [] },
  ],
  solucion: `function niveles(a) { const r = []; for (let d = 0, n = 1; d < a.length; d += n, n *= 2) r.push(a.slice(d, d + n).filter((x) => x !== null)); return r; }`,
} satisfies Ejercicio;
