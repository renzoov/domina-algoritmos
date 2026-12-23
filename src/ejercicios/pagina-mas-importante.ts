import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'mejor', plantilla: 'def mejor(enlaces):\n    # enlaces[p] son las páginas a las que enlaza la p. ¿Cuál es la más importante según PageRank? Usa 0.85 y 50 vueltas\n    return 0\n' },
    javascript: { funcion: 'mejor', plantilla: 'function mejor(enlaces) {\n  // enlaces[p] son las páginas a las que enlaza la p. ¿Cuál es la más importante según PageRank? Usa 0.85 y 50 vueltas\n  return 0;\n}\n' },
    typescript: { funcion: 'mejor', plantilla: 'function mejor(enlaces: number[][]): number {\n  // enlaces[p] son las páginas a las que enlaza la p. ¿Cuál es la más importante según PageRank? Usa 0.85 y 50 vueltas\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Cuatro páginas", argumentos: [[[1, 2], [2], [0], [2]]], espera: 2 },
    { nombre: "Pocos enlaces, pero buenos", argumentos: [[[1], [], [0], [0], [0], [], []]], espera: 1 },
    { nombre: "Una sin salida", argumentos: [[[2], [2], []]], espera: 2 },
  ],
  solucion: `function mejor(e) { const n = e.length, t = e.map((_, i) => i); let p = Array(n).fill(1 / n); for (let k = 0; k < 50; k++) { const q = Array(n).fill(0.15 / n); e.forEach((s, i) => { const d = s.length ? s : t; for (const v of d) q[v] += (0.85 * p[i]) / d.length; }); p = q; } return p.indexOf(Math.max(...p)); }`,
} satisfies Ejercicio;
