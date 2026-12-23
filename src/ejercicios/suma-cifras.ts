import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'suma_cifras', plantilla: 'def suma_cifras(n):\n    # Devuelve la suma de las cifras de n. Con 472, 13.\n    # Hazlo con recursión: ¿cuál es el caso base?\n    return -1\n' },
    javascript: { funcion: 'sumaCifras', plantilla: 'function sumaCifras(n) {\n  // Devuelve la suma de las cifras de n. Con 472, 13.\n  // Hazlo con recursión: ¿cuál es el caso base?\n  return -1;\n}\n' },
    typescript: { funcion: 'sumaCifras', plantilla: 'function sumaCifras(n: number): number {\n  // Devuelve la suma de las cifras de n. Con 472, 13.\n  // Hazlo con recursión: ¿cuál es el caso base?\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: 'Tres cifras', argumentos: [472], espera: 13 },
    { nombre: 'Una cifra: caso base', argumentos: [7], espera: 7 },
    { nombre: 'El 0', argumentos: [0], espera: 0 },
    { nombre: 'Con ceros en medio', argumentos: [1005], espera: 6 },
    { nombre: 'Muchas cifras', argumentos: [987654321], espera: 45 },
  ],
  solucion: 'function sumaCifras(n) { return n < 10 ? n : (n % 10) + sumaCifras(Math.floor(n / 10)); }',
} satisfies Ejercicio;
