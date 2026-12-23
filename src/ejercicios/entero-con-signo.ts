import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'con_signo', plantilla: 'def con_signo(n):\n    # Un número de 0 a 2³² − 1 guarda 32 bits. Léelos como un entero con signo: el primer bit vale −2³¹\n    return 0.5\n' },
    javascript: { funcion: 'conSigno', plantilla: 'function conSigno(n) {\n  // Un número de 0 a 2³² − 1 guarda 32 bits. Léelos como un entero con signo: el primer bit vale −2³¹\n  return 0.5;\n}\n' },
    typescript: { funcion: 'conSigno', plantilla: 'function conSigno(n: number): number {\n  // Un número de 0 a 2³² − 1 guarda 32 bits. Léelos como un entero con signo: el primer bit vale −2³¹\n  return 0.5;\n}\n' },
  },
  pruebas: [
    { nombre: "Pequeño", argumentos: [5], espera: 5 },
    { nombre: "Todo unos", argumentos: [4294967295], espera: -1 },
    { nombre: "Menos cinco", argumentos: [4294967291], espera: -5 },
    { nombre: "El mayor positivo", argumentos: [2147483647], espera: 2147483647 },
    { nombre: "El menor", argumentos: [2147483648], espera: -2147483648 },
  ],
  solucion: `function conSigno(n) { return n >= 2 ** 31 ? n - 2 ** 32 : n; }`,
} satisfies Ejercicio;
