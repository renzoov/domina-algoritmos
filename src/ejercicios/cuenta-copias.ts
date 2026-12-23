import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'cuenta_copias', plantilla: 'def cuenta_copias(n):\n    # Un arreglo empieza con sitio para 1 y duplica su tamaño cuando se llena.\n    # Devuelve cuántos elementos se copian en total al añadir n\n    return -1\n' },
    javascript: { funcion: 'cuentaCopias', plantilla: 'function cuentaCopias(n) {\n  // Un arreglo empieza con sitio para 1 y duplica su tamaño cuando se llena.\n  // Devuelve cuántos elementos se copian en total al añadir n\n  return -1;\n}\n' },
    typescript: { funcion: 'cuentaCopias', plantilla: 'function cuentaCopias(n: number): number {\n  // Un arreglo empieza con sitio para 1 y duplica su tamaño cuando se llena.\n  // Devuelve cuántos elementos se copian en total al añadir n\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: 'Cabe sin crecer', argumentos: [1], espera: 0 },
    { nombre: 'Crece una vez', argumentos: [2], espera: 1 },
    { nombre: 'Con 5', argumentos: [5], espera: 7 },
    { nombre: 'Lleno justo', argumentos: [8], espera: 7 },
    { nombre: 'Uno más', argumentos: [9], espera: 15 },
    { nombre: 'Nada', argumentos: [0], espera: 0 },
    { nombre: 'Mil', argumentos: [1000], espera: 1023 },
  ],
  solucion: 'function cuentaCopias(n) { let c = 1, t = 0; while (c < n) { t += c; c *= 2; } return t; }',
} satisfies Ejercicio;
