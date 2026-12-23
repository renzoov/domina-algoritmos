// Lección 14.3: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Con {[()]}, ([)], (() y f(a[0])",
  salida: "sí, no, no y sí",
  enPagina: {
    python: { llamada: "for texto in [\"{[()]}\", \"([)]\", \"(()\", \"f(a[0])\"]:\n    print(\"si\" if equilibrado(texto) else \"no\")", funcion: '', plantilla: '' },
    javascript: { llamada: "for (const texto of ['{[()]}', '([)]', '(()', 'f(a[0])']) {\n  console.log(equilibrado(texto) ? 'si' : 'no');\n}", funcion: '', plantilla: '' },
    typescript: { llamada: "for (const texto of ['{[()]}', '([)]', '(()', 'f(a[0])']) {\n  console.log(equilibrado(texto) ? 'si' : 'no');\n}", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
