// Lección 48.1: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "El palíndromo más largo escondido en CARACOL",
  salida: "5",
  enPagina: {
    python: { llamada: "print(palindromo(\"CARACOL\"))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(palindromo('CARACOL'));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(palindromo('CARACOL'));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
