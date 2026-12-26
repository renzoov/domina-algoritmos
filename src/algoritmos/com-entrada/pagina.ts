// Lección 73.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Dos casos: la diferencia entre el mayor y el menor de cada uno",
  salida: "7\n4",
  enPagina: {
    python: { llamada: "# En el concurso: import sys; print(resuelve(sys.stdin.read()))\nprint(resuelve(\"2\\n3\\n4 9 2\\n5\\n1 1 1 5 1\\n\"))", funcion: '', plantilla: '' },
    javascript: { llamada: "// En el concurso: console.log(resuelve(require('fs').readFileSync(0, 'utf8')))\nconsole.log(resuelve('2\\n3\\n4 9 2\\n5\\n1 1 1 5 1\\n'));", funcion: '', plantilla: '' },
    typescript: { llamada: "// En el concurso: console.log(resuelve(readFileSync(0, 'utf8')))\nconsole.log(resuelve('2\\n3\\n4 9 2\\n5\\n1 1 1 5 1\\n'));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
