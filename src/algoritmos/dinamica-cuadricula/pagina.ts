// Lección 46.6: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "El camino más barato de esquina a esquina",
  salida: "9",
  enPagina: {
    python: { llamada: "t = [[1, 3, 1, 5], [2, 8, 1, 2], [4, 1, 6, 1]]\nprint(mas_barato(t))", funcion: '', plantilla: '' },
    javascript: { llamada: "const t = [[1, 3, 1, 5], [2, 8, 1, 2], [4, 1, 6, 1]];\nconsole.log(masBarato(t));", funcion: '', plantilla: '' },
    typescript: { llamada: "const t = [[1, 3, 1, 5], [2, 8, 1, 2], [4, 1, 6, 1]];\nconsole.log(masBarato(t));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
