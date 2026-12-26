// Lección 73.3: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "La complejidad más lenta que cabe en un segundo, según n",
  salida: "10 n!\n20 2^n\n300 n^3\n5000 n^2\n100000 n log n\n10000000 n\n1000000000 log n",
  enPagina: {
    python: { llamada: "for n in [10, 20, 300, 5000, 10**5, 10**7, 10**9]:\n    print(n, cabe(n))", funcion: '', plantilla: '' },
    javascript: { llamada: "for (const n of [10, 20, 300, 5000, 1e5, 1e7, 1e9]) console.log(n, cabe(n));", funcion: '', plantilla: '' },
    typescript: { llamada: "for (const n of [10, 20, 300, 5000, 1e5, 1e7, 1e9]) console.log(n, cabe(n));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
