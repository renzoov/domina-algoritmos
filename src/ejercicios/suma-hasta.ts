import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'suma_hasta', plantilla: 'def suma_hasta(n):\n    # Devuelve 1 + 2 + 3 + … + n, sin usar un ciclo\n    return 0\n' },
    javascript: { funcion: 'sumaHasta', plantilla: 'function sumaHasta(n) {\n  // Devuelve 1 + 2 + 3 + … + n, sin usar un ciclo\n  return 0;\n}\n' },
    typescript: { funcion: 'sumaHasta', plantilla: 'function sumaHasta(n: number): number {\n  // Devuelve 1 + 2 + 3 + … + n, sin usar un ciclo\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: 'Un caso pequeño', argumentos: [4], espera: 10 },
    { nombre: 'Solo el 1', argumentos: [1], espera: 1 },
    { nombre: 'Hasta 100', argumentos: [100], espera: 5050 },
    { nombre: 'Nada que sumar', argumentos: [0], espera: 0 },
    { nombre: 'Hasta un millón', argumentos: [1000000], espera: 500000500000 },
  ],
  solucion: 'function sumaHasta(n) { return n * (n + 1) / 2; }',
} satisfies Ejercicio;
