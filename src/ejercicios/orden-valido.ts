import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'vale', plantilla: 'def vale(n, flechas, orden):\n    # [a, b] quiere decir que a va antes que b. ¿El orden tiene los n nodos una vez y respeta todas las flechas?\n    return False\n' },
    javascript: { funcion: 'vale', plantilla: 'function vale(n, flechas, orden) {\n  // [a, b] quiere decir que a va antes que b. ¿El orden tiene los n nodos una vez y respeta todas las flechas?\n  return false;\n}\n' },
    typescript: { funcion: 'vale', plantilla: 'function vale(n: number, flechas: number[][], orden: number[]): boolean {\n  // [a, b] quiere decir que a va antes que b. ¿El orden tiene los n nodos una vez y respeta todas las flechas?\n  return false;\n}\n' },
  },
  pruebas: [
    { nombre: "Correcto", argumentos: [4, [[0, 1], [0, 2], [1, 3], [2, 3]], [0, 2, 1, 3]], espera: true },
    { nombre: "Una al revés", argumentos: [4, [[0, 1], [0, 2], [1, 3], [2, 3]], [0, 1, 3, 2]], espera: false },
    { nombre: "Falta uno", argumentos: [3, [[0, 1]], [0, 1]], espera: false },
    { nombre: "Uno repetido", argumentos: [3, [[0, 1]], [0, 1, 1]], espera: false },
    { nombre: "Sin flechas", argumentos: [2, [], [1, 0]], espera: true },
  ],
  solucion: `function vale(n, fs, o) { const p = new Map(o.map((x, i) => [x, i])); return o.length === n && p.size === n && fs.every(([a, b]) => p.get(a) < p.get(b)); }`,
} satisfies Ejercicio;
