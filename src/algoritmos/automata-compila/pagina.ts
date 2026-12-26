// Lección 54.2: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "El autómata de (a|b)*c, escrita en posfija: ab|*c.",
  salida: "0 a 1 -\n1 - 5 -\n2 b 3 -\n3 - 5 -\n4 - 0 2\n5 - 6 -\n6 - 4 7\n7 - 8 -\n8 c 9 -\n9 - - -",
  enPagina: {
    python: { llamada: "ver = lambda x: \"-\" if x is None else x\nfor i, (l, x, y) in enumerate(zip(*compila(\"ab|*c.\"))):\n    print(i, ver(l), ver(x), ver(y))", funcion: '', plantilla: '' },
    javascript: { llamada: "compila('ab|*c.').forEach((e, i) => console.log(`${i} ${e.letra} ${e.a} ${e.b}`));", funcion: '', plantilla: '' },
    typescript: { llamada: "compila('ab|*c.').forEach((e, i) => console.log(`${i} ${e.letra} ${e.a} ${e.b}`));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
