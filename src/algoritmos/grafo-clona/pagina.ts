// Lección 63.2: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Copiar un anillo de cuatro nodos y borrar después los vecinos del original",
  salida: "1:2,4 2:1,3 3:2,4 4:1,3",
  enPagina: {
    python: { llamada: "nodos = [Nodo(i) for i in (1, 2, 3, 4)]\nfor a, b in ((0, 1), (0, 3), (1, 0), (1, 2), (2, 1), (2, 3), (3, 0), (3, 2)):\n    nodos[a].vecinos.append(nodos[b])\nuno = clonar(nodos[0])\nfor n in nodos:\n    n.vecinos.clear()\ndos, cuatro = uno.vecinos\nprint(*[f\"{n.valor}:{','.join(str(v.valor) for v in n.vecinos)}\" for n in (uno, dos, dos.vecinos[1], cuatro)])", funcion: '', plantilla: '' },
    javascript: { llamada: "const nodos = [1, 2, 3, 4].map((v) => new Nodo(v));\n[[1, 3], [0, 2], [1, 3], [0, 2]].forEach((vs, i) => { nodos[i].vecinos = vs.map((v) => nodos[v]); });\nconst uno = clonar(nodos[0]);\nfor (const n of nodos) n.vecinos.length = 0;\nconst [dos, cuatro] = uno.vecinos;\nconsole.log([uno, dos, dos.vecinos[1], cuatro].map((n) => `${n.valor}:${n.vecinos.map((v) => v.valor)}`).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const nodos = [1, 2, 3, 4].map((v) => new Nodo(v));\n[[1, 3], [0, 2], [1, 3], [0, 2]].forEach((vs, i) => { nodos[i].vecinos = vs.map((v) => nodos[v]); });\nconst uno = clonar(nodos[0]);\nfor (const n of nodos) n.vecinos.length = 0;\nconst [dos, cuatro] = uno.vecinos;\nconsole.log([uno, dos, dos.vecinos[1], cuatro].map((n) => `${n.valor}:${n.vecinos.map((v) => v.valor)}`).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
