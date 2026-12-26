import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'agua_atrapada', plantilla: 'def agua_atrapada(alturas):\n    # Llueve sobre una fila de muros de ancho 1. ¿Cuánta agua se queda atrapada entre ellos?\n    return -1\n' },
    javascript: { funcion: 'aguaAtrapada', plantilla: 'function aguaAtrapada(alturas) {\n  // Llueve sobre una fila de muros de ancho 1. ¿Cuánta agua se queda atrapada entre ellos?\n  return -1;\n}\n' },
    typescript: { funcion: 'aguaAtrapada', plantilla: 'function aguaAtrapada(alturas: number[]): number {\n  // Llueve sobre una fila de muros de ancho 1. ¿Cuánta agua se queda atrapada entre ellos?\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Un hueco", argumentos: [[3, 0, 2]], espera: 2 },
    { nombre: "Varios", argumentos: [[4, 1, 3, 0, 2, 5]], espera: 10 },
    { nombre: "Montaña", argumentos: [[1, 2, 3, 2, 1]], espera: 0 },
    { nombre: "Vacío", argumentos: [[]], espera: 0 },
    { nombre: "Dos charcos", argumentos: [[2, 0, 2, 1, 3]], espera: 3 },
  ],
  solucion: `function aguaAtrapada(h) { let i = 0, j = h.length - 1, a = 0, b = 0, t = 0; while (i < j) { if (h[i] < h[j]) { a = Math.max(a, h[i]); t += a - h[i++]; } else { b = Math.max(b, h[j]); t += b - h[j--]; } } return t; }`,
} satisfies Ejercicio;
