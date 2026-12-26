// Lección 53.3: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Cuántas veces está «ana» y «nab» en «banana», y cuántos trozos distintos tiene",
  salida: "2\n0\n15",
  enPagina: {
    python: { llamada: "raiz, distintos = trie_de_sufijos(\"banana\")\nprint(cuantas_veces(raiz, \"ana\"))\nprint(cuantas_veces(raiz, \"nab\"))\nprint(distintos)", funcion: '', plantilla: '' },
    javascript: { llamada: "const { raiz, distintos } = trieDeSufijos('banana');\nconsole.log(cuantasVeces(raiz, 'ana'));\nconsole.log(cuantasVeces(raiz, 'nab'));\nconsole.log(distintos);", funcion: '', plantilla: '' },
    typescript: { llamada: "const { raiz, distintos } = trieDeSufijos('banana');\nconsole.log(cuantasVeces(raiz, 'ana'));\nconsole.log(cuantasVeces(raiz, 'nab'));\nconsole.log(distintos);", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
