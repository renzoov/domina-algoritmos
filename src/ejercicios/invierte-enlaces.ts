import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'invertir', plantilla: 'def invertir(siguiente, inicio):\n    # Da la vuelta a los enlaces y devuelve [nuevo inicio, siguiente]\n    return [inicio, siguiente]\n' },
    javascript: { funcion: 'invertir', plantilla: 'function invertir(siguiente, inicio) {\n  // Da la vuelta a los enlaces y devuelve [nuevo inicio, siguiente]\n  return [inicio, siguiente];\n}\n' },
    typescript: { funcion: 'invertir', plantilla: 'function invertir(siguiente: number[], inicio: number): [number, number[]] {\n  // Da la vuelta a los enlaces y devuelve [nuevo inicio, siguiente]\n  return [inicio, siguiente];\n}\n' },
  },
  pruebas: [
    { nombre: "Cuatro nodos", argumentos: [[1, 2, 3, -1], 0], espera: [3, [-1, 0, 1, 2]] },
    { nombre: "Desordenados en memoria", argumentos: [[-1, 2, 0], 1], espera: [0, [2, -1, 1]] },
    { nombre: "Un nodo", argumentos: [[-1], 0], espera: [0, [-1]] },
    { nombre: "Lista vacía", argumentos: [[], -1], espera: [-1, []] },
  ],
  solucion: `function invertir(s, n) { let p = -1; while (n !== -1) { const q = s[n]; s[n] = p; p = n; n = q; } return [p, s]; }`,
} satisfies Ejercicio;
