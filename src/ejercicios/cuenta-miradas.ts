import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'cuenta_miradas', plantilla: 'def cuenta_miradas(lista, buscado):\n    # Devuelve cuántos elementos miras hasta encontrar «buscado»,\n    # de uno en uno. Si no está, los miras todos\n    return 0\n' },
    javascript: { funcion: 'cuentaMiradas', plantilla: 'function cuentaMiradas(lista, buscado) {\n  // Devuelve cuántos elementos miras hasta encontrar «buscado»,\n  // de uno en uno. Si no está, los miras todos\n  return 0;\n}\n' },
    typescript: { funcion: 'cuentaMiradas', plantilla: 'function cuentaMiradas(lista: number[], buscado: number): number {\n  // Devuelve cuántos elementos miras hasta encontrar «buscado»,\n  // de uno en uno. Si no está, los miras todos\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: 'Mejor caso: es el primero', argumentos: [[42, 17, 8], 42], espera: 1 },
    { nombre: 'Está en el medio', argumentos: [[42, 17, 8, 63], 8], espera: 3 },
    { nombre: 'Peor caso: es el último', argumentos: [[42, 17, 8, 63], 63], espera: 4 },
    { nombre: 'Peor caso: no está', argumentos: [[42, 17, 8, 63], 5], espera: 4 },
    { nombre: 'Está repetido', argumentos: [[9, 5, 5], 5], espera: 2 },
    { nombre: 'Lista vacía', argumentos: [[], 1], espera: 0 },
  ],
  solucion: 'function cuentaMiradas(lista, buscado) { let n = 0; for (const x of lista) { n++; if (x === buscado) break; } return n; }',
} satisfies Ejercicio;
