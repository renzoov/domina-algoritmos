// Lección 36.3: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Otro orden válido para las mismas seis tareas",
  salida: "1 3 0 2 4 5",
  enPagina: {
    python: { llamada: "g = [[2], [2, 3], [4], [4], [5], []]\nprint(*orden(g))", funcion: '', plantilla: '' },
    javascript: { llamada: "const g = [[2], [2, 3], [4], [4], [5], []];\nconsole.log(orden(g).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const g = [[2], [2, 3], [4], [4], [5], []];\nconsole.log(orden(g).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
