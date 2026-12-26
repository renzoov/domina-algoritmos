import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'baja_por_la_ladera', plantilla: 'def baja_por_la_ladera(ladera):\n    # Empieza en cualquier casilla de la primera fila y baja hasta la última. En cada paso, a la casilla de debajo o a una de sus dos vecinas. ¿Cuál es la menor suma?\n    return null\n' },
    javascript: { funcion: 'bajaPorLaLadera', plantilla: 'function bajaPorLaLadera(ladera) {\n  // Empieza en cualquier casilla de la primera fila y baja hasta la última. En cada paso, a la casilla de debajo o a una de sus dos vecinas. ¿Cuál es la menor suma?\n  return NaN;\n}\n' },
    typescript: { funcion: 'bajaPorLaLadera', plantilla: 'function bajaPorLaLadera(ladera: number[][]): number {\n  // Empieza en cualquier casilla de la primera fila y baja hasta la última. En cada paso, a la casilla de debajo o a una de sus dos vecinas. ¿Cuál es la menor suma?\n  return NaN;\n}\n' },
  },
  pruebas: [
    { nombre: "Tres filas", argumentos: [[[2, 1, 3], [6, 5, 4], [7, 8, 9]]], espera: 13 },
    { nombre: "Con negativos", argumentos: [[[-19, 57], [-40, -5]]], espera: -59 },
    { nombre: "Una fila", argumentos: [[[4, 2, 7]]], espera: 2 },
    { nombre: "Una columna", argumentos: [[[4], [2], [7]]], espera: 13 },
  ],
  solucion: `function bajaPorLaLadera(m) { let a = m[0].slice(); for (const f of m.slice(1)) a = f.map((v, c) => v + Math.min(a[c], c ? a[c - 1] : Infinity, c + 1 < a.length ? a[c + 1] : Infinity)); return Math.min(...a); }`,
} satisfies Ejercicio;
