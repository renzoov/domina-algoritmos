// Lección 12.3: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Con sol, mar y luz",
  salida: "sol-mar-luz",
  enPagina: {
    python: { llamada: "print(unir([\"sol\", \"mar\", \"luz\"], \"-\"))\nprint(unir([\"pan\"], \"-\"))\nprint(len(unir([], \"-\")))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(unir(['sol', 'mar', 'luz'], '-'));\nconsole.log(unir(['pan'], '-'));\nconsole.log(unir([], '-').length);", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(unir(['sol', 'mar', 'luz'], '-'));\nconsole.log(unir(['pan'], '-'));\nconsole.log(unir([], '-').length);", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
