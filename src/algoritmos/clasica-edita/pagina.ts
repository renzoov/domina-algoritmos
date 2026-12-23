// Lección 47.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Cambios para pasar de CASA a CALLE, y de PATO a GATOS",
  salida: "3 y 2",
  enPagina: {
    python: { llamada: "print(cambios(\"CASA\", \"CALLE\"))\nprint(cambios(\"PATO\", \"GATOS\"))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(cambios('CASA', 'CALLE'));\nconsole.log(cambios('PATO', 'GATOS'));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(cambios('CASA', 'CALLE'));\nconsole.log(cambios('PATO', 'GATOS'));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
