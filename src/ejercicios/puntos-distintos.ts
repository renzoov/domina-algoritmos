import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'distintos', plantilla: 'def distintos(puntos):\n    # Cada punto es [x, y]. Devuelve cuántos puntos distintos hay\n    return puntos.length\n' },
    javascript: { funcion: 'distintos', plantilla: 'function distintos(puntos) {\n  // Cada punto es [x, y]. Devuelve cuántos puntos distintos hay\n  return puntos.length;\n}\n' },
    typescript: { funcion: 'distintos', plantilla: 'function distintos(puntos: number[][]): number {\n  // Cada punto es [x, y]. Devuelve cuántos puntos distintos hay\n  return puntos.length;\n}\n' },
  },
  pruebas: [
    { nombre: "Uno repetido", argumentos: [[[2, 3], [5, 1], [2, 3]]], espera: 2 },
    { nombre: "El orden importa", argumentos: [[[2, 3], [3, 2]]], espera: 2 },
    { nombre: "Cuidado al unir los números", argumentos: [[[1, 23], [12, 3]]], espera: 2 },
    { nombre: "Todos iguales", argumentos: [[[0, 0], [0, 0]]], espera: 1 },
    { nombre: "Ninguno", argumentos: [[]], espera: 0 },
  ],
  solucion: `function distintos(ps) { return new Set(ps.map((p) => p.join(','))).size; }`,
} satisfies Ejercicio;
