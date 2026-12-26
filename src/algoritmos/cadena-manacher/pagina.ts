// Lección 53.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "El palíndromo más largo de «bananas» y de «xnoonz»",
  salida: "anana\nnoon",
  enPagina: {
    python: { llamada: "print(palindromo_mas_largo(\"bananas\"))\nprint(palindromo_mas_largo(\"xnoonz\"))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(palindromoMasLargo('bananas'));\nconsole.log(palindromoMasLargo('xnoonz'));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(palindromoMasLargo('bananas'));\nconsole.log(palindromoMasLargo('xnoonz'));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
