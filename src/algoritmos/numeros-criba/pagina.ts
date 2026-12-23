// Lección 50.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Los primos hasta 50",
  salida: "2 3 5 7 11 13 17 19 23 29 31 37 41 43 47",
  enPagina: {
    python: { llamada: "print(*criba(50))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(criba(50).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(criba(50).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
