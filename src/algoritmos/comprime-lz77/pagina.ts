// Lección 55.3: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "«tres tristes tigres», con copias de 3 letras o más",
  salida: "tres trist(8,4)ig(15,3)\ntres tristes tigres",
  enPagina: {
    python: { llamada: "c = comprime(\"tres tristes tigres\")\nprint(\"\".join(p if isinstance(p, str) else f\"({p[0]},{p[1]})\" for p in c))\nprint(descomprime(c))", funcion: '', plantilla: '' },
    javascript: { llamada: "const c = comprime('tres tristes tigres');\nconsole.log(c.map((p) => (typeof p === 'string' ? p : `(${p})`)).join(''));\nconsole.log(descomprime(c));", funcion: '', plantilla: '' },
    typescript: { llamada: "const c = comprime('tres tristes tigres');\nconsole.log(c.map((p) => (typeof p === 'string' ? p : `(${p})`)).join(''));\nconsole.log(descomprime(c));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
