import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'cuenta_pares', plantilla: 'def cuenta_pares(lista):\n    # Devuelve cuántos números de la lista son pares\n    return 0\n' },
    javascript: { funcion: 'cuentaPares', plantilla: 'function cuentaPares(lista) {\n  // Devuelve cuántos números de la lista son pares\n  return 0;\n}\n' },
    typescript: { funcion: 'cuentaPares', plantilla: 'function cuentaPares(lista: number[]): number {\n  // Devuelve cuántos números de la lista son pares\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: 'Hay pares e impares', argumentos: [[1, 2, 3, 4]], espera: 2 },
    { nombre: 'Ninguno es par', argumentos: [[1, 3, 5]], espera: 0 },
    { nombre: 'El cero es par', argumentos: [[0, 7]], espera: 1 },
    { nombre: 'Con negativos', argumentos: [[-2, -3, -4]], espera: 2 },
    { nombre: 'Lista vacía', argumentos: [[]], espera: 0 },
  ],
  solucion: 'function cuentaPares(lista) { let n = 0; for (const x of lista) if (x % 2 === 0) n++; return n; }',
} satisfies Ejercicio;
