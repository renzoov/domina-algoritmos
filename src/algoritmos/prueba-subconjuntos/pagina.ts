// Lección 45.2: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Todas las bolsas posibles con pan, uva y sal",
  salida: "pan+uva+sal pan+uva pan+sal pan uva+sal uva sal nada",
  enPagina: {
    python: { llamada: "xs = [\"pan\", \"uva\", \"sal\"]\nprint(*bolsas(xs))", funcion: '', plantilla: '' },
    javascript: { llamada: "const xs = ['pan', 'uva', 'sal'];\nconsole.log(bolsas(xs).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const xs = ['pan', 'uva', 'sal'];\nconsole.log(bolsas(xs).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
