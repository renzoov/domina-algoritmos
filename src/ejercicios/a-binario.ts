import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'a_binario', plantilla: 'def a_binario(n):\n    # Devuelve n escrito en binario, como texto. Con 10, "1010".\n    # Hazlo dividiendo entre 2, sin la función que ya trae el lenguaje\n    return ""\n' },
    javascript: { funcion: 'aBinario', plantilla: 'function aBinario(n) {\n  // Devuelve n escrito en binario, como texto. Con 10, "1010".\n  // Hazlo dividiendo entre 2, sin la función que ya trae el lenguaje\n  return "";\n}\n' },
    typescript: { funcion: 'aBinario', plantilla: 'function aBinario(n: number): string {\n  // Devuelve n escrito en binario, como texto. Con 10, "1010".\n  // Hazlo dividiendo entre 2, sin la función que ya trae el lenguaje\n  return "";\n}\n' },
  },
  pruebas: [
    { nombre: 'Un caso normal', argumentos: [10], espera: '1010' },
    { nombre: 'El 1', argumentos: [1], espera: '1' },
    { nombre: 'El 0', argumentos: [0], espera: '0' },
    { nombre: 'Todo unos', argumentos: [255], espera: '11111111' },
    { nombre: 'Una potencia de 2', argumentos: [256], espera: '100000000' },
  ],
  solucion: 'function aBinario(n) { if (n === 0) return "0"; let t = ""; while (n) { t = (n % 2) + t; n = Math.floor(n / 2); } return t; }',
} satisfies Ejercicio;
