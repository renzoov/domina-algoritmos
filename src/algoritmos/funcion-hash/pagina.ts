// Lección 16.2: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Con «amor» y «roma», y 101 casillas",
  salida: "48 y 5",
  enPagina: {
    python: { llamada: "print(casilla(\"amor\", 101))\nprint(casilla(\"roma\", 101))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(casilla('amor', 101));\nconsole.log(casilla('roma', 101));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(casilla('amor', 101));\nconsole.log(casilla('roma', 101));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
