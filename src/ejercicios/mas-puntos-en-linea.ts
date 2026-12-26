import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'en_linea', plantilla: 'def en_linea(puntos):\n    # ¿Cuántos puntos, como máximo, están en la misma línea recta? No hay dos en el mismo sitio\n    return -1\n' },
    javascript: { funcion: 'enLinea', plantilla: 'function enLinea(puntos) {\n  // ¿Cuántos puntos, como máximo, están en la misma línea recta? No hay dos en el mismo sitio\n  return -1;\n}\n' },
    typescript: { funcion: 'enLinea', plantilla: 'function enLinea(puntos: [number, number][]): number {\n  // ¿Cuántos puntos, como máximo, están en la misma línea recta? No hay dos en el mismo sitio\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Diagonal", argumentos: [[[1, 1], [2, 2], [3, 3], [0, 5]]], espera: 3 },
    { nombre: "Vertical", argumentos: [[[2, 0], [2, 5], [2, -3], [2, 9], [0, 0]]], espera: 4 },
    { nombre: "Con varias", argumentos: [[[1, 1], [3, 2], [5, 3], [4, 1], [2, 3], [1, 4]]], espera: 4 },
    { nombre: "Dos", argumentos: [[[0, 0], [9, 4]]], espera: 2 },
    { nombre: "Uno", argumentos: [[[0, 0]]], espera: 1 },
  ],
  solucion: `function enLinea(p) { const n = p.length; let m = Math.min(n, 2); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { let c = 2; for (let k = j + 1; k < n; k++) if ((p[j][0] - p[i][0]) * (p[k][1] - p[i][1]) === (p[j][1] - p[i][1]) * (p[k][0] - p[i][0])) c++; m = Math.max(m, c); } return m; }`,
} satisfies Ejercicio;
