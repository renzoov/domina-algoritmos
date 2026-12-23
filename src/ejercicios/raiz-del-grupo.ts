import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'raices', plantilla: 'def raices(padres):\n    # padres[x] es el padre de x, y una raíz es su propio padre. Devuelve la raíz de cada elemento\n    return padres\n' },
    javascript: { funcion: 'raices', plantilla: 'function raices(padres) {\n  // padres[x] es el padre de x, y una raíz es su propio padre. Devuelve la raíz de cada elemento\n  return padres;\n}\n' },
    typescript: { funcion: 'raices', plantilla: 'function raices(padres: number[]): number[] {\n  // padres[x] es el padre de x, y una raíz es su propio padre. Devuelve la raíz de cada elemento\n  return padres;\n}\n' },
  },
  pruebas: [
    { nombre: "Dos árboles", argumentos: [[0, 0, 1, 3, 3]], espera: [0, 0, 0, 3, 3] },
    { nombre: "En fila", argumentos: [[1, 2, 3, 3]], espera: [3, 3, 3, 3] },
    { nombre: "Cada uno solo", argumentos: [[0, 1, 2]], espera: [0, 1, 2] },
    { nombre: "Vacía", argumentos: [[]], espera: [] },
  ],
  solucion: `function raices(p) { return p.map((_, x) => { while (p[x] !== x) x = p[x]; return x; }); }`,
} satisfies Ejercicio;
