import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'manda', plantilla: 'def manda(a, b, d):\n    # Un algoritmo hace a llamadas de tamaño n ÷ b, y partir y juntar cuesta n elevado a d. ¿Dónde está casi todo el trabajo: "arriba", "abajo" o "repartido"?\n    return ""\n' },
    javascript: { funcion: 'manda', plantilla: 'function manda(a, b, d) {\n  // Un algoritmo hace a llamadas de tamaño n ÷ b, y partir y juntar cuesta n elevado a d. ¿Dónde está casi todo el trabajo: "arriba", "abajo" o "repartido"?\n  return "";\n}\n' },
    typescript: { funcion: 'manda', plantilla: 'function manda(a: number, b: number, d: number): string {\n  // Un algoritmo hace a llamadas de tamaño n ÷ b, y partir y juntar cuesta n elevado a d. ¿Dónde está casi todo el trabajo: "arriba", "abajo" o "repartido"?\n  return "";\n}\n' },
  },
  pruebas: [
    { nombre: "Mezcla", argumentos: [2, 2, 1], espera: "repartido" },
    { nombre: "Búsqueda binaria", argumentos: [1, 2, 0], espera: "repartido" },
    { nombre: "Karatsuba", argumentos: [3, 2, 1], espera: "abajo" },
    { nombre: "Dos mitades y n²", argumentos: [2, 2, 2], espera: "arriba" },
    { nombre: "Recorrer un árbol", argumentos: [2, 2, 0], espera: "abajo" },
  ],
  solucion: `function manda(a, b, d) { const x = b ** d; return a > x ? 'abajo' : a < x ? 'arriba' : 'repartido'; }`,
} satisfies Ejercicio;
