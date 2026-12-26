// Lección 55.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "«ABABABA» con un diccionario que empieza con A = 0 y B = 1",
  salida: "0 1 2 4\nABABABA",
  enPagina: {
    python: { llamada: "c = comprime(\"ABABABA\", \"AB\")\nprint(*c)\nprint(descomprime(c, \"AB\"))", funcion: '', plantilla: '' },
    javascript: { llamada: "const c = comprime('ABABABA', 'AB');\nconsole.log(c.join(' '));\nconsole.log(descomprime(c, 'AB'));", funcion: '', plantilla: '' },
    typescript: { llamada: "const c = comprime('ABABABA', 'AB');\nconsole.log(c.join(' '));\nconsole.log(descomprime(c, 'AB'));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
