// Lección 30.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Sumar los 6 primeros, añadir 10 en la posición 3 y volver a sumar los 6 y los 2 primeros",
  salida: "23, 33 y 4",
  enPagina: {
    python: { llamada: "f = Fenwick([3, 1, 4, 1, 5, 9, 2, 6])\nprint(f.primeros(6))\nf.agrega(3, 10)\nprint(f.primeros(6))\nprint(f.primeros(2))", funcion: '', plantilla: '' },
    javascript: { llamada: "const f = new Fenwick([3, 1, 4, 1, 5, 9, 2, 6]);\nconsole.log(f.primeros(6));\nf.agrega(3, 10);\nconsole.log(f.primeros(6));\nconsole.log(f.primeros(2));", funcion: '', plantilla: '' },
    typescript: { llamada: "const f = new Fenwick([3, 1, 4, 1, 5, 9, 2, 6]);\nconsole.log(f.primeros(6));\nf.agrega(3, 10);\nconsole.log(f.primeros(6));\nconsole.log(f.primeros(2));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
