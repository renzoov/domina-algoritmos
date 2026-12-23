import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'suma', plantilla: 'def suma(mapa, f1, c1, f2, c2):\n    # La suma del rectángulo que va de la fila f1 y columna c1 a la fila f2 y columna c2, todo incluido. El mapa no cambia nunca\n    return 0\n' },
    javascript: { funcion: 'suma', plantilla: 'function suma(mapa, f1, c1, f2, c2) {\n  // La suma del rectángulo que va de la fila f1 y columna c1 a la fila f2 y columna c2, todo incluido. El mapa no cambia nunca\n  return 0;\n}\n' },
    typescript: { funcion: 'suma', plantilla: 'function suma(mapa: number[][], f1: number, c1: number, f2: number, c2: number): number {\n  // La suma del rectángulo que va de la fila f1 y columna c1 a la fila f2 y columna c2, todo incluido. El mapa no cambia nunca\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Dos por dos", argumentos: [[[1, 2, 3], [4, 5, 6], [7, 8, 9]], 1, 1, 2, 2], espera: 28 },
    { nombre: "Todo", argumentos: [[[1, 2], [3, 4]], 0, 0, 1, 1], espera: 10 },
    { nombre: "Una casilla", argumentos: [[[1, 2], [3, 4]], 1, 0, 1, 0], espera: 3 },
    { nombre: "Una fila", argumentos: [[[1, 2, 3], [4, 5, 6]], 0, 1, 0, 2], espera: 5 },
  ],
  solucion: `function suma(m, a, b, c, d) { const p = [Array(m[0].length + 1).fill(0)]; m.forEach((f, i) => { p.push([0]); f.forEach((x, j) => p[i + 1].push(x + p[i][j + 1] + p[i + 1][j] - p[i][j])); }); return p[c + 1][d + 1] - p[a][d + 1] - p[c + 1][b] + p[a][b]; }`,
} satisfies Ejercicio;
