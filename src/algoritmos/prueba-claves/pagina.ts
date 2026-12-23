// Lección 45.1: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Las claves de 3 cifras, con 0 y 1, sin dos unos seguidos",
  salida: "000 001 010 100 101",
  enPagina: {
    python: { llamada: "print(*claves(3))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(claves(3).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(claves(3).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
