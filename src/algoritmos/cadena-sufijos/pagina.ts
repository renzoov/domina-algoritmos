// Lección 53.1: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Los sufijos de «banana», en orden, y dónde está «ana»",
  salida: "5 3 1 0 4 2\n1 3",
  enPagina: {
    python: { llamada: "t = \"banana\"\ns = arreglo_de_sufijos(t)\nprint(*s)\nprint(*buscar(t, s, \"ana\"))", funcion: '', plantilla: '' },
    javascript: { llamada: "const t = 'banana', s = arregloDeSufijos(t);\nconsole.log(s.join(' '));\nconsole.log(buscar(t, s, 'ana').join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const t = 'banana', s = arregloDeSufijos(t);\nconsole.log(s.join(' '));\nconsole.log(buscar(t, s, 'ana').join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
