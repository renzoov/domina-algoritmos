import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'viaje_mas_largo', plantilla: 'def viaje_mas_largo(lista):\n    # Ordena por inserción y devuelve el mayor número de puestos que retrocedió un dato\n    return 0\n' },
    javascript: { funcion: 'viajeMasLargo', plantilla: 'function viajeMasLargo(lista) {\n  // Ordena por inserción y devuelve el mayor número de puestos que retrocedió un dato\n  return 0;\n}\n' },
    typescript: { funcion: 'viajeMasLargo', plantilla: 'function viajeMasLargo(lista: number[]): number {\n  // Ordena por inserción y devuelve el mayor número de puestos que retrocedió un dato\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Casi ordenada", argumentos: [[2, 1, 3, 4, 6, 5, 7, 8]], espera: 1 },
    { nombre: "Ya ordenada", argumentos: [[1, 2, 3]], espera: 0 },
    { nombre: "El menor al final", argumentos: [[2, 3, 4, 5, 1]], espera: 4 },
    { nombre: "Al revés", argumentos: [[3, 2, 1]], espera: 2 },
    { nombre: "Iguales", argumentos: [[4, 4, 4]], espera: 0 },
  ],
  solucion: `function viajeMasLargo(l) { let r = 0; for (let i = 1; i < l.length; i++) { const v = l[i]; let j = i; while (j > 0 && l[j - 1] > v) { l[j] = l[j - 1]; j--; } l[j] = v; r = Math.max(r, i - j); } return r; }`,
} satisfies Ejercicio;
