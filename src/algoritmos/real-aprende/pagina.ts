// Lección 72.8: el ejemplo que se muestra y se ejecuta.
import type { Pagina } from '../pagina';

export default {
  ejemplo: "Aprender la recta que pasa por (1,3), (2,5), (3,7) y (4,9). Los dos números, por cien, tras 10 pasos y tras 1000",
  salida: "208 75\n200 100",
  enPagina: {
    python: { llamada: "for pasos in (10, 1000):\n    w, b = aprende([1, 2, 3, 4], [3, 5, 7, 9], pasos)\n    print(round(w * 100), round(b * 100))", funcion: '', plantilla: '' },
    javascript: { llamada: "for (const pasos of [10, 1000]) {\n  console.log(aprende([1, 2, 3, 4], [3, 5, 7, 9], pasos).map((v) => Math.round(v * 100)).join(' '));\n}", funcion: '', plantilla: '' },
    typescript: { llamada: "for (const pasos of [10, 1000]) {\n  console.log(aprende([1, 2, 3, 4], [3, 5, 7, 9], pasos).map((v) => Math.round(v * 100)).join(' '));\n}", funcion: '', plantilla: '' },
  },
  pruebas: [],
} satisfies Pagina;
