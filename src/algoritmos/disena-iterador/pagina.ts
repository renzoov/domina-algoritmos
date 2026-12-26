// Lección 66.4: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Recorrer [1, [2, [3]], [], 4] de uno en uno",
  salida: "1 2 3 4",
  enPagina: {
    python: { llamada: "it = Aplanador([1, [2, [3]], [], 4])\nsale = []\nwhile it.hay_mas():\n    sale.append(it.siguiente())\nprint(*sale)", funcion: '', plantilla: '' },
    javascript: { llamada: "const it = new Aplanador([1, [2, [3]], [], 4]);\nconst sale = [];\nwhile (it.hayMas()) sale.push(it.siguiente());\nconsole.log(sale.join(' '));", funcion: '', plantilla: '' },
    typescript: { llamada: "const it = new Aplanador([1, [2, [3]], [], 4]);\nconst sale: number[] = [];\nwhile (it.hayMas()) sale.push(it.siguiente());\nconsole.log(sale.join(' '));", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
