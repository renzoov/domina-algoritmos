// Lección 56.2: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "En 1, 3, 4, 6, 8, 11, qué posiciones suman 10, y cuáles suman 20",
  salida: "2 3\nno",
  enPagina: {
    python: { llamada: "for meta in [10, 20]:\n    r = pareja([1, 3, 4, 6, 8, 11], meta)\n    print(*r if r else [\"no\"])", funcion: '', plantilla: '' },
    javascript: { llamada: "for (const meta of [10, 20]) console.log(pareja([1, 3, 4, 6, 8, 11], meta)?.join(' ') ?? 'no');", funcion: '', plantilla: '' },
    typescript: { llamada: "for (const meta of [10, 20]) console.log(pareja([1, 3, 4, 6, 8, 11], meta)?.join(' ') ?? 'no');", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
