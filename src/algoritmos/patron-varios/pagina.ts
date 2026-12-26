// Lección 52.6: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "«el», «la», «cela» y «lar» en «celar»",
  salida: "el en 1\ncela en 0\nla en 2\nlar en 2",
  enPagina: {
    python: { llamada: "print(\"\\n\".join(buscar(\"celar\", [\"el\", \"la\", \"cela\", \"lar\"])))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(buscar('celar', ['el', 'la', 'cela', 'lar']).join('\\n'));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(buscar('celar', ['el', 'la', 'cela', 'lar']).join('\\n'));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
