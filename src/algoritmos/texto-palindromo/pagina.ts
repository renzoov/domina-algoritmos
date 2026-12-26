// Lección 51.1: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Una frase con espacios y mayúsculas, y otra que no lo es",
  salida: "si\nno",
  enPagina: {
    python: { llamada: "print(\"si\" if es_palindromo(\"Anita, lava la tina\") else \"no\")\nprint(\"si\" if es_palindromo(\"Casa roja\") else \"no\")", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(esPalindromo('Anita, lava la tina') ? 'si' : 'no');\nconsole.log(esPalindromo('Casa roja') ? 'si' : 'no');", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(esPalindromo('Anita, lava la tina') ? 'si' : 'no');\nconsole.log(esPalindromo('Casa roja') ? 'si' : 'no');", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
