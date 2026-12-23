// Lección 40.6: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Quién hace cada tarea al menor costo",
  salida: "1 0 2, que cuesta 2 + 2 + 6 = 10",
  enPagina: {
    python: { llamada: "g = [[1, 2, 6], [2, 6, 7], [5, 4, 6]]\nprint(*asigna(g))", funcion: '', plantilla: '' },
    javascript: { llamada: "const g = [[1, 2, 6], [2, 6, 7], [5, 4, 6]];\nconsole.log(asigna(g).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const g = [[1, 2, 6], [2, 6, 7], [5, 4, 6]];\nconsole.log(asigna(g).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
