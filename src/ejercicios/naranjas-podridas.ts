import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'minutos', plantilla: 'def minutos(caja):\n    # 0 es un hueco, 1 una naranja sana y 2 una podrida. Cada minuto, las podridas pudren a sus cuatro vecinas. ¿En cuántos minutos no queda ninguna sana? Si alguna se salva, -1\n    return 0\n' },
    javascript: { funcion: 'minutos', plantilla: 'function minutos(caja) {\n  // 0 es un hueco, 1 una naranja sana y 2 una podrida. Cada minuto, las podridas pudren a sus cuatro vecinas. ¿En cuántos minutos no queda ninguna sana? Si alguna se salva, -1\n  return 0;\n}\n' },
    typescript: { funcion: 'minutos', plantilla: 'function minutos(caja: number[][]): number {\n  // 0 es un hueco, 1 una naranja sana y 2 una podrida. Cada minuto, las podridas pudren a sus cuatro vecinas. ¿En cuántos minutos no queda ninguna sana? Si alguna se salva, -1\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Una podrida", argumentos: [[[2, 1, 1], [1, 1, 0], [0, 1, 1]]], espera: 4 },
    { nombre: "Una se salva", argumentos: [[[2, 1, 1], [0, 1, 1], [1, 0, 1]]], espera: -1 },
    { nombre: "Dos focos", argumentos: [[[2, 1, 1, 1, 2]]], espera: 2 },
    { nombre: "Ninguna sana", argumentos: [[[0, 2]]], espera: 0 },
  ],
  solucion: `function minutos(m) { const g = m.map((f) => [...f]), c = []; g.forEach((f, i) => f.forEach((x, j) => { if (x === 2) c.push([i, j, 0]); })); let t = 0; for (const [f, k, d] of c) { t = d; for (const [x, y] of [[f - 1, k], [f + 1, k], [f, k - 1], [f, k + 1]]) if (g[x] && g[x][y] === 1) { g[x][y] = 2; c.push([x, y, d + 1]); } } return g.some((f) => f.includes(1)) ? -1 : t; }`,
} satisfies Ejercicio;
