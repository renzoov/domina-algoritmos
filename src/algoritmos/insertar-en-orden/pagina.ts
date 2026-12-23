// Lección 18.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Al insertar 6 y 20 en 2, 5, 8, 12",
  salida: "2 y «2 5 6 8 12 20»",
  enPagina: {
    python: { llamada: "lista = [2, 5, 8, 12]\nprint(donde(lista, 6))\nfor x in [6, 20]:\n    insertar(lista, x)\nprint(*lista)", funcion: '', plantilla: '' },
    javascript: { llamada: "const lista = [2, 5, 8, 12];\nconsole.log(donde(lista, 6));\nfor (const x of [6, 20]) insertar(lista, x);\nconsole.log(lista.join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const lista = [2, 5, 8, 12];\nconsole.log(donde(lista, 6));\nfor (const x of [6, 20]) insertar(lista, x);\nconsole.log(lista.join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
