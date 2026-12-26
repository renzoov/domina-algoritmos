import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'mas_o_menos', plantilla: 'def mas_o_menos(numeros, meta):\n    # Pon + o − delante de cada número. ¿De cuántas maneras el resultado es la meta? Los números no son negativos\n    return -1\n' },
    javascript: { funcion: 'masOMenos', plantilla: 'function masOMenos(numeros, meta) {\n  // Pon + o − delante de cada número. ¿De cuántas maneras el resultado es la meta? Los números no son negativos\n  return -1;\n}\n' },
    typescript: { funcion: 'masOMenos', plantilla: 'function masOMenos(numeros: number[], meta: number): number {\n  // Pon + o − delante de cada número. ¿De cuántas maneras el resultado es la meta? Los números no son negativos\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Cinco unos", argumentos: [[1, 1, 1, 1, 1], 3], espera: 5 },
    { nombre: "Distintos", argumentos: [[2, 3, 5], 0], espera: 2 },
    { nombre: "Con un cero", argumentos: [[0, 1], 1], espera: 2 },
    { nombre: "Demasiado lejos", argumentos: [[1, 2], 9], espera: 0 },
    { nombre: "Meta negativa", argumentos: [[1, 2], -3], espera: 1 },
  ],
  solucion: `function masOMenos(xs, meta) { let m = new Map([[0, 1]]); for (const x of xs) { const n = new Map(); for (const [s, v] of m) for (const t of [s + x, s - x]) n.set(t, (n.get(t) || 0) + v); m = n; } return m.get(meta) || 0; }`,
} satisfies Ejercicio;
