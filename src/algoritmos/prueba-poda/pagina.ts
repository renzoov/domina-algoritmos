// Lección 45.7: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Grupos de 7, 5, 4 y 2 que suman 9, y cuántos nodos se visitan",
  salida: "2 grupos, 13 nodos",
  enPagina: {
    python: { llamada: "xs = [7, 5, 4, 2]\nprint(*grupos(xs, 9))", funcion: '', plantilla: '' },
    javascript: { llamada: "const xs = [7, 5, 4, 2];\nconsole.log(grupos(xs, 9).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const xs = [7, 5, 4, 2];\nconsole.log(grupos(xs, 9).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
