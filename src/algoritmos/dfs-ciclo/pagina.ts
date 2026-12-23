// Lección 35.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "El grafo del dibujo, con la flecha de E a B y sin ella (A es el 0, B el 1…)",
  salida: "si y no",
  enPagina: {
    python: { llamada: "g = [[1], [2, 3], [4], [4], [1]]\nh = [[1], [2, 3], [4], [4], []]\nprint(\"si\" if hay_ciclo(g) else \"no\")\nprint(\"si\" if hay_ciclo(h) else \"no\")", funcion: '', plantilla: '' },
    javascript: { llamada: "const g = [[1], [2, 3], [4], [4], [1]];\nconst h = [[1], [2, 3], [4], [4], []];\nconsole.log(hayCiclo(g) ? 'si' : 'no');\nconsole.log(hayCiclo(h) ? 'si' : 'no');", funcion: '', plantilla: '' },
    typescript: { llamada: "const g = [[1], [2, 3], [4], [4], [1]];\nconst h = [[1], [2, 3], [4], [4], []];\nconsole.log(hayCiclo(g) ? 'si' : 'no');\nconsole.log(hayCiclo(h) ? 'si' : 'no');", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
