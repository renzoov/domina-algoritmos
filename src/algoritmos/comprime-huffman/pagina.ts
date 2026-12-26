// Lección 55.2: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "«banana» escrita con los códigos a = 0, n = 10 y b = 11, y leída de vuelta",
  salida: "110100100\nbanana",
  enPagina: {
    python: { llamada: "bits = escribe(\"banana\")\nprint(bits)\nprint(lee(bits))", funcion: '', plantilla: '' },
    javascript: { llamada: "const bits = escribe('banana');\nconsole.log(bits);\nconsole.log(lee(bits));", funcion: '', plantilla: '' },
    typescript: { llamada: "const bits = escribe('banana');\nconsole.log(bits);\nconsole.log(lee(bits));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
