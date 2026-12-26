import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'rachas', plantilla: 'def rachas(ventas):\n    # Para cada día: ¿cuántos días seguidos, acabando en él y contándolo, se ha vendido como mucho lo mismo que ese día?\n    return None\n' },
    javascript: { funcion: 'rachas', plantilla: 'function rachas(ventas) {\n  // Para cada día: ¿cuántos días seguidos, acabando en él y contándolo, se ha vendido como mucho lo mismo que ese día?\n  return null;\n}\n' },
    typescript: { funcion: 'rachas', plantilla: 'function rachas(ventas: number[]): number[] {\n  // Para cada día: ¿cuántos días seguidos, acabando en él y contándolo, se ha vendido como mucho lo mismo que ese día?\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Sube y baja", argumentos: [[100, 80, 60, 70, 60, 75, 85]], espera: [1, 1, 1, 2, 1, 4, 6] },
    { nombre: "Siempre sube", argumentos: [[1, 2, 3]], espera: [1, 2, 3] },
    { nombre: "Siempre baja", argumentos: [[3, 2, 1]], espera: [1, 1, 1] },
    { nombre: "Iguales", argumentos: [[5, 5]], espera: [1, 2] },
    { nombre: "Vacía", argumentos: [[]], espera: [] },
  ],
  solucion: `function rachas(v) { return v.map((x, i) => { let n = 1; while (i - n >= 0 && v[i - n] <= x) n++; return n; }); }`,
} satisfies Ejercicio;
