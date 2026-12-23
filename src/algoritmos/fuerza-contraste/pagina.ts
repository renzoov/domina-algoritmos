// Lección 42.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "La primera lista con la que la versión rápida falla",
  salida: "-1 -1",
  enPagina: {
    python: { llamada: "print(*busca_fallo())", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(buscaFallo().join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(buscaFallo().join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
