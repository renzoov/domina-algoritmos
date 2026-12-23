// Lección 34.6: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Con jarras de 3 y 5 litros, conseguir 4. Y con jarras de 2 y 4, conseguir 3",
  salida: "6 y -1",
  enPagina: {
    python: { llamada: "print(jarras(3, 5, 4))\nprint(jarras(2, 4, 3))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(jarras(3, 5, 4));\nconsole.log(jarras(2, 4, 3));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(jarras(3, 5, 4));\nconsole.log(jarras(2, 4, 3));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
