import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'columnas_utiles', plantilla: 'def columnas_utiles(indice, iguales, rango):\n    # Un índice ordena por varias columnas, en ese orden. La consulta pide valor exacto en las columnas «iguales» y un rango en la columna «rango» («» si no hay). De izquierda a derecha, sirven las columnas con valor exacto; si la siguiente es la del rango, sirve también y ahí se acaba. ¿Cuántas columnas sirven?\n    return -1\n' },
    javascript: { funcion: 'columnasUtiles', plantilla: 'function columnasUtiles(indice, iguales, rango) {\n  // Un índice ordena por varias columnas, en ese orden. La consulta pide valor exacto en las columnas «iguales» y un rango en la columna «rango» («» si no hay). De izquierda a derecha, sirven las columnas con valor exacto; si la siguiente es la del rango, sirve también y ahí se acaba. ¿Cuántas columnas sirven?\n  return -1;\n}\n' },
    typescript: { funcion: 'columnasUtiles', plantilla: 'function columnasUtiles(indice: string[], iguales: string[], rango: string): number {\n  // Un índice ordena por varias columnas, en ese orden. La consulta pide valor exacto en las columnas «iguales» y un rango en la columna «rango» («» si no hay). De izquierda a derecha, sirven las columnas con valor exacto; si la siguiente es la del rango, sirve también y ahí se acaba. ¿Cuántas columnas sirven?\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Las dos", argumentos: [["ciudad", "edad", "nombre"], ["ciudad"], "edad"], espera: 2 },
    { nombre: "Falta la primera", argumentos: [["ciudad", "edad"], ["edad"], ""], espera: 0 },
    { nombre: "El rango corta", argumentos: [["ciudad", "edad", "nombre"], ["ciudad", "nombre"], "edad"], espera: 2 },
    { nombre: "Todas exactas", argumentos: [["a", "b", "c"], ["c", "a", "b"], ""], espera: 3 },
  ],
  solucion: `function columnasUtiles(ix, eq, r) { let n = 0; while (n < ix.length && eq.includes(ix[n])) n++; return n < ix.length && ix[n] === r ? n + 1 : n; }`,
} satisfies Ejercicio;
