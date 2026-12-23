import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'sobrante', plantilla: 'def sobrante(n, cables):\n    # El primer cable que une dos computadoras que ya estaban conectadas. Si ninguno sobra, devuelve una lista vacía\n    return []\n' },
    javascript: { funcion: 'sobrante', plantilla: 'function sobrante(n, cables) {\n  // El primer cable que une dos computadoras que ya estaban conectadas. Si ninguno sobra, devuelve una lista vacía\n  return [];\n}\n' },
    typescript: { funcion: 'sobrante', plantilla: 'function sobrante(n: number, cables: number[][]): number[] {\n  // El primer cable que une dos computadoras que ya estaban conectadas. Si ninguno sobra, devuelve una lista vacía\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Cierra un círculo", argumentos: [4, [[0, 1], [1, 2], [0, 2], [2, 3]]], espera: [0, 2] },
    { nombre: "Ninguno", argumentos: [4, [[0, 1], [2, 3], [1, 2]]], espera: [] },
    { nombre: "Repetido", argumentos: [2, [[0, 1], [1, 0]]], espera: [1, 0] },
    { nombre: "Sobran dos", argumentos: [4, [[0, 1], [1, 2], [2, 3], [3, 0], [1, 3]]], espera: [3, 0] },
  ],
  solucion: `function sobrante(n, cs) { const p = Array.from({ length: n }, (_, i) => i), r = (x) => { while (p[x] !== x) x = p[x] = p[p[x]]; return x; }; for (const [a, b] of cs) { const x = r(a), y = r(b); if (x === y) return [a, b]; p[x] = y; } return []; }`,
} satisfies Ejercicio;
