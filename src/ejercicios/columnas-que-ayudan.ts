import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'columnas', plantilla: 'def columnas(indice, filtros):\n    # Un índice ordena por sus columnas, de izquierda a derecha. La consulta pide un valor exacto en las columnas de «filtros». ¿Cuántas columnas del índice sirven para bajar por el árbol?\n    return 0\n' },
    javascript: { funcion: 'columnas', plantilla: 'function columnas(indice, filtros) {\n  // Un índice ordena por sus columnas, de izquierda a derecha. La consulta pide un valor exacto en las columnas de «filtros». ¿Cuántas columnas del índice sirven para bajar por el árbol?\n  return 0;\n}\n' },
    typescript: { funcion: 'columnas', plantilla: 'function columnas(indice: string[], filtros: string[]): number {\n  // Un índice ordena por sus columnas, de izquierda a derecha. La consulta pide un valor exacto en las columnas de «filtros». ¿Cuántas columnas del índice sirven para bajar por el árbol?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Las dos primeras", argumentos: [["pais", "ciudad", "edad"], ["ciudad", "pais"]], espera: 2 },
    { nombre: "Falta la primera", argumentos: [["pais", "ciudad"], ["ciudad"]], espera: 0 },
    { nombre: "Hay un salto", argumentos: [["pais", "ciudad", "edad"], ["pais", "edad"]], espera: 1 },
    { nombre: "Todas", argumentos: [["correo"], ["correo"]], espera: 1 },
    { nombre: "Sin filtros", argumentos: [["pais"], []], espera: 0 },
  ],
  solucion: `function columnas(i, f) { let c = 0; while (c < i.length && f.includes(i[c])) c++; return c; }`,
} satisfies Ejercicio;
