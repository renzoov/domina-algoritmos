// Lección 61.2: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Dónde empieza el ciclo en 1, 2, 3, 4, 5, 6 si el 6 vuelve al 3",
  salida: "3",
  enPagina: {
    python: { llamada: "ultimo = Nodo(6)\ntres = Nodo(3, Nodo(4, Nodo(5, ultimo)))\nultimo.sig = tres\nprint(entrada(Nodo(1, Nodo(2, tres))).valor)", funcion: '', plantilla: '' },
    javascript: { llamada: "const ultimo = new Nodo(6);\nconst tres = new Nodo(3, new Nodo(4, new Nodo(5, ultimo)));\nultimo.sig = tres;\nconsole.log(entrada(new Nodo(1, new Nodo(2, tres))).valor);", funcion: '', plantilla: '' },
    typescript: { llamada: "const ultimo = new Nodo(6);\nconst tres = new Nodo(3, new Nodo(4, new Nodo(5, ultimo)));\nultimo.sig = tres;\nconsole.log(entrada(new Nodo(1, new Nodo(2, tres)))!.valor);", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
