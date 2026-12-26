import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'ceros_al_final', plantilla: 'def ceros_al_final(n):\n    # Multiplica todos los números de 1 a n. ¿Con cuántos ceros acaba el resultado? n puede ser enorme: no hagas la multiplicación\n    return -1\n' },
    javascript: { funcion: 'cerosAlFinal', plantilla: 'function cerosAlFinal(n) {\n  // Multiplica todos los números de 1 a n. ¿Con cuántos ceros acaba el resultado? n puede ser enorme: no hagas la multiplicación\n  return -1;\n}\n' },
    typescript: { funcion: 'cerosAlFinal', plantilla: 'function cerosAlFinal(n: number): number {\n  // Multiplica todos los números de 1 a n. ¿Con cuántos ceros acaba el resultado? n puede ser enorme: no hagas la multiplicación\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Diez", argumentos: [10], espera: 2 },
    { nombre: "Veinticinco", argumentos: [25], espera: 6 },
    { nombre: "Pequeño", argumentos: [4], espera: 0 },
    { nombre: "Mil", argumentos: [1000], espera: 249 },
    { nombre: "Mil millones", argumentos: [1000000000], espera: 249999998 },
  ],
  solucion: `function cerosAlFinal(n) { let c = 0; while (n >= 5) { n = Math.floor(n / 5); c += n; } return c; }`,
} satisfies Ejercicio;
