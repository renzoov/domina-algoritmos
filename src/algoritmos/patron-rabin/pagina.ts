// Lección 52.3: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Dónde está «265» en «3141592653»",
  salida: "6",
  enPagina: {
    python: { llamada: "print(buscar(\"3141592653\", \"265\"))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(buscar('3141592653', '265'));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(buscar('3141592653', '265'));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
