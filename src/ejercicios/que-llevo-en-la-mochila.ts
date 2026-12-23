import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'elige', plantilla: 'def elige(cajas, caben):\n    # cajas[i] es [kilos, valor], y no se pueden partir. ¿Qué posiciones dan el mayor valor? Hay una sola respuesta. De menor a mayor\n    return []\n' },
    javascript: { funcion: 'elige', plantilla: 'function elige(cajas, caben) {\n  // cajas[i] es [kilos, valor], y no se pueden partir. ¿Qué posiciones dan el mayor valor? Hay una sola respuesta. De menor a mayor\n  return [];\n}\n' },
    typescript: { funcion: 'elige', plantilla: 'function elige(cajas: number[][], caben: number): number[] {\n  // cajas[i] es [kilos, valor], y no se pueden partir. ¿Qué posiciones dan el mayor valor? Hay una sola respuesta. De menor a mayor\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Las de la lección", argumentos: [[[1, 1], [3, 4], [4, 5], [5, 7]], 7], espera: [1, 2] },
    { nombre: "Caben todas", argumentos: [[[2, 3], [1, 1]], 9], espera: [0, 1] },
    { nombre: "Lo voraz falla", argumentos: [[[2, 40], [4, 60], [5, 50], [6, 18]], 10], espera: [1, 2] },
    { nombre: "Solo una", argumentos: [[[5, 10], [4, 7], [3, 2]], 5], espera: [0] },
  ],
  solucion: `function elige(cj, q) { const t = [Array(q + 1).fill(0)]; for (const [k, v] of cj) { const a = t.at(-1); t.push(a.map((x, c) => (k <= c ? Math.max(x, v + a[c - k]) : x))); } const r = []; let c = q; for (let f = cj.length; f > 0; f--) if (t[f][c] !== t[f - 1][c]) { r.unshift(f - 1); c -= cj[f - 1][0]; } return r; }`,
} satisfies Ejercicio;
