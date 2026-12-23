import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'sin_tocar', plantilla: 'def sin_tocar(lista):\n    # Devuelve dos listas: la original tal como estaba y otra ordenada de menor a mayor\n    return [lista, lista]\n' },
    javascript: { funcion: 'sinTocar', plantilla: 'function sinTocar(lista) {\n  // Devuelve dos listas: la original tal como estaba y otra ordenada de menor a mayor\n  return [lista, lista];\n}\n' },
    typescript: { funcion: 'sinTocar', plantilla: 'function sinTocar(lista: number[]): number[][] {\n  // Devuelve dos listas: la original tal como estaba y otra ordenada de menor a mayor\n  return [lista, lista];\n}\n' },
  },
  pruebas: [
    { nombre: "Con un diez", argumentos: [[5, 10, 1, 9]], espera: [[5, 10, 1, 9], [1, 5, 9, 10]] },
    { nombre: "Negativos", argumentos: [[-1, -10, 2]], espera: [[-1, -10, 2], [-10, -1, 2]] },
    { nombre: "Ya en orden", argumentos: [[1, 2]], espera: [[1, 2], [1, 2]] },
    { nombre: "Vacía", argumentos: [[]], espera: [[], []] },
  ],
  solucion: `function sinTocar(l) { return [l, l.slice().sort((a, b) => a - b)]; }`,
} satisfies Ejercicio;
