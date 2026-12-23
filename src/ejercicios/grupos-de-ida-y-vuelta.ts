import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'grupos', plantilla: 'def grupos(vecinos):\n    # Las flechas de un grafo dirigido. ¿Cuántas componentes fuertemente conexas tiene?\n    return 0\n' },
    javascript: { funcion: 'grupos', plantilla: 'function grupos(vecinos) {\n  // Las flechas de un grafo dirigido. ¿Cuántas componentes fuertemente conexas tiene?\n  return 0;\n}\n' },
    typescript: { funcion: 'grupos', plantilla: 'function grupos(vecinos: number[][]): number {\n  // Las flechas de un grafo dirigido. ¿Cuántas componentes fuertemente conexas tiene?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Tres grupos", argumentos: [[[1], [2, 4], [0, 3], [4], [5], [3, 6], [7], [6]]], espera: 3 },
    { nombre: "Una cadena", argumentos: [[[1], [2], []]], espera: 3 },
    { nombre: "Un círculo", argumentos: [[[1], [2], [0]]], espera: 1 },
    { nombre: "Sin flechas", argumentos: [[[], []]], espera: 2 },
  ],
  solucion: `function grupos(r) { const n = r.length, w = r.map(() => []); r.forEach((v, a) => v.forEach((b) => w[b].push(a))); const s = new Set(), o = [], f = (x) => { s.add(x); for (const y of r[x]) if (!s.has(y)) f(y); o.push(x); }; for (let i = 0; i < n; i++) if (!s.has(i)) f(i); const t = new Set(), g = (x) => { t.add(x); for (const y of w[x]) if (!t.has(y)) g(y); }; let k = 0; for (const x of o.reverse()) if (!t.has(x)) { k++; g(x); } return k; }`,
} satisfies Ejercicio;
