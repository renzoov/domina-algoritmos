import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'mediana', plantilla: 'def mediana(tiempos):\n    # Devuelve el valor del medio al ordenar los tiempos.\n    # Si hay una cantidad par, el promedio de los dos del medio. Vacía: null o None\n    return 0\n' },
    javascript: { funcion: 'mediana', plantilla: 'function mediana(tiempos) {\n  // Devuelve el valor del medio al ordenar los tiempos.\n  // Si hay una cantidad par, el promedio de los dos del medio. Vacía: null o None\n  return 0;\n}\n' },
    typescript: { funcion: 'mediana', plantilla: 'function mediana(tiempos: number[]): number | null {\n  // Devuelve el valor del medio al ordenar los tiempos.\n  // Si hay una cantidad par, el promedio de los dos del medio. Vacía: null o None\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: 'Cantidad impar', argumentos: [[12, 10, 90]], espera: 12 },
    { nombre: 'Cantidad par', argumentos: [[10, 20, 12, 14]], espera: 13 },
    { nombre: 'Un solo tiempo', argumentos: [[7]], espera: 7 },
    { nombre: 'No ordenes como texto', argumentos: [[9, 100, 25]], espera: 25 },
    { nombre: 'Lista vacía', argumentos: [[]], espera: null },
  ],
  solucion: 'function mediana(tiempos) { if (!tiempos.length) return null; const o = [...tiempos].sort((a, b) => a - b), m = Math.floor(o.length / 2); return o.length % 2 ? o[m] : (o[m - 1] + o[m]) / 2; }',
} satisfies Ejercicio;
