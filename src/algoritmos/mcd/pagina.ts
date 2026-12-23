// Lo que necesitan la lección de Euclides y el reto de la sección 0: el ejemplo que se ejecuta y el ejercicio.
import type { Pagina } from '../pagina';

const js = { llamada: 'console.log(mcd(48, 18));', funcion: 'mcd' };

export default {
  ejemplo: 'Con 48 y 18',
  salida: '6',
  enPagina: {
    python: { llamada: 'print(mcd(48, 18))', funcion: 'mcd', plantilla: 'def mcd(a, b):\n    # Devuelve el máximo común divisor de a y b\n    return 1\n' },
    javascript: { ...js, plantilla: 'function mcd(a, b) {\n  // Devuelve el máximo común divisor de a y b\n  return 1;\n}\n' },
    typescript: { ...js, plantilla: 'function mcd(a: number, b: number): number {\n  // Devuelve el máximo común divisor de a y b\n  return 1;\n}\n' },
  },
  pruebas: [
    { nombre: 'Un caso normal', argumentos: [48, 18], espera: 6 },
    { nombre: 'El menor va primero', argumentos: [18, 48], espera: 6 },
    { nombre: 'Uno divide al otro', argumentos: [60, 15], espera: 15 },
    { nombre: 'Solo comparten el 1', argumentos: [17, 5], espera: 1 },
    { nombre: 'Son iguales', argumentos: [12, 12], espera: 12 },
    { nombre: 'El segundo es cero', argumentos: [7, 0], espera: 7 },
    { nombre: 'Números grandes', argumentos: [1000000, 250000], espera: 250000 },
  ],
} satisfies Pagina;
