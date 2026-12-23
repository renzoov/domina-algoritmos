// Lección 32.2: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Con sitio para 2: guardar 1 y 2, leer 1, guardar 3 y leer 2 y 3",
  salida: "10, −1 (el 2 ha salido) y 30",
  enPagina: {
    python: { llamada: "c = CacheLRU(2)\nc.guarda(1, 10)\nc.guarda(2, 20)\nprint(c.lee(1))\nc.guarda(3, 30)\nprint(c.lee(2))\nprint(c.lee(3))", funcion: '', plantilla: '' },
    javascript: { llamada: "const c = new CacheLRU(2);\nc.guarda(1, 10);\nc.guarda(2, 20);\nconsole.log(c.lee(1));\nc.guarda(3, 30);\nconsole.log(c.lee(2));\nconsole.log(c.lee(3));", funcion: '', plantilla: '' },
    typescript: { llamada: "const c = new CacheLRU(2);\nc.guarda(1, 10);\nc.guarda(2, 20);\nconsole.log(c.lee(1));\nc.guarda(3, 30);\nconsole.log(c.lee(2));\nconsole.log(c.lee(3));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
