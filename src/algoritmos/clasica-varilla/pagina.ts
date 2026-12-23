// Lección 47.8: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Lo que se saca de una varilla de 8 metros, y los trozos",
  salida: "22, y trozos de 2 y 6",
  enPagina: {
    python: { llamada: "ps = [1, 5, 8, 9, 10, 17, 17, 20]\nprint(*corta(ps))", funcion: '', plantilla: '' },
    javascript: { llamada: "const ps = [1, 5, 8, 9, 10, 17, 17, 20];\nconsole.log(corta(ps).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const ps = [1, 5, 8, 9, 10, 17, 17, 20];\nconsole.log(corta(ps).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
