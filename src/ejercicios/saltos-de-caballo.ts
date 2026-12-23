import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'saltos', plantilla: 'def saltos(n, f, c):\n    # Un tablero de n × n. El caballo salta dos casillas en una dirección y una en la otra. ¿A cuántas casillas puede ir desde la fila f, columna c?\n    return 0\n' },
    javascript: { funcion: 'saltos', plantilla: 'function saltos(n, f, c) {\n  // Un tablero de n × n. El caballo salta dos casillas en una dirección y una en la otra. ¿A cuántas casillas puede ir desde la fila f, columna c?\n  return 0;\n}\n' },
    typescript: { funcion: 'saltos', plantilla: 'function saltos(n: number, f: number, c: number): number {\n  // Un tablero de n × n. El caballo salta dos casillas en una dirección y una en la otra. ¿A cuántas casillas puede ir desde la fila f, columna c?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "En el centro", argumentos: [8, 3, 3], espera: 8 },
    { nombre: "En la esquina", argumentos: [8, 0, 0], espera: 2 },
    { nombre: "Tablero pequeño", argumentos: [3, 1, 1], espera: 0 },
    { nombre: "En el borde", argumentos: [8, 0, 3], espera: 4 },
  ],
  solucion: `function saltos(n, f, c) { return [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]].filter(([a, b]) => f + a >= 0 && f + a < n && c + b >= 0 && c + b < n).length; }`,
} satisfies Ejercicio;
