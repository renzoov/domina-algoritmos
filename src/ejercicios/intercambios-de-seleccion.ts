import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'intercambios', plantilla: 'def intercambios(lista):\n    # Ordena por selección y devuelve cuántos intercambios hiciste. Cambiar uno consigo mismo no cuenta\n    return 0\n' },
    javascript: { funcion: 'intercambios', plantilla: 'function intercambios(lista) {\n  // Ordena por selección y devuelve cuántos intercambios hiciste. Cambiar uno consigo mismo no cuenta\n  return 0;\n}\n' },
    typescript: { funcion: 'intercambios', plantilla: 'function intercambios(lista: number[]): number {\n  // Ordena por selección y devuelve cuántos intercambios hiciste. Cambiar uno consigo mismo no cuenta\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Cinco números", argumentos: [[5, 2, 4, 1, 3]], espera: 3 },
    { nombre: "Ya ordenada", argumentos: [[1, 2, 3, 4]], espera: 0 },
    { nombre: "Al revés", argumentos: [[4, 3, 2, 1]], espera: 2 },
    { nombre: "El menor al final", argumentos: [[2, 3, 4, 1]], espera: 3 },
    { nombre: "Vacía", argumentos: [[]], espera: 0 },
  ],
  solucion: `function intercambios(l) { let c = 0; for (let i = 0; i < l.length; i++) { let m = i; for (let j = i + 1; j < l.length; j++) if (l[j] < l[m]) m = j; if (m !== i) { [l[i], l[m]] = [l[m], l[i]]; c++; } } return c; }`,
} satisfies Ejercicio;
