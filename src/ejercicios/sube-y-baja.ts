import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'sube_y_baja', plantilla: 'def sube_y_baja(numeros):\n    # Tacha los que quieras. ¿Cuánto mide lo más largo que puede quedar si tiene que ir subiendo y bajando, una vez cada cosa? Puede empezar por cualquiera de las dos\n    return -1\n' },
    javascript: { funcion: 'subeYBaja', plantilla: 'function subeYBaja(numeros) {\n  // Tacha los que quieras. ¿Cuánto mide lo más largo que puede quedar si tiene que ir subiendo y bajando, una vez cada cosa? Puede empezar por cualquiera de las dos\n  return -1;\n}\n' },
    typescript: { funcion: 'subeYBaja', plantilla: 'function subeYBaja(numeros: number[]): number {\n  // Tacha los que quieras. ¿Cuánto mide lo más largo que puede quedar si tiene que ir subiendo y bajando, una vez cada cosa? Puede empezar por cualquiera de las dos\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Entera", argumentos: [[1, 7, 4, 9, 2, 5]], espera: 6 },
    { nombre: "Con tramos", argumentos: [[1, 17, 5, 10, 13, 15, 10, 5, 16, 8]], espera: 7 },
    { nombre: "Siempre sube", argumentos: [[1, 2, 3, 4]], espera: 2 },
    { nombre: "Iguales", argumentos: [[3, 3, 3]], espera: 1 },
    { nombre: "Vacía", argumentos: [[]], espera: 0 },
  ],
  solucion: `function subeYBaja(xs) { if (!xs.length) return 0; let s = 1, b = 1; for (let i = 1; i < xs.length; i++) { if (xs[i] > xs[i - 1]) s = b + 1; else if (xs[i] < xs[i - 1]) b = s + 1; } return Math.max(s, b); }`,
} satisfies Ejercicio;
