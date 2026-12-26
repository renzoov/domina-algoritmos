import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'diferencias', plantilla: 'def diferencias(numeros):\n    # Deja el primero como está y cambia cada uno de los demás por lo que varía respecto al anterior\n    return []\n' },
    javascript: { funcion: 'diferencias', plantilla: 'function diferencias(numeros) {\n  // Deja el primero como está y cambia cada uno de los demás por lo que varía respecto al anterior\n  return [];\n}\n' },
    typescript: { funcion: 'diferencias', plantilla: 'function diferencias(numeros: number[]): number[] {\n  // Deja el primero como está y cambia cada uno de los demás por lo que varía respecto al anterior\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Temperaturas", argumentos: [[20, 21, 21, 23, 22]], espera: [20, 1, 0, 2, -1] },
    { nombre: "Que sube igual", argumentos: [[100, 105, 110, 115]], espera: [100, 5, 5, 5] },
    { nombre: "Uno", argumentos: [[7]], espera: [7] },
    { nombre: "Ninguno", argumentos: [[]], espera: [] },
  ],
  solucion: `function diferencias(xs) { return xs.map((x, i) => (i ? x - xs[i - 1] : x)); }`,
} satisfies Ejercicio;
