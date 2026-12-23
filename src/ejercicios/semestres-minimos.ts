import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'semestres', plantilla: 'def semestres(n, flechas):\n    # [a, b] quiere decir que la asignatura a va antes que b. En un semestre puedes llevar todas las que quieras, si ya aprobaste sus requisitos. ¿Cuántos semestres hacen falta? Si es imposible, -1\n    return 0\n' },
    javascript: { funcion: 'semestres', plantilla: 'function semestres(n, flechas) {\n  // [a, b] quiere decir que la asignatura a va antes que b. En un semestre puedes llevar todas las que quieras, si ya aprobaste sus requisitos. ¿Cuántos semestres hacen falta? Si es imposible, -1\n  return 0;\n}\n' },
    typescript: { funcion: 'semestres', plantilla: 'function semestres(n: number, flechas: number[][]): number {\n  // [a, b] quiere decir que la asignatura a va antes que b. En un semestre puedes llevar todas las que quieras, si ya aprobaste sus requisitos. ¿Cuántos semestres hacen falta? Si es imposible, -1\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Una cadena larga", argumentos: [6, [[0, 2], [1, 2], [1, 3], [2, 4], [3, 4], [4, 5]]], espera: 4 },
    { nombre: "Todas a la vez", argumentos: [3, []], espera: 1 },
    { nombre: "En círculo", argumentos: [2, [[0, 1], [1, 0]]], espera: -1 },
    { nombre: "Manda la cadena más larga", argumentos: [5, [[0, 1], [1, 2], [2, 3], [0, 4], [4, 3]]], espera: 4 },
  ],
  solucion: `function semestres(n, fs) { const f = Array(n).fill(0), s = Array(n).fill(1); for (const [, b] of fs) f[b]++; const c = f.flatMap((x, i) => (x ? [] : [i])); for (const x of c) for (const [a, b] of fs) if (a === x) { s[b] = Math.max(s[b], s[x] + 1); if (--f[b] === 0) c.push(b); } return c.length === n ? Math.max(0, ...s) : -1; }`,
} satisfies Ejercicio;
