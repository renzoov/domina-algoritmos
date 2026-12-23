// Lección 47.6: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "¿Se reparten en dos partes iguales 7, 5, 4 y 2? ¿Y 7, 5 y 4?",
  salida: "sí, y no",
  enPagina: {
    python: { llamada: "xs = [7, 5, 4, 2]\nys = [7, 5, 4]\nprint(\"si\" if mitades(xs) else \"no\")\nprint(\"si\" if mitades(ys) else \"no\")", funcion: '', plantilla: '' },
    javascript: { llamada: "const xs = [7, 5, 4, 2];\nconst ys = [7, 5, 4];\nconsole.log(mitades(xs) ? 'si' : 'no');\nconsole.log(mitades(ys) ? 'si' : 'no');", funcion: '', plantilla: '' },
    typescript: { llamada: "const xs = [7, 5, 4, 2];\nconst ys = [7, 5, 4];\nconsole.log(mitades(xs) ? 'si' : 'no');\nconsole.log(mitades(ys) ? 'si' : 'no');", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
