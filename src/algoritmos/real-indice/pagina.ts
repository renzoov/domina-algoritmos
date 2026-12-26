// Lección 72.1: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Ocho personas. Las filas de quienes viven en Lima y tienen de 30 a 40 años, y cuántas entradas del índice se miran",
  salida: "4 0\n3",
  enPagina: {
    python: { llamada: "filas, miradas = busca(\"Lima\", 30, 40)\nprint(*filas)\nprint(miradas)", funcion: '', plantilla: '' },
    javascript: { llamada: "const [filas, miradas] = busca('Lima', 30, 40);\nconsole.log(filas.join(' '));\nconsole.log(miradas);", funcion: '', plantilla: '' },
    typescript: { llamada: "const [filas, miradas] = busca('Lima', 30, 40);\nconsole.log(filas.join(' '));\nconsole.log(miradas);", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
