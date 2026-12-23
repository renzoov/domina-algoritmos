// Lección 42.1: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Los dos números que suman 12 en 2, 9, 5, 1, 7 y 4",
  salida: "5 7",
  enPagina: {
    python: { llamada: "xs = [2, 9, 5, 1, 7, 4]\nprint(*pareja(xs, 12))", funcion: '', plantilla: '' },
    javascript: { llamada: "const xs = [2, 9, 5, 1, 7, 4];\nconsole.log(pareja(xs, 12).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const xs = [2, 9, 5, 1, 7, 4];\nconsole.log(pareja(xs, 12).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
