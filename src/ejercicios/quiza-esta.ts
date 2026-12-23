import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'quiza', plantilla: 'def quiza(m, guardados, x):\n    # Un filtro de Bloom de m bits con dos funciones: n % m y (7 × n + 3) % m. Guarda los números y di si x quizá está\n    return False\n' },
    javascript: { funcion: 'quiza', plantilla: 'function quiza(m, guardados, x) {\n  // Un filtro de Bloom de m bits con dos funciones: n % m y (7 × n + 3) % m. Guarda los números y di si x quizá está\n  return false;\n}\n' },
    typescript: { funcion: 'quiza', plantilla: 'function quiza(m: number, guardados: number[], x: number): boolean {\n  // Un filtro de Bloom de m bits con dos funciones: n % m y (7 × n + 3) % m. Guarda los números y di si x quizá está\n  return false;\n}\n' },
  },
  pruebas: [
    { nombre: "Está", argumentos: [10, [4, 15], 15], espera: true },
    { nombre: "Seguro que no", argumentos: [10, [4, 15], 6], espera: false },
    { nombre: "Falso positivo", argumentos: [10, [4, 15], 25], espera: true },
    { nombre: "Una a 1 y otra a 0", argumentos: [10, [4], 1], espera: false },
    { nombre: "Vacío", argumentos: [10, [], 3], espera: false },
  ],
  solucion: `function quiza(m, g, x) { const b = Array(m).fill(false), c = (n) => [n % m, (7 * n + 3) % m]; for (const n of g) for (const i of c(n)) b[i] = true; return c(x).every((i) => b[i]); }`,
} satisfies Ejercicio;
