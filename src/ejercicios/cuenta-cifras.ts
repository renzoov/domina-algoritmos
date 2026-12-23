import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'cuenta_cifras', plantilla: 'def cuenta_cifras(n):\n    # Devuelve cuántas cifras tiene n, que es 0 o más.\n    # Usa solo cuentas: no lo conviertas en texto\n    return 0\n' },
    javascript: { funcion: 'cuentaCifras', plantilla: 'function cuentaCifras(n) {\n  // Devuelve cuántas cifras tiene n, que es 0 o más.\n  // Usa solo cuentas: no lo conviertas en texto\n  return 0;\n}\n' },
    typescript: { funcion: 'cuentaCifras', plantilla: 'function cuentaCifras(n: number): number {\n  // Devuelve cuántas cifras tiene n, que es 0 o más.\n  // Usa solo cuentas: no lo conviertas en texto\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: 'Tres cifras', argumentos: [305], espera: 3 },
    { nombre: 'Una cifra', argumentos: [7], espera: 1 },
    { nombre: 'Justo 10', argumentos: [10], espera: 2 },
    { nombre: 'Justo antes de 1000', argumentos: [999], espera: 3 },
    { nombre: 'Justo 1000', argumentos: [1000], espera: 4 },
    { nombre: 'El cero también tiene una', argumentos: [0], espera: 1 },
  ],
  solucion: 'function cuentaCifras(n) { let c = 1; while (n >= 10) { n = Math.floor(n / 10); c++; } return c; }',
} satisfies Ejercicio;
