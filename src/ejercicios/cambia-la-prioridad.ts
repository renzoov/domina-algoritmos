import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'cambia', plantilla: 'def cambia(datos, i, valor):\n    # Es un montículo de mínimos. La posición i pasa a valer «valor». Súbelo o húndelo y devuelve el arreglo\n    return datos\n' },
    javascript: { funcion: 'cambia', plantilla: 'function cambia(datos, i, valor) {\n  // Es un montículo de mínimos. La posición i pasa a valer «valor». Súbelo o húndelo y devuelve el arreglo\n  return datos;\n}\n' },
    typescript: { funcion: 'cambia', plantilla: 'function cambia(datos: number[], i: number, valor: number): number[] {\n  // Es un montículo de mínimos. La posición i pasa a valer «valor». Súbelo o húndelo y devuelve el arreglo\n  return datos;\n}\n' },
  },
  pruebas: [
    { nombre: "Sube", argumentos: [[1, 4, 2, 9, 5, 7, 3], 3, 0], espera: [0, 1, 2, 4, 5, 7, 3] },
    { nombre: "Se hunde", argumentos: [[1, 4, 2, 9, 5, 7, 3], 0, 6], espera: [2, 4, 3, 9, 5, 7, 6] },
    { nombre: "No se mueve", argumentos: [[1, 4, 2, 9], 1, 3], espera: [1, 3, 2, 9] },
    { nombre: "Igual que antes", argumentos: [[1, 4], 1, 4], espera: [1, 4] },
    { nombre: "Uno", argumentos: [[5], 0, 9], espera: [9] },
  ],
  solucion: `function cambia(d, i, v) { d[i] = v; while (i > 0 && d[i] < d[(i - 1) >> 1]) { const p = (i - 1) >> 1; [d[i], d[p]] = [d[p], d[i]]; i = p; } for (;;) { let h = 2 * i + 1; if (h >= d.length) break; if (h + 1 < d.length && d[h + 1] < d[h]) h++; if (d[i] <= d[h]) break; [d[i], d[h]] = [d[h], d[i]]; i = h; } return d; }`,
} satisfies Ejercicio;
