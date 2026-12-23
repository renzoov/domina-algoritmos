// Lección 36.5: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "El día en que termina cada tarea, con las duraciones 3, 2, 4, 1, 2 y 5",
  salida: "3 2 7 3 9 14",
  enPagina: {
    python: { llamada: "g = [[2], [2, 3], [4], [4], [5], []]\nd = [3, 2, 4, 1, 2, 5]\nprint(*termina(g, d))", funcion: '', plantilla: '' },
    javascript: { llamada: "const g = [[2], [2, 3], [4], [4], [5], []];\nconst d = [3, 2, 4, 1, 2, 5];\nconsole.log(termina(g, d).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const g = [[2], [2, 3], [4], [4], [5], []];\nconst d = [3, 2, 4, 1, 2, 5];\nconsole.log(termina(g, d).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
