import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'sin_tapar', plantilla: 'def sin_tapar(ratos):\n    # Un intervalo está tapado si otro distinto lo contiene entero. ¿Cuántos quedan al quitar los tapados? No hay dos iguales\n    return -1\n' },
    javascript: { funcion: 'sinTapar', plantilla: 'function sinTapar(ratos) {\n  // Un intervalo está tapado si otro distinto lo contiene entero. ¿Cuántos quedan al quitar los tapados? No hay dos iguales\n  return -1;\n}\n' },
    typescript: { funcion: 'sinTapar', plantilla: 'function sinTapar(ratos: [number, number][]): number {\n  // Un intervalo está tapado si otro distinto lo contiene entero. ¿Cuántos quedan al quitar los tapados? No hay dos iguales\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Uno tapado", argumentos: [[[1, 4], [3, 6], [2, 8]]], espera: 2 },
    { nombre: "Mismo comienzo", argumentos: [[[1, 2], [1, 4]]], espera: 1 },
    { nombre: "Mismo final", argumentos: [[[1, 5], [3, 5]]], espera: 1 },
    { nombre: "Ninguno", argumentos: [[[1, 2], [3, 4]]], espera: 2 },
    { nombre: "Vacía", argumentos: [[]], espera: 0 },
  ],
  solucion: `function sinTapar(r) { return r.filter((a) => !r.some((b) => a !== b && b[0] <= a[0] && b[1] >= a[1])).length; }`,
} satisfies Ejercicio;
