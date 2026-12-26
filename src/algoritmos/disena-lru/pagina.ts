// Lección 66.2: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Una caché para 2: guarda a y b, lee a, guarda c; ¿qué queda?",
  salida: "1 no 3",
  enPagina: {
    python: { llamada: "c = CacheLRU(2)\nc.guarda(\"a\", 1)\nc.guarda(\"b\", 2)\nc.lee(\"a\")\nc.guarda(\"c\", 3)\nprint(*[v if (v := c.lee(k)) is not None else \"no\" for k in \"abc\"])", funcion: '', plantilla: '' },
    javascript: { llamada: "const c = new CacheLRU(2);\nc.guarda('a', 1);\nc.guarda('b', 2);\nc.lee('a');\nc.guarda('c', 3);\nconsole.log(['a', 'b', 'c'].map((k) => c.lee(k) ?? 'no').join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const c = new CacheLRU<string, number>(2);\nc.guarda('a', 1);\nc.guarda('b', 2);\nc.lee('a');\nc.guarda('c', 3);\nconsole.log(['a', 'b', 'c'].map((k) => c.lee(k) ?? 'no').join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
