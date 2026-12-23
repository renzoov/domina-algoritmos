// Lección 47.3: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Letras en común, en orden, de GASTO y GATOS",
  salida: "4",
  enPagina: {
    python: { llamada: "print(comun(\"GASTO\", \"GATOS\"))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(comun('GASTO', 'GATOS'));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(comun('GASTO', 'GATOS'));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
