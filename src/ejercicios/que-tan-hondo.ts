import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'hondura', plantilla: 'def hondura(numeros):\n    # Un quicksort que siempre toma el primero como pivote. A la izquierda van los menores y a la derecha los mayores, sin cambiar su orden. ¿Cuántas llamadas hay abiertas a la vez, como máximo? Una lista vacía no cuenta como llamada. No hay repetidos\n    return -1\n' },
    javascript: { funcion: 'hondura', plantilla: 'function hondura(numeros) {\n  // Un quicksort que siempre toma el primero como pivote. A la izquierda van los menores y a la derecha los mayores, sin cambiar su orden. ¿Cuántas llamadas hay abiertas a la vez, como máximo? Una lista vacía no cuenta como llamada. No hay repetidos\n  return -1;\n}\n' },
    typescript: { funcion: 'hondura', plantilla: 'function hondura(numeros: number[]): number {\n  // Un quicksort que siempre toma el primero como pivote. A la izquierda van los menores y a la derecha los mayores, sin cambiar su orden. ¿Cuántas llamadas hay abiertas a la vez, como máximo? Una lista vacía no cuenta como llamada. No hay repetidos\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "En orden", argumentos: [[1, 2, 3, 4]], espera: 4 },
    { nombre: "Buen pivote", argumentos: [[2, 1, 3]], espera: 2 },
    { nombre: "Mezclados", argumentos: [[5, 2, 8, 1, 3, 9]], espera: 3 },
    { nombre: "Vacía", argumentos: [[]], espera: 0 },
  ],
  solucion: `function hondura(xs) { if (!xs.length) return 0; const [p, ...r] = xs; return 1 + Math.max(hondura(r.filter((x) => x < p)), hondura(r.filter((x) => x > p))); }`,
} satisfies Ejercicio;
