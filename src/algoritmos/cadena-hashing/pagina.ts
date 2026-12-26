// Lección 53.5: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "En «banana», compara «ana» con «ana» y «ban» con «ana»",
  salida: "si\nno",
  enPagina: {
    python: { llamada: "x = Huellas(\"banana\")\nprint(\"si\" if x.tramo(1, 4) == x.tramo(3, 6) else \"no\")\nprint(\"si\" if x.tramo(0, 3) == x.tramo(1, 4) else \"no\")", funcion: '', plantilla: '' },
    javascript: { llamada: "const x = new Huellas('banana');\nconsole.log(x.tramo(1, 4) === x.tramo(3, 6) ? 'si' : 'no');\nconsole.log(x.tramo(0, 3) === x.tramo(1, 4) ? 'si' : 'no');", funcion: '', plantilla: '' },
    typescript: { llamada: "const x = new Huellas('banana');\nconsole.log(x.tramo(1, 4) === x.tramo(3, 6) ? 'si' : 'no');\nconsole.log(x.tramo(0, 3) === x.tramo(1, 4) ? 'si' : 'no');", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
