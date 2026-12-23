// Lección 11.4: el ejemplo. El ejercicio está en src/ejercicios/cantidad-y-capacidad.ts.
import type { Pagina } from '../pagina';

export default {
  ejemplo: 'Al agregar del 1 al 5 y quitar tres',
  salida: '2 elementos y capacidad 4',
  enPagina: {
    python: { llamada: 'lista = ListaDinamica()\nfor n in [1, 2, 3, 4, 5]:\n    lista.agregar(n)\nprint(lista.cantidad, lista.capacidad)\nfor _ in range(3):\n    lista.quitar()\nprint(lista.cantidad, lista.capacidad)', funcion: 'ListaDinamica', plantilla: `` },
    javascript: { llamada: 'const lista = new ListaDinamica();\nfor (const n of [1, 2, 3, 4, 5]) lista.agregar(n);\nconsole.log(lista.cantidad, lista.capacidad);\nfor (let i = 0; i < 3; i++) lista.quitar();\nconsole.log(lista.cantidad, lista.capacidad);', funcion: 'ListaDinamica', plantilla: `` },
    typescript: { llamada: 'const lista = new ListaDinamica();\nfor (const n of [1, 2, 3, 4, 5]) lista.agregar(n);\nconsole.log(lista.cantidad, lista.capacidad);\nfor (let i = 0; i < 3; i++) lista.quitar();\nconsole.log(lista.cantidad, lista.capacidad);', funcion: 'ListaDinamica', plantilla: `` },
  },
  pruebas: [],
} satisfies Pagina;
