// Lección 30.7: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "En el árbol del dibujo, el ancestro común de 5 y 8, el de 5 y 3, y subir 3 desde el 5",
  salida: "1, 3 y 2",
  enPagina: {
    python: { llamada: "t = Ancestros([-1, 0, 1, 2, 3, 4, 1, 6, 7])\nprint(t.comun(5, 8))\nprint(t.comun(5, 3))\nprint(t.sube(5, 3))", funcion: '', plantilla: '' },
    javascript: { llamada: "const t = new Ancestros([-1, 0, 1, 2, 3, 4, 1, 6, 7]);\nconsole.log(t.comun(5, 8));\nconsole.log(t.comun(5, 3));\nconsole.log(t.sube(5, 3));", funcion: '', plantilla: '' },
    typescript: { llamada: "const t = new Ancestros([-1, 0, 1, 2, 3, 4, 1, 6, 7]);\nconsole.log(t.comun(5, 8));\nconsole.log(t.comun(5, 3));\nconsole.log(t.sube(5, 3));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
