// Lección 18.1: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Con 7, 3, 8, 9, 2 y 5, buscando el 9 y el 6",
  salida: "3 y -1",
  enPagina: {
    python: { llamada: "numeros = [7, 3, 8, 9, 2, 5]\nprint(buscar(numeros, 9))\nprint(buscar(numeros, 6))", funcion: '', plantilla: '' },
    javascript: { llamada: "const numeros = [7, 3, 8, 9, 2, 5];\nconsole.log(buscar(numeros, 9));\nconsole.log(buscar(numeros, 6));", funcion: '', plantilla: '' },
    typescript: { llamada: "const numeros = [7, 3, 8, 9, 2, 5];\nconsole.log(buscar(numeros, 9));\nconsole.log(buscar(numeros, 6));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
