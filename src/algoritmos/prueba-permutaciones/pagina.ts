// Lección 45.3: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Todos los órdenes de A, B y C",
  salida: "ABC ACB BAC BCA CAB CBA",
  enPagina: {
    python: { llamada: "xs = [\"A\", \"B\", \"C\"]\nprint(*ordenes(xs))", funcion: '', plantilla: '' },
    javascript: { llamada: "const xs = ['A', 'B', 'C'];\nconsole.log(ordenes(xs).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const xs = ['A', 'B', 'C'];\nconsole.log(ordenes(xs).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
