import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'mayor', plantilla: 'def mayor(n, uniones):\n    # n personas y una lista de amistades. ¿Cuántas personas tiene el grupo más grande?\n    return 0\n' },
    javascript: { funcion: 'mayor', plantilla: 'function mayor(n, uniones) {\n  // n personas y una lista de amistades. ¿Cuántas personas tiene el grupo más grande?\n  return 0;\n}\n' },
    typescript: { funcion: 'mayor', plantilla: 'function mayor(n: number, uniones: number[][]): number {\n  // n personas y una lista de amistades. ¿Cuántas personas tiene el grupo más grande?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Grupo de tres", argumentos: [6, [[0, 1], [1, 2], [4, 5]]], espera: 3 },
    { nombre: "Todos", argumentos: [4, [[0, 1], [2, 3], [0, 3]]], espera: 4 },
    { nombre: "Amistad repetida", argumentos: [4, [[0, 1], [1, 0], [0, 1]]], espera: 2 },
    { nombre: "Nadie se conoce", argumentos: [3, []], espera: 1 },
  ],
  solucion: `function mayor(n, us) { const p = Array.from({ length: n }, (_, i) => i), t = Array(n).fill(1), r = (x) => { while (p[x] !== x) x = p[x] = p[p[x]]; return x; }; let m = n ? 1 : 0; for (let [a, b] of us) { a = r(a); b = r(b); if (a === b) continue; if (t[a] < t[b]) [a, b] = [b, a]; p[b] = a; t[a] += t[b]; m = Math.max(m, t[a]); } return m; }`,
} satisfies Ejercicio;
