import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'puntos', plantilla: 'def puntos(globos):\n    # Al reventar un globo ganas su número multiplicado por los de sus dos vecinos en ese momento. Si falta un vecino, cuenta como 1. ¿Cuántos puntos puedes ganar reventándolos todos?\n    return -1\n' },
    javascript: { funcion: 'puntos', plantilla: 'function puntos(globos) {\n  // Al reventar un globo ganas su número multiplicado por los de sus dos vecinos en ese momento. Si falta un vecino, cuenta como 1. ¿Cuántos puntos puedes ganar reventándolos todos?\n  return -1;\n}\n' },
    typescript: { funcion: 'puntos', plantilla: 'function puntos(globos: number[]): number {\n  // Al reventar un globo ganas su número multiplicado por los de sus dos vecinos en ese momento. Si falta un vecino, cuenta como 1. ¿Cuántos puntos puedes ganar reventándolos todos?\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Cuatro", argumentos: [[3, 1, 5, 8]], espera: 167 },
    { nombre: "Dos", argumentos: [[1, 5]], espera: 10 },
    { nombre: "Uno", argumentos: [[7]], espera: 7 },
    { nombre: "Ninguno", argumentos: [[]], espera: 0 },
  ],
  solucion: `function puntos(g) { const x = [1, ...g, 1], n = x.length, d = Array.from({ length: n }, () => Array(n).fill(0)); for (let t = 2; t < n; t++) for (let i = 0; i + t < n; i++) for (let k = i + 1; k < i + t; k++) d[i][i + t] = Math.max(d[i][i + t], d[i][k] + d[k][i + t] + x[i] * x[k] * x[i + t]); return d[0][n - 1]; }`,
} satisfies Ejercicio;
