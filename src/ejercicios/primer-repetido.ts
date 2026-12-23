import type { Ejercicio } from './tipos';
const nota = 'Recorre la lista y devuelve el primer número que ya había aparecido';
export default {
  enPagina: {
    python: { funcion: 'primer_repetido', plantilla: `def primer_repetido(lista):\n    # ${nota}.\n    # Si no se repite ninguno, devuelve None\n    return None\n` },
    javascript: { funcion: 'primerRepetido', plantilla: `function primerRepetido(lista) {\n  // ${nota}.\n  // Si no se repite ninguno, devuelve null\n  return null;\n}\n` },
    typescript: { funcion: 'primerRepetido', plantilla: `function primerRepetido(lista: number[]): number | null {\n  // ${nota}.\n  // Si no se repite ninguno, devuelve null\n  return null;\n}\n` },
  },
  pruebas: [
    { nombre: 'Un caso normal', argumentos: [[4, 7, 2, 7, 4]], espera: 7 },
    { nombre: 'Repetidos seguidos', argumentos: [[5, 5, 1]], espera: 5 },
    { nombre: 'El repetido es el cero', argumentos: [[0, 3, 0]], espera: 0 },
    { nombre: 'No hay repetidos', argumentos: [[1, 2, 3]], espera: null },
    { nombre: 'Un solo elemento', argumentos: [[9]], espera: null },
    { nombre: 'Lista vacía', argumentos: [[]], espera: null },
  ],
  solucion: 'function primerRepetido(lista) { const vistos = new Set(); for (const x of lista) { if (vistos.has(x)) return x; vistos.add(x); } return null; }',
} satisfies Ejercicio;
