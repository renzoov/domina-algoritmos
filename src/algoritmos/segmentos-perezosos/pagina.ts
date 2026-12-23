// Lección 30.3: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Sumar 10 a las posiciones 0 a 3, pedir la suma 2 a 5, sumar 1 a las 2 a 7 y pedirla entera",
  salida: "39 y 77",
  enPagina: {
    python: { llamada: "t = ArbolPerezoso([3, 1, 4, 1, 5, 9, 2, 6])\nt.agrega(0, 3, 10)\nprint(t.suma(2, 5))\nt.agrega(2, 7, 1)\nprint(t.suma(0, 7))", funcion: '', plantilla: '' },
    javascript: { llamada: "const t = new ArbolPerezoso([3, 1, 4, 1, 5, 9, 2, 6]);\nt.agrega(0, 3, 10);\nconsole.log(t.suma(2, 5));\nt.agrega(2, 7, 1);\nconsole.log(t.suma(0, 7));", funcion: '', plantilla: '' },
    typescript: { llamada: "const t = new ArbolPerezoso([3, 1, 4, 1, 5, 9, 2, 6]);\nt.agrega(0, 3, 10);\nconsole.log(t.suma(2, 5));\nt.agrega(2, 7, 1);\nconsole.log(t.suma(0, 7));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
