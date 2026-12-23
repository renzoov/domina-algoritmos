// Lección 32.5: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Tareas 0, 1 y 2 con prioridades 50, 20 y 30; la 0 pasa a 10, y salen todas",
  salida: "0, 1 y 2",
  enPagina: {
    python: { llamada: "q = ColaIndexada(3)\nq.pon(0, 50)\nq.pon(1, 20)\nq.pon(2, 30)\nq.pon(0, 10)\nprint(q.saca())\nprint(q.saca())\nprint(q.saca())", funcion: '', plantilla: '' },
    javascript: { llamada: "const q = new ColaIndexada(3);\nq.pon(0, 50);\nq.pon(1, 20);\nq.pon(2, 30);\nq.pon(0, 10);\nconsole.log(q.saca());\nconsole.log(q.saca());\nconsole.log(q.saca());", funcion: '', plantilla: '' },
    typescript: { llamada: "const q = new ColaIndexada(3);\nq.pon(0, 50);\nq.pon(1, 20);\nq.pon(2, 30);\nq.pon(0, 10);\nconsole.log(q.saca());\nconsole.log(q.saca());\nconsole.log(q.saca());", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
