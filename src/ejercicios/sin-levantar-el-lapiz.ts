import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'se_puede', plantilla: 'def se_puede(n, lineas):\n    # Un dibujo con n puntos y líneas entre ellos. ¿Se puede hacer sin levantar el lápiz y sin repetir ninguna línea?\n    return False\n' },
    javascript: { funcion: 'sePuede', plantilla: 'function sePuede(n, lineas) {\n  // Un dibujo con n puntos y líneas entre ellos. ¿Se puede hacer sin levantar el lápiz y sin repetir ninguna línea?\n  return false;\n}\n' },
    typescript: { funcion: 'sePuede', plantilla: 'function sePuede(n: number, lineas: number[][]): boolean {\n  // Un dibujo con n puntos y líneas entre ellos. ¿Se puede hacer sin levantar el lápiz y sin repetir ninguna línea?\n  return false;\n}\n' },
  },
  pruebas: [
    { nombre: "La casita", argumentos: [5, [[0, 1], [1, 2], [2, 3], [0, 3], [0, 2], [1, 3], [2, 4], [3, 4]]], espera: true },
    { nombre: "Los siete puentes", argumentos: [4, [[0, 1], [0, 1], [2, 1], [2, 1], [0, 3], [2, 3], [1, 3]]], espera: false },
    { nombre: "Dos triángulos sueltos", argumentos: [6, [[0, 1], [1, 2], [2, 0], [3, 4], [4, 5], [5, 3]]], espera: false },
    { nombre: "Un punto sin líneas", argumentos: [4, [[0, 1], [1, 2], [2, 0]]], espera: true },
  ],
  solucion: `function sePuede(n, ls) { const g = Array.from({ length: n }, () => []); for (const [a, b] of ls) { g[a].push(b); g[b].push(a); } if (g.filter((v) => v.length % 2).length > 2) return false; const c = g.map((_, i) => i).filter((i) => g[i].length); if (!c.length) return true; const s = new Set([c[0]]); for (const x of s) for (const y of g[x]) s.add(y); return s.size === c.length; }`,
} satisfies Ejercicio;
