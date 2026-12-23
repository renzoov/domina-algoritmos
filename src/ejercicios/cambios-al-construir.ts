import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'cambios', plantilla: 'def cambios(datos):\n    # Construye un montículo de mínimos hundiendo desde el último padre hasta la raíz. ¿Cuántos intercambios haces?\n    return 0\n' },
    javascript: { funcion: 'cambios', plantilla: 'function cambios(datos) {\n  // Construye un montículo de mínimos hundiendo desde el último padre hasta la raíz. ¿Cuántos intercambios haces?\n  return 0;\n}\n' },
    typescript: { funcion: 'cambios', plantilla: 'function cambios(datos: number[]): number {\n  // Construye un montículo de mínimos hundiendo desde el último padre hasta la raíz. ¿Cuántos intercambios haces?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "De mayor a menor", argumentos: [[7, 6, 5, 4, 3, 2, 1]], espera: 4 },
    { nombre: "Ya lo es", argumentos: [[1, 2, 3, 4, 5]], espera: 0 },
    { nombre: "Solo falla la raíz", argumentos: [[9, 1, 2, 3, 4]], espera: 2 },
    { nombre: "Dos", argumentos: [[2, 1]], espera: 1 },
    { nombre: "Vacío", argumentos: [[]], espera: 0 },
  ],
  solucion: `function cambios(d) { let c = 0; const n = d.length; for (let s = (n >> 1) - 1; s >= 0; s--) { let i = s; for (;;) { let h = 2 * i + 1; if (h >= n) break; if (h + 1 < n && d[h + 1] < d[h]) h++; if (d[i] <= d[h]) break; [d[i], d[h]] = [d[h], d[i]]; c++; i = h; } } return c; }`,
} satisfies Ejercicio;
