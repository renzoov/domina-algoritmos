import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'zigzag', plantilla: 'def zigzag(arbol):\n    # El árbol viene por niveles. Devuelve una lista por nivel: el primero de izquierda a derecha, el segundo al revés, y así\n    return None\n' },
    javascript: { funcion: 'zigzag', plantilla: 'function zigzag(arbol) {\n  // El árbol viene por niveles. Devuelve una lista por nivel: el primero de izquierda a derecha, el segundo al revés, y así\n  return null;\n}\n' },
    typescript: { funcion: 'zigzag', plantilla: 'function zigzag(arbol: (number | null)[]): number[][] {\n  // El árbol viene por niveles. Devuelve una lista por nivel: el primero de izquierda a derecha, el segundo al revés, y así\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Tres niveles", argumentos: [[3, 9, 20, null, null, 15, 7]], espera: [[3], [20, 9], [15, 7]] },
    { nombre: "Cuatro", argumentos: [[1, 2, 3, 4, 5, 6, 7, 8]], espera: [[1], [3, 2], [4, 5, 6, 7], [8]] },
    { nombre: "Uno", argumentos: [[1]], espera: [[1]] },
    { nombre: "Vacío", argumentos: [[]], espera: [] },
  ],
  solucion: `function zigzag(a) { const r = []; for (let i = 0, d = 0; i < a.length; i = 2 * i + 1, d++) { const f = a.slice(i, 2 * i + 1).filter((x) => x !== null); if (f.length) r.push(d % 2 ? f.reverse() : f); } return r; }`,
} satisfies Ejercicio;
