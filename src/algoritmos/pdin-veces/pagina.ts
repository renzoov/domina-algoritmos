// Lección 65.5: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "De cuántas formas se lee «casa» dentro de «casasa», tachando letras",
  salida: "4",
  enPagina: {
    python: { llamada: "print(formas(\"casasa\", \"casa\"))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(formas('casasa', 'casa'));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(formas('casasa', 'casa'));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
