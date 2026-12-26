// Lección 52.5: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Dónde está «PERRO» en «UN GATO Y UN PERRO»",
  salida: "13",
  enPagina: {
    python: { llamada: "print(buscar(\"UN GATO Y UN PERRO\", \"PERRO\"))", funcion: '', plantilla: '' },
    javascript: { llamada: "console.log(buscar('UN GATO Y UN PERRO', 'PERRO'));", funcion: '', plantilla: '' },
    typescript: { llamada: "console.log(buscar('UN GATO Y UN PERRO', 'PERRO'));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
