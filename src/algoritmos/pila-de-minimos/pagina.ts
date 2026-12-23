// Lección 14.7: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Al poner 5, 7 y 3, mirar el mínimo, quitar y volver a mirar",
  salida: "3 y 5",
  enPagina: {
    python: { llamada: "pila = PilaDeMinimos()\nfor n in [5, 7, 3]:\n    pila.poner(n)\nprint(pila.minimo())\npila.quitar()\nprint(pila.minimo())", funcion: '', plantilla: '' },
    javascript: { llamada: "const pila = new PilaDeMinimos();\nfor (const n of [5, 7, 3]) pila.poner(n);\nconsole.log(pila.minimo());\npila.quitar();\nconsole.log(pila.minimo());", funcion: '', plantilla: '' },
    typescript: { llamada: "const pila = new PilaDeMinimos();\nfor (const n of [5, 7, 3]) pila.poner(n);\nconsole.log(pila.minimo());\npila.quitar();\nconsole.log(pila.minimo());", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
