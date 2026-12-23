import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'menores', plantilla: 'def menores(xs):\n    # Para cada número, cuántos de los que tiene a su derecha son menores que él\n    return []\n' },
    javascript: { funcion: 'menores', plantilla: 'function menores(xs) {\n  // Para cada número, cuántos de los que tiene a su derecha son menores que él\n  return [];\n}\n' },
    typescript: { funcion: 'menores', plantilla: 'function menores(xs: number[]): number[] {\n  // Para cada número, cuántos de los que tiene a su derecha son menores que él\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Cuatro", argumentos: [[5, 2, 6, 1]], espera: [2, 1, 1, 0] },
    { nombre: "En orden", argumentos: [[1, 2, 3]], espera: [0, 0, 0] },
    { nombre: "Al revés", argumentos: [[9, 7, 4]], espera: [2, 1, 0] },
    { nombre: "Con iguales", argumentos: [[3, 3, 1, 3]], espera: [1, 1, 0, 0] },
    { nombre: "Con negativos", argumentos: [[0, -5, 2, -8]], espera: [2, 1, 1, 0] },
    { nombre: "Vacía", argumentos: [[]], espera: [] },
  ],
  solucion: `function menores(xs) { const o = [...new Set(xs)].sort((a, b) => a - b), k = new Map(o.map((x, i) => [x, i + 1])), t = Array(o.length + 1).fill(0), r = []; for (let j = xs.length - 1; j >= 0; j--) { let s = 0; for (let i = k.get(xs[j]) - 1; i > 0; i -= i & -i) s += t[i]; r[j] = s; for (let i = k.get(xs[j]); i < t.length; i += i & -i) t[i]++; } return r; }`,
} satisfies Ejercicio;
