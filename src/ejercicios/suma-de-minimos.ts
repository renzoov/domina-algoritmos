import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'suma_de_minimos', plantilla: 'def suma_de_minimos(numeros):\n    # Toma todos los tramos seguidos, apunta el menor de cada uno y súmalos\n    return -1\n' },
    javascript: { funcion: 'sumaDeMinimos', plantilla: 'function sumaDeMinimos(numeros) {\n  // Toma todos los tramos seguidos, apunta el menor de cada uno y súmalos\n  return -1;\n}\n' },
    typescript: { funcion: 'sumaDeMinimos', plantilla: 'function sumaDeMinimos(numeros: number[]): number {\n  // Toma todos los tramos seguidos, apunta el menor de cada uno y súmalos\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Cuatro", argumentos: [[3, 1, 2, 4]], espera: 17 },
    { nombre: "Iguales", argumentos: [[2, 2]], espera: 6 },
    { nombre: "Uno", argumentos: [[7]], espera: 7 },
    { nombre: "Vacía", argumentos: [[]], espera: 0 },
    { nombre: "Sube", argumentos: [[1, 2, 3]], espera: 10 },
  ],
  solucion: `function sumaDeMinimos(x) { let s = 0; for (let i = 0; i < x.length; i++) { let m = Infinity; for (let j = i; j < x.length; j++) { m = Math.min(m, x[j]); s += m; } } return s; }`,
} satisfies Ejercicio;
