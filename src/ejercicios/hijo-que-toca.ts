import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'hijo', plantilla: 'def hijo(claves, x):\n    # Las claves de un nodo, en orden. Devuelve por qué hijo se baja a buscar x, contando desde 0, o -1 si x es una de las claves\n    return -1\n' },
    javascript: { funcion: 'hijo', plantilla: 'function hijo(claves, x) {\n  // Las claves de un nodo, en orden. Devuelve por qué hijo se baja a buscar x, contando desde 0, o -1 si x es una de las claves\n  return -1;\n}\n' },
    typescript: { funcion: 'hijo', plantilla: 'function hijo(claves: number[], x: number): number {\n  // Las claves de un nodo, en orden. Devuelve por qué hijo se baja a buscar x, contando desde 0, o -1 si x es una de las claves\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Entre dos", argumentos: [[10, 20, 30], 25], espera: 2 },
    { nombre: "Menor que todas", argumentos: [[10, 20, 30], 5], espera: 0 },
    { nombre: "Mayor que todas", argumentos: [[10, 20, 30], 99], espera: 3 },
    { nombre: "Está en el nodo", argumentos: [[10, 20, 30], 20], espera: -1 },
    { nombre: "Una clave", argumentos: [[7], 8], espera: 1 },
  ],
  solucion: `function hijo(c, x) { let a = 0, b = c.length; while (a < b) { const m = (a + b) >> 1; if (c[m] === x) return -1; if (c[m] < x) a = m + 1; else b = m; } return a; }`,
} satisfies Ejercicio;
