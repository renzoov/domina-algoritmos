// Lección 54.1: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "¿Son números enteros «-42», «4-2» y «-»?",
  salida: "si\nno\nno",
  enPagina: {
    python: { llamada: "for t in [\"-42\", \"4-2\", \"-\"]:\n    print(\"si\" if acepta(t) else \"no\")", funcion: '', plantilla: '' },
    javascript: { llamada: "for (const t of ['-42', '4-2', '-']) console.log(acepta(t) ? 'si' : 'no');", funcion: '', plantilla: '' },
    typescript: { llamada: "for (const t of ['-42', '4-2', '-']) console.log(acepta(t) ? 'si' : 'no');", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
