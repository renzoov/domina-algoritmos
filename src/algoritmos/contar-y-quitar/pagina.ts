// Lección 16.7: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Con sol, mar, sol, luz, mar y sol",
  salida: "3 y «sol mar luz»",
  enPagina: {
    python: { llamada: "palabras = \"sol mar sol luz mar sol\".split()\nprint(contar(palabras)[\"sol\"])\nprint(*sin_repetir(palabras))", funcion: '', plantilla: '' },
    javascript: { llamada: "const palabras = 'sol mar sol luz mar sol'.split(' ');\nconsole.log(contar(palabras).get('sol'));\nconsole.log(sinRepetir(palabras).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const palabras = 'sol mar sol luz mar sol'.split(' ');\nconsole.log(contar(palabras).get('sol'));\nconsole.log(sinRepetir(palabras).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
