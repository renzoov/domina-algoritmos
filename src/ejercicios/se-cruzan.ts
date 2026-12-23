import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'se_cruzan', plantilla: 'def se_cruzan(a, b):\n    # a y b son reuniones: [hora en que empieza, hora en que termina].\n    # Devuelve si coinciden en algún momento. Si una acaba justo cuando empieza la otra, no se cruzan\n    return None\n' },
    javascript: { funcion: 'seCruzan', plantilla: 'function seCruzan(a, b) {\n  // a y b son reuniones: [hora en que empieza, hora en que termina].\n  // Devuelve si coinciden en algún momento. Si una acaba justo cuando empieza la otra, no se cruzan\n  return null;\n}\n' },
    typescript: { funcion: 'seCruzan', plantilla: 'function seCruzan(a: number[], b: number[]): boolean | null {\n  // a y b son reuniones: [hora en que empieza, hora en que termina].\n  // Devuelve si coinciden en algún momento. Si una acaba justo cuando empieza la otra, no se cruzan\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: 'Se cruzan un rato', argumentos: [[9, 11], [10, 12]], espera: true },
    { nombre: 'Separadas', argumentos: [[9, 10], [14, 15]], espera: false },
    { nombre: 'Se tocan en el borde', argumentos: [[9, 10], [10, 11]], espera: false },
    { nombre: 'Una dentro de otra', argumentos: [[9, 17], [12, 13]], espera: true },
    { nombre: 'En el otro orden', argumentos: [[14, 15], [9, 10]], espera: false },
    { nombre: 'Iguales', argumentos: [[9, 10], [9, 10]], espera: true },
  ],
  solucion: 'function seCruzan(a, b) { return a[0] < b[1] && b[0] < a[1]; }',
} satisfies Ejercicio;
