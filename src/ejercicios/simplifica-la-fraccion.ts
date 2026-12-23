import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'simplifica', plantilla: 'def simplifica(a, b):\n    # Simplifica la fracción a/b todo lo posible. Devuelve [arriba, abajo]. El de abajo siempre queda positivo\n    return []\n' },
    javascript: { funcion: 'simplifica', plantilla: 'function simplifica(a, b) {\n  // Simplifica la fracción a/b todo lo posible. Devuelve [arriba, abajo]. El de abajo siempre queda positivo\n  return [];\n}\n' },
    typescript: { funcion: 'simplifica', plantilla: 'function simplifica(a: number, b: number): number[] {\n  // Simplifica la fracción a/b todo lo posible. Devuelve [arriba, abajo]. El de abajo siempre queda positivo\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "48 entre 18", argumentos: [48, 18], espera: [8, 3] },
    { nombre: "Ya estaba", argumentos: [3, 7], espera: [3, 7] },
    { nombre: "Con signo abajo", argumentos: [6, -4], espera: [-3, 2] },
    { nombre: "Dos negativos", argumentos: [-10, -5], espera: [2, 1] },
    { nombre: "Cero", argumentos: [0, 9], espera: [0, 1] },
  ],
  solucion: `function simplifica(a, b) { const g = (x, y) => y ? g(y, x % y) : Math.abs(x); const d = g(a, b) * Math.sign(b); return [a / d + 0, b / d]; }`,
} satisfies Ejercicio;
