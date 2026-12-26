// Lección 66.1: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Una bolsa con meter, sacar y elegir al azar: mete 5, 7 y 5; saca 5; elige",
  salida: "si si no\nsi 7",
  enPagina: {
    python: { llamada: "b = Bolsa()\nprint(*[\"si\" if b.meter(x) else \"no\" for x in (5, 7, 5)])\nprint(\"si\" if b.sacar(5) else \"no\", b.al_azar())", funcion: '', plantilla: '' },
    javascript: { llamada: "const b = new Bolsa();\nconst di = (v) => (v ? 'si' : 'no');\nconsole.log([5, 7, 5].map((x) => di(b.meter(x))).join(' '));\nconsole.log(di(b.sacar(5)), b.alAzar());", funcion: '', plantilla: '' },
    typescript: { llamada: "const b = new Bolsa();\nconst di = (v: boolean) => (v ? 'si' : 'no');\nconsole.log([5, 7, 5].map((x) => di(b.meter(x))).join(' '));\nconsole.log(di(b.sacar(5)), b.alAzar());", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
