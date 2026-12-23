import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'niveles', plantilla: 'def niveles(n):\n    # Devuelve cuántas veces hay que partir por la mitad una lista de n datos hasta que todos los trozos tengan uno. La mitad mayor manda\n    return 0\n' },
    javascript: { funcion: 'niveles', plantilla: 'function niveles(n) {\n  // Devuelve cuántas veces hay que partir por la mitad una lista de n datos hasta que todos los trozos tengan uno. La mitad mayor manda\n  return 0;\n}\n' },
    typescript: { funcion: 'niveles', plantilla: 'function niveles(n: number): number {\n  // Devuelve cuántas veces hay que partir por la mitad una lista de n datos hasta que todos los trozos tengan uno. La mitad mayor manda\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Ocho", argumentos: [8], espera: 3 },
    { nombre: "Uno", argumentos: [1], espera: 0 },
    { nombre: "Cinco", argumentos: [5], espera: 3 },
    { nombre: "Mil", argumentos: [1000], espera: 10 },
    { nombre: "Un millón", argumentos: [1000000], espera: 20 },
  ],
  solucion: `function niveles(n) { let k = 0; while (n > 1) { n = Math.ceil(n / 2); k++; } return k; }`,
} satisfies Ejercicio;
