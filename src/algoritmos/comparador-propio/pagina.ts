// Lección 23.5: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Números de mayor a menor y palabras por su largo",
  salida: "«25 10 9 1» y «uva pera melon sandia»",
  enPagina: {
    python: { llamada: "print(*de_mayor_a_menor([10, 9, 1, 25]))\nprint(*por_largo([\"pera\", \"uva\", \"sandia\", \"melon\"]))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(deMayorAMenor([10, 9, 1, 25]).join(' '));\nconsole.log(porLargo(['pera', 'uva', 'sandia', 'melon']).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(deMayorAMenor([10, 9, 1, 25]).join(' '));\nconsole.log(porLargo(['pera', 'uva', 'sandia', 'melon']).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
