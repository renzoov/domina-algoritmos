import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'valor_en', plantilla: 'def valor_en(valores, siguiente, inicio, k):\n    # Devuelve el valor del nodo k, contando desde 0, o -1 si la lista es más corta\n    return 0\n' },
    javascript: { funcion: 'valorEn', plantilla: 'function valorEn(valores, siguiente, inicio, k) {\n  // Devuelve el valor del nodo k, contando desde 0, o -1 si la lista es más corta\n  return 0;\n}\n' },
    typescript: { funcion: 'valorEn', plantilla: 'function valorEn(valores: number[], siguiente: number[], inicio: number, k: number): number {\n  // Devuelve el valor del nodo k, contando desde 0, o -1 si la lista es más corta\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "El tercero", argumentos: [[9, 7, 3, 5], [3, 2, 0, -1], 1, 2], espera: 9 },
    { nombre: "El primero", argumentos: [[9, 7, 3, 5], [3, 2, 0, -1], 1, 0], espera: 7 },
    { nombre: "El último", argumentos: [[9, 7, 3, 5], [3, 2, 0, -1], 1, 3], espera: 5 },
    { nombre: "Se pasa del final", argumentos: [[9, 7, 3, 5], [3, 2, 0, -1], 1, 4], espera: -1 },
    { nombre: "Lista vacía", argumentos: [[], [], -1, 0], espera: -1 },
  ],
  solucion: `function valorEn(v, s, i, k) { while (i !== -1 && k > 0) { i = s[i]; k--; } return i === -1 ? -1 : v[i]; }`,
} satisfies Ejercicio;
