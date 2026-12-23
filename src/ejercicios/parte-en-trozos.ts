import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'trozos', plantilla: 'def trozos(lista, tamano):\n    # Parte la lista en trozos seguidos de ese tamaño. El último puede ser más corto\n    return [lista]\n' },
    javascript: { funcion: 'trozos', plantilla: 'function trozos(lista, tamano) {\n  // Parte la lista en trozos seguidos de ese tamaño. El último puede ser más corto\n  return [lista];\n}\n' },
    typescript: { funcion: 'trozos', plantilla: 'function trozos(lista: number[], tamano: number): number[][] {\n  // Parte la lista en trozos seguidos de ese tamaño. El último puede ser más corto\n  return [lista];\n}\n' },
  },
  pruebas: [
    { nombre: "Sobra uno", argumentos: [[1, 2, 3, 4, 5], 2], espera: [[1, 2], [3, 4], [5]] },
    { nombre: "Justos", argumentos: [[1, 2, 3, 4], 2], espera: [[1, 2], [3, 4]] },
    { nombre: "Trozo más grande que la lista", argumentos: [[1, 2], 5], espera: [[1, 2]] },
    { nombre: "Lista vacía", argumentos: [[], 3], espera: [] },
  ],
  solucion: `function trozos(l, k) { const r = []; for (let i = 0; i < l.length; i += k) r.push(l.slice(i, i + k)); return r; }`,
} satisfies Ejercicio;
