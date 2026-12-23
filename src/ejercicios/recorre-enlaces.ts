import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'recorrer', plantilla: 'def recorrer(valores, siguiente, inicio):\n    # Sigue los enlaces desde inicio y devuelve los valores en orden; -1 es el final\n    return valores\n' },
    javascript: { funcion: 'recorrer', plantilla: 'function recorrer(valores, siguiente, inicio) {\n  // Sigue los enlaces desde inicio y devuelve los valores en orden; -1 es el final\n  return valores;\n}\n' },
    typescript: { funcion: 'recorrer', plantilla: 'function recorrer(valores: number[], siguiente: number[], inicio: number): number[] {\n  // Sigue los enlaces desde inicio y devuelve los valores en orden; -1 es el final\n  return valores;\n}\n' },
  },
  pruebas: [
    { nombre: "Tres nodos", argumentos: [[9, 7, 3], [-1, 2, 0], 1], espera: [7, 3, 9] },
    { nombre: "Un solo nodo", argumentos: [[5], [-1], 0], espera: [5] },
    { nombre: "Lista vacía", argumentos: [[], [], -1], espera: [] },
    { nombre: "Hay nodos que no son de la lista", argumentos: [[4, 8, 1, 6], [2, -1, -1, 1], 0], espera: [4, 1] },
  ],
  solucion: `function recorrer(v, s, i) { const r = []; while (i !== -1) { r.push(v[i]); i = s[i]; } return r; }`,
} satisfies Ejercicio;
