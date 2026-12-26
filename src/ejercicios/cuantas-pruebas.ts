import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'cuantas_pruebas', plantilla: 'def cuantas_pruebas(uno_de, objetivo):\n    # Cada prueba se equivoca 1 de cada «uno_de» veces, y todas son independientes. ¿Cuántas hay que hacer, como mínimo, para que fallen todas a la vez 1 de cada «objetivo» veces o menos?\n    return -1\n' },
    javascript: { funcion: 'cuantasPruebas', plantilla: 'function cuantasPruebas(unoDe, objetivo) {\n  // Cada prueba se equivoca 1 de cada «uno_de» veces, y todas son independientes. ¿Cuántas hay que hacer, como mínimo, para que fallen todas a la vez 1 de cada «objetivo» veces o menos?\n  return -1;\n}\n' },
    typescript: { funcion: 'cuantasPruebas', plantilla: 'function cuantasPruebas(unoDe: number, objetivo: number): number {\n  // Cada prueba se equivoca 1 de cada «uno_de» veces, y todas son independientes. ¿Cuántas hay que hacer, como mínimo, para que fallen todas a la vez 1 de cada «objetivo» veces o menos?\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Una entre mil", argumentos: [2, 1000], espera: 10 },
    { nombre: "Justo", argumentos: [2, 1024], espera: 10 },
    { nombre: "Pruebas mejores", argumentos: [4, 1000], espera: 5 },
    { nombre: "Una entre un millón de millones", argumentos: [2, 1000000000000], espera: 40 },
    { nombre: "Sin exigir nada", argumentos: [2, 1], espera: 0 },
  ],
  solucion: `function cuantasPruebas(u, o) { let k = 0, t = 1; while (t < o) { t *= u; k++; } return k; }`,
} satisfies Ejercicio;
