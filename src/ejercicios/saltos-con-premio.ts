import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'mejor', plantilla: 'def mejor(premios, k):\n    # Empiezas en la casilla 0 y ganas su premio. Cada salto avanza de 1 a k casillas, y se suma el premio donde caes, aunque sea negativo. ¿Cuánto es lo máximo al llegar a la última?\n    return -1000\n' },
    javascript: { funcion: 'mejor', plantilla: 'function mejor(premios, k) {\n  // Empiezas en la casilla 0 y ganas su premio. Cada salto avanza de 1 a k casillas, y se suma el premio donde caes, aunque sea negativo. ¿Cuánto es lo máximo al llegar a la última?\n  return -1000;\n}\n' },
    typescript: { funcion: 'mejor', plantilla: 'function mejor(premios: number[], k: number): number {\n  // Empiezas en la casilla 0 y ganas su premio. Cada salto avanza de 1 a k casillas, y se suma el premio donde caes, aunque sea negativo. ¿Cuánto es lo máximo al llegar a la última?\n  return -1000;\n}\n' },
  },
  pruebas: [
    { nombre: "Los del dibujo", argumentos: [[2, -1, -4, 3, -2, -5, 4], 3], espera: 9 },
    { nombre: "De uno en uno", argumentos: [[1, -2, 3], 1], espera: 2 },
    { nombre: "Saltos largos", argumentos: [[1, -1, -2, 4, -7, 3], 2], espera: 7 },
    { nombre: "Una casilla", argumentos: [[5], 3], espera: 5 },
    { nombre: "Todo negativo", argumentos: [[-1, -2, -3, -4], 2], espera: -7 },
  ],
  solucion: `function mejor(x, k) { const d = []; x.forEach((v, i) => { d[i] = v + (i ? Math.max(...d.slice(Math.max(0, i - k), i)) : 0); }); return d.at(-1); }`,
} satisfies Ejercicio;
