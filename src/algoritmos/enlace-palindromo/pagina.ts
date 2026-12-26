// Lección 61.3: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "¿Se leen igual al revés las listas 1, 2, 3, 2, 1 y 1, 2, 3?",
  salida: "si no",
  enPagina: {
    python: { llamada: "a = Nodo(1, Nodo(2, Nodo(3, Nodo(2, Nodo(1)))))\nb = Nodo(1, Nodo(2, Nodo(3)))\nprint(*[\"si\" if es_palindromo(x) else \"no\" for x in (a, b)])", funcion: '', plantilla: '' },
    javascript: { llamada: "const a = new Nodo(1, new Nodo(2, new Nodo(3, new Nodo(2, new Nodo(1)))));\nconst b = new Nodo(1, new Nodo(2, new Nodo(3)));\nconsole.log([a, b].map((x) => (esPalindromo(x) ? 'si' : 'no')).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const a = new Nodo(1, new Nodo(2, new Nodo(3, new Nodo(2, new Nodo(1)))));\nconst b = new Nodo(1, new Nodo(2, new Nodo(3)));\nconsole.log([a, b].map((x) => (esPalindromo(x) ? 'si' : 'no')).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
