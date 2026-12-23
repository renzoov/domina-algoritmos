// Lección 46.3: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "fib(50) con la tabla entera, y con solo dos casillas",
  salida: "12586269025 y 12586269025",
  enPagina: {
    python: { llamada: "print(con_tabla(50))\nprint(con_dos(50))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(conTabla(50));\nconsole.log(conDos(50));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(conTabla(50));\nconsole.log(conDos(50));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
