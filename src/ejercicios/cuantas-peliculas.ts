import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'peliculas', plantilla: 'def peliculas(funciones):\n    # funciones[i] es [empieza, acaba]. Puedes entrar a una justo cuando acaba otra. ¿Cuántas puedes ver enteras, como mucho?\n    return 0\n' },
    javascript: { funcion: 'peliculas', plantilla: 'function peliculas(funciones) {\n  // funciones[i] es [empieza, acaba]. Puedes entrar a una justo cuando acaba otra. ¿Cuántas puedes ver enteras, como mucho?\n  return 0;\n}\n' },
    typescript: { funcion: 'peliculas', plantilla: 'function peliculas(funciones: number[][]): number {\n  // funciones[i] es [empieza, acaba]. Puedes entrar a una justo cuando acaba otra. ¿Cuántas puedes ver enteras, como mucho?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Las del dibujo", argumentos: [[[0, 6], [1, 4], [4, 8], [7, 9], [5, 11], [8, 12]]], espera: 3 },
    { nombre: "La corta estorba", argumentos: [[[1, 5], [4, 6], [5, 9]]], espera: 2 },
    { nombre: "Todas a la vez", argumentos: [[[1, 3], [1, 3], [1, 3]]], espera: 1 },
    { nombre: "Ninguna", argumentos: [[]], espera: 0 },
  ],
  solucion: `function peliculas(f) { let t = -Infinity, c = 0; for (const [a, b] of [...f].sort((x, y) => x[1] - y[1])) if (a >= t) { c++; t = b; } return c; }`,
} satisfies Ejercicio;
