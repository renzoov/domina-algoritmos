// Lección 18.5: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Con 30, 40, 50, 60, 5, 10 y 20, buscando 10 y 7",
  salida: "5 y -1",
  enPagina: {
    python: { llamada: "lista = [30, 40, 50, 60, 5, 10, 20]\nprint(buscar(lista, 10))\nprint(buscar(lista, 7))", funcion: '', plantilla: '' },
    javascript: { llamada: "const lista = [30, 40, 50, 60, 5, 10, 20];\nconsole.log(buscar(lista, 10));\nconsole.log(buscar(lista, 7));", funcion: '', plantilla: '' },
    typescript: { llamada: "const lista = [30, 40, 50, 60, 5, 10, 20];\nconsole.log(buscar(lista, 10));\nconsole.log(buscar(lista, 7));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
