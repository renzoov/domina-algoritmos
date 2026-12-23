import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'chocan', plantilla: 'def chocan(citas, a, b):\n    # Las citas [inicio, fin] que comparten algún momento con el tramo a-b, extremos incluidos. En el orden en que vienen\n    return []\n' },
    javascript: { funcion: 'chocan', plantilla: 'function chocan(citas, a, b) {\n  // Las citas [inicio, fin] que comparten algún momento con el tramo a-b, extremos incluidos. En el orden en que vienen\n  return [];\n}\n' },
    typescript: { funcion: 'chocan', plantilla: 'function chocan(citas: number[][], a: number, b: number): number[][] {\n  // Las citas [inicio, fin] que comparten algún momento con el tramo a-b, extremos incluidos. En el orden en que vienen\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Tres", argumentos: [[[1, 3], [2, 8], [5, 6], [7, 12]], 6, 7], espera: [[2, 8], [5, 6], [7, 12]] },
    { nombre: "Una muy larga", argumentos: [[[1, 100], [20, 30]], 50, 60], espera: [[1, 100]] },
    { nombre: "Ninguna", argumentos: [[[1, 3], [8, 9]], 4, 7], espera: [] },
    { nombre: "Se tocan en el borde", argumentos: [[[1, 4]], 4, 9], espera: [[1, 4]] },
  ],
  solucion: `function chocan(cs, a, b) { return cs.filter(([i, f]) => i <= b && f >= a); }`,
} satisfies Ejercicio;
