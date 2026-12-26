// Lección 66.5: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Caben 3 fichas y entra 1 por segundo. Peticiones en los segundos 0, 0, 0, 0, 1, 1 y 5",
  salida: "si si si no si no si",
  enPagina: {
    python: { llamada: "l = Limitador(3, 1)\nprint(*[\"si\" if l.deja_pasar(\"ana\", t) else \"no\" for t in (0, 0, 0, 0, 1, 1, 5)])", funcion: '', plantilla: '' },
    javascript: { llamada: "const l = new Limitador(3, 1);\nconsole.log([0, 0, 0, 0, 1, 1, 5].map((t) => (l.dejaPasar('ana', t) ? 'si' : 'no')).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const l = new Limitador(3, 1);\nconsole.log([0, 0, 0, 0, 1, 1, 5].map((t) => (l.dejaPasar('ana', t) ? 'si' : 'no')).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
