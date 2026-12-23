import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'cantidad_y_capacidad', plantilla: 'def cantidad_y_capacidad(operaciones):\n    # 1 agrega y -1 quita. Empieza vacía, con capacidad 1. Devuelve [cantidad, capacidad]\n    return [0, 1]\n' },
    javascript: { funcion: 'cantidadYCapacidad', plantilla: 'function cantidadYCapacidad(operaciones) {\n  // 1 agrega y -1 quita. Empieza vacía, con capacidad 1. Devuelve [cantidad, capacidad]\n  return [0, 1];\n}\n' },
    typescript: { funcion: 'cantidadYCapacidad', plantilla: 'function cantidadYCapacidad(operaciones: number[]): number[] {\n  // 1 agrega y -1 quita. Empieza vacía, con capacidad 1. Devuelve [cantidad, capacidad]\n  return [0, 1];\n}\n' },
  },
  pruebas: [
    { nombre: 'Agregar cinco', argumentos: [[1, 1, 1, 1, 1]], espera: [5, 8] },
    { nombre: 'Agregar cinco y quitar tres', argumentos: [[1, 1, 1, 1, 1, -1, -1, -1]], espera: [2, 4] },
    { nombre: 'Justo llena', argumentos: [[1, 1, 1, 1]], espera: [4, 4] },
    { nombre: 'Quitar uno no encoge', argumentos: [[1, 1, 1, 1, 1, -1]], espera: [4, 8] },
    { nombre: 'Queda vacía', argumentos: [[1, 1, -1, -1]], espera: [0, 2] },
    { nombre: 'Sin operaciones', argumentos: [[]], espera: [0, 1] },
  ],
  solucion: 'function cantidadYCapacidad(ops) { let n = 0, c = 1; for (const o of ops) { if (o === 1) { if (n === c) c *= 2; n++; } else { n--; if (n > 0 && n === Math.floor(c / 4)) c = Math.floor(c / 2); } } return [n, c]; }',
} satisfies Ejercicio;
