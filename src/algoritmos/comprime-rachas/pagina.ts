// Lección 55.1: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Un dibujo de 12 puntos, encogido y vuelto a su tamaño",
  salida: "5.2#4.1#\n.....##....#",
  enPagina: {
    python: { llamada: "c = comprime(\".....##....#\")\nprint(c)\nprint(descomprime(c))", funcion: '', plantilla: '' },
    javascript: { llamada: "const c = comprime('.....##....#');\nconsole.log(c);\nconsole.log(descomprime(c));", funcion: '', plantilla: '' },
    typescript: { llamada: "const c = comprime('.....##....#');\nconsole.log(c);\nconsole.log(descomprime(c));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
