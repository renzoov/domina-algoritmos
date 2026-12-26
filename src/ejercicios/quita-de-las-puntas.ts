import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'quita_de_las_puntas', plantilla: 'def quita_de_las_puntas(numeros, x):\n    # En cada paso quitas el primero o el último, y restas su valor a x. ¿Cuántos pasos hacen falta, como mínimo, para que x quede justo en 0? Si no se puede, -1. Todos son positivos\n    return None\n' },
    javascript: { funcion: 'quitaDeLasPuntas', plantilla: 'function quitaDeLasPuntas(numeros, x) {\n  // En cada paso quitas el primero o el último, y restas su valor a x. ¿Cuántos pasos hacen falta, como mínimo, para que x quede justo en 0? Si no se puede, -1. Todos son positivos\n  return null;\n}\n' },
    typescript: { funcion: 'quitaDeLasPuntas', plantilla: 'function quitaDeLasPuntas(numeros: number[], x: number): number {\n  // En cada paso quitas el primero o el último, y restas su valor a x. ¿Cuántos pasos hacen falta, como mínimo, para que x quede justo en 0? Si no se puede, -1. Todos son positivos\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "De los dos lados", argumentos: [[1, 5, 2, 4, 3], 4], espera: 2 },
    { nombre: "Solo uno", argumentos: [[5, 1, 1, 7], 7], espera: 1 },
    { nombre: "Todos", argumentos: [[2, 3], 5], espera: 2 },
    { nombre: "No se puede", argumentos: [[5, 6, 7], 4], espera: -1 },
    { nombre: "No llega", argumentos: [[1, 1], 9], espera: -1 },
  ],
  solucion: `function quitaDeLasPuntas(n, x) { const m = n.reduce((a, b) => a + b, 0) - x; let i = 0, s = 0, g = -1; if (m < 0) return -1; n.forEach((v, j) => { s += v; while (s > m) s -= n[i++]; if (s === m) g = Math.max(g, j - i + 1); }); return g < 0 ? -1 : n.length - g; }`,
} satisfies Ejercicio;
