// Lección 30.2: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Sumar las posiciones 2 a 6, cambiar la 4 por un 0 y volver a sumar",
  salida: "21 y 16",
  enPagina: {
    python: { llamada: "t = ArbolSuma([3, 1, 4, 1, 5, 9, 2, 6])\nprint(t.suma(2, 6))\nt.cambia(4, 0)\nprint(t.suma(2, 6))", funcion: '', plantilla: '' },
    javascript: { llamada: "const t = new ArbolSuma([3, 1, 4, 1, 5, 9, 2, 6]);\nconsole.log(t.suma(2, 6));\nt.cambia(4, 0);\nconsole.log(t.suma(2, 6));", funcion: '', plantilla: '' },
    typescript: { llamada: "const t = new ArbolSuma([3, 1, 4, 1, 5, 9, 2, 6]);\nconsole.log(t.suma(2, 6));\nt.cambia(4, 0);\nconsole.log(t.suma(2, 6));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
