import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'saca', plantilla: 'def saca(datos):\n    # Es un montículo de mínimos. Quita la raíz, pon el último en su lugar, húndelo y devuelve el arreglo que queda\n    return datos\n' },
    javascript: { funcion: 'saca', plantilla: 'function saca(datos) {\n  // Es un montículo de mínimos. Quita la raíz, pon el último en su lugar, húndelo y devuelve el arreglo que queda\n  return datos;\n}\n' },
    typescript: { funcion: 'saca', plantilla: 'function saca(datos: number[]): number[] {\n  // Es un montículo de mínimos. Quita la raíz, pon el último en su lugar, húndelo y devuelve el arreglo que queda\n  return datos;\n}\n' },
  },
  pruebas: [
    { nombre: "Siete", argumentos: [[1, 4, 2, 9, 5, 7, 3]], espera: [2, 4, 3, 9, 5, 7] },
    { nombre: "Baja por la izquierda", argumentos: [[1, 2, 6, 3, 4]], espera: [2, 3, 6, 4] },
    { nombre: "Un solo hijo", argumentos: [[1, 2, 5]], espera: [2, 5] },
    { nombre: "Dos", argumentos: [[1, 2]], espera: [2] },
    { nombre: "Uno", argumentos: [[8]], espera: [] },
  ],
  solucion: `function saca(d) { const u = d.pop(); if (!d.length) return d; d[0] = u; let i = 0; for (;;) { let h = 2 * i + 1; if (h >= d.length) break; if (h + 1 < d.length && d[h + 1] < d[h]) h++; if (d[i] <= d[h]) break; [d[i], d[h]] = [d[h], d[i]]; i = h; } return d; }`,
} satisfies Ejercicio;
