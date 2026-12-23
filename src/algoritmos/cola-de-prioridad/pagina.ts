// Lección 27.7: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Tres tareas, dos de ellas con la misma urgencia",
  salida: "fuego, correo y foto",
  enPagina: {
    python: { llamada: "c = ColaDePrioridad()\nc.meter(\"correo\", 3)\nc.meter(\"fuego\", 1)\nc.meter(\"foto\", 3)\nprint(c.sacar())\nprint(c.sacar())\nprint(c.sacar())", funcion: '', plantilla: '' },
    javascript: { llamada: "const c = new ColaDePrioridad();\nc.meter('correo', 3);\nc.meter('fuego', 1);\nc.meter('foto', 3);\nconsole.log(c.sacar());\nconsole.log(c.sacar());\nconsole.log(c.sacar());", funcion: '', plantilla: '' },
    typescript: { llamada: "const c = new ColaDePrioridad();\nc.meter('correo', 3);\nc.meter('fuego', 1);\nc.meter('foto', 3);\nconsole.log(c.sacar());\nconsole.log(c.sacar());\nconsole.log(c.sacar());", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
