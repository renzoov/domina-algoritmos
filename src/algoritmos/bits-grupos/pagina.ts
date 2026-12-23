// Lección 49.6: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Los ocho grupos de pan, uva y sal, contando de 0 a 7",
  salida: "nada pan uva pan+uva sal pan+sal uva+sal pan+uva+sal",
  enPagina: {
    python: { llamada: "xs = [\"pan\", \"uva\", \"sal\"]\nprint(*grupos(xs))", funcion: '', plantilla: '' },
    javascript: { llamada: "const xs = ['pan', 'uva', 'sal'];\nconsole.log(grupos(xs).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const xs = ['pan', 'uva', 'sal'];\nconsole.log(grupos(xs).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
