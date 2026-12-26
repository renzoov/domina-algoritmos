// Lección 57.5: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "El trozo más corto de «xaybzcab» con una a, una b y una c",
  salida: "cab",
  enPagina: {
    python: { llamada: "print(trozo_con(\"xaybzcab\", \"abc\"))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(trozoCon('xaybzcab', 'abc'));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(trozoCon('xaybzcab', 'abc'));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
