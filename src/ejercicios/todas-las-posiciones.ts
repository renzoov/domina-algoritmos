import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'posiciones', plantilla: 'def posiciones(lista, buscado):\n    # Devuelve todas las posiciones donde está el número buscado\n    return []\n' },
    javascript: { funcion: 'posiciones', plantilla: 'function posiciones(lista, buscado) {\n  // Devuelve todas las posiciones donde está el número buscado\n  return [];\n}\n' },
    typescript: { funcion: 'posiciones', plantilla: 'function posiciones(lista: number[], buscado: number): number[] {\n  // Devuelve todas las posiciones donde está el número buscado\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Tres veces", argumentos: [[4, 7, 4, 1, 4], 4], espera: [0, 2, 4] },
    { nombre: "Una vez, al final", argumentos: [[5, 8, 3], 3], espera: [2] },
    { nombre: "No está", argumentos: [[5, 8, 3], 9], espera: [] },
    { nombre: "Lista vacía", argumentos: [[], 1], espera: [] },
  ],
  solucion: `function posiciones(l, x) { const r = []; for (let i = 0; i < l.length; i++) if (l[i] === x) r.push(i); return r; }`,
} satisfies Ejercicio;
