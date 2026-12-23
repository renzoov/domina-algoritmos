import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'cuenta_unos', plantilla: 'def cuenta_unos(n):\n    # Devuelve cuántos bits encendidos tiene n en binario\n    return -1\n' },
    javascript: { funcion: 'cuentaUnos', plantilla: 'function cuentaUnos(n) {\n  // Devuelve cuántos bits encendidos tiene n en binario\n  return -1;\n}\n' },
    typescript: { funcion: 'cuentaUnos', plantilla: 'function cuentaUnos(n: number): number {\n  // Devuelve cuántos bits encendidos tiene n en binario\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: '10 es 1010', argumentos: [10], espera: 2 },
    { nombre: 'Todo unos', argumentos: [255], espera: 8 },
    { nombre: 'Una potencia de 2', argumentos: [1024], espera: 1 },
    { nombre: 'El 0', argumentos: [0], espera: 0 },
    { nombre: 'No cabe en 32 bits', argumentos: [8589934593], espera: 2 },
  ],
  solucion: 'function cuentaUnos(n) { let t = 0; while (n) { t += n % 2; n = Math.floor(n / 2); } return t; }',
} satisfies Ejercicio;
