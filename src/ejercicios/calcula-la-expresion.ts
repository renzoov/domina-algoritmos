import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'calcula', plantilla: 'def calcula(arbol):\n    # Un árbol de cuenta por niveles (hijos en 2i+1 y 2i+2). Los nodos con hijos son "+", "-" o "*"; las hojas, números. "" es un hueco\n    return 0\n' },
    javascript: { funcion: 'calcula', plantilla: 'function calcula(arbol) {\n  // Un árbol de cuenta por niveles (hijos en 2i+1 y 2i+2). Los nodos con hijos son "+", "-" o "*"; las hojas, números. "" es un hueco\n  return 0;\n}\n' },
    typescript: { funcion: 'calcula', plantilla: 'function calcula(arbol: string[]): number {\n  // Un árbol de cuenta por niveles (hijos en 2i+1 y 2i+2). Los nodos con hijos son "+", "-" o "*"; las hojas, números. "" es un hueco\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Suma por resta", argumentos: [["*", "+", "-", "2", "3", "9", "5"]], espera: 20 },
    { nombre: "Una sola operación", argumentos: [["-", "3", "8"]], espera: -5 },
    { nombre: "Un lado más hondo", argumentos: [["+", "10", "*", "", "", "4", "6"]], espera: 34 },
    { nombre: "Solo un número", argumentos: [["7"]], espera: 7 },
  ],
  solucion: `function calcula(a) { const v = (i) => { const o = a[i]; if (!'+-*'.includes(o)) return Number(o); const x = v(2 * i + 1), y = v(2 * i + 2); return o === '+' ? x + y : o === '-' ? x - y : x * y; }; return v(0); }`,
} satisfies Ejercicio;
