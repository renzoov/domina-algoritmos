// Lección 72.2: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "La lista de la compra de ayer y la de hoy, línea a línea",
  salida: "= pan\n- leche\n= huevos\n+ te\n= cafe",
  enPagina: {
    python: { llamada: "print(\"\\n\".join(diff(\"pan leche huevos cafe\".split(), \"pan huevos te cafe\".split())))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(diff('pan leche huevos cafe'.split(' '), 'pan huevos te cafe'.split(' ')).join('\\n'));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(diff('pan leche huevos cafe'.split(' '), 'pan huevos te cafe'.split(' ')).join('\\n'));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
