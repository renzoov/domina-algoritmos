import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'hasta_que_tamano', plantilla: 'def hasta_que_tamano(coste, limite):\n    # Un algoritmo da «n2» (n × n), «2n» (2 elevado a n) o «n!» (1 × 2 × … × n) pasos. ¿Cuál es el mayor n que cabe en el límite de pasos? El límite es 2 o más\n    return -1\n' },
    javascript: { funcion: 'hastaQueTamano', plantilla: 'function hastaQueTamano(coste, limite) {\n  // Un algoritmo da «n2» (n × n), «2n» (2 elevado a n) o «n!» (1 × 2 × … × n) pasos. ¿Cuál es el mayor n que cabe en el límite de pasos? El límite es 2 o más\n  return -1;\n}\n' },
    typescript: { funcion: 'hastaQueTamano', plantilla: 'function hastaQueTamano(coste: string, limite: number): number {\n  // Un algoritmo da «n2» (n × n), «2n» (2 elevado a n) o «n!» (1 × 2 × … × n) pasos. ¿Cuál es el mayor n que cabe en el límite de pasos? El límite es 2 o más\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Cuadrado", argumentos: ["n2", 1000000], espera: 1000 },
    { nombre: "Exponencial", argumentos: ["2n", 1000000], espera: 19 },
    { nombre: "Factorial", argumentos: ["n!", 1000000], espera: 9 },
    { nombre: "Exacto", argumentos: ["2n", 1024], espera: 10 },
    { nombre: "Mil veces más", argumentos: ["2n", 1000000000], espera: 29 },
  ],
  solucion: `function hastaQueTamano(c, l) { let n = 1, f = 1; const v = (k) => (c === 'n2' ? k * k : c === '2n' ? 2 ** k : f * k); while (v(n + 1) <= l) { f *= n + 1; n++; } return n; }`,
} satisfies Ejercicio;
