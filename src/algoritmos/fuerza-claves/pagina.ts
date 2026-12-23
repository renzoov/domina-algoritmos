// Lección 42.2: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Todas las palabras de 2 letras con a, b y c",
  salida: "aa ab ac ba bb bc ca cb cc",
  enPagina: {
    python: { llamada: "xs = [\"a\", \"b\", \"c\"]\nprint(*claves(xs, 2))", funcion: '', plantilla: '' },
    javascript: { llamada: "const xs = ['a', 'b', 'c'];\nconsole.log(claves(xs, 2).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const xs = ['a', 'b', 'c'];\nconsole.log(claves(xs, 2).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
