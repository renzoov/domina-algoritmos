// Lección 52.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "La tabla Z de «ABABCABAB»",
  salida: "9 0 2 0 0 4 0 2 0",
  enPagina: {
    python: { llamada: "print(*tabla_z(\"ABABCABAB\"))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(tablaZ('ABABCABAB').join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(tablaZ('ABABCABAB').join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
