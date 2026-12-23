import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'es_de_busqueda', plantilla: 'def es_de_busqueda(arbol):\n    # El árbol viene por niveles (hijos en 2i+1 y 2i+2). ¿Es de búsqueda? No se admiten repetidos\n    return True\n' },
    javascript: { funcion: 'esDeBusqueda', plantilla: 'function esDeBusqueda(arbol) {\n  // El árbol viene por niveles (hijos en 2i+1 y 2i+2). ¿Es de búsqueda? No se admiten repetidos\n  return true;\n}\n' },
    typescript: { funcion: 'esDeBusqueda', plantilla: 'function esDeBusqueda(arbol: (number | null)[]): boolean {\n  // El árbol viene por niveles (hijos en 2i+1 y 2i+2). ¿Es de búsqueda? No se admiten repetidos\n  return true;\n}\n' },
  },
  pruebas: [
    { nombre: "Correcto", argumentos: [[8, 3, 10, 1, 6, null, 14]], espera: true },
    { nombre: "Error escondido", argumentos: [[8, 3, 10, 1, 9]], espera: false },
    { nombre: "Error a la vista", argumentos: [[8, 9, 10]], espera: false },
    { nombre: "Repetido", argumentos: [[5, 5]], espera: false },
    { nombre: "Escondido a la derecha", argumentos: [[8, 3, 10, null, null, 7, 14]], espera: false },
    { nombre: "Vacío", argumentos: [[]], espera: true },
  ],
  solucion: `function esDeBusqueda(a) { const v = (i, x, y) => i >= a.length || a[i] === null || (x < a[i] && a[i] < y && v(2 * i + 1, x, a[i]) && v(2 * i + 2, a[i], y)); return v(0, -Infinity, Infinity); }`,
} satisfies Ejercicio;
