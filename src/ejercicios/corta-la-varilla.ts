import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'ganancia', plantilla: 'def ganancia(precios, corte):\n    # precios[k] es lo que vale un trozo de k + 1 metros, y la varilla mide tantos metros como precios hay. Cada corte cuesta dinero. ¿Cuánto se gana, como máximo?\n    return -1\n' },
    javascript: { funcion: 'ganancia', plantilla: 'function ganancia(precios, corte) {\n  // precios[k] es lo que vale un trozo de k + 1 metros, y la varilla mide tantos metros como precios hay. Cada corte cuesta dinero. ¿Cuánto se gana, como máximo?\n  return -1;\n}\n' },
    typescript: { funcion: 'ganancia', plantilla: 'function ganancia(precios: number[], corte: number): number {\n  // precios[k] es lo que vale un trozo de k + 1 metros, y la varilla mide tantos metros como precios hay. Cada corte cuesta dinero. ¿Cuánto se gana, como máximo?\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Cortar gratis", argumentos: [[1, 5, 8, 9, 10, 17, 17, 20], 0], espera: 22 },
    { nombre: "Cortar a 1", argumentos: [[1, 5, 8, 9, 10, 17, 17, 20], 1], espera: 21 },
    { nombre: "Cortar caro", argumentos: [[1, 5, 8, 9, 10, 17, 17, 20], 5], espera: 20 },
    { nombre: "Un metro", argumentos: [[4], 2], espera: 4 },
  ],
  solucion: `function ganancia(p, k) { const d = [0]; for (let i = 1; i <= p.length; i++) { d[i] = p[i - 1]; for (let t = 1; t < i; t++) d[i] = Math.max(d[i], p[t - 1] + d[i - t] - k); } return d[p.length]; }`,
} satisfies Ejercicio;
