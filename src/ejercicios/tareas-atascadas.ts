import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'atascadas', plantilla: 'def atascadas(n, flechas):\n    # [a, b] quiere decir que a va antes que b. ¿Qué tareas no se podrán hacer nunca, por estar en un círculo o esperar a uno? De menor a mayor\n    return []\n' },
    javascript: { funcion: 'atascadas', plantilla: 'function atascadas(n, flechas) {\n  // [a, b] quiere decir que a va antes que b. ¿Qué tareas no se podrán hacer nunca, por estar en un círculo o esperar a uno? De menor a mayor\n  return [];\n}\n' },
    typescript: { funcion: 'atascadas', plantilla: 'function atascadas(n: number, flechas: number[][]): number[] {\n  // [a, b] quiere decir que a va antes que b. ¿Qué tareas no se podrán hacer nunca, por estar en un círculo o esperar a uno? De menor a mayor\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Un círculo y quien espera", argumentos: [6, [[0, 2], [1, 2], [1, 3], [2, 4], [4, 3], [3, 2], [4, 5]]], espera: [2, 3, 4, 5] },
    { nombre: "Todo bien", argumentos: [3, [[0, 1], [1, 2]]], espera: [] },
    { nombre: "Se espera a sí misma", argumentos: [2, [[1, 1]]], espera: [1] },
    { nombre: "Antes del círculo, sí", argumentos: [4, [[0, 1], [1, 2], [2, 3], [3, 2]]], espera: [2, 3] },
  ],
  solucion: `function atascadas(n, fs) { const f = Array(n).fill(0); for (const [, b] of fs) f[b]++; const c = f.flatMap((x, i) => (x ? [] : [i])); for (const x of c) for (const [a, b] of fs) if (a === x && --f[b] === 0) c.push(b); const s = new Set(c); return f.map((_, i) => i).filter((i) => !s.has(i)); }`,
} satisfies Ejercicio;
