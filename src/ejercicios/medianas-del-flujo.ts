import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'medianas', plantilla: 'def medianas(datos):\n    # Los números llegan de uno en uno. Devuelve la mediana después de cada uno. Con una cantidad par, es la media de los dos del centro\n    return []\n' },
    javascript: { funcion: 'medianas', plantilla: 'function medianas(datos) {\n  // Los números llegan de uno en uno. Devuelve la mediana después de cada uno. Con una cantidad par, es la media de los dos del centro\n  return [];\n}\n' },
    typescript: { funcion: 'medianas', plantilla: 'function medianas(datos: number[]): number[] {\n  // Los números llegan de uno en uno. Devuelve la mediana después de cada uno. Con una cantidad par, es la media de los dos del centro\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Seis", argumentos: [[5, 2, 8, 9, 1, 7]], espera: [5, 3.5, 5, 6.5, 5, 6] },
    { nombre: "En orden", argumentos: [[1, 2, 3, 4]], espera: [1, 1.5, 2, 2.5] },
    { nombre: "Iguales", argumentos: [[4, 4]], espera: [4, 4] },
    { nombre: "Negativos", argumentos: [[-5, 5]], espera: [-5, 0] },
    { nombre: "Vacío", argumentos: [[]], espera: [] },
  ],
  solucion: `function medianas(xs) { const o = []; return xs.map((x) => { let i = o.length; while (i && o[i - 1] > x) i--; o.splice(i, 0, x); const n = o.length; return n % 2 ? o[n >> 1] : (o[n / 2 - 1] + o[n / 2]) / 2; }); }`,
} satisfies Ejercicio;
