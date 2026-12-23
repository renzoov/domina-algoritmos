import type { Ejercicio } from './tipos';
const nota = 'Devuelve el segundo número más grande, sin contar repetidos';
export default {
  enPagina: {
    python: { funcion: 'segundo_mayor', plantilla: `def segundo_mayor(lista):\n    # ${nota}.\n    # Si no hay un segundo, devuelve None\n    return None\n` },
    javascript: { funcion: 'segundoMayor', plantilla: `function segundoMayor(lista) {\n  // ${nota}.\n  // Si no hay un segundo, devuelve null\n  return null;\n}\n` },
    typescript: { funcion: 'segundoMayor', plantilla: `function segundoMayor(lista: number[]): number | null {\n  // ${nota}.\n  // Si no hay un segundo, devuelve null\n  return null;\n}\n` },
  },
  pruebas: [
    { nombre: 'Un caso normal', argumentos: [[12, 7, 25, 9]], espera: 12 },
    { nombre: 'El mayor va primero', argumentos: [[31, 4, 25]], espera: 25 },
    { nombre: 'El mayor está repetido', argumentos: [[8, 5, 8]], espera: 5 },
    { nombre: 'Todos negativos', argumentos: [[-8, -3, -20]], espera: -8 },
    { nombre: 'Todos iguales', argumentos: [[4, 4, 4]], espera: null },
    { nombre: 'Lista vacía', argumentos: [[]], espera: null },
  ],
  solucion: 'function segundoMayor(lista) { let a = null, b = null; for (const x of lista) { if (a === null || x > a) { b = a; a = x; } else if (x < a && (b === null || x > b)) b = x; } return b; }',
} satisfies Ejercicio;
