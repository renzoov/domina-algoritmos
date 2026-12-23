// Lección 36.2: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Un orden para las seis tareas del dibujo",
  salida: "0 1 2 3 4 5",
  enPagina: {
    python: { llamada: "g = [[2], [2, 3], [4], [4], [5], []]\nprint(*orden(g))", funcion: '', plantilla: '' },
    javascript: { llamada: "const g = [[2], [2, 3], [4], [4], [5], []];\nconsole.log(orden(g).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const g = [[2], [2, 3], [4], [4], [5], []];\nconsole.log(orden(g).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
