import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'ordena', plantilla: 'def ordena(n, flechas):\n    # [a, b] quiere decir que a va antes que b. En cada momento, haz la tarea de número MENOR que no espere a nadie. Si no se pueden hacer todas, una lista vacía\n    return []\n' },
    javascript: { funcion: 'ordena', plantilla: 'function ordena(n, flechas) {\n  // [a, b] quiere decir que a va antes que b. En cada momento, haz la tarea de número MENOR que no espere a nadie. Si no se pueden hacer todas, una lista vacía\n  return [];\n}\n' },
    typescript: { funcion: 'ordena', plantilla: 'function ordena(n: number, flechas: number[][]): number[] {\n  // [a, b] quiere decir que a va antes que b. En cada momento, haz la tarea de número MENOR que no espere a nadie. Si no se pueden hacer todas, una lista vacía\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Seis tareas", argumentos: [6, [[0, 2], [1, 2], [1, 3], [2, 4], [3, 4], [4, 5]]], espera: [0, 1, 2, 3, 4, 5] },
    { nombre: "La menor primero", argumentos: [4, [[3, 0], [2, 1]]], espera: [2, 1, 3, 0] },
    { nombre: "En círculo", argumentos: [3, [[0, 1], [1, 2], [2, 1]]], espera: [] },
    { nombre: "Sin flechas", argumentos: [3, []], espera: [0, 1, 2] },
  ],
  solucion: `function ordena(n, fs) { const f = Array(n).fill(0); for (const [, b] of fs) f[b]++; const r = []; for (;;) { const x = f.indexOf(0); if (x < 0) return r.length === n ? r : []; f[x] = -1; r.push(x); for (const [a, b] of fs) if (a === x) f[b]--; } }`,
} satisfies Ejercicio;
