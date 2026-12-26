import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'suma_alrededor', plantilla: 'def suma_alrededor(matriz, k):\n    # Cada casilla pasa a ser la suma de todas las que están a k filas y k columnas como mucho, contándose ella. Recorta en los bordes\n    return None\n' },
    javascript: { funcion: 'sumaAlrededor', plantilla: 'function sumaAlrededor(matriz, k) {\n  // Cada casilla pasa a ser la suma de todas las que están a k filas y k columnas como mucho, contándose ella. Recorta en los bordes\n  return null;\n}\n' },
    typescript: { funcion: 'sumaAlrededor', plantilla: 'function sumaAlrededor(matriz: number[][], k: number): number[][] {\n  // Cada casilla pasa a ser la suma de todas las que están a k filas y k columnas como mucho, contándose ella. Recorta en los bordes\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "De tres en tres", argumentos: [[[1, 2, 3], [4, 5, 6], [7, 8, 9]], 1], espera: [[12, 21, 16], [27, 45, 33], [24, 39, 28]] },
    { nombre: "Radio cero", argumentos: [[[1, 2], [3, 4]], 0], espera: [[1, 2], [3, 4]] },
    { nombre: "Lo abarca todo", argumentos: [[[1, 2], [3, 4]], 5], espera: [[10, 10], [10, 10]] },
    { nombre: "Una fila", argumentos: [[[1, 1, 1, 1]], 1], espera: [[2, 3, 3, 2]] },
  ],
  solucion: `function sumaAlrededor(m, k) { return m.map((f, i) => f.map((_, j) => { let s = 0; m.forEach((g, a) => g.forEach((x, b) => { if (Math.abs(a - i) <= k && Math.abs(b - j) <= k) s += x; })); return s; })); }`,
} satisfies Ejercicio;
