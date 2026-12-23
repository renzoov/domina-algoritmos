import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'elegidas', plantilla: 'def elegidas(monedas):\n    # Casas en fila, sin elegir dos vecinas. ¿Qué posiciones dan la mayor suma? Hay una sola respuesta. De menor a mayor\n    return []\n' },
    javascript: { funcion: 'elegidas', plantilla: 'function elegidas(monedas) {\n  // Casas en fila, sin elegir dos vecinas. ¿Qué posiciones dan la mayor suma? Hay una sola respuesta. De menor a mayor\n  return [];\n}\n' },
    typescript: { funcion: 'elegidas', plantilla: 'function elegidas(monedas: number[]): number[] {\n  // Casas en fila, sin elegir dos vecinas. ¿Qué posiciones dan la mayor suma? Hay una sola respuesta. De menor a mayor\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Las de la lección", argumentos: [[6, 7, 1, 3, 8, 2, 4]], espera: [1, 4, 6] },
    { nombre: "Extremos", argumentos: [[5, 1, 1, 5]], espera: [0, 3] },
    { nombre: "La del medio", argumentos: [[2, 9, 3]], espera: [1] },
    { nombre: "Alternas", argumentos: [[4, 1, 4, 1, 4]], espera: [0, 2, 4] },
  ],
  solucion: `function elegidas(m) { const d = []; m.forEach((x, i) => { d[i] = Math.max(d[i - 1] ?? 0, x + (d[i - 2] ?? 0)); }); const r = []; for (let i = m.length - 1; i >= 0; ) if (d[i] === (d[i - 1] ?? 0)) i--; else { r.unshift(i); i -= 2; } return r; }`,
} satisfies Ejercicio;
