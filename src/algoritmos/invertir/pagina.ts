// Lo que necesita la lección 5.5: el ejemplo que se ejecuta y el ejercicio.
import type { Pagina } from '../pagina';

const js = { llamada: 'console.log(invertir([1, 2, 3, 4, 5]));', funcion: 'invertir' };
const nota = 'Dale la vuelta a la lista sin crear otra, y devuélvela';

export default {
  ejemplo: 'Con la lista 1, 2, 3, 4, 5',
  salida: '5, 4, 3, 2, 1',
  enPagina: {
    python: { llamada: 'print(invertir([1, 2, 3, 4, 5]))', funcion: 'invertir', plantilla: `def invertir(lista):\n    # ${nota}\n    return lista\n` },
    javascript: { ...js, plantilla: `function invertir(lista) {\n  // ${nota}\n  return lista;\n}\n` },
    typescript: { ...js, plantilla: `function invertir(lista: number[]): number[] {\n  // ${nota}\n  return lista;\n}\n` },
  },
  pruebas: [
    { nombre: 'Cantidad impar', argumentos: [[1, 2, 3]], espera: [3, 2, 1] },
    { nombre: 'Cantidad par', argumentos: [[4, 7, 1, 9]], espera: [9, 1, 7, 4] },
    { nombre: 'Un solo elemento', argumentos: [[5]], espera: [5] },
    { nombre: 'Lista vacía', argumentos: [[]], espera: [] },
  ],
} satisfies Pagina;
