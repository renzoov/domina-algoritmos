import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'recorrido', plantilla: 'def recorrido(km):\n    # km[a][b] es la distancia entre dos sitios. Hay que pasar por todos, empezando donde quieras y sin volver. ¿Cuántos kilómetros, como mínimo?\n    return -1\n' },
    javascript: { funcion: 'recorrido', plantilla: 'function recorrido(km) {\n  // km[a][b] es la distancia entre dos sitios. Hay que pasar por todos, empezando donde quieras y sin volver. ¿Cuántos kilómetros, como mínimo?\n  return -1;\n}\n' },
    typescript: { funcion: 'recorrido', plantilla: 'function recorrido(km: number[][]): number {\n  // km[a][b] es la distancia entre dos sitios. Hay que pasar por todos, empezando donde quieras y sin volver. ¿Cuántos kilómetros, como mínimo?\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Las de la lección", argumentos: [[[0, 4, 9, 7], [4, 0, 3, 8], [9, 3, 0, 2], [7, 8, 2, 0]]], espera: 9 },
    { nombre: "En línea", argumentos: [[[0, 5, 2], [5, 0, 3], [2, 3, 0]]], espera: 5 },
    { nombre: "Dos sitios", argumentos: [[[0, 7], [7, 0]]], espera: 7 },
    { nombre: "Uno", argumentos: [[[0]]], espera: 0 },
    { nombre: "Seis sitios", argumentos: [[[0, 18, 14, 25, 14, 11], [18, 0, 22, 10, 8, 11], [14, 22, 0, 32, 15, 21], [25, 10, 32, 0, 18, 15], [14, 8, 15, 18, 0, 12], [11, 11, 21, 15, 12, 0]]], espera: 55 },
  ],
  solucion: `function recorrido(k) { const n = k.length, d = Array.from({ length: 1 << n }, () => Array(n).fill(Infinity)); for (let a = 0; a < n; a++) d[1 << a][a] = 0; for (let g = 1; g < 1 << n; g++) for (let a = 0; a < n; a++) if (d[g][a] < Infinity) for (let b = 0; b < n; b++) if (!(g >> b & 1)) d[g | 1 << b][b] = Math.min(d[g | 1 << b][b], d[g][a] + k[a][b]); return Math.min(...d[(1 << n) - 1]); }`,
} satisfies Ejercicio;
