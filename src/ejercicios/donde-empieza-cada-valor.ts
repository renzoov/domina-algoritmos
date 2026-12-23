import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'donde_empieza', plantilla: 'def donde_empieza(lista, k):\n    # Los valores van de 0 a k - 1. Devuelve, para cada valor, la posición donde empezaría en la lista ordenada\n    return []\n' },
    javascript: { funcion: 'dondeEmpieza', plantilla: 'function dondeEmpieza(lista, k) {\n  // Los valores van de 0 a k - 1. Devuelve, para cada valor, la posición donde empezaría en la lista ordenada\n  return [];\n}\n' },
    typescript: { funcion: 'dondeEmpieza', plantilla: 'function dondeEmpieza(lista: number[], k: number): number[] {\n  // Los valores van de 0 a k - 1. Devuelve, para cada valor, la posición donde empezaría en la lista ordenada\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Seis valores", argumentos: [[3, 0, 2, 3, 0, 5], 6], espera: [0, 2, 2, 3, 5, 5] },
    { nombre: "Todos iguales", argumentos: [[1, 1, 1], 2], espera: [0, 0] },
    { nombre: "Uno de cada", argumentos: [[2, 0, 1], 3], espera: [0, 1, 2] },
    { nombre: "Lista vacía", argumentos: [[], 3], espera: [0, 0, 0] },
  ],
  solucion: `function dondeEmpieza(l, k) { const v = Array(k).fill(0), r = []; for (const x of l) v[x]++; let s = 0; for (const n of v) { r.push(s); s += n; } return r; }`,
} satisfies Ejercicio;
