// Lección 14.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Con «3 4 2 * +» y «8 2 - 3 /»",
  salida: "11 y 2",
  enPagina: {
    python: { llamada: "print(evaluar(\"3 4 2 * +\"))\nprint(evaluar(\"8 2 - 3 /\"))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(evaluar('3 4 2 * +'));\nconsole.log(evaluar('8 2 - 3 /'));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(evaluar('3 4 2 * +'));\nconsole.log(evaluar('8 2 - 3 /'));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
