import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'islas', plantilla: 'def islas(filas, columnas, tierras):\n    # Un mapa todo de agua. Cada [fila, columna] se convierte en tierra. Dos tierras se tocan por los lados, no en diagonal. ¿Cuántas islas hay después de cada una?\n    return []\n' },
    javascript: { funcion: 'islas', plantilla: 'function islas(filas, columnas, tierras) {\n  // Un mapa todo de agua. Cada [fila, columna] se convierte en tierra. Dos tierras se tocan por los lados, no en diagonal. ¿Cuántas islas hay después de cada una?\n  return [];\n}\n' },
    typescript: { funcion: 'islas', plantilla: 'function islas(filas: number, columnas: number, tierras: number[][]): number[] {\n  // Un mapa todo de agua. Cada [fila, columna] se convierte en tierra. Dos tierras se tocan por los lados, no en diagonal. ¿Cuántas islas hay después de cada una?\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Una une dos", argumentos: [3, 3, [[0, 0], [0, 2], [0, 1]]], espera: [1, 2, 1] },
    { nombre: "En diagonal no", argumentos: [2, 2, [[0, 0], [1, 1]]], espera: [1, 2] },
    { nombre: "Une cuatro", argumentos: [3, 3, [[0, 1], [1, 0], [1, 2], [2, 1], [1, 1]]], espera: [1, 2, 3, 4, 1] },
    { nombre: "Repetida", argumentos: [2, 2, [[0, 0], [0, 0]]], espera: [1, 1] },
    { nombre: "Fin de una fila", argumentos: [2, 3, [[0, 2], [1, 0]]], espera: [1, 2] },
  ],
  solucion: `function islas(f, c, ts) { const p = Array(f * c).fill(-1), r = (x) => { while (p[x] !== x) x = p[x] = p[p[x]]; return x; }; let n = 0; return ts.map(([i, j]) => { const x = i * c + j; if (p[x] !== -1) return n; p[x] = x; n++; for (const [a, b] of [[i - 1, j], [i + 1, j], [i, j - 1], [i, j + 1]]) if (a >= 0 && b >= 0 && a < f && b < c && p[a * c + b] !== -1) { const u = r(x), v = r(a * c + b); if (u !== v) { p[u] = v; n--; } } return n; }); }`,
} satisfies Ejercicio;
