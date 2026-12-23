// Lección 13.2: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Al agregar 9, 3 y 7 al principio",
  salida: "7 3 9; el 9 está en la posición 2 y el 4, en la −1",
  enPagina: {
    python: { llamada: "lista = Lista()\nfor n in [9, 3, 7]:\n    lista.agregar_al_principio(n)\nprint(*lista.valores())\nprint(lista.posicion(9), lista.posicion(4))", funcion: '', plantilla: '' },
    javascript: { llamada: "const lista = new Lista();\nfor (const n of [9, 3, 7]) lista.agregarAlPrincipio(n);\nconsole.log(lista.valores().join(' '));\nconsole.log(lista.posicion(9), lista.posicion(4));", funcion: '', plantilla: '' },
    typescript: { llamada: "const lista = new Lista();\nfor (const n of [9, 3, 7]) lista.agregarAlPrincipio(n);\nconsole.log(lista.valores().join(' '));\nconsole.log(lista.posicion(9), lista.posicion(4));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
