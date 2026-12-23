// Lección 40.5: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Quién hace cada tarea (A es 0, B es 1, C es 2 y D es 3)",
  salida: "1 0 3 2",
  enPagina: {
    python: { llamada: "g = [[0, 1], [0], [1, 2, 3], [2]]\nprint(*empareja(g, 4))", funcion: '', plantilla: '' },
    javascript: { llamada: "const g = [[0, 1], [0], [1, 2, 3], [2]];\nconsole.log(empareja(g, 4).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const g = [[0, 1], [0], [1, 2, 3], [2]];\nconsole.log(empareja(g, 4).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
