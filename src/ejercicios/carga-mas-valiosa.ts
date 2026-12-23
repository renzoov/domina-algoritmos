import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'valor', plantilla: 'def valor(sacos, caben):\n    # sacos[i] es [valor, kilos], y se pueden partir. ¿Cuánto vale la mejor carga?\n    return 0\n' },
    javascript: { funcion: 'valor', plantilla: 'function valor(sacos, caben) {\n  // sacos[i] es [valor, kilos], y se pueden partir. ¿Cuánto vale la mejor carga?\n  return 0;\n}\n' },
    typescript: { funcion: 'valor', plantilla: 'function valor(sacos: number[][], caben: number): number {\n  // sacos[i] es [valor, kilos], y se pueden partir. ¿Cuánto vale la mejor carga?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Los del dibujo", argumentos: [[[50, 5], [40, 2], [18, 6], [60, 4]], 10], espera: 140 },
    { nombre: "Caben todos", argumentos: [[[10, 1], [20, 2]], 5], espera: 30 },
    { nombre: "Un trozo del primero", argumentos: [[[100, 4], [30, 2]], 3], espera: 75 },
    { nombre: "Mochila sin sitio", argumentos: [[[5, 1]], 0], espera: 0 },
  ],
  solucion: `function valor(s, q) { let t = 0; for (const [v, k] of [...s].sort((a, b) => b[0] / b[1] - a[0] / a[1])) { const c = Math.min(k, q); t += (v * c) / k; q -= c; } return t; }`,
} satisfies Ejercicio;
