// Lección 46.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Lo mejor hasta cada casa, con 6, 7, 1, 3, 8, 2 y 4",
  salida: "6 7 7 10 15 15 19",
  enPagina: {
    python: { llamada: "xs = [6, 7, 1, 3, 8, 2, 4]\nprint(*casas(xs))", funcion: '', plantilla: '' },
    javascript: { llamada: "const xs = [6, 7, 1, 3, 8, 2, 4];\nconsole.log(casas(xs).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const xs = [6, 7, 1, 3, 8, 2, 4];\nconsole.log(casas(xs).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
