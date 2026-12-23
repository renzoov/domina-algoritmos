// Lección 44.5: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Los códigos de a, b, c, d, e y f",
  salida: "0 101 100 111 1101 1100",
  enPagina: {
    python: { llamada: "xs = [45, 13, 12, 16, 9, 5]\nprint(*huffman(xs))", funcion: '', plantilla: '' },
    javascript: { llamada: "const xs = [45, 13, 12, 16, 9, 5];\nconsole.log(huffman(xs).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const xs = [45, 13, 12, 16, 9, 5];\nconsole.log(huffman(xs).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
