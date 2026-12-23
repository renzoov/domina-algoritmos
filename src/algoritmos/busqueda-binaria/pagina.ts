// Lo que la lección necesita además del código: el ejemplo que se ejecuta, el ejercicio y las notas de cada librería.
import type { Lenguaje } from '../../data/lenguajes';
import type { Pagina } from '../pagina';

const lista = '[3, 8, 12, 17, 21, 26, 34, 41, 47, 55, 62, 70]';
const js = { llamada: `console.log(busquedaBinaria(${lista}, 47));`, funcion: 'busquedaBinaria' };

export default {
  ejemplo: 'Con la lista del ejemplo y buscando el 47',
  salida: '8',
  enPagina: {
    python: { llamada: `print(busqueda_binaria(${lista}, 47))`, funcion: 'busqueda_binaria', plantilla: 'def busqueda_binaria(lista, objetivo):\n    # Devuelve la posición de objetivo, o -1 si no está\n    return -1\n' },
    javascript: { ...js, plantilla: 'function busquedaBinaria(lista, objetivo) {\n  // Devuelve la posición de objetivo, o -1 si no está\n  return -1;\n}\n' },
    typescript: { ...js, plantilla: 'function busquedaBinaria(lista: number[], objetivo: number): number {\n  // Devuelve la posición de objetivo, o -1 si no está\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: 'Está en el medio', argumentos: [[1, 3, 5, 7, 9], 5], espera: 2 },
    { nombre: 'Es el primero', argumentos: [[1, 3, 5, 7, 9], 1], espera: 0 },
    { nombre: 'Es el último', argumentos: [[1, 3, 5, 7, 9, 11], 11], espera: 5 },
    { nombre: 'No está', argumentos: [[1, 3, 5, 7, 9], 4], espera: -1 },
    { nombre: 'Un solo elemento', argumentos: [[5], 5], espera: 0 },
    { nombre: 'Lista vacía', argumentos: [[], 5], espera: -1 },
  ],
  libreria: {
    python: '`bisect_left` devuelve la posición donde iría el número, esté o no. Por eso hay que comprobar que de verdad está ahí.',
    javascript: 'JavaScript no trae una búsqueda binaria. `indexOf` e `includes` funcionan con cualquier lista, pero la recorren elemento por elemento.',
    typescript: 'TypeScript usa la librería de JavaScript, que no trae una búsqueda binaria. `indexOf` e `includes` recorren la lista elemento por elemento.',
    java: '`Arrays.binarySearch` devuelve un número negativo si no lo encuentra. Si hay repetidos, no promete cuál de ellos devuelve.',
    csharp: '`Array.BinarySearch` devuelve un número negativo si no lo encuentra. Si hay repetidos, puede devolver cualquiera de ellos.',
    go: '`slices.BinarySearch` devuelve dos valores: la posición y si el número está. Si no está, la posición es donde iría.',
    rust: '`binary_search` devuelve `Ok(posición)` si está y `Err(posición)` con el lugar donde iría si no está.',
    cpp: '`std::binary_search` solo responde sí o no. Para saber la posición se usa `std::lower_bound` y se comprueba el elemento.',
    php: 'PHP no trae una búsqueda binaria. `array_search` e `in_array` recorren el arreglo elemento por elemento.',
  } satisfies Record<Lenguaje, string>,
} satisfies Pagina;
