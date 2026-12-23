import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'grupos', plantilla: 'def grupos(n, uniones):\n    # ¿Cuántos grupos quedan después de cada unión?\n    return []\n' },
    javascript: { funcion: 'grupos', plantilla: 'function grupos(n, uniones) {\n  // ¿Cuántos grupos quedan después de cada unión?\n  return [];\n}\n' },
    typescript: { funcion: 'grupos', plantilla: 'function grupos(n: number, uniones: number[][]): number[] {\n  // ¿Cuántos grupos quedan después de cada unión?\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Una no hace nada", argumentos: [5, [[0, 1], [1, 2], [0, 2], [3, 4]]], espera: [4, 3, 3, 2] },
    { nombre: "Hasta uno solo", argumentos: [3, [[0, 1], [1, 2]]], espera: [2, 1] },
    { nombre: "Consigo mismo", argumentos: [3, [[1, 1]]], espera: [3] },
    { nombre: "Sin uniones", argumentos: [4, []], espera: [] },
  ],
  solucion: `function grupos(n, us) { const p = Array.from({ length: n }, (_, i) => i), r = (x) => { while (p[x] !== x) x = p[x] = p[p[x]]; return x; }; return us.map(([a, b]) => { a = r(a); b = r(b); if (a !== b) { p[a] = b; n--; } return n; }); }`,
} satisfies Ejercicio;
