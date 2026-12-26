import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'del_reves', plantilla: 'def del_reves(n, amistades):\n    # Personas de 0 a n - 1 y las parejas que se conocen, cada una una sola vez. Devuelve las parejas que NO se conocen, como [menor, mayor], ordenadas\n    return None\n' },
    javascript: { funcion: 'delReves', plantilla: 'function delReves(n, amistades) {\n  // Personas de 0 a n - 1 y las parejas que se conocen, cada una una sola vez. Devuelve las parejas que NO se conocen, como [menor, mayor], ordenadas\n  return null;\n}\n' },
    typescript: { funcion: 'delReves', plantilla: 'function delReves(n: number, amistades: number[][]): number[][] {\n  // Personas de 0 a n - 1 y las parejas que se conocen, cada una una sola vez. Devuelve las parejas que NO se conocen, como [menor, mayor], ordenadas\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Falta una", argumentos: [3, [[0, 1], [2, 1]]], espera: [[0, 2]] },
    { nombre: "Nadie se conoce", argumentos: [3, []], espera: [[0, 1], [0, 2], [1, 2]] },
    { nombre: "Todos se conocen", argumentos: [3, [[1, 0], [0, 2], [1, 2]]], espera: [] },
    { nombre: "Cuatro en fila", argumentos: [4, [[0, 1], [1, 2], [2, 3]]], espera: [[0, 2], [0, 3], [1, 3]] },
  ],
  solucion: `function delReves(n, am) { const s = new Set(am.map(([a, b]) => Math.min(a, b) * n + Math.max(a, b))), r = []; for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) if (!s.has(a * n + b)) r.push([a, b]); return r; }`,
} satisfies Ejercicio;
