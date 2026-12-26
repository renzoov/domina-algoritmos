// Lección 53.2: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Lo que comparte cada sufijo de «banana» con el anterior",
  salida: "0 1 3 0 0 2",
  enPagina: {
    python: { llamada: "t = \"banana\"\nprint(*lcp(t, sorted(range(len(t)), key=lambda i: t[i:])))", funcion: '', plantilla: '' },
    javascript: { llamada: "const t = 'banana', s = [...t].map((_, i) => i).sort((a, b) => (t.slice(a) < t.slice(b) ? -1 : 1));\nconsole.log(lcp(t, s).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const t = 'banana', s = [...t].map((_, i) => i).sort((a, b) => (t.slice(a) < t.slice(b) ? -1 : 1));\nconsole.log(lcp(t, s).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
