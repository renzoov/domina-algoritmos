// Lección 11.3: el ejemplo inserta y borra; el ejercicio es insertar.
import type { Pagina } from '../pagina';

export default {
  ejemplo: 'Con 5, 8, 2, 6 y un 9 que entra en la posición 1',
  salida: '5, 9, 8, 2, 6',
  enPagina: {
    python: { llamada: 'lista = [5, 8, 2, 6, 0]\nprint(insertar(lista, 4, 1, 9))\nprint(borrar(lista, 5, 0))', funcion: 'insertar', plantilla: `def insertar(lista, cantidad, posicion, valor):\n    # La lista tiene cantidad datos y, al final, una casilla libre (un 0).\n    # Haz sitio en posicion, escribe el valor y devuelve la lista\n    return lista\n` },
    javascript: { llamada: 'const lista = [5, 8, 2, 6, 0];\nconsole.log(insertar(lista, 4, 1, 9));\nconsole.log(borrar(lista, 5, 0));', funcion: 'insertar', plantilla: `function insertar(lista, cantidad, posicion, valor) {\n  // La lista tiene cantidad datos y, al final, una casilla libre (un 0).\n  // Haz sitio en posicion, escribe el valor y devuelve la lista\n  return lista;\n}\n` },
    typescript: { llamada: 'const lista = [5, 8, 2, 6, 0];\nconsole.log(insertar(lista, 4, 1, 9));\nconsole.log(borrar(lista, 5, 0));', funcion: 'insertar', plantilla: `function insertar(lista: number[], cantidad: number, posicion: number, valor: number): number[] {\n  // La lista tiene cantidad datos y, al final, una casilla libre (un 0).\n  // Haz sitio en posicion, escribe el valor y devuelve la lista\n  return lista;\n}\n` },
  },
  pruebas: [
    { nombre: 'En el medio', argumentos: [[5, 8, 2, 6, 0], 4, 1, 9], espera: [5, 9, 8, 2, 6] },
    { nombre: 'Al principio', argumentos: [[3, 4, 0], 2, 0, 7], espera: [7, 3, 4] },
    { nombre: 'Al final', argumentos: [[3, 4, 0], 2, 2, 7], espera: [3, 4, 7] },
    { nombre: 'Lista vacía', argumentos: [[0], 0, 0, 5], espera: [5] },
    { nombre: 'Con repetidos', argumentos: [[1, 1, 1, 0], 3, 1, 1], espera: [1, 1, 1, 1] },
  ],
} satisfies Pagina;
