import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'equilibrio', plantilla: 'def equilibrio(xs):\n    # La primera posición donde lo que hay a su izquierda suma lo mismo que lo que hay a su derecha, sin contarla a ella. Si no hay, -1\n    return -1\n' },
    javascript: { funcion: 'equilibrio', plantilla: 'function equilibrio(xs) {\n  // La primera posición donde lo que hay a su izquierda suma lo mismo que lo que hay a su derecha, sin contarla a ella. Si no hay, -1\n  return -1;\n}\n' },
    typescript: { funcion: 'equilibrio', plantilla: 'function equilibrio(xs: number[]): number {\n  // La primera posición donde lo que hay a su izquierda suma lo mismo que lo que hay a su derecha, sin contarla a ella. Si no hay, -1\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "En medio", argumentos: [[1, 7, 3, 6, 5, 6]], espera: 3 },
    { nombre: "No hay", argumentos: [[1, 2, 3]], espera: -1 },
    { nombre: "La primera", argumentos: [[4, 1, -1]], espera: 0 },
    { nombre: "Uno solo", argumentos: [[9]], espera: 0 },
    { nombre: "Vacía", argumentos: [[]], espera: -1 },
  ],
  solucion: `function equilibrio(xs) { const t = xs.reduce((a, b) => a + b, 0); let s = 0; for (let i = 0; i < xs.length; i++) { if (2 * s + xs[i] === t) return i; s += xs[i]; } return -1; }`,
} satisfies Ejercicio;
