// Lección 63.1: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Cuántas islas hay en el mapa, y cuántas no tocan el borde",
  salida: "4 2",
  enPagina: {
    python: { llamada: "mapa = [\"0000011\", \"0110001\", \"0100100\", \"0000100\", \"1000000\"]\nprint(islas(mapa, False), islas(mapa, True))", funcion: '', plantilla: '' },
    javascript: { llamada: "const mapa = ['0000011', '0110001', '0100100', '0000100', '1000000'];\nconsole.log(islas(mapa, false), islas(mapa, true));", funcion: '', plantilla: '' },
    typescript: { llamada: "const mapa = ['0000011', '0110001', '0100100', '0000100', '1000000'];\nconsole.log(islas(mapa, false), islas(mapa, true));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
