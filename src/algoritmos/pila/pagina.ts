// Lección 14.2: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Al poner 7, 3 y 9, quitar uno y mirar la cima",
  salida: "9 y 3",
  enPagina: {
    python: { llamada: "pila = Pila()\nfor n in [7, 3, 9]:\n    pila.poner(n)\nprint(pila.quitar())\nprint(pila.cima())", funcion: '', plantilla: '' },
    javascript: { llamada: "const pila = new Pila();\nfor (const n of [7, 3, 9]) pila.poner(n);\nconsole.log(pila.quitar());\nconsole.log(pila.cima());", funcion: '', plantilla: '' },
    typescript: { llamada: "const pila = new Pila();\nfor (const n of [7, 3, 9]) pila.poner(n);\nconsole.log(pila.quitar());\nconsole.log(pila.cima());", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
