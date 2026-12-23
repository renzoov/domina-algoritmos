import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'diferencia', plantilla: 'def diferencia(pesos):\n    # Reparte los objetos en dos maletas. ¿Cuál es la menor diferencia de peso posible? Puede haber muchos objetos\n    return -1\n' },
    javascript: { funcion: 'diferencia', plantilla: 'function diferencia(pesos) {\n  // Reparte los objetos en dos maletas. ¿Cuál es la menor diferencia de peso posible? Puede haber muchos objetos\n  return -1;\n}\n' },
    typescript: { funcion: 'diferencia', plantilla: 'function diferencia(pesos: number[]): number {\n  // Reparte los objetos en dos maletas. ¿Cuál es la menor diferencia de peso posible? Puede haber muchos objetos\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Exacto", argumentos: [[7, 5, 4, 2]], espera: 0 },
    { nombre: "Sobra uno", argumentos: [[1, 6, 11, 5]], espera: 1 },
    { nombre: "Sin remedio", argumentos: [[10, 1]], espera: 9 },
    { nombre: "Cuarenta objetos", argumentos: [[13, 27, 8, 31, 5, 19, 44, 2, 16, 23, 9, 37, 12, 28, 6, 41, 3, 17, 25, 11, 33, 7, 21, 14, 39, 4, 18, 26, 10, 35, 1, 22, 15, 29, 20, 43, 24, 30, 32, 101]], espera: 1 },
  ],
  solucion: `function diferencia(p) { const t = p.reduce((a, b) => a + b, 0); let s = new Set([0]); for (const x of p) s = new Set([...s, ...[...s].map((y) => y + x)]); return Math.min(...[...s].map((y) => Math.abs(t - 2 * y))); }`,
} satisfies Ejercicio;
