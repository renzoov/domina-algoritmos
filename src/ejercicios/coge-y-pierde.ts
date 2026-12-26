import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'coge_y_pierde', plantilla: 'def coge_y_pierde(numeros):\n    # Al coger un número x ganas x puntos, pero desaparecen todos los x − 1 y los x + 1. Repites hasta que no quede nada. ¿Cuántos puntos puedes ganar como máximo? Son positivos\n    return -1\n' },
    javascript: { funcion: 'cogeYPierde', plantilla: 'function cogeYPierde(numeros) {\n  // Al coger un número x ganas x puntos, pero desaparecen todos los x − 1 y los x + 1. Repites hasta que no quede nada. ¿Cuántos puntos puedes ganar como máximo? Son positivos\n  return -1;\n}\n' },
    typescript: { funcion: 'cogeYPierde', plantilla: 'function cogeYPierde(numeros: number[]): number {\n  // Al coger un número x ganas x puntos, pero desaparecen todos los x − 1 y los x + 1. Repites hasta que no quede nada. ¿Cuántos puntos puedes ganar como máximo? Son positivos\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Tres", argumentos: [[3, 4, 2]], espera: 6 },
    { nombre: "Repetidos", argumentos: [[2, 2, 3, 3, 3, 4]], espera: 9 },
    { nombre: "Lejanos", argumentos: [[1, 5, 9]], espera: 15 },
    { nombre: "Vacía", argumentos: [[]], espera: 0 },
  ],
  solucion: `function cogeYPierde(xs) { const s = []; for (const x of xs) s[x] = (s[x] || 0) + x; let a = 0, b = 0; for (let v = 1; v < s.length; v++) [a, b] = [b, Math.max(b, a + (s[v] || 0))]; return b; }`,
} satisfies Ejercicio;
