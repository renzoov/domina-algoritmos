// Lección 32.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Con 16 bits, guardar sol y mar, y preguntar por sol, luz y rio",
  salida: "si, no y si (con rio se equivoca: es un falso positivo)",
  enPagina: {
    python: { llamada: "f = FiltroBloom(16)\nf.agrega(\"sol\")\nf.agrega(\"mar\")\nprint(\"si\" if f.quiza(\"sol\") else \"no\")\nprint(\"si\" if f.quiza(\"luz\") else \"no\")\nprint(\"si\" if f.quiza(\"rio\") else \"no\")", funcion: '', plantilla: '' },
    javascript: { llamada: "const f = new FiltroBloom(16);\nf.agrega('sol');\nf.agrega('mar');\nconsole.log(f.quiza('sol') ? 'si' : 'no');\nconsole.log(f.quiza('luz') ? 'si' : 'no');\nconsole.log(f.quiza('rio') ? 'si' : 'no');", funcion: '', plantilla: '' },
    typescript: { llamada: "const f = new FiltroBloom(16);\nf.agrega('sol');\nf.agrega('mar');\nconsole.log(f.quiza('sol') ? 'si' : 'no');\nconsole.log(f.quiza('luz') ? 'si' : 'no');\nconsole.log(f.quiza('rio') ? 'si' : 'no');", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
