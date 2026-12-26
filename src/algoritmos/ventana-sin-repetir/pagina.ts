// Lección 57.3: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "El trozo más largo de «casablanca» sin letras repetidas",
  salida: "blanc",
  enPagina: {
    python: { llamada: "print(sin_repetir(\"casablanca\"))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(sinRepetir('casablanca'));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(sinRepetir('casablanca'));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
