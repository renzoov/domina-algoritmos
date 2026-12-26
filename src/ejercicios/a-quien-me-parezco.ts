import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'mas_parecido', plantilla: 'def mas_parecido(listas, yo):\n    # Cada persona tiene una lista de canciones sin repetir. El parecido entre dos es: las que comparten ÷ las que suman entre las dos sin repetir. ¿Quién se parece más a «yo»? Si empatan, el primero\n    return -1\n' },
    javascript: { funcion: 'masParecido', plantilla: 'function masParecido(listas, yo) {\n  // Cada persona tiene una lista de canciones sin repetir. El parecido entre dos es: las que comparten ÷ las que suman entre las dos sin repetir. ¿Quién se parece más a «yo»? Si empatan, el primero\n  return -1;\n}\n' },
    typescript: { funcion: 'masParecido', plantilla: 'function masParecido(listas: string[][], yo: number): number {\n  // Cada persona tiene una lista de canciones sin repetir. El parecido entre dos es: las que comparten ÷ las que suman entre las dos sin repetir. ¿Quién se parece más a «yo»? Si empatan, el primero\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Comparte dos", argumentos: [[["a", "b", "c"], ["a", "x"], ["a", "b", "z"]], 0], espera: 2 },
    { nombre: "Le gusta todo", argumentos: [[["a", "b"], ["a", "b", "c", "d", "e", "f"], ["a", "b", "c"]], 0], espera: 2 },
    { nombre: "Empate", argumentos: [[["a"], ["b"], ["a"], ["a"]], 0], espera: 2 },
    { nombre: "Yo no soy el primero", argumentos: [[["a", "b"], ["c"], ["b", "a"]], 2], espera: 0 },
  ],
  solucion: `function masParecido(ls, yo) { const m = new Set(ls[yo]); let q = -1, r = -1; ls.forEach((l, i) => { if (i === yo) return; const c = l.filter((x) => m.has(x)).length, t = m.size + l.length - c, p = t ? c / t : 0; if (p > r) { r = p; q = i; } }); return q; }`,
} satisfies Ejercicio;
