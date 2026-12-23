import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'mayor', plantilla: 'def mayor(vecinos):\n    # ¿Cuántos nodos tiene la componente fuertemente conexa más grande?\n    return 0\n' },
    javascript: { funcion: 'mayor', plantilla: 'function mayor(vecinos) {\n  // ¿Cuántos nodos tiene la componente fuertemente conexa más grande?\n  return 0;\n}\n' },
    typescript: { funcion: 'mayor', plantilla: 'function mayor(vecinos: number[][]): number {\n  // ¿Cuántos nodos tiene la componente fuertemente conexa más grande?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Tres y dos", argumentos: [[[1], [2], [0, 3], [4], [3]]], espera: 3 },
    { nombre: "Una cadena", argumentos: [[[1], [2], []]], espera: 1 },
    { nombre: "Dos vueltas que se tocan", argumentos: [[[1], [2, 3], [0], [1], [0]]], espera: 4 },
  ],
  solucion: `function mayor(r) { let t = 0, m = 0; const e = [], b = [], p = [], q = new Set(), f = (x) => { e[x] = b[x] = ++t; p.push(x); q.add(x); for (const y of r[x]) { if (!e[y]) { f(y); b[x] = Math.min(b[x], b[y]); } else if (q.has(y)) b[x] = Math.min(b[x], e[y]); } if (b[x] === e[x]) { let c = 0, y; do { y = p.pop(); q.delete(y); c++; } while (y !== x); m = Math.max(m, c); } }; r.forEach((_, i) => { if (!e[i]) f(i); }); return m; }`,
} satisfies Ejercicio;
