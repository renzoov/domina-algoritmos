// Lección 54.3: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Textos que acaban en «ab»: «aab», «aba» y cuántos estados tiene el determinista",
  salida: "si\nno\n3",
  enPagina: {
    python: { llamada: "print(\"si\" if acepta(\"aab\") else \"no\")\nprint(\"si\" if acepta(\"aba\") else \"no\")\nprint(determinista())", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(acepta('aab') ? 'si' : 'no');\nconsole.log(acepta('aba') ? 'si' : 'no');\nconsole.log(determinista());", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(acepta('aab') ? 'si' : 'no');\nconsole.log(acepta('aba') ? 'si' : 'no');\nconsole.log(determinista());", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
