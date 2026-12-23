import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'es_bisiesto', plantilla: 'def es_bisiesto(anio):\n    # Es bisiesto si se divide entre 4.\n    # Pero no si se divide entre 100, salvo que también se divida entre 400\n    return None\n' },
    javascript: { funcion: 'esBisiesto', plantilla: 'function esBisiesto(anio) {\n  // Es bisiesto si se divide entre 4.\n  // Pero no si se divide entre 100, salvo que también se divida entre 400\n  return null;\n}\n' },
    typescript: { funcion: 'esBisiesto', plantilla: 'function esBisiesto(anio: number): boolean | null {\n  // Es bisiesto si se divide entre 4.\n  // Pero no si se divide entre 100, salvo que también se divida entre 400\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: 'Un año corriente', argumentos: [2023], espera: false },
    { nombre: 'Se divide entre 4', argumentos: [2024], espera: true },
    { nombre: '1900 no lo fue', argumentos: [1900], espera: false },
    { nombre: '2000 sí lo fue', argumentos: [2000], espera: true },
    { nombre: '2100 no lo será', argumentos: [2100], espera: false },
  ],
  solucion: 'function esBisiesto(a) { return a % 4 === 0 && (a % 100 !== 0 || a % 400 === 0); }',
} satisfies Ejercicio;
