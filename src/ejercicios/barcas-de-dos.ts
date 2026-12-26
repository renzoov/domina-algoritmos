import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'barcas', plantilla: 'def barcas(pesos, limite):\n    # En cada barca caben una o dos personas, sin pasar del límite. Nadie pesa más que el límite. ¿Cuántas barcas hacen falta, como mínimo?\n    return -1\n' },
    javascript: { funcion: 'barcas', plantilla: 'function barcas(pesos, limite) {\n  // En cada barca caben una o dos personas, sin pasar del límite. Nadie pesa más que el límite. ¿Cuántas barcas hacen falta, como mínimo?\n  return -1;\n}\n' },
    typescript: { funcion: 'barcas', plantilla: 'function barcas(pesos: number[], limite: number): number {\n  // En cada barca caben una o dos personas, sin pasar del límite. Nadie pesa más que el límite. ¿Cuántas barcas hacen falta, como mínimo?\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Mezcla", argumentos: [[70, 50, 80, 50], 100], espera: 3 },
    { nombre: "Caben juntos", argumentos: [[40, 60], 100], espera: 1 },
    { nombre: "Cada uno la suya", argumentos: [[90, 95, 80], 100], espera: 3 },
    { nombre: "Nadie", argumentos: [[], 100], espera: 0 },
    { nombre: "Impar", argumentos: [[30, 30, 30], 60], espera: 2 },
  ],
  solucion: `function barcas(p, l) { const x = [...p].sort((a, b) => a - b); let i = 0, j = x.length - 1, n = 0; while (i <= j) { if (x[i] + x[j] <= l) i++; j--; n++; } return n; }`,
} satisfies Ejercicio;
