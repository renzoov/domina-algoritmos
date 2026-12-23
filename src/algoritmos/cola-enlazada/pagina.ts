// Lección 15.3: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Al meter 7 y 3, sacar los dos, meter 9 y sacarlo",
  salida: "7, 3 y 9",
  enPagina: {
    python: { llamada: "cola = Cola()\ncola.meter(7)\ncola.meter(3)\nprint(cola.sacar())\nprint(cola.sacar())\ncola.meter(9)\nprint(cola.sacar())", funcion: '', plantilla: '' },
    javascript: { llamada: "const cola = new Cola();\ncola.meter(7);\ncola.meter(3);\nconsole.log(cola.sacar());\nconsole.log(cola.sacar());\ncola.meter(9);\nconsole.log(cola.sacar());", funcion: '', plantilla: '' },
    typescript: { llamada: "const cola = new Cola();\ncola.meter(7);\ncola.meter(3);\nconsole.log(cola.sacar());\nconsole.log(cola.sacar());\ncola.meter(9);\nconsole.log(cola.sacar());", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
