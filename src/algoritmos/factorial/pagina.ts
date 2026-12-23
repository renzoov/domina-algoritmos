// Lo que necesitan las lecciones 9.1 y 9.6: el ejemplo que se ejecuta y el ejercicio.
import type { Pagina } from '../pagina';

const js = { llamada: 'console.log(factorial(5));', funcion: 'factorial' };

export default {
  ejemplo: 'Con el 5',
  salida: '120',
  enPagina: {
    python: { llamada: 'print(factorial(5))', funcion: 'factorial', plantilla: 'def factorial(n):\n    # Devuelve 1 × 2 × … × n con un ciclo, sin recursión\n    return 0\n' },
    javascript: { ...js, plantilla: 'function factorial(n) {\n  // Devuelve 1 × 2 × … × n con un ciclo, sin recursión\n  return 0;\n}\n' },
    typescript: { ...js, plantilla: 'function factorial(n: number): number {\n  // Devuelve 1 × 2 × … × n con un ciclo, sin recursión\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: 'Un caso normal', argumentos: [5], espera: 120 },
    { nombre: 'Caso base: 0', argumentos: [0], espera: 1 },
    { nombre: 'El 1', argumentos: [1], espera: 1 },
    { nombre: 'Un número mayor', argumentos: [15], espera: 1307674368000 },
  ],
} satisfies Pagina;
