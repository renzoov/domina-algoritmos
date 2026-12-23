import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'desde_el_final', plantilla: 'def desde_el_final(valores, siguiente, inicio, k):\n    # Devuelve el valor del k-ésimo nodo contando desde el final (1 es el último), o -1 si no hay tantos\n    return 0\n' },
    javascript: { funcion: 'desdeElFinal', plantilla: 'function desdeElFinal(valores, siguiente, inicio, k) {\n  // Devuelve el valor del k-ésimo nodo contando desde el final (1 es el último), o -1 si no hay tantos\n  return 0;\n}\n' },
    typescript: { funcion: 'desdeElFinal', plantilla: 'function desdeElFinal(valores: number[], siguiente: number[], inicio: number, k: number): number {\n  // Devuelve el valor del k-ésimo nodo contando desde el final (1 es el último), o -1 si no hay tantos\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "El segundo desde el final", argumentos: [[7, 3, 9, 5], [1, 2, 3, -1], 0, 2], espera: 9 },
    { nombre: "El último", argumentos: [[7, 3, 9, 5], [1, 2, 3, -1], 0, 1], espera: 5 },
    { nombre: "El primero", argumentos: [[7, 3, 9, 5], [1, 2, 3, -1], 0, 4], espera: 7 },
    { nombre: "No hay tantos", argumentos: [[7, 3, 9, 5], [1, 2, 3, -1], 0, 5], espera: -1 },
    { nombre: "Lista vacía", argumentos: [[], [], -1, 1], espera: -1 },
    { nombre: "Desordenados en memoria", argumentos: [[9, 7, 3], [-1, 2, 0], 1, 2], espera: 3 },
  ],
  solucion: `function desdeElFinal(v, s, i, k) { let a = i, b = i; for (let j = 0; j < k; j++) { if (b === -1) return -1; b = s[b]; } while (b !== -1) { a = s[a]; b = s[b]; } return v[a]; }`,
} satisfies Ejercicio;
