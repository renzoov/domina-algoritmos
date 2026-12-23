import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'manda', plantilla: 'def manda(hijos, preguntas):\n    # El árbol de una empresa: hijos[x] son las personas a cargo directo de x, y la 0 dirige todo. Para cada [a, b], ¿está b por debajo de a, en cualquier nivel?\n    return []\n' },
    javascript: { funcion: 'manda', plantilla: 'function manda(hijos, preguntas) {\n  // El árbol de una empresa: hijos[x] son las personas a cargo directo de x, y la 0 dirige todo. Para cada [a, b], ¿está b por debajo de a, en cualquier nivel?\n  return [];\n}\n' },
    typescript: { funcion: 'manda', plantilla: 'function manda(hijos: number[][], preguntas: number[][]): boolean[] {\n  // El árbol de una empresa: hijos[x] son las personas a cargo directo de x, y la 0 dirige todo. Para cada [a, b], ¿está b por debajo de a, en cualquier nivel?\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Varias preguntas", argumentos: [[[1, 2], [3, 4], [5], [], [], []], [[1, 4], [2, 4], [0, 5], [4, 1]]], espera: [true, false, true, false] },
    { nombre: "Uno mismo no", argumentos: [[[1], []], [[0, 0], [0, 1]]], espera: [false, true] },
    { nombre: "Una cadena", argumentos: [[[1], [2], [3], []], [[0, 3], [3, 0], [1, 3]]], espera: [true, false, true] },
  ],
  solucion: `function manda(h, q) { const e = [], s = []; let t = 0; const b = (x) => { e[x] = ++t; h[x].forEach(b); s[x] = ++t; }; b(0); return q.map(([a, c]) => e[a] < e[c] && s[c] < s[a]); }`,
} satisfies Ejercicio;
