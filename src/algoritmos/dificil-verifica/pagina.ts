// Lección 70.2: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Ocho números. ¿Unos cuantos suman 130? Buscar prueba 235 grupos; comprobar, uno",
  salida: "23 31 42 5 29\n235\nsi",
  enPagina: {
    python: { llamada: "xs = [14, 23, 8, 31, 17, 42, 5, 29]\ngrupo, probados = busca(xs, 130)\nprint(*[xs[i] for i in grupo])\nprint(probados)\nprint(\"si\" if comprueba(xs, grupo, 130) else \"no\")", funcion: '', plantilla: '' },
    javascript: { llamada: "const xs = [14, 23, 8, 31, 17, 42, 5, 29];\nconst [grupo, probados] = busca(xs, 130);\nconsole.log(grupo.map((i) => xs[i]).join(' '));\nconsole.log(probados);\nconsole.log(comprueba(xs, grupo, 130) ? 'si' : 'no');", funcion: '', plantilla: '' },
    typescript: { llamada: "const xs = [14, 23, 8, 31, 17, 42, 5, 29];\nconst [grupo, probados] = busca(xs, 130);\nconsole.log(grupo!.map((i) => xs[i]).join(' '));\nconsole.log(probados);\nconsole.log(comprueba(xs, grupo!, 130) ? 'si' : 'no');", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
