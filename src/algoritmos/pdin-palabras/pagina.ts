// Lección 65.1: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Separar «panaltos» con pan, panal, al y altos",
  salida: "pan altos",
  enPagina: {
    python: { llamada: "print(separar(\"panaltos\", {\"pan\", \"panal\", \"al\", \"altos\"}))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(separar('panaltos', new Set(['pan', 'panal', 'al', 'altos'])));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(separar('panaltos', new Set(['pan', 'panal', 'al', 'altos'])));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
