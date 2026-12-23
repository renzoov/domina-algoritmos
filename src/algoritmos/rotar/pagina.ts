// Lección 11.7: el ejemplo que se ejecuta y el ejercicio.
import type { Pagina } from '../pagina';

export default {
  ejemplo: 'Con la lista del 1 al 7 y 3 lugares',
  salida: '5, 6, 7, 1, 2, 3, 4',
  enPagina: {
    python: { llamada: 'print(rotar([1, 2, 3, 4, 5, 6, 7], 3))', funcion: 'rotar', plantilla: `def rotar(lista, k):\n    # Mueve todo k lugares a la derecha, sin crear otra lista, y devuélvela\n    return lista\n` },
    javascript: { llamada: 'console.log(rotar([1, 2, 3, 4, 5, 6, 7], 3));', funcion: 'rotar', plantilla: `function rotar(lista, k) {\n  // Mueve todo k lugares a la derecha, sin crear otra lista, y devuélvela\n  return lista;\n}\n` },
    typescript: { llamada: 'console.log(rotar([1, 2, 3, 4, 5, 6, 7], 3));', funcion: 'rotar', plantilla: `function rotar(lista: number[], k: number): number[] {\n  // Mueve todo k lugares a la derecha, sin crear otra lista, y devuélvela\n  return lista;\n}\n` },
  },
  pruebas: [
    { nombre: 'Tres lugares', argumentos: [[1, 2, 3, 4, 5, 6, 7], 3], espera: [5, 6, 7, 1, 2, 3, 4] },
    { nombre: 'Cero lugares', argumentos: [[1, 2, 3], 0], espera: [1, 2, 3] },
    { nombre: 'La vuelta completa', argumentos: [[1, 2, 3], 3], espera: [1, 2, 3] },
    { nombre: 'Más lugares que elementos', argumentos: [[1, 2, 3], 5], espera: [2, 3, 1] },
    { nombre: 'Un solo elemento', argumentos: [[9], 4], espera: [9] },
    { nombre: 'Lista vacía', argumentos: [[], 2], espera: [] },
  ],
} satisfies Pagina;
