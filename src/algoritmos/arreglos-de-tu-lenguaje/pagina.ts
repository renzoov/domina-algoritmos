// Lección 11.8: las mismas operaciones en cada lenguaje.
import type { Pagina } from '../pagina';

export default {
  ejemplo: 'Con la lista 5, 8, 2, 6',
  salida: '7, 8, 2, 6, 9; la copia, 0, 8, 2, 6, 9',
  enPagina: {
    python: { llamada: 'print(ultimo)\nprint(tramo)\nprint(lista)\nprint(copia)', funcion: 'lista', plantilla: `` },
    javascript: { llamada: 'console.log(ultimo);\nconsole.log(tramo);\nconsole.log(lista);\nconsole.log(copia);', funcion: 'lista', plantilla: `` },
    typescript: { llamada: 'console.log(ultimo);\nconsole.log(tramo);\nconsole.log(lista);\nconsole.log(copia);', funcion: 'lista', plantilla: `` },
  },
  pruebas: [],
} satisfies Pagina;
