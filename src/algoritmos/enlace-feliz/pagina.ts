// Lección 61.1: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "¿Llegan a 1 el 19 y el 4, sumando los cuadrados de sus cifras?",
  salida: "si no",
  enPagina: {
    python: { llamada: "print(*[\"si\" if llega_a_uno(n) else \"no\" for n in (19, 4)])", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log([19, 4].map((n) => (llegaAUno(n) ? 'si' : 'no')).join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log([19, 4].map((n) => (llegaAUno(n) ? 'si' : 'no')).join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
