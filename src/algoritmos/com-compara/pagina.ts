// Lección 73.5: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "El caso más pequeño en que falla la mayor suma seguida",
  salida: "[-2] -2 0",
  enPagina: {
    python: { llamada: "print(*(str(x).replace(\" \", \"\") for x in compara(2026)))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(compara(2026).map((x) => JSON.stringify(x)).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(compara(2026)!.map((x) => JSON.stringify(x)).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
