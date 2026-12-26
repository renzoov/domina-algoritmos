import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'diferencias', plantilla: 'def diferencias(xs):\n    # La suma de las diferencias entre todas las parejas. Con 200.000 números, así que nada de dos bucles.\n    return 0\n' },
    javascript: { funcion: 'diferencias', plantilla: 'function diferencias(xs) {\n  // La suma de las diferencias entre todas las parejas. Con 200.000 números, así que nada de dos bucles.\n  return 0;\n}\n' },
    typescript: { funcion: 'diferencias', plantilla: 'function diferencias(xs: number[]): number {\n  // La suma de las diferencias entre todas las parejas. Con 200.000 números, así que nada de dos bucles.\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "tres números", argumentos: [[1,4,6]], espera: 10 },
    { nombre: "desordenados", argumentos: [[6,1,4]], espera: 10 },
    { nombre: "iguales", argumentos: [[5,5,5,5]], espera: 0 },
    { nombre: "con negativos", argumentos: [[-2,3,0]], espera: 10 },
    { nombre: "uno solo", argumentos: [[7]], espera: 0 },
  ],
  solucion: `function diferencias(xs) { const o = [...xs].sort((a, b) => a - b); let suma = 0, total = 0; o.forEach((x, i) => { total += x * i - suma; suma += x; }); return total; }`,
} satisfies Ejercicio;
