import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'suma', plantilla: 'def suma(n):\n    # ¿Cuánto suman los divisores de n que son menores que n? El número puede ser grande: no los pruebes todos\n    return -1\n' },
    javascript: { funcion: 'suma', plantilla: 'function suma(n) {\n  // ¿Cuánto suman los divisores de n que son menores que n? El número puede ser grande: no los pruebes todos\n  return -1;\n}\n' },
    typescript: { funcion: 'suma', plantilla: 'function suma(n: number): number {\n  // ¿Cuánto suman los divisores de n que son menores que n? El número puede ser grande: no los pruebes todos\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Veintiocho", argumentos: [28], espera: 28 },
    { nombre: "Doce", argumentos: [12], espera: 16 },
    { nombre: "Un cuadrado", argumentos: [36], espera: 55 },
    { nombre: "El uno", argumentos: [1], espera: 0 },
    { nombre: "Un primo enorme", argumentos: [1000000007], espera: 1 },
  ],
  solucion: `function suma(n) { if (n === 1) return 0; let s = 1; for (let d = 2; d * d <= n; d++) if (n % d === 0) s += d * d === n ? d : d + n / d; return s; }`,
} satisfies Ejercicio;
