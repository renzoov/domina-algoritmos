import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'fallo', plantilla: 'def fallo(casos, lenta, rapida):\n    # lenta[i] y rapida[i] son las respuestas al caso i. Devuelve el caso más corto en que no coinciden (si empatan, el primero), o una lista vacía\n    return []\n' },
    javascript: { funcion: 'fallo', plantilla: 'function fallo(casos, lenta, rapida) {\n  // lenta[i] y rapida[i] son las respuestas al caso i. Devuelve el caso más corto en que no coinciden (si empatan, el primero), o una lista vacía\n  return [];\n}\n' },
    typescript: { funcion: 'fallo', plantilla: 'function fallo(casos: number[][], lenta: number[], rapida: number[]): number[] {\n  // lenta[i] y rapida[i] son las respuestas al caso i. Devuelve el caso más corto en que no coinciden (si empatan, el primero), o una lista vacía\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "El segundo es más corto", argumentos: [[[4, 1, -2], [-1, -1], [3, 5]], [5, -2, 8], [6, 0, 8]], espera: [-1, -1] },
    { nombre: "Todo coincide", argumentos: [[[1, 2], [3]], [3, 3], [3, 3]], espera: [] },
    { nombre: "Empate", argumentos: [[[1, 2], [3, 4]], [0, 0], [1, 1]], espera: [1, 2] },
  ],
  solucion: `function fallo(c, l, r) { let m = null; c.forEach((x, i) => { if (l[i] !== r[i] && (!m || x.length < m.length)) m = x; }); return m ?? []; }`,
} satisfies Ejercicio;
