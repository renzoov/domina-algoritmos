import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'parecido', plantilla: 'def parecido(a, b):\n    # Las amistades de dos personas, sin repetir. Devuelve qué tanto por ciento de todas las que juntan son comunes, hacia abajo. Si ninguna de las dos tiene, 0.\n    return 0\n' },
    javascript: { funcion: 'parecido', plantilla: 'function parecido(a, b) {\n  // Las amistades de dos personas, sin repetir. Devuelve qué tanto por ciento de todas las que juntan son comunes, hacia abajo. Si ninguna de las dos tiene, 0.\n  return 0;\n}\n' },
    typescript: { funcion: 'parecido', plantilla: 'function parecido(a: string[], b: string[]): number {\n  // Las amistades de dos personas, sin repetir. Devuelve qué tanto por ciento de todas las que juntan son comunes, hacia abajo. Si ninguna de las dos tiene, 0.\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "una de tres", argumentos: [["ana","bea"],["bea","leo"]], espera: 33 },
    { nombre: "las mismas", argumentos: [["ana","bea"],["bea","ana"]], espera: 100 },
    { nombre: "ninguna", argumentos: [["ana"],["leo"]], espera: 0 },
    { nombre: "vacías", argumentos: [[],[]], espera: 0 },
    { nombre: "una famosa", argumentos: [["ana"],["ana","b","c","d","e","f","g","h","i","j"]], espera: 10 },
  ],
  solucion: `function parecido(a, b) { const c = a.filter((x) => b.includes(x)).length, t = a.length + b.length - c; return t ? Math.floor((100 * c) / t) : 0; }`,
} satisfies Ejercicio;
