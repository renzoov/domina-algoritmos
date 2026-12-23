// Lección 27.3: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Meter 5, 9, 4, 1 y 2 en un montículo vacío, y ver el arreglo",
  salida: "1 2 5 9 4",
  enPagina: {
    python: { llamada: "m = Monticulo()\nm.meter(5)\nm.meter(9)\nm.meter(4)\nm.meter(1)\nm.meter(2)\nprint(*m.datos)", funcion: '', plantilla: '' },
    javascript: { llamada: "const m = new Monticulo();\nm.meter(5);\nm.meter(9);\nm.meter(4);\nm.meter(1);\nm.meter(2);\nconsole.log(m.datos.join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const m = new Monticulo();\nm.meter(5);\nm.meter(9);\nm.meter(4);\nm.meter(1);\nm.meter(2);\nconsole.log(m.datos.join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
