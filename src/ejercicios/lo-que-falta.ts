import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'lo_que_falta', plantilla: 'def lo_que_falta(tramos, desde, hasta):\n    # Los tramos de un video que ya se han descargado, ordenados y sin choques, dentro de desde y hasta. ¿Qué tramos faltan?\n    return None\n' },
    javascript: { funcion: 'loQueFalta', plantilla: 'function loQueFalta(tramos, desde, hasta) {\n  // Los tramos de un video que ya se han descargado, ordenados y sin choques, dentro de desde y hasta. ¿Qué tramos faltan?\n  return null;\n}\n' },
    typescript: { funcion: 'loQueFalta', plantilla: 'function loQueFalta(tramos: [number, number][], desde: number, hasta: number): [number, number][] {\n  // Los tramos de un video que ya se han descargado, ordenados y sin choques, dentro de desde y hasta. ¿Qué tramos faltan?\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Huecos", argumentos: [[[10, 20], [30, 50]], 0, 60], espera: [[0, 10], [20, 30], [50, 60]] },
    { nombre: "Todo", argumentos: [[[0, 60]], 0, 60], espera: [] },
    { nombre: "Nada aún", argumentos: [[], 0, 60], espera: [[0, 60]] },
    { nombre: "Se tocan", argumentos: [[[0, 10], [10, 30]], 0, 40], espera: [[30, 40]] },
  ],
  solucion: `function loQueFalta(t, d, h) { const r = []; for (const [a, b] of t) { if (a > d) r.push([d, a]); d = Math.max(d, b); } if (d < h) r.push([d, h]); return r; }`,
} satisfies Ejercicio;
