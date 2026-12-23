// Lección 50.3: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "¿Son primos 97, 91 y 1?",
  salida: "sí, no y no",
  enPagina: {
    python: { llamada: "print(\"si\" if es_primo(97) else \"no\")\nprint(\"si\" if es_primo(91) else \"no\")\nprint(\"si\" if es_primo(1) else \"no\")", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(esPrimo(97) ? 'si' : 'no');\nconsole.log(esPrimo(91) ? 'si' : 'no');\nconsole.log(esPrimo(1) ? 'si' : 'no');", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(esPrimo(97) ? 'si' : 'no');\nconsole.log(esPrimo(91) ? 'si' : 'no');\nconsole.log(esPrimo(1) ? 'si' : 'no');", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
