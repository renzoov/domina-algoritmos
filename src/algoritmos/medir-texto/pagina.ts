// Lección 12.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Con «año👍»",
  salida: "4 puntos de código y 8 bytes",
  enPagina: {
    python: { llamada: "print(len(puntos), len(datos))\nprint(*puntos)", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(puntos.length, datos.length);\nconsole.log(puntos.join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(puntos.length, datos.length);\nconsole.log(puntos.join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
