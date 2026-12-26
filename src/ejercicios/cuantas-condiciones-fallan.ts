import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'fallan', plantilla: 'def fallan(formula, valores):\n    # En cada grupo, 3 quiere decir «la variable 3 es verdad» y -3 que es mentira. Un grupo se cumple si acierta al menos una de sus condiciones. ¿Cuántos grupos NO se cumplen? valores[0] es la variable 1\n    return -1\n' },
    javascript: { funcion: 'fallan', plantilla: 'function fallan(formula, valores) {\n  // En cada grupo, 3 quiere decir «la variable 3 es verdad» y -3 que es mentira. Un grupo se cumple si acierta al menos una de sus condiciones. ¿Cuántos grupos NO se cumplen? valores[0] es la variable 1\n  return -1;\n}\n' },
    typescript: { funcion: 'fallan', plantilla: 'function fallan(formula: number[][], valores: boolean[]): number {\n  // En cada grupo, 3 quiere decir «la variable 3 es verdad» y -3 que es mentira. Un grupo se cumple si acierta al menos una de sus condiciones. ¿Cuántos grupos NO se cumplen? valores[0] es la variable 1\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Todos bien", argumentos: [[[1, 2], [-1, 3]], [true, false, true]], espera: 0 },
    { nombre: "Falla uno", argumentos: [[[1, 2], [-1, 3]], [true, false, false]], espera: 1 },
    { nombre: "Todo mentira", argumentos: [[[1], [2], [-1, -2]], [false, false]], espera: 2 },
    { nombre: "Sin grupos", argumentos: [[], [true]], espera: 0 },
  ],
  solucion: `function fallan(f, v) { return f.filter((g) => !g.some((x) => v[Math.abs(x) - 1] === x > 0)).length; }`,
} satisfies Ejercicio;
