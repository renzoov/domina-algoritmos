// Lección 52.1: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Todas las posiciones de «ana» en «banana»",
  salida: "1 3",
  enPagina: {
    python: { llamada: "print(*buscar(\"banana\", \"ana\"))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(buscar('banana', 'ana').join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(buscar('banana', 'ana').join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
