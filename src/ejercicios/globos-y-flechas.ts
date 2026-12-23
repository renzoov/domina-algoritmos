import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'flechas', plantilla: 'def flechas(globos):\n    # Cada globo va de [izquierda, derecha]. Una flecha disparada en x revienta todos los que tengan izquierda ≤ x ≤ derecha. ¿Cuántas hacen falta, como mínimo?\n    return 0\n' },
    javascript: { funcion: 'flechas', plantilla: 'function flechas(globos) {\n  // Cada globo va de [izquierda, derecha]. Una flecha disparada en x revienta todos los que tengan izquierda ≤ x ≤ derecha. ¿Cuántas hacen falta, como mínimo?\n  return 0;\n}\n' },
    typescript: { funcion: 'flechas', plantilla: 'function flechas(globos: number[][]): number {\n  // Cada globo va de [izquierda, derecha]. Una flecha disparada en x revienta todos los que tengan izquierda ≤ x ≤ derecha. ¿Cuántas hacen falta, como mínimo?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Dos grupos", argumentos: [[[10, 16], [2, 8], [1, 6], [7, 12]]], espera: 2 },
    { nombre: "Separados", argumentos: [[[1, 2], [3, 4], [5, 6]]], espera: 3 },
    { nombre: "Se tocan en el borde", argumentos: [[[1, 2], [2, 3], [3, 4], [4, 5]]], espera: 2 },
    { nombre: "Ninguno", argumentos: [[]], espera: 0 },
  ],
  solucion: `function flechas(g) { let x = -Infinity, c = 0; for (const [a, b] of [...g].sort((p, q) => p[1] - q[1])) if (a > x) { c++; x = b; } return c; }`,
} satisfies Ejercicio;
