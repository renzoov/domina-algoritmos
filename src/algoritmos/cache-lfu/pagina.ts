// Lección 32.3: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Con sitio para 2: guardar 1 y 2, leer 1, guardar 3, leer 2 y 3, guardar 4 y leer 1",
  salida: "10, −1 (el 2 ha salido), 30 y −1 (el 1 ha salido)",
  enPagina: {
    python: { llamada: "c = CacheLFU(2)\nc.guarda(1, 10)\nc.guarda(2, 20)\nprint(c.lee(1))\nc.guarda(3, 30)\nprint(c.lee(2))\nprint(c.lee(3))\nc.guarda(4, 40)\nprint(c.lee(1))", funcion: '', plantilla: '' },
    javascript: { llamada: "const c = new CacheLFU(2);\nc.guarda(1, 10);\nc.guarda(2, 20);\nconsole.log(c.lee(1));\nc.guarda(3, 30);\nconsole.log(c.lee(2));\nconsole.log(c.lee(3));\nc.guarda(4, 40);\nconsole.log(c.lee(1));", funcion: '', plantilla: '' },
    typescript: { llamada: "const c = new CacheLFU(2);\nc.guarda(1, 10);\nc.guarda(2, 20);\nconsole.log(c.lee(1));\nc.guarda(3, 30);\nconsole.log(c.lee(2));\nconsole.log(c.lee(3));\nc.guarda(4, 40);\nconsole.log(c.lee(1));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
