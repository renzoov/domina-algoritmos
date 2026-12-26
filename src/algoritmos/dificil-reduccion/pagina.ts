// Lección 70.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Seis personas. Tres que se conocen entre todas, y dos que no se conocen, con el mismo programa",
  salida: "0 1 2\n0 3",
  enPagina: {
    python: { llamada: "amigos = {(0, 1), (0, 2), (1, 2), (1, 3), (2, 4), (3, 4), (3, 5), (4, 5)}\nprint(*todos_amigos(6, amigos, 3))\nprint(*nadie_se_conoce(6, amigos, 2))", funcion: '', plantilla: '' },
    javascript: { llamada: "const son = Array.from({ length: 6 }, () => Array(6).fill(false));\nfor (const [a, b] of [[0, 1], [0, 2], [1, 2], [1, 3], [2, 4], [3, 4], [3, 5], [4, 5]]) son[a][b] = son[b][a] = true;\nconsole.log(todosAmigos(son, 3).join(' '));\nconsole.log(nadieSeConoce(son, 2).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const son: boolean[][] = Array.from({ length: 6 }, () => Array(6).fill(false));\nfor (const [a, b] of [[0, 1], [0, 2], [1, 2], [1, 3], [2, 4], [3, 4], [3, 5], [4, 5]]) son[a][b] = son[b][a] = true;\nconsole.log(todosAmigos(son, 3)!.join(' '));\nconsole.log(nadieSeConoce(son, 2)!.join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
