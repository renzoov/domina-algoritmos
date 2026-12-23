import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'cuantos_suben', plantilla: 'def cuantos_suben(numeros):\n    # Cuenta los números que son mayores que el anterior\n    return 0\n' },
    javascript: { funcion: 'cuantosSuben', plantilla: 'function cuantosSuben(numeros) {\n  // Cuenta los números que son mayores que el anterior\n  return 0;\n}\n' },
    typescript: { funcion: 'cuantosSuben', plantilla: 'function cuantosSuben(numeros: number[]): number {\n  // Cuenta los números que son mayores que el anterior\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Suben tres", argumentos: [[1, 5, 3, 4, 9]], espera: 3 },
    { nombre: "Iguales no suben", argumentos: [[2, 2, 2]], espera: 0 },
    { nombre: "Siempre baja", argumentos: [[9, 5, 1]], espera: 0 },
    { nombre: "Un número", argumentos: [[7]], espera: 0 },
    { nombre: "Vacía", argumentos: [[]], espera: 0 },
  ],
  solucion: `function cuantosSuben(ns) { let t = 0; for (let i = 1; i < ns.length; i++) if (ns[i] > ns[i - 1]) t++; return t; }`,
} satisfies Ejercicio;
