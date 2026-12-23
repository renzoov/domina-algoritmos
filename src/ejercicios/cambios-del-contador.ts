import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'cambios_del_contador', plantilla: 'def cambios_del_contador(n):\n    # Un contador binario va de 0 a n, de uno en uno.\n    # Devuelve cuántas cifras cambian en total: de 01 a 10 cambian dos\n    return -1\n' },
    javascript: { funcion: 'cambiosDelContador', plantilla: 'function cambiosDelContador(n) {\n  // Un contador binario va de 0 a n, de uno en uno.\n  // Devuelve cuántas cifras cambian en total: de 01 a 10 cambian dos\n  return -1;\n}\n' },
    typescript: { funcion: 'cambiosDelContador', plantilla: 'function cambiosDelContador(n: number): number {\n  // Un contador binario va de 0 a n, de uno en uno.\n  // Devuelve cuántas cifras cambian en total: de 01 a 10 cambian dos\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: 'Un paso', argumentos: [1], espera: 1 },
    { nombre: 'Hasta 2', argumentos: [2], espera: 3 },
    { nombre: 'Hasta 4', argumentos: [4], espera: 7 },
    { nombre: 'Hasta 10', argumentos: [10], espera: 18 },
    { nombre: 'Hasta 1000', argumentos: [1000], espera: 1994 },
    { nombre: 'Nada', argumentos: [0], espera: 0 },
  ],
  solucion: 'function cambiosDelContador(n) { let t = 0; while (n) { t += n; n = Math.floor(n / 2); } return t; }',
} satisfies Ejercicio;
