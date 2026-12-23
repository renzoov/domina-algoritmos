import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'agua', plantilla: 'def agua(pozos, tuberias):\n    # pozos[x] es lo que cuesta hacer un pozo en la casa x. Una tubería [a, b, precio] lleva agua entre dos casas. ¿Cuánto cuesta, como mínimo, que todas tengan agua?\n    return 0\n' },
    javascript: { funcion: 'agua', plantilla: 'function agua(pozos, tuberias) {\n  // pozos[x] es lo que cuesta hacer un pozo en la casa x. Una tubería [a, b, precio] lleva agua entre dos casas. ¿Cuánto cuesta, como mínimo, que todas tengan agua?\n  return 0;\n}\n' },
    typescript: { funcion: 'agua', plantilla: 'function agua(pozos: number[], tuberias: number[][]): number {\n  // pozos[x] es lo que cuesta hacer un pozo en la casa x. Una tubería [a, b, precio] lleva agua entre dos casas. ¿Cuánto cuesta, como mínimo, que todas tengan agua?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Un pozo y dos tuberías", argumentos: [[1, 2, 2], [[0, 1, 1], [1, 2, 1]]], espera: 3 },
    { nombre: "Mejor dos pozos", argumentos: [[1, 1], [[0, 1, 5]]], espera: 2 },
    { nombre: "Sin tuberías", argumentos: [[4, 6], []], espera: 10 },
    { nombre: "Una casa", argumentos: [[7], []], espera: 7 },
  ],
  solucion: `function agua(w, ts) { const n = w.length, as = [...ts, ...w.map((p, i) => [n, i, p])], j = Array.from({ length: n + 1 }, (_, q) => q), b = (x) => (j[x] === x ? x : (j[x] = b(j[x]))); let s = 0; for (const [x, y, p] of as.sort((a, c) => a[2] - c[2])) if (b(x) !== b(y)) { j[b(x)] = b(y); s += p; } return s; }`,
} satisfies Ejercicio;
