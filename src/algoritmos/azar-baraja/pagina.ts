// Lección 69.2: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Cuántas veces sale cada orden de 1, 2, 3 probando todas las suertes posibles",
  salida: "4 5 5 5 4 4\n1 1 1 1 1 1",
  enPagina: {
    python: { llamada: "for justa in (False, True):\n    veces = reparto([1, 2, 3], justa)\n    print(*[veces[k] for k in sorted(veces)])", funcion: '', plantilla: '' },
    javascript: { llamada: "for (const justa of [false, true]) {\n  const veces = reparto([1, 2, 3], justa);\n  console.log([...veces.keys()].sort().map((k) => veces.get(k)).join(' '));\n}", funcion: '', plantilla: '' },
    typescript: { llamada: "for (const justa of [false, true]) {\n  const veces = reparto([1, 2, 3], justa);\n  console.log([...veces.keys()].sort().map((k) => veces.get(k)).join(' '));\n}", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
