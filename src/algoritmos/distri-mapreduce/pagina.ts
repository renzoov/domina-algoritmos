// Lección 71.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Contar palabras de tres textos, con dos máquinas que suman",
  salida: "luz 1\nmar 3\nrio 1\nsol 3",
  enPagina: {
    python: { llamada: "for palabra, veces in sorted(cuenta([\"sol mar sol\", \"mar luz\", \"rio sol mar\"], 2)):\n    print(palabra, veces)", funcion: '', plantilla: '' },
    javascript: { llamada: "for (const [palabra, veces] of cuenta(['sol mar sol', 'mar luz', 'rio sol mar'], 2).sort()) console.log(palabra, veces);", funcion: '', plantilla: '' },
    typescript: { llamada: "for (const [palabra, veces] of cuenta(['sol mar sol', 'mar luz', 'rio sol mar'], 2).sort()) console.log(palabra, veces);", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
