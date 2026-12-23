// Lección 36.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Las tareas que se esperan en círculo en el grafo del dibujo",
  salida: "2 4 3",
  enPagina: {
    python: { llamada: "g = [[2], [2, 3], [4], [2], [3, 5], []]\nprint(*ciclo(g))", funcion: '', plantilla: '' },
    javascript: { llamada: "const g = [[2], [2, 3], [4], [2], [3, 5], []];\nconsole.log(ciclo(g).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const g = [[2], [2, 3], [4], [2], [3, 5], []];\nconsole.log(ciclo(g).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
