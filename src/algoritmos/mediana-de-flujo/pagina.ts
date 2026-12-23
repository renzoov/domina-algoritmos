// Lección 27.10: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Llegan 5, 2 y 8; después, 9 y 1. La mediana en cada momento",
  salida: "5, y sigue siendo 5",
  enPagina: {
    python: { llamada: "f = Flujo()\nf.meter(5)\nf.meter(2)\nf.meter(8)\nprint(f.mediana())\nf.meter(9)\nf.meter(1)\nprint(f.mediana())", funcion: '', plantilla: '' },
    javascript: { llamada: "const f = new Flujo();\nf.meter(5);\nf.meter(2);\nf.meter(8);\nconsole.log(f.mediana());\nf.meter(9);\nf.meter(1);\nconsole.log(f.mediana());", funcion: '', plantilla: '' },
    typescript: { llamada: "const f = new Flujo();\nf.meter(5);\nf.meter(2);\nf.meter(8);\nconsole.log(f.mediana());\nf.meter(9);\nf.meter(1);\nconsole.log(f.mediana());", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
