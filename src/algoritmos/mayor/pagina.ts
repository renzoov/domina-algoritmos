// Lo que necesitan las lecciones 1.1, 2.2 y 2.3: el ejemplo que se ejecuta y el ejercicio.
import type { Pagina } from '../pagina';

const js = { llamada: 'console.log(mayor([12, 7, 25, 9, 31, 4]));', funcion: 'mayor' };

export default {
  ejemplo: 'Con la lista 12, 7, 25, 9, 31, 4',
  salida: '31',
  enPagina: {
    python: { llamada: 'print(mayor([12, 7, 25, 9, 31, 4]))', funcion: 'mayor', plantilla: 'def mayor(lista):\n    # Devuelve el número más grande\n    return 0\n' },
    javascript: { ...js, plantilla: 'function mayor(lista) {\n  // Devuelve el número más grande\n  return 0;\n}\n' },
    typescript: { ...js, plantilla: 'function mayor(lista: number[]): number {\n  // Devuelve el número más grande\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: 'Está en el medio', argumentos: [[3, 9, 5]], espera: 9 },
    { nombre: 'Es el último', argumentos: [[1, 2, 3]], espera: 3 },
    { nombre: 'Todos negativos', argumentos: [[-8, -3, -20]], espera: -3 },
  ],
} satisfies Pagina;
