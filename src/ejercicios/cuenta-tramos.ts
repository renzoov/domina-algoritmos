import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'tramos', plantilla: 'def tramos(lista):\n    # Un tramo sube (o repite) o baja siempre. Cada uno empieza donde acaba el anterior y es lo más largo posible. ¿Cuántos hay?\n    return 0\n' },
    javascript: { funcion: 'tramos', plantilla: 'function tramos(lista) {\n  // Un tramo sube (o repite) o baja siempre. Cada uno empieza donde acaba el anterior y es lo más largo posible. ¿Cuántos hay?\n  return 0;\n}\n' },
    typescript: { funcion: 'tramos', plantilla: 'function tramos(lista: number[]): number {\n  // Un tramo sube (o repite) o baja siempre. Cada uno empieza donde acaba el anterior y es lo más largo posible. ¿Cuántos hay?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Tres", argumentos: [[1, 4, 7, 9, 6, 3, 2, 5, 8]], espera: 3 },
    { nombre: "En orden", argumentos: [[1, 2, 2, 3]], espera: 1 },
    { nombre: "Al revés", argumentos: [[4, 3, 1]], espera: 1 },
    { nombre: "Bajar no admite iguales", argumentos: [[3, 3, 1, 1]], espera: 2 },
    { nombre: "Uno", argumentos: [[5]], espera: 1 },
    { nombre: "Vacía", argumentos: [[]], espera: 0 },
  ],
  solucion: `function tramos(l) { let c = 0; for (let i = 0; i < l.length;) { let j = i + 1; if (j < l.length && l[j] < l[i]) { while (j < l.length && l[j] < l[j - 1]) j++; } else while (j < l.length && l[j] >= l[j - 1]) j++; c++; i = j; } return c; }`,
} satisfies Ejercicio;
