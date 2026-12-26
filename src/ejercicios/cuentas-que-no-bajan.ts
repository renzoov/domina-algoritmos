import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'estima', plantilla: 'def estima(numeros, preguntas, factores, ancho):\n    # Un count-min sketch con una fila por factor. El número x va a la casilla (x × factor) % ancho de cada fila. Pasan todos los números y después responde a las preguntas: la menor de las cuentas de sus casillas\n    return None\n' },
    javascript: { funcion: 'estima', plantilla: 'function estima(numeros, preguntas, factores, ancho) {\n  // Un count-min sketch con una fila por factor. El número x va a la casilla (x × factor) % ancho de cada fila. Pasan todos los números y después responde a las preguntas: la menor de las cuentas de sus casillas\n  return null;\n}\n' },
    typescript: { funcion: 'estima', plantilla: 'function estima(numeros: number[], preguntas: number[], factores: number[], ancho: number): number[] {\n  // Un count-min sketch con una fila por factor. El número x va a la casilla (x × factor) % ancho de cada fila. Pasan todos los números y después responde a las preguntas: la menor de las cuentas de sus casillas\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Exacta", argumentos: [[1, 1, 2], [1, 2], [1, 3], 7], espera: [2, 1] },
    { nombre: "De más", argumentos: [[1, 8, 8], [1], [1], 7], espera: [3] },
    { nombre: "Otra fila lo arregla", argumentos: [[1, 6, 6], [1], [1, 2], 5], espera: [3] },
    { nombre: "Quien no pasó", argumentos: [[3], [4], [1, 2], 10], espera: [0] },
  ],
  solucion: `function estima(ns, qs, fs, w) { const t = fs.map(() => Array(w).fill(0)); for (const x of ns) fs.forEach((f, i) => t[i][(x * f) % w]++); return qs.map((x) => Math.min(...fs.map((f, i) => t[i][(x * f) % w]))); }`,
} satisfies Ejercicio;
