import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'colores', plantilla: 'def colores(vecinos):\n    # ¿Cuántos colores hacen falta, como mínimo, para que dos nodos vecinos nunca tengan el mismo?\n    return 0\n' },
    javascript: { funcion: 'colores', plantilla: 'function colores(vecinos) {\n  // ¿Cuántos colores hacen falta, como mínimo, para que dos nodos vecinos nunca tengan el mismo?\n  return 0;\n}\n' },
    typescript: { funcion: 'colores', plantilla: 'function colores(vecinos: number[][]): number {\n  // ¿Cuántos colores hacen falta, como mínimo, para que dos nodos vecinos nunca tengan el mismo?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Los cinco países", argumentos: [[[1, 3], [0, 2, 3, 4], [1, 4], [0, 1, 4], [1, 2, 3]]], espera: 3 },
    { nombre: "Todos con todos", argumentos: [[[1, 2, 3], [0, 2, 3], [0, 1, 3], [0, 1, 2]]], espera: 4 },
    { nombre: "Un cuadrado", argumentos: [[[1, 3], [0, 2], [1, 3], [0, 2]]], espera: 2 },
    { nombre: "Nadie se toca", argumentos: [[[], []]], espera: 1 },
    { nombre: "En orden salen de más", argumentos: [[[2], [3], [0, 3], [1, 2]]], espera: 2 },
  ],
  solucion: `function colores(g) { const n = g.length, c = Array(n).fill(0), f = (x, k) => { if (x === n) return true; for (let q = 1; q <= k; q++) { if (g[x].some((y) => c[y] === q)) continue; c[x] = q; if (f(x + 1, k)) return true; c[x] = 0; } return false; }; for (let k = 1; ; k++) if (f(0, k)) return k; }`,
} satisfies Ejercicio;
