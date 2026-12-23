// Lección 48.2: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "La mejor fiesta en la empresa del dibujo",
  salida: "17",
  enPagina: {
    python: { llamada: "hijos = [[1, 2], [3, 4], [5], [], [], []]\nalegria = [3, 9, 4, 2, 3, 8]\nprint(fiesta(hijos, alegria))", funcion: '', plantilla: '' },
    javascript: { llamada: "const hijos = [[1, 2], [3, 4], [5], [], [], []];\nconst alegria = [3, 9, 4, 2, 3, 8];\nconsole.log(fiesta(hijos, alegria));", funcion: '', plantilla: '' },
    typescript: { llamada: "const hijos = [[1, 2], [3, 4], [5], [], [], []];\nconst alegria = [3, 9, 4, 2, 3, 8];\nconsole.log(fiesta(hijos, alegria));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
