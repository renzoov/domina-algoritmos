import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'reparte', plantilla: 'def reparte(costo):\n    # costo[p][t] es lo que cobra la persona p por el trabajo t. Hay tantas personas como trabajos, y uno para cada una. ¿Cuál es el menor costo total?\n    return -1\n' },
    javascript: { funcion: 'reparte', plantilla: 'function reparte(costo) {\n  // costo[p][t] es lo que cobra la persona p por el trabajo t. Hay tantas personas como trabajos, y uno para cada una. ¿Cuál es el menor costo total?\n  return -1;\n}\n' },
    typescript: { funcion: 'reparte', plantilla: 'function reparte(costo: number[][]): number {\n  // costo[p][t] es lo que cobra la persona p por el trabajo t. Hay tantas personas como trabajos, y uno para cada una. ¿Cuál es el menor costo total?\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Tres", argumentos: [[[9, 2, 7], [6, 4, 3], [5, 8, 1]]], espera: 9 },
    { nombre: "Lo voraz falla", argumentos: [[[1, 2], [2, 9]]], espera: 4 },
    { nombre: "Uno", argumentos: [[[6]]], espera: 6 },
    { nombre: "Cuatro", argumentos: [[[10, 3, 8, 9], [7, 5, 4, 8], [6, 9, 2, 9], [8, 7, 10, 5]]], espera: 17 },
  ],
  solucion: `function reparte(c) { const n = c.length, d = Array(1 << n).fill(Infinity); d[0] = 0; for (let g = 0; g < 1 << n; g++) { let p = 0; for (let x = g; x; x &= x - 1) p++; for (let t = 0; t < n; t++) if (!(g >> t & 1)) d[g | 1 << t] = Math.min(d[g | 1 << t], d[g] + c[p][t]); } return d[(1 << n) - 1]; }`,
} satisfies Ejercicio;
